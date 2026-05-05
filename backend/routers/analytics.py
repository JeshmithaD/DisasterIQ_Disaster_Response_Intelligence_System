from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from config.database import get_db
from models.models import Disaster, Resource, Alert, Prediction, DisasterStatus
from schemas.schemas import OverviewResponse

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/overview", response_model=OverviewResponse)
async def get_overview(db: AsyncSession = Depends(get_db)):
    # Active disasters count
    result = await db.execute(
        select(func.count(Disaster.id)).where(Disaster.status == DisasterStatus.active)
    )
    active_disasters = result.scalar() or 0

    # Total resources
    result = await db.execute(select(func.sum(Resource.quantity)))
    total_resources = result.scalar() or 0

    # People affected
    result = await db.execute(select(func.sum(Disaster.affected_population)))
    people_affected = result.scalar() or 0

    # Predictions count
    result = await db.execute(select(func.count(Prediction.id)))
    ai_predictions = result.scalar() or 0

    return OverviewResponse(
        active_disasters=active_disasters,
        total_resources=total_resources,
        people_affected=people_affected,
        response_teams=156,  # Could be computed from resources
        ai_predictions=ai_predictions,
        avg_response_time=14.2,
    )
