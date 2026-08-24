import React, { useState, useEffect } from "react";
import RestaurantCard from "../components/RestaurantCard";

// RestaurantsPage Component
const RestaurantsPage = () => {
  // Required states
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch restaurants from backend on component mount
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/v1/restaurants");
        if (!response.ok) {
          throw new Error("Failed to fetch restaurants from server");
        }

        const data = await response.json();
        // Server returns { success: true, count: N, data: [...] } or array directly
        const restaurantList = Array.isArray(data) ? data : data.data || [];
        setRestaurants(restaurantList);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Error loading restaurants.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  // Client-side search filtering by restaurant name or cuisine
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const query = searchQuery.toLowerCase().trim();
    const nameMatch = restaurant.name?.toLowerCase().includes(query);
    const cuisineMatch = restaurant.cuisine?.toLowerCase().includes(query);
    return nameMatch || cuisineMatch;
  });

  return (
    <div className="restaurants-page">
      <div className="page-header">
        <h2>Explore Restaurants 🍽️</h2>
        <p>Discover top-rated restaurants and available cuisines in your area.</p>
      </div>

      {/* Client-side Search Input */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search by restaurant name or cuisine (e.g., Italian, Pizza)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Loading State */}
      {loading && <div className="loading-state">Loading restaurants...</div>}

      {/* Error State */}
      {!loading && error && <div className="error-state">{error}</div>}

      {/* Success State & Render Cards */}
      {!loading && !error && (
        <>
          {filteredRestaurants.length === 0 ? (
            <div className="empty-state">
              <p>No restaurants found matching "{searchQuery}".</p>
            </div>
          ) : (
            <div className="restaurants-grid">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant._id || restaurant.id || restaurant.name}
                  name={restaurant.name}
                  cuisine={restaurant.cuisine}
                  rating={restaurant.rating}
                  isOpen={restaurant.isOpen}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RestaurantsPage;
