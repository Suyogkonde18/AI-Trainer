import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/Login";
import Register from "./components/Register"; // 👈 import Register component
import Dashboard from "./components/Dashboard";
import ModuleDetails from "./components/ModuleDetails";
import CertificatePage from "./components/CertificatePage";
import ProtectedRoute from "./ProtectedRoute";

const App = () => (
  <BrowserRouter>
    <Routes>
      {/* ✅ Initial route shows Register */}
      <Route path="/" element={<Register />} />

      {/* ✅ After registration, user goes to login */}
      <Route path="/login" element={<LoginPage />} />

      {/* ✅ Protected Routes after login */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/module/:id"
        element={
          <ProtectedRoute>
            <ModuleDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path='/certificate/:id'
        element={
          <ProtectedRoute>
            <CertificatePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);

export default App;
