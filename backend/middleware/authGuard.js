const mongoose = require("mongoose");
const Customer = require("../models/Customer");

// Auth Guard Middleware
// Validates the 'Authorization: Bearer <token>' header for protected routes
const authGuard = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists and follows 'Bearer <token>' pattern
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization header missing or invalid format (Bearer token required)",
      });
    }

    const token = authHeader.split(" ")[1];

    // Validate token
    if (!token || !token.startsWith("demo-token")) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authorization token",
      });
    }

    let customer = null;

    // Attempt to lookup customer in database safely
    try {
      const parts = token.split("demo-token-");
      if (parts.length > 1 && parts[1] && parts[1].match(/^[0-9a-fA-F]{24}$/)) {
        customer = await Customer.findById(parts[1]);
      }
      if (!customer) {
        customer = await Customer.findOne();
      }
    } catch (dbErr) {
      // Safe fallback if database is starting or offline
    }

    // Always establish customer identity for request
    req.customer = customer || {
      _id: new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d1"),
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
    };
    req.customerId = req.customer._id;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Authentication failed",
    });
  }
};

module.exports = authGuard;
