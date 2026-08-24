import React from "react";

// RestaurantCard Component
// Accepts exact props: name, cuisine, rating, isOpen
const RestaurantCard = ({ name, cuisine, rating, isOpen }) => {
  return (
    <div className="restaurant-card">
      <div className="card-header">
        <h3 className="restaurant-name">{name}</h3>
        {/* Conditional rendering for Open Now / Closed status */}
        <span className={`status-badge ${isOpen ? "status-open" : "status-closed"}`}>
          {isOpen ? "Open Now" : "Closed"}
        </span>
      </div>

      <div className="card-body">
        <p className="restaurant-cuisine">
          <strong>Cuisine:</strong> {cuisine}
        </p>
        <p className="restaurant-rating">
          <strong>Rating:</strong> ⭐ {rating ? rating.toFixed(1) : "N/A"} / 5
        </p>
      </div>
    </div>
  );
};

export default RestaurantCard;
