from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from config.database import get_db
from models.models import Disaster
from schemas.schemas import DisasterCreate, DisasterResponse
from typing import Optional

router = APIRouter(prefix="/disasters", tags=["Disasters"])


@router.get("/", response_model=list[DisasterResponse])
async def get_disasters(
    status: Optional[str] = None,
    severity: Optional[str] = None,
    limit: int = 50,
    offset: int = 0,
    db: AsyncSession = Depends(get_db),
):
    query = select(Disaster)
    if status:
        query = query.where(Disaster.status == status)
    if severity:
        query = query.where(Disaster.severity == severity)
    query = query.order_by(Disaster.created_at.desc()).offset(offset).limit(limit)
    result = await db.execute(query)
    return result.scalars().all()


@router.get("/{disaster_id}", response_model=DisasterResponse)
async def get_disaster(disaster_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Disaster).where(Disaster.id == disaster_id))
    disaster = result.scalar_one_or_none()
    if not disaster:
        raise HTTPException(status_code=404, detail="Disaster not found")
    return disaster


@router.post("/", response_model=DisasterResponse, status_code=201)
async def create_disaster(data: DisasterCreate, db: AsyncSession = Depends(get_db)):
    disaster = Disaster(**data.model_dump())
    db.add(disaster)
    await db.commit()
    await db.refresh(disaster)
    return disaster
