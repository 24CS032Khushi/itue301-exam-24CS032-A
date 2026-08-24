const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables from .env
dotenv.config();

// Import middlewares
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

// Import route handlers
const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/quickbite";

// Core Middlewares
app.use(cors());
app.use(express.json());

// Apply Global Request Logger Middleware (logs [METHOD] [PATH] [TIMESTAMP])
app.use(requestLogger);

// Health Check / Root Endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "QuickBite Food Ordering API is running successfully",
  });
});

// Mount Application Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/restaurants", restaurantRoutes);
app.use("/api/v1/orders", orderRoutes);

// Apply Global Error Handler Middleware (MUST be registered last)
app.use(errorHandler);

// Connect to MongoDB & Start Server
const startServer = async () => {
  try {
    console.log("[MongoDB] Connecting to database...");
    await mongoose.connect(MONGO_URI, { family: 4 });
    console.log(`[MongoDB] Connected successfully to Database: ${mongoose.connection.name}`);

    app.listen(PORT, () => {
      console.log(`[Server] QuickBite Backend listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("[MongoDB] Connection error:", error.message);
    app.listen(PORT, () => {
      console.log(`[Server] QuickBite Backend started on port ${PORT}`);
    });
  }
};

startServer();

module.exports = app;
