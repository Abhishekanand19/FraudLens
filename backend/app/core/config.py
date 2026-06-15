import os
from typing import List, Union
from pydantic import AnyHttpUrl

class Settings:
    PROJECT_NAME: str = "FraudLens"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # CORS Origins: Allow local development addresses
    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:5173",  # Vite default
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://localhost:8000",
    ]
    
    # Database Configuration (Placeholder defaults for SQLite/PostgreSQL)
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "postgresql://postgres:postgres@localhost:5432/fraudlens"
    )

settings = Settings()
