"""
Kafka streaming pipeline for DisasterIQ.
Handles producing & consuming real-time disaster events, alerts, and resource updates.
"""
import json
import logging
import asyncio
from typing import Any, Callable, Optional
from datetime import datetime, timezone

logger = logging.getLogger(__name__)

try:
    from aiokafka import AIOKafkaProducer, AIOKafkaConsumer
    KAFKA_AVAILABLE = True
except ImportError:
    KAFKA_AVAILABLE = False
    logger.warning("aiokafka not installed — Kafka streaming disabled")


# ========== TOPICS ==========
class Topics:
    DISASTER_EVENTS = "disaster.events"
    DISASTER_ALERTS = "disaster.alerts"
    RESOURCE_UPDATES = "resource.updates"
    PREDICTIONS = "ai.predictions"
    NOTIFICATIONS = "user.notifications"
    DLQ = "dlq.failed"  # Dead-letter queue


# ========== PRODUCER ==========
class KafkaEventProducer:
    """Async Kafka producer with JSON serialization and retry logic."""

    def __init__(self, bootstrap_servers: str = "localhost:9092"):
        self.bootstrap_servers = bootstrap_servers
        self._producer: Optional[Any] = None

    async def start(self):
        if not KAFKA_AVAILABLE:
            logger.warning("Kafka producer disabled — aiokafka not installed")
            return
        try:
            self._producer = AIOKafkaProducer(
                bootstrap_servers=self.bootstrap_servers,
                value_serializer=lambda v: json.dumps(v, default=str).encode("utf-8"),
                key_serializer=lambda k: k.encode("utf-8") if k else None,
                acks="all",
                retries=3,
                retry_backoff_ms=500,
            )
            await self._producer.start()
            logger.info("Kafka producer started — %s", self.bootstrap_servers)
        except Exception as e:
            logger.warning("Kafka producer failed to start: %s", e)
            self._producer = None

    async def stop(self):
        if self._producer:
            await self._producer.stop()

    async def send_event(self, topic: str, key: str, value: dict):
        if not self._producer:
            logger.debug("Kafka producer not available, skipping event")
            return
        try:
            value["timestamp"] = datetime.now(timezone.utc).isoformat()
            await self._producer.send_and_wait(topic, key=key, value=value)
            logger.info("Event sent → %s [%s]", topic, key)
        except Exception as e:
            logger.error("Failed to send event to %s: %s", topic, e)

    # ---- Convenience methods ----
    async def disaster_created(self, disaster_id: str, data: dict):
        await self.send_event(Topics.DISASTER_EVENTS, disaster_id, {
            "event": "disaster.created", "disaster_id": disaster_id, **data
        })

    async def disaster_updated(self, disaster_id: str, data: dict):
        await self.send_event(Topics.DISASTER_EVENTS, disaster_id, {
            "event": "disaster.updated", "disaster_id": disaster_id, **data
        })

    async def alert_fired(self, alert_id: str, data: dict):
        await self.send_event(Topics.DISASTER_ALERTS, alert_id, {
            "event": "alert.fired", "alert_id": alert_id, **data
        })

    async def resource_deployed(self, resource_id: str, data: dict):
        await self.send_event(Topics.RESOURCE_UPDATES, resource_id, {
            "event": "resource.deployed", "resource_id": resource_id, **data
        })

    async def prediction_generated(self, prediction_id: str, data: dict):
        await self.send_event(Topics.PREDICTIONS, prediction_id, {
            "event": "prediction.generated", "prediction_id": prediction_id, **data
        })


# ========== CONSUMER ==========
class KafkaEventConsumer:
    """Async Kafka consumer with handler dispatch and DLQ support."""

    def __init__(self, bootstrap_servers: str = "localhost:9092", group_id: str = "disasteriq"):
        self.bootstrap_servers = bootstrap_servers
        self.group_id = group_id
        self._consumer: Optional[Any] = None
        self._handlers: dict[str, list[Callable]] = {}
        self._running = False
        self._dlq_producer: Optional[KafkaEventProducer] = None

    def on(self, topic: str, handler: Callable):
        """Register a handler for a topic."""
        self._handlers.setdefault(topic, []).append(handler)

    async def start(self, topics: list[str]):
        if not KAFKA_AVAILABLE:
            logger.warning("Kafka consumer disabled — aiokafka not installed")
            return
        try:
            self._consumer = AIOKafkaConsumer(
                *topics,
                bootstrap_servers=self.bootstrap_servers,
                group_id=self.group_id,
                value_deserializer=lambda m: json.loads(m.decode("utf-8")),
                auto_offset_reset="latest",
                enable_auto_commit=True,
            )
            self._dlq_producer = KafkaEventProducer(self.bootstrap_servers)
            await self._dlq_producer.start()
            await self._consumer.start()
            self._running = True
            logger.info("Kafka consumer started — topics: %s", topics)
            asyncio.create_task(self._consume_loop())
        except Exception as e:
            logger.warning("Kafka consumer failed: %s", e)

    async def _consume_loop(self):
        if not self._consumer:
            return
        try:
            async for msg in self._consumer:
                handlers = self._handlers.get(msg.topic, [])
                for handler in handlers:
                    try:
                        await handler(msg.value)
                    except Exception as e:
                        logger.error("Handler error on %s: %s", msg.topic, e)
                        # Send to DLQ
                        if self._dlq_producer:
                            await self._dlq_producer.send_event(
                                Topics.DLQ,
                                msg.topic,
                                {"original_topic": msg.topic, "payload": msg.value, "error": str(e)},
                            )
        except Exception as e:
            logger.error("Consumer loop error: %s", e)

    async def stop(self):
        self._running = False
        if self._consumer:
            await self._consumer.stop()
        if self._dlq_producer:
            await self._dlq_producer.stop()


# ========== EVENT HANDLERS ==========
async def handle_disaster_event(event: dict):
    """Process incoming disaster events — analytics, notifications, etc."""
    logger.info("Processing disaster event: %s", event.get("event"))
    # TODO: Update analytics aggregates
    # TODO: Trigger notification service


async def handle_alert(event: dict):
    """Process alerts — push to WebSocket clients."""
    logger.info("Processing alert: %s", event.get("event"))
    # TODO: Push to WebSocket connection manager


async def handle_resource_update(event: dict):
    """Process resource deployment updates."""
    logger.info("Processing resource update: %s", event.get("event"))
    # TODO: Update resource tracking dashboard


# ========== GLOBAL INSTANCES ==========
producer = KafkaEventProducer()
consumer = KafkaEventConsumer()
