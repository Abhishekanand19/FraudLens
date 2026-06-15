from fastapi import APIRouter
from app.services.graph_service import graph_service
from pydantic import BaseModel
from typing import List, Dict, Any

router = APIRouter()

class NodeSchema(BaseModel):
    id: str
    type: str
    label: str
    risk_score: float

class EdgeSchema(BaseModel):
    source: str
    target: str
    relation: str
    amount: float
    currency: str

class GraphResponse(BaseModel):
    nodes: List[NodeSchema]
    edges: List[EdgeSchema]

class FraudRingsResponse(BaseModel):
    rings: List[List[str]]

@router.get("/network", response_model=GraphResponse)
def get_network():
    """
    Get the entity-relationship graph data (accounts, devices, transactions).
    """
    return graph_service.get_network_json()

@router.get("/detect-rings", response_model=FraudRingsResponse)
def detect_rings():
    """
    Perform cycle detection on transaction paths using NetworkX.
    """
    rings = graph_service.detect_fraud_rings()
    return {"rings": rings}

@router.get("/influence", response_model=Dict[str, float])
def get_node_influence():
    """
    Compute transaction flow centrality (PageRank score) for risk prioritizing.
    """
    return graph_service.compute_node_influence()
