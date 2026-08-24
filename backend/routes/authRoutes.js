const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");

// POST /api/v1/auth/login
// Public route to authenticate or quickly sign in a demo customer
router.post("/login", async (req, res, next) => {
  try {
    const { email, name } = req.body;
    let customer = null;

    try {
      if (email) {
        customer = await Customer.findOne({ email: email.toLowerCase().trim() });
        if (!customer) {
          customer = await Customer.create({
            name: name || "Rahul Sharma",
            email: email.toLowerCase().trim(),
            phone: "9876543210",
            address: "101, QuickBite Street, Ahmedabad",
          });
        }
      } else {
        customer = await Customer.findOne();
        if (!customer) {
          customer = await Customer.create({
            name: "Rahul Sharma",
            email: "rahul.sharma@example.com",
            phone: "9876543210",
            address: "101, QuickBite Street, Ahmedabad",
          });
        }
      }
    } catch (dbErr) {
      // In-memory fallback if MongoDB connection is pending
      customer = {
        _id: "65f1a2b3c4d5e6f7a8b9c0d1",
        name: name || "Rahul Sharma",
        email: email || "rahul.sharma@example.com",
        phone: "9876543210",
        address: "101, QuickBite Street, Ahmedabad",
      };
    }

    // Generate demo token
    const token = `demo-token-${customer._id}`;

    res.status(200).json({
      success: true,
      message: "Customer logged in successfully",
      token: token,
      customer: {
        _id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
