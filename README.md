Urban Petals - E-Commerce Flower Shop
A modern, full-stack e-commerce platform built with React 18 and Flask. This application features a sleek UI, secure JWT authentication, and a containerized infrastructure for seamless deployment.
🚀 Quick Start
Clone & Enter:
bash
git clone https://github.com && cd E-commerce
Use code with caution.

Launch Services:
bash
docker-compose up -d
Use code with caution.

Explore:
Storefront: http://localhost:80
Backend API: http://localhost:5000
DB Admin: http://localhost:8081 (User: admin | Pass: admin123)
🛠️ Tech Stack
Frontend: React 18, Tailwind CSS, Axios, Context API
Backend: Flask, JWT-Extended, Flask-Limiter (Rate Limiting)
Database: MongoDB & Redis (Caching/Rate Limiting)
DevOps: Docker, Docker Compose, Nginx
✨ Key Features
Shopping Experience: Full product catalog, search filtering, and persistent shopping cart.
User Systems: Secure Login/Register, profile management, and order history.
Admin Dashboard: Specialized interface for adding products and managing inventory.
Security: Bcrypt password hashing, JWT-protected routes, and API rate limiting.
Engagement: Integrated product rating and comment system.
📂 Project Structure
text
├── backend/            # Flask API & Python Logic
├── frontend/           # React App & Tailwind Styles
├── docker-compose.yml  # Container Orchestration
├── mongo-init.js      # DB Initialization
└── README.md           # Documentation
Use code with caution.

📡 API Overview
Endpoint	Method	Action
/userLogin	POST	Authenticate User
/getAllProducts	GET	Fetch all flowers
/addtoCart	PUT	Update user cart
/addProduct	POST	Admin: Add new stock
/addRating	POST	Submit product review
🤝 Contributing
Fork the repo • 2. Create Feature Branch • 3. Commit Changes • 4. Open Pull Request
License: MIT | Built for flower enthusiasts everywhere!
