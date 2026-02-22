import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const AUTH_TOKEN_KEY = "auth_token";

export default function RequireAuth({ children }) {
  const location = useLocation();
  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
