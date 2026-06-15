from fastapi import APIRouter
from app.api.endpoints import auth, alerts, graph, analytics

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(alerts.router, prefix="/alerts", tags=["Fraud Alerts"])
api_router.include_router(graph.router, prefix="/graph", tags=["Network Graph"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["Analytics & KPIs"])
