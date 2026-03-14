from fastapi import APIRouter

from app.core.security import create_access_token
from app.models.schemas import LoginRequest, SignupRequest, TokenResponse, UserProfile
from app.services.auth_service import authenticate_user, register_user


router = APIRouter()


def to_profile(user) -> UserProfile:
    return UserProfile(
        id=user.id,
        name=user.name,
        email=user.email,
        career_goal=user.career_goal,
        experience_level=user.experience_level,
        created_at=user.created_at,
    )


@router.post("/signup", response_model=TokenResponse)
def signup(payload: SignupRequest) -> TokenResponse:
    user = register_user(
        name=payload.name,
        email=payload.email,
        password=payload.password,
        career_goal=payload.career_goal,
        experience_level=payload.experience_level,
    )
    return TokenResponse(access_token=create_access_token(user.id), user=to_profile(user))


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest) -> TokenResponse:
    user = authenticate_user(payload.email, payload.password)
    return TokenResponse(access_token=create_access_token(user.id), user=to_profile(user))
