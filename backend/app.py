from flask_jwt_extended import JWTManager, create_access_token
import bcrypt
import datetime
import re
from flask_cors import CORS
from flask import Flask, request, jsonify, session
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from redis import Redis
from bson.objectid import ObjectId 
from redis_config import redis_config

app = Flask(__name__)
jwt = JWTManager(app)
CORS(app, resources={r"/*": {"origins": "*"}})

# Configuration
app.config["SECRET_KEY"] = "your_secret_key"  # Replace with a strong secret key

# Redis configuration for rate limiting
redis_client = redis_config.get_client()

# Rate limiter configuration with fallback
if redis_config.is_connected():
    limiter = Limiter(
        app=app,
        key_func=get_remote_address,
        storage_uri=redis_config.redis_url,
        default_limits=["200 per day", "50 per hour"]
    )
    print("✅ Redis rate limiting enabled")
else:
    # Fallback to memory storage if Redis is not available
    limiter = Limiter(
        app=app,
        key_func=get_remote_address,
        default_limits=["200 per day", "50 per hour"]
    )
    print("⚠️  Using memory-based rate limiting (Redis unavailable)")

# In-memory databases
users_db = {}
products_db = {}
admins_db = {}


def validate_indian_phone(phone):
    """Validate Indian phone number format"""
    # Remove any non-digit characters
    phone_clean = re.sub(r'\D', '', phone)
    
    # Check if it's a valid Indian mobile number (10 digits starting with 6-9)
    if len(phone_clean) == 10 and re.match(r'^[6-9]\d{9}$', phone_clean):
        return True, phone_clean
    
    # Check if it's a valid Indian number with country code (+91)
    if len(phone_clean) == 12 and phone_clean.startswith('91') and re.match(r'^91[6-9]\d{9}$', phone_clean):
        return True, phone_clean[2:]  # Return without country code
    
    return False, phone_clean

def reset_databases():
    global users_db, products_db, admins_db
    users_db = {}
    products_db = {}
    admins_db = {}

# Call the reset function when the app starts
reset_databases()

# Add some sample products
def add_sample_products():
    sample_products = [
        {
            '_id': str(ObjectId()),
            'productName': 'Red Rose',
            'productPrice': 2499,
            'productUrl': 'redrose.jpg',
            'productCategory': 'Roses',
            'comments': [],
            'rating': 4.5,
            'dateAdded': '2024-01-15'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Pink Tulip',
            'productPrice': 1999,
            'productUrl': 'pinktulip.jpg',
            'productCategory': 'Tulips',
            'comments': [],
            'rating': 4.2,
            'dateAdded': '2024-02-20'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'White Lily',
            'productPrice': 2899,
            'productUrl': 'lily.jpg',
            'productCategory': 'Lilies',
            'comments': [],
            'rating': 4.8,
            'dateAdded': '2024-01-10'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Sunflower',
            'productPrice': 1599,
            'productUrl': 'sunflower.jpg',
            'productCategory': 'Sunflowers',
            'comments': [],
            'rating': 4.6,
            'dateAdded': '2024-03-05'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Orchid',
            'productUrl': 'orchids.jpg',
            'productPrice': 3799,
            'productCategory': 'Orchids',
            'comments': [],
            'rating': 4.9,
            'dateAdded': '2024-03-01'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Mixed Bouquet',
            'productPrice': 3299,
            'productUrl': 'mixedbouqute.jpg',
            'productCategory': 'Mixed Bouquets',
            'comments': [],
            'rating': 4.3,
            'dateAdded': '2024-02-15'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Pink Rose',
            'productPrice': 2299,
            'productUrl': 'pinkrose.jpg',
            'productCategory': 'Roses',
            'comments': [],
            'rating': 4.4,
            'dateAdded': '2024-01-25'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Yellow Rose',
            'productPrice': 2199,
            'productUrl': 'yellowrose.jpg',
            'productCategory': 'Roses',
            'comments': [],
            'rating': 4.7,
            'dateAdded': '2024-02-10'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Red Tulip',
            'productPrice': 1899,
            'productUrl': 'redtulip.jpg',
            'productCategory': 'Tulips',
            'comments': [],
            'rating': 4.1,
            'dateAdded': '2024-03-10'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Lavender Tulip',
            'productPrice': 2099,
            'productUrl': 'lavendertulip.jpg',
            'productCategory': 'Tulips',
            'comments': [],
            'rating': 4.6,
            'dateAdded': '2024-02-25'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Yellow Tulip',
            'productPrice': 1799,
            'productUrl': 'yellowtulip.jpg',
            'productCategory': 'Tulips',
            'comments': [],
            'rating': 4.3,
            'dateAdded': '2024-01-20'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Red Flower',
            'productPrice': 2799,
            'productUrl': 'redflower.jpg',
            'productCategory': 'Mixed Bouquets',
            'comments': [],
            'rating': 4.5,
            'dateAdded': '2024-03-15'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'White Rose',
            'productPrice': 2399,
            'productUrl': 'whiterose.jpg',
            'productCategory': 'Roses',
            'comments': [],
            'rating': 4.6,
            'dateAdded': '2024-02-05'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Rose Bouquet',
            'productUrl': 'bouqute.jpg',
            'productPrice': 2999,
            'productCategory': 'Roses',
            'comments': [],
            'rating': 4.7,
            'dateAdded': '2024-03-20'
        },
        {
            '_id': str(ObjectId()),
            'productName': 'Simple Tulip',
            'productUrl': 'tulip.jpg',
            'productPrice': 1699,
            'productCategory': 'Tulips',
            'comments': [],
            'rating': 4.0,
            'dateAdded': '2024-01-05'
        }
    ]
    
    for product in sample_products:
        products_db[product['_id']] = product

