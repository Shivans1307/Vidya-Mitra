from functools import lru_cache
from pathlib import Path
import os

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_prefix="VIDYAMITRA_", 
        env_file=".env", 
        extra="ignore"
    )

    secret_key: str = Field(default="change-this-secret")
    access_token_expire_minutes: int = Field(default=720)
    upload_dir: str = Field(default="uploads")
    allowed_origins_str: str = Field(default="http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174,http://localhost:5175,http://127.0.0.1:5175,http://localhost:5176,http://127.0.0.1:5176,http://localhost:3000,http://127.0.0.1:3000")

    @property
    def allowed_origins(self) -> list[str]:
        if isinstance(self.allowed_origins_str, str):
            return [item.strip() for item in self.allowed_origins_str.split(",") if item.strip()]
        return self.allowed_origins_str

    @property
    def upload_path(self) -> Path:
        return Path(__file__).resolve().parents[2] / self.upload_dir


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.upload_path.mkdir(parents=True, exist_ok=True)
    return settings


settings = get_settings()
