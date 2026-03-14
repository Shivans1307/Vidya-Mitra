from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class SignupRequest(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    career_goal: str = Field(min_length=3, max_length=120)
    experience_level: str = Field(min_length=2, max_length=60)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserProfile(BaseModel):
    id: str
    name: str
    email: EmailStr
    career_goal: str
    experience_level: str
    created_at: datetime


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserProfile


class SkillGap(BaseModel):
    skill: str
    status: str
    recommendation: str


class LearningRecommendation(BaseModel):
    title: str
    provider: str
    duration: str
    reason: str
    level: str


class ResumeAnalysisResponse(BaseModel):
    id: str
    filename: str
    score: int
    summary: str
    strengths: list[str]
    skill_gaps: list[SkillGap]
    matched_roles: list[str]
    recommendations: list[LearningRecommendation]
    extracted_skills: list[str]
    uploaded_at: datetime


class ResumePlanRequest(BaseModel):
    target_role: str = Field(min_length=3, max_length=120)


class ResumePlanMilestone(BaseModel):
    area: str
    priority: str
    current_signal: str
    action_items: list[str]


class ResumePlanResponse(BaseModel):
    target_role: str
    headline: str
    summary: str
    quick_wins: list[str]
    rewrite_focus: list[str]
    next_projects: list[str]
    milestones: list[ResumePlanMilestone]
    generated_at: datetime


class InterviewStartRequest(BaseModel):
    role: str = Field(min_length=3, max_length=120)
    focus_area: str = Field(min_length=3, max_length=120)


class InterviewQuestion(BaseModel):
    id: str
    question: str
    competency: str


class InterviewStartResponse(BaseModel):
    session_id: str
    role: str
    focus_area: str
    questions: list[InterviewQuestion]


class InterviewAnswerRequest(BaseModel):
    answers: list[str] = Field(min_length=3, max_length=5)


class InterviewFeedbackResponse(BaseModel):
    session_id: str
    overall_score: int
    tone: str
    confidence: str
    accuracy: str
    highlights: list[str]
    improvement_areas: list[str]
    next_steps: list[str]


class CareerPlanRequest(BaseModel):
    target_role: str = Field(min_length=3, max_length=120)
    timeline_months: int = Field(ge=1, le=24)


class RoadmapMilestone(BaseModel):
    phase: str
    objective: str
    actions: list[str]
    outcome: str


class CareerPlanResponse(BaseModel):
    target_role: str
    timeline_months: int
    transferable_strengths: list[str]
    priority_skills: list[str]
    certifications: list[str]
    roadmap: list[RoadmapMilestone]


class DashboardResponse(BaseModel):
    user: UserProfile
    latest_resume: ResumeAnalysisResponse | None
    latest_resume_plan: ResumePlanResponse | None
    latest_interview: InterviewFeedbackResponse | None
    learning_recommendations: list[LearningRecommendation]


class YouTubeChannel(BaseModel):
    name: str
    url: str
    description: str
    videos: list[str]


class VideoResource(BaseModel):
    title: str
    provider: str
    duration: str
    url: str


class LearningResourcesResponse(BaseModel):
    career_goal: str
    channels: list[YouTubeChannel]
    learning_paths: list[VideoResource]
    general_resources: list[VideoResource]
    updated_at: datetime


class VideoSearchRequest(BaseModel):
    query: str = Field(min_length=2, max_length=200)
    category: str = "general"


class VideoSearchResponse(BaseModel):
    query: str
    youtube_search_url: str
    description: str
    suggested_filters: list[str]


class VideoTutorial(BaseModel):
    title: str
    channel: str
    duration: str
