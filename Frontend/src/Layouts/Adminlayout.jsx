import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminNavbar from '../Components/AdminNavbar';
import AdminSidebar from '../Components/AdminSidebar';
import '../Style/Admin.css';

const Adminlayout = () => {
  return (
    <div className='admin-layout'>
      <AdminNavbar />
      <div className='admin-container'>
        <AdminSidebar />
        <main className='admin-content'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Adminlayout;