# Add sample products when the app starts
add_sample_products()

# Root route
@app.route("/", methods=['GET'])
def index():
    return jsonify({
        "message": "Urban Petals Backend API",
        "version": "1.0.0",
        "endpoints": {
            "products": {
                "GET": "/getAllProducts",
                "POST": "/addComments",
                "POST": "/addRating"
            },
            "users": {
                "POST": "/userRegister",
                "POST": "/userLogin",
                "POST": "/getUserData",
                "PUT": "/addtoCart",
                "PUT": "/removefromCart",
                "PUT": "/userOrders",
                "PUT": "/deleteOrder",
                "POST": "/logoutUser"
            },
            "admins": {
                "POST": "/adminRegister",
                "POST": "/adminLogin",
                "POST": "/getAdminData",
                "POST": "/addProduct"
            }
        }
    }), 200

# User API
@app.route("/userRegister", methods=['POST'])
@limiter.limit("5 per minute")
def userRegister():
    data = request.json
    email = data.get('email')
    username = data.get('username')
    phone = data.get('phone')
    password = data.get('password')
    cpassword = data.get('cpassword')

    if not all([email, username, phone, password, cpassword]):
        return jsonify(message='Missing fields'), 400

    # Validate Indian phone number
    is_valid_phone, clean_phone = validate_indian_phone(phone)
    if not is_valid_phone:
        return jsonify(message='Please enter a valid Indian mobile number (10 digits starting with 6-9)'), 401
    
    if email in users_db:
        return jsonify(message='Email already exists'), 401
    if any(user['username'] == username for user in users_db.values()):
        return jsonify(message='Username already exists'), 401
    if any(user['phone'] == clean_phone for user in users_db.values()):
        return jsonify(message='Phone Number already exists'), 401

    if password != cpassword:
        return jsonify(message='Password Not Matching!'), 401

    hashpw = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    access_token = create_access_token(identity=email)
    users_db[email] = {
        'email': email,
        'password': hashpw,
        'username': username,
        'phone': clean_phone,
        'address': {
            'street': '',
            'city': '',
            'state': '',
            'pincode': '',
            'country': 'India'
        },
        'tokens': [{'token': str(access_token)}],
        'cartProducts': [],
        'orders': []
    }

    session['email'] = email
    return jsonify(token=str(access_token)), 201

@app.route("/userLogin", methods=['POST'])
@limiter.limit("10 per minute")
def userLogin():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if not all([email, password]):
        return jsonify(message='Missing fields'), 400

    user = users_db.get(email)

    if user and bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
        access_token = create_access_token(identity=email)
        user['tokens'].append({'token': str(access_token)})
        return jsonify(token=str(access_token)), 201

    return jsonify(message='Invalid Username/Password'), 401

