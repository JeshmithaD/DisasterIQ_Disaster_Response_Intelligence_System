"""
Redis caching service for DisasterIQ.
Provides cache-aside pattern for frequently accessed data.
"""
import json
import logging
from typing import Any, Optional
from datetime import timedelta

logger = logging.getLogger(__name__)

try:
    import redis.asyncio as aioredis
    REDIS_AVAILABLE = True
except ImportError:
    REDIS_AVAILABLE = False


class RedisCache:
    """Async Redis caching layer with JSON serialization."""

    def __init__(self, redis_url: str = "redis://localhost:6379/0"):
        self.redis_url = redis_url
        self._client: Optional[Any] = None

    async def connect(self):
        if not REDIS_AVAILABLE:
            logger.warning("redis package not installed — caching disabled")
            return
        try:
            self._client = aioredis.from_url(
                self.redis_url,
                encoding="utf-8",
                decode_responses=True,
            )
            await self._client.ping()
            logger.info("Redis connected at %s", self.redis_url)
        except Exception as e:
            logger.warning("Redis connection failed: %s — caching disabled", e)
            self._client = None

    async def disconnect(self):
        if self._client:
            await self._client.close()

    async def get(self, key: str) -> Optional[Any]:
        if not self._client:
            return None
        try:
            data = await self._client.get(key)
            return json.loads(data) if data else None
        except Exception:
            return None

    async def set(self, key: str, value: Any, ttl: int = 300):
        if not self._client:
            return
        try:
            await self._client.set(key, json.dumps(value, default=str), ex=ttl)
        except Exception as e:
            logger.warning("Redis set failed: %s", e)

    async def delete(self, key: str):
        if not self._client:
            return
        try:
            await self._client.delete(key)
        except Exception:
            pass

    async def invalidate_pattern(self, pattern: str):
        """Delete all keys matching a glob pattern."""
        if not self._client:
            return
        try:
            keys = []
            async for key in self._client.scan_iter(match=pattern):
                keys.append(key)
            if keys:
                await self._client.delete(*keys)
        except Exception as e:
            logger.warning("Redis invalidate failed: %s", e)


# ========== Cache keys ==========
class CacheKeys:
    DISASTERS_LIST = "disasters:list"
    DISASTER_DETAIL = "disaster:{id}"
    RESOURCES_LIST = "resources:list"
    ANALYTICS_OVERVIEW = "analytics:overview"
    PREDICTIONS_LIST = "predictions:list"
    ALERTS_LIST = "alerts:list"


# Global singleton
cache = RedisCache()
