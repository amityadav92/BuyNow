import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  let user = null;
  let token = null;

  // Read authentication data
  try {
    user = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    token = localStorage.getItem("token");

  } catch (error) {
    user = null;
    token = null;
  }

  // Validate user and token
  const isAuthenticated =
    user &&
    typeof user === "object" &&
    !Array.isArray(user) &&
    user.id &&
    user.email &&
    typeof token === "string" &&
    token.trim() !== "";

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Allow authenticated users
  return children;
};

export default ProtectedRoute;
