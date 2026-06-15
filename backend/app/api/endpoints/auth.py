from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr

router = APIRouter()

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    role: str
    name: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin):
    """
    Mock login endpoint for bank enterprise users.
    """
    # Dummy user validation (just check email pattern for mock)
    if "admin" in login_data.email:
        role = "administrator"
        name = "Admin Officer"
    elif "analyst" in login_data.email:
        role = "analyst"
        name = "Fraud Analyst"
    else:
        role = "auditor"
        name = "Risk Auditor"
        
    return {
        "access_token": "mock-jwt-token-xyz-12345",
        "token_type": "bearer",
        "user": {
            "id": "usr_1001",
            "email": login_data.email,
            "role": role,
            "name": name
        }
    }
