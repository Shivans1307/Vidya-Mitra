from fastapi import APIRouter, Depends, HTTPException, status

from app.db.memory import store
from app.models.schemas import (
    InterviewAnswerRequest,
    InterviewFeedbackResponse,
    InterviewStartRequest,
    InterviewStartResponse,
)
from app.routers.deps import get_current_user
from app.services.ai_engine import interview_questions, score_interview


router = APIRouter()


@router.post("/start", response_model=InterviewStartResponse)
def start_interview(payload: InterviewStartRequest, current_user=Depends(get_current_user)) -> InterviewStartResponse:
    questions = interview_questions(payload.role, payload.focus_area)
    session_id = f"{current_user.id}:{payload.role.lower()}"
    store.learning_plans[current_user.id] = [{"session_id": session_id, "role": payload.role, "focus_area": payload.focus_area}]
    return InterviewStartResponse(session_id=session_id, role=payload.role, focus_area=payload.focus_area, questions=questions)


@router.post("/{session_id}/submit", response_model=InterviewFeedbackResponse)
def submit_interview(session_id: str, payload: InterviewAnswerRequest, current_user=Depends(get_current_user)) -> InterviewFeedbackResponse:
    session_meta = store.learning_plans.get(current_user.id, [])
    matched = next((item for item in session_meta if item["session_id"] == session_id), None)
    if not matched:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview session not found")
    feedback = score_interview(matched["role"], matched["focus_area"], payload.answers)
    store.interview_sessions.setdefault(current_user.id, []).append(feedback.model_dump())
    return feedback
