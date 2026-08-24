const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

// GET /api/v1/restaurants
// Public route to retrieve all restaurants from MongoDB
router.get("/", async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
