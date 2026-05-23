import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "../Components/AdminNavbar";
import Sidebar from "../Components/AdminSidebar";

import "../Style/AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <>
      

      <div className="admin-dashboard-layout">

        <AdminNavbar />

        <div className="admin-dashboard-main">

          <Sidebar />

          <div className="admin-dashboard-content">

            <div className="dashboard-header">

              <div>
                <h2>Welcome Back, Admin 👋</h2>
                <p>
                  Control your digital marketing platform professionally.
                </p>
              </div>

              <div className="dashboard-profile">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Admin"
                />
              </div>

            </div>

            <div className="dashboard-page-content">
              <Outlet />
            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default AdminDashboard;