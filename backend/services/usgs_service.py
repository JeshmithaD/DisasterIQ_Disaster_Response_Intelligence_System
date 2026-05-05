import asyncio
import httpx
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from models.models import Disaster, DisasterType, SeverityLevel, DisasterStatus
from config.database import async_session
from services.kafka_service import producer

logger = logging.getLogger(__name__)

USGS_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson"

def determine_severity(mag: float) -> SeverityLevel:
    if mag >= 6.0:
        return SeverityLevel.critical
    elif mag >= 5.0:
        return SeverityLevel.high
    elif mag >= 3.5:
        return SeverityLevel.medium
    return SeverityLevel.low

async def fetch_usgs_earthquakes():
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(USGS_URL, timeout=10.0)
            response.raise_for_status()
            data = response.json()
            features = data.get("features", [])
            
            async with async_session() as session:
                for feature in features:
                    props = feature.get("properties", {})
                    geom = feature.get("geometry", {})
                    if not props or not geom:
                        continue
                        
                    event_id = feature.get("id")
                    mag = props.get("mag")
                    if mag is None:
                        continue
                        
                    # Some cleaning
                    coords = geom.get("coordinates", [0, 0])
                    longitude = coords[0]
                    latitude = coords[1]
                    title = props.get("title", f"Earthquake near {props.get('place')}")
                    
                    # Check if exists
                    result = await session.execute(select(Disaster).where(Disaster.id == event_id))
                    existing = result.scalar_one_or_none()
                    
                    severity = determine_severity(mag)
                    
                    if not existing:
                        disaster = Disaster(
                            id=event_id,
                            type=DisasterType.earthquake,
                            severity=severity,
                            latitude=latitude,
                            longitude=longitude,
                            location_name=props.get("place", "Unknown Location"),
                            description=f"Magnitude {mag} Earthquake. {title}",
                            status=DisasterStatus.active,
                        )
                        session.add(disaster)
                        await session.commit()
                        logger.info(f"Ingested new live earthquake: {event_id} (Mag: {mag})")
                        
                        # Push to Kafka
                        await producer.disaster_created(event_id, {
                            "type": "earthquake",
                            "severity": severity.value,
                            "latitude": latitude,
                            "longitude": longitude,
                            "location_name": disaster.location_name
                        })
        except Exception as e:
            logger.error(f"Error fetching USGS data: {e}")

async def start_usgs_polling(interval_seconds: int = 60):
    logger.info(f"Starting USGS earthquake live polling every {interval_seconds}s")
    while True:
        await fetch_usgs_earthquakes()
        await asyncio.sleep(interval_seconds)
