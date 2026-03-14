from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status

from app.core.config import settings
from app.db.memory import store
from app.models.schemas import DashboardResponse, ResumeAnalysisResponse, ResumePlanRequest, ResumePlanResponse, UserProfile
from app.routers.deps import get_current_user
from app.services.ai_engine import analyze_resume, build_resume_plan
from app.services.content_service import default_recommendations


router = APIRouter()


def user_profile(user) -> UserProfile:
    return UserProfile(
        id=user.id,
        name=user.name,
        email=user.email,
        career_goal=user.career_goal,
        experience_level=user.experience_level,
        created_at=user.created_at,
    )


@router.post("/upload", response_model=ResumeAnalysisResponse)
async def upload_resume(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user),
) -> ResumeAnalysisResponse:
    suffix = Path(file.filename or "resume.txt").suffix.lower()
    if suffix not in {".txt", ".md", ".pdf", ".doc", ".docx"}:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unsupported file type")
    content = await file.read()
    if not content:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Empty file uploaded")
    saved_name = f"{uuid4()}_{file.filename}"
    destination = settings.upload_path / saved_name
    destination.write_bytes(content)
    text = content.decode("utf-8", errors="ignore")
    analysis = analyze_resume(file.filename or "resume.txt", text, current_user.career_goal)
    store.resumes[current_user.id] = analysis.model_dump()
    store.resume_plans.pop(current_user.id, None)
    return analysis


@router.get("/latest", response_model=ResumeAnalysisResponse)
def latest_resume(current_user=Depends(get_current_user)) -> ResumeAnalysisResponse:
    resume = store.resumes.get(current_user.id)
    if not resume:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No resume uploaded yet")
    return ResumeAnalysisResponse(**resume)


@router.post("/plan", response_model=ResumePlanResponse)
def create_resume_plan(
    payload: ResumePlanRequest,
    current_user=Depends(get_current_user),
) -> ResumePlanResponse:
    resume = store.resumes.get(current_user.id)
    if not resume:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Upload a resume before creating a plan")
    analysis = ResumeAnalysisResponse(**resume)
    plan = build_resume_plan(analysis, payload.target_role, current_user.experience_level)
    store.resume_plans[current_user.id] = plan.model_dump()
    return plan


@router.get("/dashboard", response_model=DashboardResponse)
def dashboard(current_user=Depends(get_current_user)) -> DashboardResponse:
    latest_resume_data = store.resumes.get(current_user.id)
    latest_resume_plan_data = store.resume_plans.get(current_user.id)
    interview_sessions = store.interview_sessions.get(current_user.id, [])
    latest_interview_data = interview_sessions[-1] if interview_sessions else None
    return DashboardResponse(
        user=user_profile(current_user),
        latest_resume=ResumeAnalysisResponse(**latest_resume_data) if latest_resume_data else None,
        latest_resume_plan=ResumePlanResponse(**latest_resume_plan_data) if latest_resume_plan_data else None,
        latest_interview=latest_interview_data,
        learning_recommendations=default_recommendations(current_user.career_goal),
    )
