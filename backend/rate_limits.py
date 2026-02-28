from functools import wraps
from flask import jsonify
from flask_limiter import Limiter
from redis_config import redis_config
import time

class RateLimitConfig:
    """Custom rate limiting configuration with different tiers"""
    
    # Rate limit tiers for different endpoints
    RATE_LIMITS = {
        # Authentication endpoints (strict limits)
        'auth': {
            'register': '5 per minute',
            'login': '10 per minute',
            'logout': '10 per minute'
        },
        
        # Data retrieval endpoints (lenient limits)
        'read': {
            'products': '100 per minute',
            'user_data': '30 per minute',
            'admin_data': '30 per minute'
        },
        
        # Content creation endpoints (moderate limits)
        'create': {
            'comments': '10 per minute',
            'rating': '5 per minute',
            'orders': '20 per minute',
            'products': '10 per minute'
        },
        
        # Admin endpoints (strict limits)
        'admin': {
            'register': '3 per minute',
            'login': '5 per minute'
        }
    }
    
    @staticmethod
    def get_rate_limit(category, endpoint):
        """Get rate limit for a specific category and endpoint"""
        return RateLimitConfig.RATE_LIMITS.get(category, {}).get(endpoint, "50 per hour")

def rate_limit(category, endpoint=None):
    """Custom rate limiting decorator with fallback"""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # Get the appropriate rate limit
            limit = RateLimitConfig.get_rate_limit(category, endpoint) if endpoint else RateLimitConfig.get_rate_limit(category, 'default')
            
            # Apply rate limiting if Redis is available
            if redis_config.is_connected():
                from flask_limiter.util import get_remote_address
                limiter = Limiter(
                    key_func=get_remote_address,
                    storage_uri=redis_config.redis_url,
                    default_limits=[limit]
                )
                return limiter.limit(limit)(f)(*args, **kwargs)
            else:
                # If Redis is not available, just proceed with basic rate limiting
                return f(*args, **kwargs)
        return decorated_function
    return decorator

def create_rate_limiter(app):
    """Create and configure rate limiter for the Flask app"""
    if redis_config.is_connected():
        limiter = Limiter(
            app=app,
            key_func=lambda: 'global',  # Global key for overall limits
            storage_uri=redis_config.redis_url,
            default_limits=["1000 per hour", "100 per minute"],
            auto_check_updates=False
        )
        print("✅ Redis rate limiting initialized")
    else:
        limiter = Limiter(
            app=app,
            key_func=lambda: 'global',
            default_limits=["1000 per hour", "100 per minute"],
            auto_check_updates=False
        )
        print("⚠️  Memory-based rate limiting initialized")
    
    return limiter

# Rate limiting middleware for API endpoints
class RateLimitMiddleware:
    def __init__(self, app):
        self.app = app
        self.request_counts = {}
        self.window_size = 60  # 1 minute window
        
    def check_rate_limit(self, key, limit):
        """Check if the rate limit is exceeded"""
        current_time = time.time()
        window_start = current_time - self.window_size
        
        if key not in self.request_counts:
            self.request_counts[key] = []
        
        # Remove old requests outside the window
        self.request_counts[key] = [
            req_time for req_time in self.request_counts[key] 
            if req_time > window_start
        ]
        
        # Check if limit is exceeded
        if len(self.request_counts[key]) >= limit:
            return False
        
        # Add current request
        self.request_counts[key].append(current_time)
        return True
    
    def get_client_ip(self):
        """Get client IP address"""
        from flask import request
        return request.environ.get('HTTP_X_FORWARDED_FOR', request.environ.get('REMOTE_ADDR', 'unknown'))
    
    def is_rate_limited(self, limit=100):
        """Check if the current request is rate limited"""
        client_ip = self.get_client_ip()
        return not self.check_rate_limit(f"global:{client_ip}", limit)