@app.route("/getUserData", methods=['POST'])
@limiter.limit("30 per minute")
def getUserData():
    auth_token = request.json.get('auth')
    if not auth_token:
        return jsonify(message='Missing authentication token'), 400

    for user in users_db.values():
        if any(token['token'] == auth_token for token in user['tokens']):
            user_data = user.copy()
            user_data.pop('password', None)  # Exclude password from response
            return jsonify(user_data), 201

    return jsonify(message='Invalid or expired token'), 401

@app.route("/addtoCart", methods=['PUT'])
def addtoCart():
    data = request.json
    uid = data.get('uid')
    newCartProd = data.get('product')

    if not all([uid, newCartProd]):
        return jsonify(message='Missing fields'), 400

    user = users_db.get(uid)
    if user and any(prod['pid'] == newCartProd['pid'] for prod in user['cartProducts']):
        return jsonify(message='Product Already Added!'), 401

    user['cartProducts'].append(newCartProd)
    return jsonify(message='Product Added Successfully!'), 201

@app.route("/removefromCart", methods=['PUT'])
def removefromCart():
    data = request.json
    uid = data.get('uid')
    cid = data.get('cid')

    if not all([uid, cid]):
        return jsonify(message='Missing fields'), 400

    user = users_db.get(uid)
    if user:
        user['cartProducts'] = [prod for prod in user['cartProducts'] if str(prod['_id']) != cid]
        return jsonify(message='Product Removed Successfully!'), 201

    return jsonify(message='Something went wrong!'), 401

@app.route("/deleteOrder", methods=['PUT'])
def deleteOrder():
    data = request.json
    uid = data.get('uid')
    oid = data.get('oid')

    if not all([uid, oid]):
        return jsonify(message='Missing fields'), 400

    user = users_db.get(uid)
    if user:
        user['orders'] = [order for order in user['orders'] if str(order['_id']) != oid]
        return jsonify(message='Order Cancelled Successfully!'), 201

    return jsonify(message='Something went wrong!'), 401

@app.route("/userOrders", methods=['PUT'])
@limiter.limit("20 per minute")
def userOrders():
    data = request.json
    uid = data.get('uid')
    newOrder = data.get('order')

    if not all([uid, newOrder]):
        return jsonify(message='Missing fields'), 400

    user = users_db.get(uid)
    if user and any(order['pid'] == newOrder['pid'] for order in user['orders']):
        return jsonify(message='Order already Placed'), 401

    user['orders'].append(newOrder)
    return jsonify(message='Order Placed Successfully!'), 201

@app.route("/logoutUser", methods=['POST'])
@limiter.limit("10 per minute")
def logoutUser():
    auth_token = request.json.get('auth')
    if not auth_token:
        return jsonify(message='Missing authentication token'), 400

    for user in users_db.values():
        if any(token['token'] == auth_token for token in user['tokens']):
            user['tokens'] = [token for token in user['tokens'] if token['token'] != auth_token]
            return jsonify(message='Logout Successfully!'), 201

    return jsonify(message='Invalid or expired token!'), 401



# Products API
@app.route("/getAllProducts", methods=['GET'])
@limiter.limit("100 per minute")
def getAllProducts():
    return jsonify(list(products_db.values())), 201

@app.route("/addComments", methods=['POST'])
@limiter.limit("10 per minute")
def addComments():
    data = request.json
    comment = data.get('comment')
    uid = data.get('uid')
    pid = data.get('pid')

    if not all([comment, uid, pid]):
        return jsonify(message='Missing fields'), 400

    date = datetime.datetime.now()

    # Simple sentiment analysis without TensorFlow (placeholder)
    # In a real implementation, you would use a proper sentiment analysis model
    positive_words = ['good', 'great', 'excellent', 'amazing', 'beautiful', 'love', 'perfect', 'wonderful']
    negative_words = ['bad', 'terrible', 'awful', 'hate', 'horrible', 'disappointing', 'poor']
    
    comment_lower = comment.lower()
    sentiment = 1  # Default to positive
    
    if any(word in comment_lower for word in negative_words):
        sentiment = 0
    elif any(word in comment_lower for word in positive_words):
        sentiment = 1

    product = products_db.get(pid)
    if product:
        product.setdefault('comments', []).append({
            '_id': str(ObjectId()),
            'uid': uid,
            'username': users_db[uid]['username'],
            'comment': comment,
            'sentiment': sentiment,
            'date': str(date)
        })
        return jsonify(message='Thanks for your Feedback!'), 201

    return jsonify(message='Product not found!'), 404

