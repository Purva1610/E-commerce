import redis
import os
from dotenv import load_dotenv

load_dotenv()

class RedisConfig:
    def __init__(self):
        self.redis_url = os.getenv('REDIS_URL', 'redis://localhost:6379')
        self.redis_client = None
        self.connect()

    def connect(self):
        try:
            self.redis_client = redis.from_url(
                self.redis_url,
                decode_responses=True,
                socket_connect_timeout=5,
                socket_timeout=5,
                retry_on_timeout=True
            )
            # Test connection
            self.redis_client.ping()
            print("✅ Redis connected successfully")
        except redis.ConnectionError as e:
            print(f"❌ Redis connection failed: {e}")
            print("⚠️  Rate limiting will be disabled")
            self.redis_client = None
        except Exception as e:
            print(f"❌ Redis error: {e}")
            self.redis_client = None

    def get_client(self):
        return self.redis_client

    def is_connected(self):
        if not self.redis_client:
            return False
        try:
            self.redis_client.ping()
            return True
        except:
            return False

# Global Redis instance
redis_config = RedisConfig()
