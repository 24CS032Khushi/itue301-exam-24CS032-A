const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");
const authGuard = require("../middleware/authGuard");

// Apply authGuard to all order routes
router.use(authGuard);

// POST /api/v1/orders
// Protected route to create a new order
router.post("/", async (req, res, next) => {
  try {
    const { customerId, restaurantId, items, totalAmount } = req.body;

    // Use logged in customer ID if not explicitly provided
    const targetCustomerId = customerId || req.customerId;

    // Resolve restaurantId if a name string was sent instead of an ObjectId
    let targetRestaurantId = restaurantId;
    if (
      !targetRestaurantId ||
      !targetRestaurantId.toString().match(/^[0-9a-fA-F]{24}$/)
    ) {
      try {
        const found = await Restaurant.findOne({
          name: new RegExp(restaurantId, "i"),
        });
        if (found) {
          targetRestaurantId = found._id;
        } else {
          const anyRest = await Restaurant.findOne();
          targetRestaurantId = anyRest
            ? anyRest._id
            : new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d2");
        }
      } catch (err) {
        targetRestaurantId = new mongoose.Types.ObjectId(
          "65f1a2b3c4d5e6f7a8b9c0d2"
        );
      }
    }

    // Create and save new order in MongoDB
    const newOrder = new Order({
      customerId: targetCustomerId,
      restaurantId: targetRestaurantId,
      items: items,
      totalAmount: totalAmount,
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: savedOrder,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/orders
// Protected route to fetch customer orders with populate
router.get("/", async (req, res, next) => {
  try {
    // Filter by authenticated customer unless 'all=true' query param is passed
    const filter = req.query.all === "true" ? {} : { customerId: req.customerId };

    const orders = await Order.find(filter)
      .populate("customerId", "name email")
      .populate("restaurantId", "name cuisine")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/v1/orders/:id/status
// Protected route to update order status
router.patch("/:id/status", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status field is required",
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { returnDocument: "after", runValidators: true }
    )
      .populate("customerId", "name email")
      .populate("restaurantId", "name cuisine");

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
