from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any
from uuid import uuid4


@dataclass
class UserRecord:
    id: str
    name: str
    email: str
    password_hash: str
    career_goal: str
    experience_level: str
    created_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))


class MemoryStore:
    def __init__(self) -> None:
        self.users: dict[str, UserRecord] = {}
        self.users_by_email: dict[str, UserRecord] = {}
        self.resumes: dict[str, dict[str, Any]] = {}
        self.resume_plans: dict[str, dict[str, Any]] = {}
        self.interview_sessions: dict[str, list[dict[str, Any]]] = {}
        self.learning_plans: dict[str, list[dict[str, Any]]] = {}

    def create_user(self, name: str, email: str, password_hash: str, career_goal: str, experience_level: str) -> UserRecord:
        user = UserRecord(
            id=str(uuid4()),
            name=name,
            email=email.lower(),
            password_hash=password_hash,
            career_goal=career_goal,
            experience_level=experience_level,
        )
        self.users[user.id] = user
        self.users_by_email[user.email] = user
        return user


store = MemoryStore()
