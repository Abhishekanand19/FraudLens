from sqlalchemy import Column, String, Integer, Float, DateTime
from app.db.session import Base
import datetime

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(String, primary_key=True, index=True)
    account_id = Column(String, index=True, nullable=False)
    risk_score = Column(Float, nullable=False)
    severity = Column(String, nullable=False) # CRITICAL, HIGH, MEDIUM, LOW
    alert_type = Column(String, nullable=False)
    description = Column(String, nullable=True)
    status = Column(String, default="PENDING") # PENDING, IN_INVESTIGATION, RESOLVED, DISMISSED
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    amount = Column(Float, nullable=False)
    currency = Column(String, default="USD")
