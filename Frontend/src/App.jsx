import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout Components
import UserLayout from './Layouts/UserLayout';

// Page Components
import Home from './Page/Home';
import About from './Page/About';
import Services from './Page/Services';
import Contact from './Page/Contact';
import Blog from './Page/Blog';
import Career from './Page/Career';
import Portfolio from './Page/Portfolio';

// Admin Components
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import AdminPrivateRoute from './admin/AdminPrivateRoute';
import ReviewDetails from './admin/ReviewDetails';
import ContactDetails from './admin/ContactDetails';

/**
 * App Component
 * Main routing configuration for user and admin sections
 */
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="careers" element={<Career />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route element={<AdminPrivateRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />}>
            <Route path="reviews" element={<ReviewDetails />} />
            <Route path="contacts" element={<ContactDetails />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
