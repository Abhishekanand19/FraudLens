from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class AlertBase(BaseModel):
    account_id: str
    risk_score: float
    severity: str
    alert_type: str
    description: Optional[str] = None
    status: Optional[str] = "PENDING"
    amount: float
    currency: Optional[str] = "USD"

class AlertCreate(AlertBase):
    id: str

class AlertUpdate(BaseModel):
    status: Optional[str] = None
    description: Optional[str] = None

class AlertInDBBase(AlertBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

class AlertResponse(AlertInDBBase):
    pass
