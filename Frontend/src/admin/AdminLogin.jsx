import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Style/AdminLogin.css';

const AdminLogin = () => {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid Username or Password');
    }
  };

  return (
    <>
    
     

      <div className="admin-login-container">

        <form className="admin-login-form" onSubmit={handleSubmit}>

          <div className="admin-logo">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Admin"
            />
          </div>

          <h2>Admin Login</h2>

          <p className="subtitle">
            Secure access to your admin dashboard
          </p>

          {error && <p className="error">{error}</p>}

          <div className="input-group">
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">
            Login
          </button>

        </form>

      </div>
    </>
  );
};

export default AdminLogin;