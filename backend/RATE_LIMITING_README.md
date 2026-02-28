# Redis-Driven Rate Limiting Implementation

## Overview
This implementation provides Redis-driven rate limiting for the Urban Petals flower shop API, protecting against abuse while ensuring legitimate users have good access.

## Features

### 🔒 **Rate Limiting Tiers**
- **Authentication Endpoints**: Strict limits (5-10 requests/minute)
- **Data Retrieval**: Lenient limits (30-100 requests/minute)  
- **Content Creation**: Moderate limits (5-20 requests/minute)
- **Admin Operations**: Strict limits (3-5 requests/minute)

### 🛡️ **Security Features**
- **IP-based tracking**: Limits by client IP address
- **Redis storage**: Persistent rate limit storage across server restarts
- **Fallback mechanism**: Memory-based limiting if Redis is unavailable
- **Custom limits**: Different limits per endpoint type

### 📊 **Monitoring**
- **Connection status**: Redis health monitoring
- **Rate limit status**: Real-time limit checking
- **Error handling**: Graceful degradation when Redis fails

## Installation

### 1. Install Dependencies
```bash
pip install redis Flask-Limiter
```

### 2. Start Redis Server
```bash
# On Windows (if using WSL or Docker)
redis-server

# Or using Docker
docker run -d -p 6379:6379 redis:latest
```

### 3. Update Requirements
```bash
pip install -r requirements.txt
```

## Configuration

### Redis Configuration
The Redis connection is configured in `redis_config.py`:

```python
# Environment variables (optional)
REDIS_URL=redis://localhost:6379
```

### Rate Limit Configuration
Rate limits are defined in `rate_limits.py`:

```python
RATE_LIMITS = {
    'auth': {
        'register': '5 per minute',
        'login': '10 per minute',
        'logout': '10 per minute'
    },
    'read': {
        'products': '100 per minute',
        'user_data': '30 per minute'
    },
    'create': {
        'comments': '10 per minute',
        'rating': '5 per minute',
        'orders': '20 per minute'
    }
}
```

## API Endpoints with Rate Limiting

### Authentication Endpoints
- **POST /userRegister**: 5 requests/minute
- **POST /userLogin**: 10 requests/minute
- **POST /adminRegister**: 3 requests/minute
- **POST /adminLogin**: 5 requests/minute

### Data Retrieval Endpoints
- **GET /getAllProducts**: 100 requests/minute
- **POST /getUserData**: 30 requests/minute
- **POST /getAdminData**: 30 requests/minute

### Content Creation Endpoints
- **POST /addComments**: 10 requests/minute
- **POST /addRating**: 5 requests/minute
- **PUT /userOrders**: 20 requests/minute
- **POST /addProduct**: 10 requests/minute

### Other Endpoints
- **POST /logoutUser**: 10 requests/minute
- **POST /cancelOrder**: 20 requests/minute

## Response Headers

When rate limits are applied, the following headers are included:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## Error Responses

### Rate Limit Exceeded (429)
```json
{
  "error": "Rate limit exceeded",
  "message": "Too many requests. Please try again later.",
  "retry_after": 60
}
```

### Redis Connection Failed
```json
{
  "error": "Service temporarily unavailable",
  "message": "Rate limiting service is temporarily unavailable."
}
```

## Monitoring and Debugging

### Check Redis Status
```python
from redis_config import redis_config

if redis_config.is_connected():
    print("Redis is connected")
else:
    print("Redis is not connected")
```

### Monitor Rate Limits
```python
# Check current rate limit status
from rate_limits import RateLimitMiddleware

middleware = RateLimitMiddleware(app)
is_limited = middleware.is_rate_limited(limit=100)
```

## Security Considerations

### 1. IP-Based Limiting
- Limits are applied per IP address
- Shared IPs (corporate networks) may hit limits faster
- Consider user-based limiting for production

### 2. Redis Security
- Redis should be secured with authentication
- Use TLS for Redis connections in production
- Regularly update Redis to latest version

### 3. Rate Limit Bypass Prevention
- Multiple endpoints have different limits
- Global limits prevent abuse across all endpoints
- Consider CAPTCHA for sensitive operations

## Performance Impact

### Redis Storage
- **Memory Usage**: ~1MB per 100,000 rate limit entries
- **CPU Usage**: Minimal overhead for Redis operations
- **Latency**: ~1-2ms per request for Redis lookup

### Fallback Mode
- **Memory Storage**: Uses Python dictionaries when Redis unavailable
- **Persistence**: Limits reset on server restart
- **Performance**: Slightly faster than Redis but less reliable

## Testing

### Unit Tests
```python
def test_rate_limiting():
    # Test rate limiting functionality
    # Test Redis connection
    # Test rate limit enforcement
    # Test fallback behavior
```

### Load Testing
```bash
# Use tools like Apache Bench or wrk
ab -n 1000 -c 10 http://localhost:5000/getAllProducts
wrk -t12 -c400 -d30s http://localhost:5000/getAllProducts
```

## Troubleshooting

### Common Issues

1. **Redis Connection Failed**
   - Check if Redis server is running
   - Verify Redis URL configuration
   - Check network connectivity

2. **Rate Limits Not Working**
   - Verify Redis connection status
   - Check decorator application
   - Review limit configurations

3. **Performance Issues**
   - Monitor Redis memory usage
   - Check Redis server performance
   - Consider Redis clustering for high traffic

### Redis Commands
```bash
# Check Redis status
redis-cli ping

# Monitor Redis memory
redis-cli info memory

# Check rate limit keys
redis-cli keys "flask-limiter:*"

# Clear rate limit data
redis-cli flushdb
```

## Production Deployment

### Docker Compose
```yaml
version: '3.8'
services:
  app:
    build: .
    depends_on:
      - redis
    environment:
      - REDIS_URL=redis://redis:6379
  
  redis:
    image: redis:latest
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
```

### Environment Variables
```bash
export REDIS_URL=redis://localhost:6379
export FLASK_ENV=production
export SECRET_KEY=your-production-secret-key
```

## Future Enhancements

1. **User-Based Rate Limiting**: Limit per user ID instead of IP
2. **Dynamic Rate Limits**: Adjust limits based on user tier
3. **Distributed Rate Limiting**: Multiple Redis instances
4. **Rate Limit Analytics**: Dashboard for monitoring usage
5. **Adaptive Rate Limiting**: Machine learning-based limit adjustment

## Support

For issues or questions about the rate limiting implementation:
1. Check Redis server status
2. Review application logs
3. Verify configuration settings
4. Test with different load scenarios
