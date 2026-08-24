# QuickBite Food Ordering System 🍔

**ITUE301: Advanced Web Development Frameworks — Practical Examination**  
**Student Name:** Khushi Ka.Patel  
**Roll No / Batch:** 24CS032 / Set A  
**Institute:** Chandubhai S. Patel Institute of Technology (CSPIT), CHARUSAT  
**Date:** 24 / 08 / 2026  

---

## 📌 Project Overview
**QuickBite** is a full-stack food ordering platform designed for customers to browse multi-cuisine restaurants with live availability, place customizable orders with instant preview, and provide restaurant managers and administrators with order status oversight.

---

## 🎯 Task-by-Task Implementation Summary (20 / 20 Marks)

### Task 1: React Component Architecture (4 Marks)
- **Reusable Components** (`frontend/src/components/`):
  - `RestaurantCard.jsx`: Accepts exact props: `name`, `cuisine`, `rating`, `isOpen`. Renders all 4 values with conditional status badge: `{isOpen ? "Open Now" : "Closed"}` and CSS classes (`status-open` / `status-closed`).
  - `Navbar.jsx`: Navigation bar using React Router `Link`/`NavLink` without full-page reloads.
  - `ProtectedRoute.jsx`: Route guard checking authentication token.
- **Pages** (`frontend/src/pages/`):
  - `HomePage.jsx`, `RestaurantsPage.jsx`, `OrderPage.jsx`, `AdminPanel.jsx`.

### Task 2: React Routing and State Management (4 Marks)
- **Routes Configured** (`frontend/src/App.jsx`):
  - `/` &rarr; `HomePage`
  - `/restaurants` &rarr; `RestaurantsPage`
  - `/order` &rarr; `OrderPage` (**Protected Route**)
  - `/admin` &rarr; `AdminPanel` (**Lazy-Loaded via `React.lazy` + `Suspense`**)
- **State Management**:
  - `AuthContext.jsx`: Global authentication context storing `{ customer, token }` with `useAuth()`.
  - `ProtectedRoute.jsx`: Redirects unauthenticated users to `/` using `<Navigate to="/" replace />`.
  - `OrderPage.jsx`: Uses `useState` for `selectedRestaurant`, `itemName`, `quantity`, `address` with live dynamic **Order Preview**.

### Task 3: Express REST API + Middleware (4 Marks)
- **5 Mandatory Endpoints**:
  1. `POST /api/v1/auth/login` — Public login issuing token and customer object.
  2. `GET /api/v1/restaurants` — Public route returning all restaurants (`Restaurant.find()`).
  3. `POST /api/v1/orders` — Protected route creating new order (HTTP 201).
  4. `GET /api/v1/orders` — Protected route with `.populate('customerId', 'name email')` and `.populate('restaurantId', 'name cuisine')`.
  5. `PATCH /api/v1/orders/:id/status` — Protected route updating order status.
- **Custom Middlewares**:
  - `requestLogger.js`: Global middleware logging `[METHOD] [PATH] [TIMESTAMP]`.
  - `authGuard.js`: Validates `Authorization: Bearer <token>` (returns HTTP 401 if missing/invalid).
  - `errorHandler.js`: Global error handler returning structured JSON with appropriate status codes without exposing raw stack traces.

### Task 4: REST API Consumption in React (4 Marks)
- `RestaurantsPage.jsx` fetches live restaurant data from `GET /api/v1/restaurants` inside `useEffect()`.
- Manages `restaurants`, `loading`, and `error` states.
- Client-side search input filters already-fetched restaurants by `name` or `cuisine` in memory without triggering additional API calls.
- Renders results using reusable `RestaurantCard` components.

