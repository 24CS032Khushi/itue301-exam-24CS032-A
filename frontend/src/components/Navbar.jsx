import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Navbar Component using React Router Link components
const Navbar = () => {
  const { customer, token, login, logout } = useAuth();

  const handleAuthToggle = () => {
    if (token) {
      logout();
    } else {
      login(
        {
          name: "Khushi Ka.Patel",
          email: "khushi.patel@example.com",
          phone: "9876543210",
          address: "101, QuickBite Residency, CHARUSAT Campus, Changa",
        },
        "demo-token-6a8bfa9f640f50a4cb6d83da"
      );
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-logo">
          🍔 <span>QuickBite</span>
        </Link>
      </div>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/restaurants"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Restaurants
        </NavLink>
        <NavLink
          to="/order"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Order
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Admin
        </NavLink>
      </div>

      <div className="nav-auth">
        {token ? (
          <div className="user-section">
            <span className="user-greeting">👤 {customer?.name || "Khushi Ka.Patel"}</span>
            <button onClick={handleAuthToggle} className="btn-auth btn-logout">
              Logout
            </button>
          </div>
        ) : (
          <button onClick={handleAuthToggle} className="btn-auth btn-login">
            Login (Demo)
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
