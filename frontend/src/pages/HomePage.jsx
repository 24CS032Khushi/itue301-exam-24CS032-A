import React from "react";
import { Link } from "react-router-dom";

// HomePage Component
const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="hero-title">Delicious Food, Delivered Quick! 🍕</h1>
        <p className="hero-subtitle">
          Explore the finest restaurants in town, browse mouth-watering cuisines, and place your order in seconds.
        </p>

        <div className="hero-actions">
          <Link to="/restaurants" className="btn-primary">
            Explore Restaurants 🍽️
          </Link>
          <Link to="/order" className="btn-secondary">
            Order Now 🚀
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🏪</div>
          <h3>Curated Restaurants</h3>
          <p>Handpicked local and multi-cuisine restaurants with live open/closed status.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Fast Ordering</h3>
          <p>Simple real-time order form with instant dynamic preview and confirmation.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h3>Protected Routes</h3>
          <p>Secure ordering and customer verification powered by React Context and Express.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
