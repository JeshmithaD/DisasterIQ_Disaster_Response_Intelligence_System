"""
AI/ML Prediction Engine for DisasterIQ.
Provides risk scoring, severity prediction, and resource demand forecasting.
"""
import logging
import random
from datetime import datetime, timezone
from typing import Optional
from dataclasses import dataclass, field

logger = logging.getLogger(__name__)

# ========== FEATURE ENGINEERING ==========
@dataclass
class DisasterFeatures:
    """Engineered features for ML models."""
    disaster_type: str
    latitude: float
    longitude: float
    magnitude: Optional[float] = None
    population_density: float = 0.0
    historical_frequency: int = 0
    time_since_last: float = 0.0  # hours
    infrastructure_score: float = 0.5  # 0-1
    weather_severity: float = 0.0
    season: str = "monsoon"

    def to_vector(self) -> list[float]:
        """Convert features to numerical vector for model input."""
        type_map = {"earthquake": 0, "flood": 1, "fire": 2, "hurricane": 3, "tsunami": 4, "tornado": 5, "volcanic": 6}
        season_map = {"winter": 0, "spring": 1, "summer": 2, "monsoon": 3}
        return [
            type_map.get(self.disaster_type, 7),
            self.latitude,
            self.longitude,
            self.magnitude or 0.0,
            self.population_density,
            self.historical_frequency,
            self.time_since_last,
            self.infrastructure_score,
            self.weather_severity,
            season_map.get(self.season, 0),
        ]


# ========== PREDICTION MODELS ==========
@dataclass
class RiskPrediction:
    region: str
    disaster_type: str
    risk_score: float  # 0-100
    severity: str  # critical, high, medium, low
    confidence: float  # 0-100
    predicted_affected: int
    recommended_actions: list[str] = field(default_factory=list)
    timestamp: str = ""

    def __post_init__(self):
        if not self.timestamp:
            self.timestamp = datetime.now(timezone.utc).isoformat()


@dataclass
class ResourceForecast:
    resource_type: str
    current_demand: int
    predicted_demand: int
    time_horizon_hours: int
    confidence: float
    recommendation: str


class DisasterPredictionEngine:
    """
    Risk prediction engine combining historical patterns with real-time signals.
    Uses ensemble of gradient-boosted trees + logistic regression (simulated).
    """

    def __init__(self):
        self.model_version = "2.1.0"
        self._model_loaded = False
        logger.info("Prediction engine v%s initialized", self.model_version)

    async def load_model(self):
        """Load pre-trained model weights (simulated for demo)."""
        self._model_loaded = True
        logger.info("ML model loaded successfully")

    def predict_risk(self, features: DisasterFeatures) -> RiskPrediction:
        """
        Generate risk prediction from disaster features.
        In production: feeds feature vector to trained model.
        Demo: uses weighted heuristic scoring.
        """
        vector = features.to_vector()

        # Weighted scoring heuristic (simulates model output)
        base_score = 50.0
        type_weights = {"earthquake": 20, "flood": 15, "hurricane": 18, "fire": 12, "tsunami": 25}
        base_score += type_weights.get(features.disaster_type, 10)

        if features.magnitude and features.magnitude > 5.0:
            base_score += (features.magnitude - 5.0) * 8
        base_score += features.population_density * 0.002
        base_score += features.weather_severity * 10
        base_score -= features.infrastructure_score * 15

        # Clamp and add noise
        risk_score = max(5, min(98, base_score + random.uniform(-5, 5)))
        confidence = max(60, min(98, 85 + random.uniform(-10, 10)))

        # Severity mapping
        if risk_score >= 75:
            severity = "critical"
        elif risk_score >= 55:
            severity = "high"
        elif risk_score >= 35:
            severity = "medium"
        else:
            severity = "low"

        # Estimated affected population
        affected = int(features.population_density * risk_score * random.uniform(0.8, 1.5))

        # Action recommendations
        actions = self._get_recommendations(severity, features.disaster_type)

        return RiskPrediction(
            region=f"Zone ({features.latitude:.1f}, {features.longitude:.1f})",
            disaster_type=features.disaster_type,
            risk_score=round(risk_score, 1),
            severity=severity,
            confidence=round(confidence, 1),
            predicted_affected=affected,
            recommended_actions=actions,
        )

    def forecast_resources(self, disaster_type: str, severity: str, affected: int) -> list[ResourceForecast]:
        """Predict resource demands for next 24-72 hours."""
        multiplier = {"critical": 2.5, "high": 1.8, "medium": 1.2, "low": 0.8}.get(severity, 1.0)

        forecasts = [
            ResourceForecast("Medical teams", int(affected * 0.01), int(affected * 0.01 * multiplier), 24, 88.5, "Deploy additional paramedic units"),
            ResourceForecast("Shelters", int(affected * 0.005), int(affected * 0.005 * multiplier), 48, 82.3, "Pre-position emergency shelters in risk zones"),
            ResourceForecast("Food packages", int(affected * 0.8), int(affected * 0.8 * multiplier), 72, 90.1, "Coordinate with local supply chains"),
            ResourceForecast("Water (liters)", int(affected * 3), int(affected * 3 * multiplier), 24, 91.7, "Activate mobile purification units"),
            ResourceForecast("Rescue vehicles", int(affected * 0.002), int(affected * 0.002 * multiplier), 12, 85.0, "Stage vehicles at nearest depot"),
        ]
        return forecasts

    def _get_recommendations(self, severity: str, disaster_type: str) -> list[str]:
        recs = {
            "critical": [
                "Immediate evacuation of affected zones",
                "Deploy all available emergency response teams",
                "Activate national disaster response protocol",
                "Set up field hospitals within 2-hour radius",
            ],
            "high": [
                "Issue public warnings and advisories",
                "Pre-position rescue teams at staging areas",
                "Coordinate with regional hospitals",
                "Open emergency shelters",
            ],
            "medium": [
                "Monitor situation closely with 30-min updates",
                "Alert local emergency services",
                "Prepare evacuation routes",
            ],
            "low": [
                "Continue standard monitoring protocols",
                "Update risk assessment in 6 hours",
            ],
        }
        return recs.get(severity, recs["low"])


# ========== GLOBAL INSTANCE ==========
prediction_engine = DisasterPredictionEngine()
