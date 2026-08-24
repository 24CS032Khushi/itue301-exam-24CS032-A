const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const Customer = require("./models/Customer");
const Restaurant = require("./models/Restaurant");
const Order = require("./models/Order");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/quickbite";

const sampleRestaurants = [
  {
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.6,
    isOpen: true,
  },
  {
    name: "Burger House",
    cuisine: "American",
    rating: 4.2,
    isOpen: false,
  },
  {
    name: "Spice Garden",
    cuisine: "Indian",
    rating: 4.8,
    isOpen: true,
  },
  {
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.4,
    isOpen: true,
  },
  {
    name: "Dragon Wok",
    cuisine: "Chinese",
    rating: 4.5,
    isOpen: true,
  },
  {
    name: "Sweet Treats Bakery",
    cuisine: "Desserts",
    rating: 4.9,
    isOpen: false,
  },
];

const sampleCustomer = {
  name: "Khushi Ka.Patel",
  email: "khushi.patel@example.com",
  phone: "9876543210",
  address: "101, QuickBite Residency, CHARUSAT Campus, Changa",
};

const seedDatabase = async () => {
  try {
    console.log("[Seed] Connecting to MongoDB Atlas...");
    await mongoose.connect(MONGO_URI, { family: 4 });
    console.log("[Seed] Connected successfully to database:", mongoose.connection.name);

    // Clear existing collections
    await Customer.deleteMany({});
    await Restaurant.deleteMany({});
    await Order.deleteMany({});
    console.log("[Seed] Cleared existing Customers, Restaurants, and Orders.");

    // Insert Customer
    const customer = await Customer.create(sampleCustomer);
    console.log(`[Seed] Created Customer: ${customer.name} (${customer._id})`);

    // Insert Restaurants
    const restaurants = await Restaurant.insertMany(sampleRestaurants);
    console.log(`[Seed] Inserted ${restaurants.length} Restaurants.`);

    // Insert Sample Orders for Admin & Customer view
    const order1 = await Order.create({
      customerId: customer._id,
      restaurantId: restaurants[0]._id, // Pizza Palace
      items: [
        { itemName: "Margherita Pizza (Large)", quantity: 2, price: 299 },
        { itemName: "Cheesy Garlic Bread", quantity: 1, price: 149 },
      ],
      totalAmount: 747,
      status: "pending",
    });

    const order2 = await Order.create({
      customerId: customer._id,
      restaurantId: restaurants[2]._id, // Spice Garden
      items: [
        { itemName: "Paneer Butter Masala", quantity: 1, price: 250 },
        { itemName: "Butter Naan", quantity: 3, price: 40 },
        { itemName: "Jeera Rice", quantity: 1, price: 150 },
      ],
      totalAmount: 520,
      status: "preparing",
    });

    const order3 = await Order.create({
      customerId: customer._id,
      restaurantId: restaurants[4]._id, // Dragon Wok
      items: [
        { itemName: "Veg Hakka Noodles", quantity: 1, price: 180 },
        { itemName: "Crispy Manchurian Dry", quantity: 1, price: 210 },
      ],
      totalAmount: 390,
      status: "delivered",
    });

    console.log(`[Seed] Created 3 Sample Orders: ${order1._id}, ${order2._id}, ${order3._id}`);
    console.log("[Seed] QuickBite Database Seeding Completed Successfully! 🎉");
    process.exit(0);
  } catch (error) {
    console.error("[Seed] Error during seeding:", error.message);
    process.exit(1);
  }
};

seedDatabase();
