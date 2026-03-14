from fastapi import APIRouter, Depends

from app.models.schemas import (
    LearningResourcesResponse,
    VideoSearchRequest,
    VideoSearchResponse,
    VideoTutorial,
)
from app.routers.deps import get_current_user
from app.services.youtube_service import (
    get_learning_resources,
    get_video_tutorials,
    search_video_resource,
)


router = APIRouter()


@router.get("/resources", response_model=LearningResourcesResponse)
def get_learning_resources_endpoint(
    current_user=Depends(get_current_user),
) -> LearningResourcesResponse:
    """Get curated YouTube learning resources for the user's career goal"""
    return get_learning_resources(current_user.career_goal)


@router.post("/search", response_model=VideoSearchResponse)
def search_videos(
    payload: VideoSearchRequest,
    current_user=Depends(get_current_user),
) -> VideoSearchResponse:
    """Search for video tutorials on YouTube"""
    return search_video_resource(payload.query, payload.category)


@router.get("/tutorials/{skill}", response_model=list[VideoTutorial])
def get_skill_tutorials(
    skill: str,
    current_user=Depends(get_current_user),
) -> list[VideoTutorial]:
    """Get tutorial videos for a specific skill"""
    tutorials = get_video_tutorials(skill)
    return [VideoTutorial(**t) for t in tutorials]
