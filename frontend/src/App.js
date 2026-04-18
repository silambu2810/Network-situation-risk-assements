import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Live from "./pages/Live";
import Alerts from "./pages/Alerts";
import Sidebar from "./components/Sidebar";

// Pages
import Duration from "./pages/Duration";
import Protocol from "./pages/Protocol";
import Service from "./pages/Service";
import Flag from "./pages/Flag";
import AI from "./pages/AI";
import Blocked from "./pages/Blocked";
import LiveDetect from "./pages/LiveDetect";
import DatasetPage from "./pages/DatasetPage";


import "./App.css";

function App() {
  const [auth, setAuth] = useState(false);

  // ✅ Persist login safely
  useEffect(() => {
    try {
      const saved = localStorage.getItem("auth");
      if (saved === "true") {
        setAuth(true);
      }
    } catch (err) {
      console.error("LocalStorage error:", err);
    }
  }, []);

  const handleLogin = () => {
    setAuth(true);
    localStorage.setItem("auth", "true");
  };

  const handleLogout = () => {
    setAuth(false);
    localStorage.removeItem("auth");
  };

  return (
    <BrowserRouter>
      {!auth ? (
        // 🔐 LOGIN SCREEN
        <Routes>
          <Route path="*" element={<Login setAuth={handleLogin} />} />
        </Routes>
      ) : (
        // 🔥 MAIN DASHBOARD
        <div className="layout">
          <Sidebar setAuth={handleLogout} />

          <div className="content">
            <Routes>
              {/* Main */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/live" element={<Live />} />
              <Route path="/alerts" element={<Alerts />} />

              {/* Feature Pages */}
              <Route path="/duration" element={<Duration />} />
              <Route path="/protocol" element={<Protocol />} />
              <Route path="/service" element={<Service />} />
              <Route path="/flag" element={<Flag />} />
              <Route path="/ai" element={<AI />} />
              <Route path="/blocked" element={<Blocked />} />
              <Route path="/live-detect" element={<LiveDetect />} />
              <Route path="/dataset" element={<DatasetPage />} />
              

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;