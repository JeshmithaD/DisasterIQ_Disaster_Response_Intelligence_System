"""
AI/ML prediction API router for DisasterIQ.
"""
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
import sys, os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "ml-service"))
from prediction_engine import prediction_engine, DisasterFeatures

router = APIRouter(prefix="/predictions", tags=["AI/ML Predictions"])


class PredictionRequest(BaseModel):
    disaster_type: str
    latitude: float
    longitude: float
    magnitude: Optional[float] = None
    population_density: float = 5000.0
    weather_severity: float = 0.5
    infrastructure_score: float = 0.5


class PredictionResponse(BaseModel):
    region: str
    disaster_type: str
    risk_score: float
    severity: str
    confidence: float
    predicted_affected: int
    recommended_actions: list[str]
    timestamp: str


class ResourceForecastResponse(BaseModel):
    resource_type: str
    current_demand: int
    predicted_demand: int
    time_horizon_hours: int
    confidence: float
    recommendation: str


@router.post("/risk", response_model=PredictionResponse)
async def predict_risk(req: PredictionRequest):
    """Generate a risk prediction for a disaster scenario."""
    features = DisasterFeatures(
        disaster_type=req.disaster_type,
        latitude=req.latitude,
        longitude=req.longitude,
        magnitude=req.magnitude,
        population_density=req.population_density,
        weather_severity=req.weather_severity,
        infrastructure_score=req.infrastructure_score,
    )
    prediction = prediction_engine.predict_risk(features)
    return PredictionResponse(
        region=prediction.region,
        disaster_type=prediction.disaster_type,
        risk_score=prediction.risk_score,
        severity=prediction.severity,
        confidence=prediction.confidence,
        predicted_affected=prediction.predicted_affected,
        recommended_actions=prediction.recommended_actions,
        timestamp=prediction.timestamp,
    )


@router.post("/resources", response_model=list[ResourceForecastResponse])
async def forecast_resources(req: PredictionRequest):
    """Forecast resource demands for the next 24-72 hours."""
    features = DisasterFeatures(
        disaster_type=req.disaster_type,
        latitude=req.latitude,
        longitude=req.longitude,
        magnitude=req.magnitude,
        population_density=req.population_density,
    )
    prediction = prediction_engine.predict_risk(features)
    forecasts = prediction_engine.forecast_resources(
        req.disaster_type, prediction.severity, prediction.predicted_affected
    )
    return [
        ResourceForecastResponse(
            resource_type=f.resource_type,
            current_demand=f.current_demand,
            predicted_demand=f.predicted_demand,
            time_horizon_hours=f.time_horizon_hours,
            confidence=f.confidence,
            recommendation=f.recommendation,
        )
        for f in forecasts
    ]


@router.get("/model-info")
async def model_info():
    """Get current model version and status."""
    return {
        "model_version": prediction_engine.model_version,
        "status": "active",
        "features": ["disaster_type", "lat/lng", "magnitude", "population_density", "weather", "infrastructure"],
        "supported_disasters": ["earthquake", "flood", "fire", "hurricane", "tsunami", "tornado", "volcanic"],
    }