### Task 5: MongoDB + Mongoose Schema Design and Validation (4 Marks)
- **Mongoose Models** (`backend/models/`):
  - `Customer.js`: `name` (required), `email` (required, unique), `phone` (String), `address` (String).
  - `Restaurant.js`: `name` (required), `cuisine` (required), `rating` (Number, 0-5), `isOpen` (Boolean, default: true).
  - `Order.js`: `customerId` (ref: "Customer"), `restaurantId` (ref: "Restaurant"), `items` (required array), `totalAmount` (min: 0), `status` (enum: `['pending', 'preparing', 'out-for-delivery', 'delivered', 'cancelled']`, default: `'pending'`).
- Environment variable connection via `process.env.MONGO_URI` in `.env` (with `.env.example` committed).
- Database seeder (`seed.js`) populates 6 restaurants and customer **Khushi Ka.Patel**.

---

## 🛠️ Technology Stack
- **Frontend**: React 19, React Router v7, Vite, Vanilla CSS
- **Backend**: Node.js, Express.js 5, Mongoose 9, CORS, dotenv
- **Database**: MongoDB Atlas / Local MongoDB

---

## 📂 Project Structure
```
QuickBite/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Reusable navigation with Link/NavLink & auth toggle
│   │   │   ├── RestaurantCard.jsx  # Reusable card with open/closed status badge
│   │   │   └── ProtectedRoute.jsx  # Route guard redirecting to / with <Navigate />
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx        # Landing hero and features
│   │   │   ├── RestaurantsPage.jsx # Live restaurant listing & client search
│   │   │   ├── OrderPage.jsx       # Order form with live dynamic preview
│   │   │   └── AdminPanel.jsx      # Lazy-loaded order management panel
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Global authentication provider & hook
│   │   │
│   │   ├── App.jsx                 # Route definitions & lazy loading setup
│   │   ├── main.jsx                # React DOM root mounting
│   │   └── index.css               # Application stylesheet
│   │
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── Customer.js             # Customer schema with validation & unique email
│   │   ├── Restaurant.js           # Restaurant schema with cuisine, rating, isOpen
│   │   └── Order.js                # Order schema with refs, enum status, min amount
│   │
│   ├── middleware/
│   │   ├── requestLogger.js        # Global logger ([METHOD] [PATH] [TIMESTAMP])
│   │   ├── authGuard.js            # Bearer token validation middleware
│   │   └── errorHandler.js        # Global error handler with structured JSON
│   │
│   ├── routes/
│   │   ├── authRoutes.js           # Login & demo auth endpoints
│   │   ├── restaurantRoutes.js     # Public restaurant listing endpoint
│   │   └── orderRoutes.js          # Protected order creation, populate & status update
│   │
│   ├── .env                        # Local environment variables
│   ├── .env.example                # Example environment template
│   ├── server.js                   # Express application entrypoint
│   ├── seed.js                     # Sample database seeding script
│   ├── testApi.js                  # Automated endpoint test script
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🚀 Run & Setup Instructions

### 1. Backend Setup & Seeding
```bash
cd backend
npm install
npm run seed     # Populates MongoDB Atlas with Khushi Ka.Patel & 6 restaurants
npm start        # Starts server on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev      # Starts Vite server on http://localhost:5173
```

### 3. Run Automated API Test Suite
```bash
node backend/testApi.js
```

---

## 📡 REST API Reference

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/v1/auth/login` | Public | Authenticate customer & generate token |
| `GET` | `/api/v1/restaurants` | Public | Retrieve all restaurants from MongoDB |
| `POST` | `/api/v1/orders` | Protected | Create a new customer order (HTTP 201) |
| `GET` | `/api/v1/orders` | Protected | Fetch orders populated with customer & restaurant |
| `PATCH` | `/api/v1/orders/:id/status` | Protected | Update order fulfillment status |

---

## 📸 Required PDF Report Screenshots (`24CS032_SetA_Report.pdf`)
1. **RestaurantsPage**: Rendering live restaurant cards with Open Now / Closed status badges.
2. **POST `/api/v1/orders` returning 201**: Captured via Postman / Thunder Client / UI.
3. **MongoDB Atlas**: Showing the saved `orders` collection document with references.
