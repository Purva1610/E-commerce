# Flower E-commerce Frontend

A beautiful React.js frontend for a flower e-commerce store, built with modern technologies and best practices.

## Features

### User Features
- 🌸 Beautiful flower product catalog
- 🔐 User authentication (Login/Register)
- 🛒 Shopping cart functionality
- ⭐ Product ratings and reviews
- 🔍 Product search and filtering
- 📱 Responsive design

### Admin Features
- 📊 Dashboard with statistics
- ➕ Add new products
- 📝 Product management
- 📈 Sales analytics

## Tech Stack

- **Frontend**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: React Context API

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm start
```

The app will be available at `http://localhost:3000`

## Build for Production

Create a production build:
```bash
npm run build
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── ProductCard.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── CartContext.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── ProductDetail.js
│   │   ├── Cart.js
│   │   └── AdminDashboard.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## API Integration

The frontend is configured to connect to the backend running on `http://localhost:5000`. Make sure your Flask backend is running before starting the frontend.

## Environment Variables

Create a `.env` file in the root directory for environment-specific configurations:

```
REACT_APP_API_URL=http://localhost:5000
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Features in Detail

### Authentication
- User registration and login
- Admin authentication
- JWT token management
- Protected routes

### Shopping Cart
- Add/remove products
- Quantity management
- Local storage persistence
- Cart summary with pricing

### Product Management
- Product listing with filtering
- Detailed product views
- Customer reviews and ratings
- Admin product CRUD operations

### Responsive Design
- Mobile-first approach
- Tailwind CSS utilities
- Smooth animations and transitions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
