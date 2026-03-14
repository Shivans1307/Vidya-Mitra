from fastapi import HTTPException, status

from app.core.security import hash_password, verify_password
from app.db.memory import UserRecord, store


def register_user(name: str, email: str, password: str, career_goal: str, experience_level: str) -> UserRecord:
    normalized_email = email.lower()
    if normalized_email in store.users_by_email:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")
    return store.create_user(name, normalized_email, hash_password(password), career_goal, experience_level)


def authenticate_user(email: str, password: str) -> UserRecord:
    user = store.users_by_email.get(email.lower())
    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    return user
