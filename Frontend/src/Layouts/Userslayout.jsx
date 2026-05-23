import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Components/Navbar'
import Footer from '../Components/Footer'
import HeroSection from '../Components/Boost .jsx'

const Userslayout = () => {
  return (
    <div>
        <Header />
        <div className="user-content">
            <Outlet />
        </div>
        <HeroSection />
        <Footer />
    </div>
  );
};

export default Userslayout;