@app.route("/addRating", methods=['POST'])
@limiter.limit("5 per minute")
def addRating():
    data = request.json
    rating = data.get('rating')
    pid = data.get('pid')

    if not all([rating, pid]):
        return jsonify(message='Missing fields'), 400

    product = products_db.get(pid)
    if product:
        prev_rating = product.get('rating', 0)
        new_rating = round((prev_rating + rating) / 2, 1)
        product['rating'] = new_rating
        return jsonify(message='Thanks for Rating!'), 201

    return jsonify(message='Something went wrong!'), 401

# Admin API
@app.route("/adminRegister", methods=['POST'])
@limiter.limit("3 per minute")
def adminRegister():
    data = request.json
    email = data.get('email')
    companyName = data.get('companyName')
    phone = data.get('phone')
    password = data.get('password')
    cpassword = data.get('cpassword')

    if not all([email, companyName, phone, password, cpassword]):
        return jsonify(message='Missing fields'), 400

    if email in admins_db:
        return jsonify(message='Email already exists'), 401
    if any(admin['companyName'] == companyName for admin in admins_db.values()):
        return jsonify(message='Company Name already exists'), 401
    if any(admin['phone'] == phone for admin in admins_db.values()):
        return jsonify(message='Phone Number already exists'), 401

    if password != cpassword:
        return jsonify(message='Password Not Matching!'), 401

    hashpw = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    access_token = create_access_token(identity=email)
    admins_db[email] = {
        'email': email,
        'companyName': companyName,
        'phone': phone,
        'password': hashpw,
        'tokens': [{'token': str(access_token)}],
        'products': []
    }

    return jsonify(token=str(access_token)), 201

@app.route("/adminLogin", methods=['POST'])
@limiter.limit("5 per minute")
def adminLogin():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if not all([email, password]):
        return jsonify(message='Missing fields'), 400

    admin = admins_db.get(email)
    if admin and bcrypt.checkpw(password.encode('utf-8'), admin['password'].encode('utf-8')):
        access_token = create_access_token(identity=email)
        admin['tokens'].append({'token': str(access_token)})
        # security_response = requests.post(f"{SECURITY_SERVER_URL}/api/security/login", json={'email': email, 'password': password})
        return jsonify(token=str(access_token)), 201

    return jsonify(message='Invalid Username/Password'), 401

@app.route("/getAdminData", methods=['POST'])
@limiter.limit("30 per minute")
def getAdminData():
    auth_token = request.json.get('auth')
    if not auth_token:
        return jsonify(message='Missing authentication token'), 400

    for admin_id, admin in admins_db.items():
        if any(token['token'] == auth_token for token in admin['tokens']):
            admin_data = admin.copy()
            admin_data.pop('tokens', None)  # Exclude tokens from response
            return jsonify(admin_data), 200

    return jsonify(message='Invalid or expired token'), 401

@app.route("/addProduct", methods=['POST'])
@limiter.limit("10 per minute")
def addProduct():
    data = request.json
    adminId = data.get('adminId')
    productName = data.get('productName')
    productPrice = data.get('productPrice')
    productUrl = data.get('productUrl')
    productCategory = data.get('productCategory')

    if not all([adminId, productName, productPrice, productUrl, productCategory]):
        return jsonify(message='Missing fields'), 400

    admin = admins_db.get(adminId)
    if admin:
        product_id = str(ObjectId())
        new_product = {
            '_id': product_id,
            'productName': productName,
            'productPrice': productPrice,
            'productUrl': productUrl,
            'productCategory': productCategory,
            'comments': [],
            'rating': 0,
            'dateAdded': datetime.datetime.now().strftime('%Y-%m-%d')
        }
        products_db[product_id] = new_product
        admin['products'].append(new_product)
        return jsonify(message='Product Added Successfully!'), 201

    return jsonify(message='Admin not found!'), 401

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0')
