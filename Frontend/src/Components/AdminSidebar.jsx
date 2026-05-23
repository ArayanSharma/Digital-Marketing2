import React from 'react';
import "../Style/AdminSidebar.css";

import { NavLink } from 'react-router-dom';


const Sidebar = () => {
  return (
    <>
    
      

      <aside className="admin-sidebar">

        <div className="sidebar-logo">
          <h2>Dashboard</h2>
        </div>

        <ul>

          <li>
            <NavLink
              to="reviews"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              ⭐ Review Details
            </NavLink>
          </li>

          <li>
            <NavLink
              to="contacts"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              📩 Contact Details
            </NavLink>
          </li>

        </ul>

      </aside>
    </>
  );
};

export default Sidebar;