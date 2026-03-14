from fastapi import APIRouter, Depends

from app.db.memory import store
from app.models.schemas import CareerPlanRequest, CareerPlanResponse
from app.routers.deps import get_current_user
from app.services.ai_engine import build_career_plan


router = APIRouter()


@router.post("/career-plan", response_model=CareerPlanResponse)
def create_career_plan(payload: CareerPlanRequest, current_user=Depends(get_current_user)) -> CareerPlanResponse:
    latest_resume = store.resumes.get(current_user.id, {})
    current_skills = latest_resume.get("extracted_skills", [])
    return build_career_plan(current_skills, payload.target_role, payload.timeline_months)
