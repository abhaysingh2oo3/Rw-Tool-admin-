import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AdminProvider } from "./context/AdminContext";
import Dashboard from "./pages/dashboard.jsx";

export default function App() {
  return (
    <AdminProvider>
      <Router>
        <Routes>
          <Route path="/*" element={<Dashboard />} />
        </Routes>
      </Router>
    </AdminProvider>
  );
}

