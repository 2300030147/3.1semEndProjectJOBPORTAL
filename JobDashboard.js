import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { FaPlus, FaList, FaChartBar, FaSignOutAlt } from "react-icons/fa";
import "./design/Dashboard.css";

function JobDashboard({ user, onLogout }) {
  const location = useLocation();

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">JobQuest</div>
        <p className="user-info">👋 {user.email}</p>

        <nav className="menu">
          <Link
            to="add-job"
            className={location.pathname.includes("add-job") ? "active" : ""}
          >
            <FaPlus /> Add Job
          </Link>
          <Link
            to="jobs"
            className={location.pathname.includes("jobs") ? "active" : ""}
          >
            <FaList /> Job List
          </Link>
          <Link
            to="statistics"
            className={location.pathname.includes("statistics") ? "active" : ""}
          >
            <FaChartBar /> Statistics
          </Link>
          <button className="logout" onClick={onLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default JobDashboard;
