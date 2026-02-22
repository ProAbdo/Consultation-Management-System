import React from "react";
import { Navigate } from "react-router-dom";
import RequireAuth from "./components/auth/RequireAuth";
import AppLayout from "./components/common/AppLayout";
import ConsultationsPage from "./pages/ConsultationsPage";
import LoginPage from "./pages/LoginPage";
import PatientsPage from "./pages/PatientsPage";
import RegisterPage from "./pages/RegisterPage";

const appRoutes = [
  {
    path: "/login",
    element: <LoginPage />
  },
  {
    path: "/register",
    element: <RegisterPage />
  },
  {
    path: "/",
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/patients" replace /> },
      { path: "patients", element: <PatientsPage /> },
      { path: "consultations", element: <ConsultationsPage /> }
    ]
  },
  {
    path: "*",
    element: <Navigate to="/" replace />
  }
];

export default appRoutes;
