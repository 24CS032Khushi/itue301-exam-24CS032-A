import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Eagerly Loaded Pages
import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import OrderPage from "./pages/OrderPage";

// Lazy Loaded Admin Panel (Task 2 Requirement: React.lazy + Suspense)
const AdminPanel = lazy(() => import("./pages/AdminPanel"));

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/restaurants" element={<RestaurantsPage />} />

              {/* Protected Route for Order */}
              <Route
                path="/order"
                element={
                  <ProtectedRoute>
                    <OrderPage />
                  </ProtectedRoute>
                }
              />

              {/* Lazy-Loaded Route for Admin Panel */}
              <Route
                path="/admin"
                element={
                  <Suspense fallback={<div className="loading-state">Loading Admin Panel...</div>}>
                    <AdminPanel />
                  </Suspense>
                }
              />
            </Routes>
          </main>
          <footer className="app-footer">
            <p>QuickBite Food Ordering System &copy; 2026 | ITUE301 AWDF Practical Exam</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
