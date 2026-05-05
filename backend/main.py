from contextlib import asynccontextmanager
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from config.settings import get_settings
from config.database import init_db
from routers import auth, disasters, resources, analytics, predictions, ussd
from services.cache_service import cache
from services.kafka_service import (
    producer, consumer, Topics,
    handle_disaster_event, handle_alert, handle_resource_update,
)
from services.usgs_service import start_usgs_polling
import json
import logging
import asyncio

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # ---- Startup ----
    await init_db()
    logger.info("🚀 %s v%s starting...", settings.APP_NAME, settings.APP_VERSION)

    # Redis
    await cache.connect()

    # Kafka producer
    await producer.start()

    # Kafka consumer with handlers
    consumer.on(Topics.DISASTER_EVENTS, handle_disaster_event)
    consumer.on(Topics.DISASTER_ALERTS, handle_alert)
    consumer.on(Topics.RESOURCE_UPDATES, handle_resource_update)
    await consumer.start([Topics.DISASTER_EVENTS, Topics.DISASTER_ALERTS, Topics.RESOURCE_UPDATES])

    # Start USGS polling background task
    asyncio.create_task(start_usgs_polling(60))

    logger.info("✅ All services initialized")
    yield

    # ---- Shutdown ----
    await consumer.stop()
    await producer.stop()
    await cache.disconnect()
    logger.info("💤 Shutting down...")


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Routes
app.include_router(auth.router, prefix=settings.API_V1_PREFIX)
app.include_router(disasters.router, prefix=settings.API_V1_PREFIX)
app.include_router(resources.router, prefix=settings.API_V1_PREFIX)
app.include_router(analytics.router, prefix=settings.API_V1_PREFIX)
app.include_router(predictions.router, prefix=settings.API_V1_PREFIX)
app.include_router(ussd.router, prefix="/api/v1")


# Health check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "services": {
            "redis": cache._client is not None,
            "kafka_producer": producer._producer is not None,
        },
    }


# ========== WebSocket ==========
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass


manager = ConnectionManager()


@app.websocket("/ws/alerts")
async def websocket_alerts(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)
            await manager.broadcast(message)
    except WebSocketDisconnect:
        manager.disconnect(websocket)
