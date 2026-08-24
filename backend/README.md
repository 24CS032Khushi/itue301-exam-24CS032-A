# QuickBite Backend API 🍕

Node.js + Express + Mongoose backend for QuickBite Food Ordering System.

## Getting Started
```bash
npm install
npm run seed     # Populate database with sample restaurants and customers
npm start        # Starts server on http://localhost:5000
```

## API Endpoints
- `POST /api/v1/auth/login` (Public)
- `GET /api/v1/restaurants` (Public)
- `POST /api/v1/orders` (Protected)
- `GET /api/v1/orders` (Protected)
- `PATCH /api/v1/orders/:id/status` (Protected)

## Environment Variables
Configured in `.env`:
- `PORT`: Server port (default: 5000)
- `MONGO_URI`: MongoDB connection string
