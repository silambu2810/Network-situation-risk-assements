import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  AlertTriangle,
  Shield,
  Server,
  Flag,
  Brain,
  Ban,
  LogOut,
  Menu
} from "lucide-react";

function Sidebar({ setAuth }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const logout = () => {
    setAuth(false);
    navigate("/login"); // ✅ FIXED
  };

  const menuClass = ({ isActive }) =>
    isActive ? "menu active" : "menu";

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* TOP */}
      <div className="sidebar-top">

        {/* TOGGLE */}
        <button
          className="toggle-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          <Menu size={20} />
        </button>

        {/* LOGO */}
        {!collapsed && <h2 className="logo">⚡ SOC Panel</h2>}

        {/* MENU ITEMS */}

        <NavLink to="/" className={menuClass}>
          <LayoutDashboard size={18} />
          {!collapsed && "Overview"}
        </NavLink>

        <NavLink to="/duration" className={menuClass}>
          <Activity size={18} />
          {!collapsed && "Duration Risk"}
        </NavLink>

        <NavLink to="/protocol" className={menuClass}>
          <Server size={18} />
          {!collapsed && "Protocol Risk"}
        </NavLink>

        <NavLink to="/service" className={menuClass}>
          <Shield size={18} />
          {!collapsed && "Service Risk"}
        </NavLink>

        <NavLink to="/flag" className={menuClass}>
          <Flag size={18} />
          {!collapsed && "Flag Risk"}
        </NavLink>

        <NavLink to="/ai" className={menuClass}>
          <Brain size={18} />
          {!collapsed && "AI Recommendation"}
        </NavLink>

        <NavLink to="/blocked" className={menuClass}>
          <Ban size={18} />
          {!collapsed && "Blocked IP"}
        </NavLink>

        <NavLink to="/alerts" className={menuClass}>
          <AlertTriangle size={18} />
          {!collapsed && "SOC Alerts"}
        </NavLink>

        <NavLink to="/live-detect" className={menuClass}> 
          🕵🏻‍♀️ {!collapsed && "Live Detection"}
        </NavLink>
        <NavLink to="/dataset" className={menuClass}>
          📂 {!collapsed && "Dataset"}
        </NavLink>
        
      </div>

      {/* LOGOUT */}
      <button className="logout" onClick={logout}>
        <LogOut size={18} />
        {!collapsed && "Logout"}
      </button>

    </div>
  );
}

export default Sidebar;