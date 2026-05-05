from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ========== AUTH SCHEMAS ==========
class LoginRequest(BaseModel):
    email: str
    password: str


class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str = "citizen"


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True


# ========== DISASTER SCHEMAS ==========
class DisasterCreate(BaseModel):
    type: str
    severity: str
    latitude: float
    longitude: float
    location_name: str
    description: Optional[str] = None
    affected_population: int = 0


class DisasterResponse(BaseModel):
    id: str
    type: str
    severity: str
    latitude: float
    longitude: float
    location_name: str
    description: Optional[str]
    status: str
    affected_population: int
    casualties: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ========== RESOURCE SCHEMAS ==========
class ResourceCreate(BaseModel):
    resource_type: str
    name: str
    quantity: int
    location: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None


class ResourceResponse(BaseModel):
    id: str
    resource_type: str
    name: str
    quantity: int
    location: str
    status: str
    updated_at: datetime

    class Config:
        from_attributes = True


# ========== ALERT SCHEMAS ==========
class AlertResponse(BaseModel):
    id: str
    disaster_id: str
    alert_level: str
    title: str
    message: Optional[str]
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ========== PREDICTION SCHEMAS ==========
class PredictionResponse(BaseModel):
    id: str
    disaster_id: str
    risk_score: float
    predicted_severity: Optional[str]
    predicted_damage: Optional[float]
    recommendation: Optional[str]
    confidence: Optional[float]
    model_version: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ========== ANALYTICS SCHEMAS ==========
class OverviewResponse(BaseModel):
    active_disasters: int
    total_resources: int
    people_affected: int
    response_teams: int
    ai_predictions: int
    avg_response_time: float
