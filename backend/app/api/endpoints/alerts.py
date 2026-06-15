from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter()

class AlertResponse(BaseModel):
    id: str
    account_id: str
    risk_score: float
    severity: str  # CRITICAL, HIGH, MEDIUM, LOW
    alert_type: str  # Transaction Ring, Structuring, Rapid Exfiltration, etc.
    description: str
    status: str  # PENDING, IN_INVESTIGATION, RESOLVED, DISMISSED
    created_at: datetime
    amount: float
    currency: str

class AlertStatusUpdate(BaseModel):
    status: str

# Mock database of alerts
MOCK_ALERTS = [
    {
        "id": "alt_8892",
        "account_id": "acc_9918",
        "risk_score": 0.94,
        "severity": "CRITICAL",
        "alert_type": "Structured Transfer Ring",
        "description": "Coordinated sequence of sub-limit transfers detected across 5 accounts targeting a high-risk offshore corridor.",
        "status": "PENDING",
        "created_at": datetime.now(),
        "amount": 485000.00,
        "currency": "USD"
    },
    {
        "id": "alt_8893",
        "account_id": "acc_3482",
        "risk_score": 0.81,
        "severity": "HIGH",
        "alert_type": "Rapid Exfiltration",
        "description": "Unexpected multi-channel withdrawals within 3 minutes of a primary mobile device change.",
        "status": "IN_INVESTIGATION",
        "created_at": datetime.now(),
        "amount": 95000.00,
        "currency": "EUR"
    },
    {
        "id": "alt_8894",
        "account_id": "acc_1109",
        "risk_score": 0.56,
        "severity": "MEDIUM",
        "alert_type": "Velocity Check Breach",
        "description": "High frequency of micropayments to newly registered merchant accounts, resembling a card testing scheme.",
        "status": "PENDING",
        "created_at": datetime.now(),
        "amount": 1240.50,
        "currency": "USD"
    },
    {
        "id": "alt_8895",
        "account_id": "acc_2291",
        "risk_score": 0.72,
        "severity": "HIGH",
        "alert_type": "Geographic Anomaly",
        "description": "ATM withdrawal in Singapore followed by online commerce purchase in Lagos within 15 minutes.",
        "status": "RESOLVED",
        "created_at": datetime.now(),
        "amount": 12800.00,
        "currency": "SGD"
    }
]

@router.get("/", response_model=List[AlertResponse])
def get_alerts(severity: Optional[str] = None):
    """
    Get all active/pending fraud alerts.
    """
    if severity:
        return [a for a in MOCK_ALERTS if a["severity"].upper() == severity.upper()]
    return MOCK_ALERTS

@router.get("/{alert_id}", response_model=AlertResponse)
def get_alert_details(alert_id: str):
    """
    Get detailed metrics for a single fraud alert.
    """
    for alert in MOCK_ALERTS:
        if alert["id"] == alert_id:
            return alert
    raise HTTPException(status_code=404, detail="Alert not found")

@router.put("/{alert_id}/status", response_model=AlertResponse)
def update_alert_status(alert_id: str, payload: AlertStatusUpdate):
    """
    Update investigation status of a fraud alert.
    """
    for alert in MOCK_ALERTS:
        if alert["id"] == alert_id:
            alert["status"] = payload.status.upper()
            return alert
    raise HTTPException(status_code=404, detail="Alert not found")
