import React from "react";
import { Link, Outlet } from "react-router-dom";
import Header from "./Header";
import "./DashboardLayout.css";

export default function DashboardLayout() {
  return (
    <div>
      <Header />

      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className="sidebar">
          <Link to="/dashboard/students">Student Data</Link>
          <Link to="/dashboard/operations">Operations</Link>
          <Link to="/dashboard/predict">Predict Marks</Link>
        </aside>

        {/* Page Content */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
