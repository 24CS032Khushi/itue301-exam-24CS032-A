import React, { createContext, useContext, useState } from "react";

// Create Authentication Context
const AuthContext = createContext();

// AuthProvider component to wrap the React application
export const AuthProvider = ({ children }) => {
  // Global auth state containing customer and token
  const [customer, setCustomer] = useState({
    name: "Khushi Ka.Patel",
    email: "khushi.patel@example.com",
    phone: "9876543210",
    address: "101, QuickBite Residency, CHARUSAT Campus, Changa",
  });
  const [token, setToken] = useState("demo-token-6a8bfa9f640f50a4cb6d83da");

  // Login function
  const login = (customerData, authToken) => {
    setCustomer(
      customerData || {
        name: "Khushi Ka.Patel",
        email: "khushi.patel@example.com",
        phone: "9876543210",
        address: "101, QuickBite Residency, CHARUSAT Campus, Changa",
      }
    );
    setToken(authToken || "demo-token-6a8bfa9f640f50a4cb6d83da");
  };

  // Logout function
  const logout = () => {
    setCustomer(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for consuming AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
