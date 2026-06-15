from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, List, Any

router = APIRouter()

class SeverityDistribution(BaseModel):
    critical: int
    high: int
    medium: int
    low: int

class TrendPoint(BaseModel):
    date: str
    volume: float
    detected_fraud: float

class AnalyticsOverview(BaseModel):
    total_volume_usd: float
    active_alerts_count: int
    avg_risk_score: float
    severity_distribution: SeverityDistribution
    monthly_trend: List[TrendPoint]

@router.get("/overview", response_model=AnalyticsOverview)
def get_overview_metrics():
    """
    Get executive-level metrics and trends for the main dashboard.
    """
    return {
        "total_volume_usd": 12480000.00,
        "active_alerts_count": 4,
        "avg_risk_score": 0.76,
        "severity_distribution": {
            "critical": 1,
            "high": 2,
            "medium": 1,
            "low": 0
        },
        "monthly_trend": [
            {"date": "Jan", "volume": 12000000.0, "detected_fraud": 150000.0},
            {"date": "Feb", "volume": 14500000.0, "detected_fraud": 210000.0},
            {"date": "Mar", "volume": 11800000.0, "detected_fraud": 85000.0},
            {"date": "Apr", "volume": 16200000.0, "detected_fraud": 320000.0},
            {"date": "May", "volume": 15000000.0, "detected_fraud": 490000.0},
        ]
    }
