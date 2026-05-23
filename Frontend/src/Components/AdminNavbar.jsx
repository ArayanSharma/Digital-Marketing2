import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminNavbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };
  return (
    <nav className="admin-navbar">
      <h2 style={{ color: '#111827' }}>Admin Panel</h2>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default AdminNavbar;
