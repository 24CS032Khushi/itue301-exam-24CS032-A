import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ProtectedRoute Component
// Redirects unauthenticated users to / using <Navigate to="/" />
const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  // If no token exists, redirect to Home page (/)
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // If authenticated, render requested child page
  return children;
};

export default ProtectedRoute;
