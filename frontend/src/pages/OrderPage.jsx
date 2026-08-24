import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

// OrderPage Component
const OrderPage = () => {
  const { customer, token } = useAuth();

  // Required states
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState(
    customer?.address || "101, QuickBite Residency, CHARUSAT Campus, Changa"
  );

  // Auxiliary states for UI feedback and restaurant list
  const [availableRestaurants, setAvailableRestaurants] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [orderMessage, setOrderMessage] = useState(null);

  // Fetch available restaurants for the select dropdown
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/v1/restaurants");
        if (response.ok) {
          const data = await response.json();
          const list = Array.isArray(data) ? data : data.data || [];
          setAvailableRestaurants(list);
          if (list.length > 0) {
            setSelectedRestaurant(list[0]._id || list[0].name);
          }
        }
      } catch (err) {
        console.error("Failed to load restaurant options:", err);
      }
    };

    fetchRestaurants();
  }, []);

  // Handle Order Submission to POST /api/v1/orders
  const handleOrderSubmit = async (e) => {
    e.preventDefault();

    if (!itemName.trim()) {
      setOrderMessage({ type: "error", text: "Please enter an item name." });
      return;
    }

    try {
      setSubmitting(true);
      setOrderMessage(null);

      // Find selected restaurant object
      const chosenRestaurant = availableRestaurants.find(
        (r) => r._id === selectedRestaurant || r.name === selectedRestaurant
      );

      const estimatedPricePerItem = 199;
      const totalAmount = estimatedPricePerItem * Number(quantity);

      const payload = {
        customerId: customer?._id,
        restaurantId: chosenRestaurant?._id || selectedRestaurant,
        items: [
          {
            itemName: itemName.trim(),
            quantity: Number(quantity),
            price: estimatedPricePerItem,
          },
        ],
        totalAmount: totalAmount,
      };

      const response = await fetch("http://localhost:5000/api/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOrderMessage({
          type: "success",
          text: `Order placed successfully! Order ID: ${data.data?._id || "NEW"}`,
        });
        setItemName("");
      } else {
        setOrderMessage({
          type: "error",
          text: data.message || "Failed to place order.",
        });
      }
    } catch (err) {
      console.error("Order submission error:", err);
      setOrderMessage({
        type: "error",
        text: "Could not connect to backend server.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Helper to get display name for the preview
  const getSelectedRestaurantName = () => {
    const found = availableRestaurants.find(
      (r) => r._id === selectedRestaurant || r.name === selectedRestaurant
    );
    return found ? found.name : selectedRestaurant || "Pizza Palace";
  };

  return (
    <div className="order-page">
      <div className="page-header">
        <h2>Place Your Order 🛒</h2>
        <p>Fill out the order details below to get delicious food delivered.</p>
      </div>

      <div className="order-container">
        {/* Order Form */}
        <form className="order-form" onSubmit={handleOrderSubmit}>
          <div className="form-group">
            <label htmlFor="restaurantSelect">Selected Restaurant:</label>
            <select
              id="restaurantSelect"
              className="form-control"
              value={selectedRestaurant}
              onChange={(e) => setSelectedRestaurant(e.target.value)}
            >
              {availableRestaurants.length > 0 ? (
                availableRestaurants.map((r) => (
                  <option key={r._id || r.name} value={r._id || r.name}>
                    {r.name} ({r.cuisine})
                  </option>
                ))
              ) : (
                <>
                  <option value="Pizza Palace">Pizza Palace (Italian)</option>
                  <option value="Burger House">Burger House (American)</option>
                  <option value="Spice Garden">Spice Garden (Indian)</option>
                </>
              )}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="itemName">Item Name:</label>
            <input
              id="itemName"
              type="text"
              className="form-control"
              placeholder="e.g. Margherita Pizza, Paneer Tikka, Veggie Burger"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity:</label>
            <input
              id="quantity"
              type="number"
              min="1"
              max="20"
              className="form-control"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Delivery Address:</label>
            <textarea
              id="address"
              className="form-control"
              rows="3"
              placeholder="Enter your delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          {orderMessage && (
            <div className={`alert-box alert-${orderMessage.type}`}>
              {orderMessage.text}
            </div>
          )}

          <button type="submit" className="btn-primary btn-submit" disabled={submitting}>
            {submitting ? "Placing Order..." : "Confirm & Place Order 🚀"}
          </button>
        </form>

        {/* Dynamic Order Preview Card */}
        <div className="order-preview-card">
          <h3>Order Preview 📋</h3>
          <div className="preview-row">
            <span className="preview-label">Restaurant:</span>
            <span className="preview-value">{getSelectedRestaurantName()}</span>
          </div>
          <div className="preview-row">
            <span className="preview-label">Item:</span>
            <span className="preview-value">{itemName || "(Not specified)"}</span>
          </div>
          <div className="preview-row">
            <span className="preview-label">Quantity:</span>
            <span className="preview-value">{quantity}</span>
          </div>
          <div className="preview-row">
            <span className="preview-label">Address:</span>
            <span className="preview-value">{address || "(Not specified)"}</span>
          </div>
          <div className="preview-divider"></div>
          <div className="preview-row total-row">
            <span className="preview-label">Customer:</span>
            <span className="preview-value">{customer?.name || "Khushi Ka.Patel"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
