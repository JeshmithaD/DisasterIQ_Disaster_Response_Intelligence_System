import uuid
from datetime import datetime
from sqlalchemy import Column, String, Float, Integer, Text, Boolean, DateTime, Enum, ForeignKey
from sqlalchemy.orm import relationship
from config.database import Base
import enum


# ========== ENUMS ==========
class UserRole(str, enum.Enum):
    admin = "admin"
    responder = "responder"
    ngo = "ngo"
    citizen = "citizen"
    analyst = "analyst"


class DisasterType(str, enum.Enum):
    earthquake = "earthquake"
    flood = "flood"
    fire = "fire"
    hurricane = "hurricane"
    tornado = "tornado"
    tsunami = "tsunami"
    volcanic = "volcanic"
    other = "other"


class SeverityLevel(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"


class DisasterStatus(str, enum.Enum):
    active = "active"
    monitoring = "monitoring"
    resolved = "resolved"
    escalated = "escalated"


class ResourceType(str, enum.Enum):
    ambulance = "ambulance"
    shelter = "shelter"
    medical = "medical"
    food = "food"
    water = "water"
    fuel = "fuel"
    volunteer = "volunteer"


class ResourceStatus(str, enum.Enum):
    available = "available"
    deployed = "deployed"
    in_transit = "in_transit"
    depleted = "depleted"


class AlertLevel(str, enum.Enum):
    info = "info"
    warning = "warning"
    danger = "danger"
    critical = "critical"


def generate_uuid():
    return str(uuid.uuid4())


# ========== MODELS ==========
class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), default=UserRole.citizen, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class Disaster(Base):
    __tablename__ = "disasters"

    id = Column(String, primary_key=True, default=generate_uuid)
    type = Column(Enum(DisasterType), nullable=False)
    severity = Column(Enum(SeverityLevel), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    location_name = Column(String(255), nullable=False)
    description = Column(Text)
    status = Column(Enum(DisasterStatus), default=DisasterStatus.active)
    affected_population = Column(Integer, default=0)
    casualties = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    alerts = relationship("Alert", back_populates="disaster")
    predictions = relationship("Prediction", back_populates="disaster")


class Resource(Base):
    __tablename__ = "resources"

    id = Column(String, primary_key=True, default=generate_uuid)
    resource_type = Column(Enum(ResourceType), nullable=False)
    name = Column(String(255), nullable=False)
    quantity = Column(Integer, default=0)
    location = Column(String(255))
    latitude = Column(Float)
    longitude = Column(Float)
    status = Column(Enum(ResourceStatus), default=ResourceStatus.available)
    assigned_disaster_id = Column(String, ForeignKey("disasters.id"), nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(String, primary_key=True, default=generate_uuid)
    disaster_id = Column(String, ForeignKey("disasters.id"), nullable=False)
    alert_level = Column(Enum(AlertLevel), nullable=False)
    title = Column(String(255), nullable=False)
    message = Column(Text)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    disaster = relationship("Disaster", back_populates="alerts")


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(String, primary_key=True, default=generate_uuid)
    disaster_id = Column(String, ForeignKey("disasters.id"), nullable=False)
    risk_score = Column(Float, nullable=False)
    predicted_severity = Column(Enum(SeverityLevel))
    predicted_damage = Column(Float)
    recommendation = Column(Text)
    confidence = Column(Float)
    model_version = Column(String(50))
    created_at = Column(DateTime, default=datetime.utcnow)

    disaster = relationship("Disaster", back_populates="predictions")
