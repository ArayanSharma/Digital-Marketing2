import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDollarSign } from '@fortawesome/free-solid-svg-icons';

// Icon imports
import { FaPhoneVolume, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPinterest, FaAngleDown } from 'react-icons/fa';
import { IoMdMailOpen } from 'react-icons/io';

// Assets
import logo from '../assets/logo.webp';

// Constants for styling
const TOPBAR_STYLES = {
  backgroundColor: '#fec658',
  borderBottom: '1px solid #F2F2F2',
  padding: '10px 0'
};

const NAV_LINK_STYLES = {
  color: '#2e2c2d',
  fontWeight: 600,
  fontSize: '17px',
  fontFamily: 'Poppins, sans-serif'
};

const SOCIAL_ICON_STYLES = {
  color: '#000',
  fontSize: '1rem',
  fontWeight: '900'
};

const SERVICE_HEADING_STYLES = {
  color: '#f59e0b',
  fontWeight: 'bold',
  fontSize: '1.125rem',
  marginBottom: '1rem',
  paddingBottom: '0.5rem',
  borderBottom: '2px solid #f59e0b'
};

const SERVICE_ITEM_STYLES = {
  color: '#2e2c2d',
  fontSize: '0.875rem'
};

/**
 * Navbar Component
 * Main navigation bar with top contact bar, logo, menu links, and services dropdown
 */
const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  // Utility function to handle dropdown visibility
  const handleDropdownEnter = () => setShowDropdown(true);
  const handleDropdownLeave = () => setShowDropdown(false);

  return (
    <div>
      {/* Top Contact Bar */}
      <div className="py-2 text-sm" style={TOPBAR_STYLES}>
        <div className="max-w-300 mx-auto flex items-center justify-between px-4">
          {/* Contact Information */}
          <div className="flex items-center gap-4 text-black font-medium">
            <span className="flex items-center gap-2">
              <FaPhoneVolume />
              +91-9910075663
            </span>
            <span className="flex items-center gap-2">
              <IoMdMailOpen />
              Info@Digitalmarketingking.in
            </span>
          </div>

          {/* Social Links & CTA */}
          <div className="flex items-center gap-5 text-sm">
            <span className="flex items-center gap-2" style={NAV_LINK_STYLES}>
              <FontAwesomeIcon icon={faDollarSign} style={{ fontSize: '15px' }} />
              Pay Online
            </span>
            <a href="https://www.facebook.com/digitalmarketingking.in/" target="_blank" rel="noopener noreferrer">
              <FaFacebookF style={SOCIAL_ICON_STYLES} />
            </a>
            <a href="https://x.com/dmarketking" target="_blank" rel="noopener noreferrer">
              <FaTwitter style={SOCIAL_ICON_STYLES} />
            </a>
            <a href="https://www.linkedin.com/company/digitalmarketingking/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn style={SOCIAL_ICON_STYLES} />
            </a>
            <a href="https://www.instagram.com/digitalmarketingking.in/" target="_blank" rel="noopener noreferrer">
              <FaInstagram style={SOCIAL_ICON_STYLES} />
            </a>
            <a href="https://in.pinterest.com/digitalmarketingking/" target="_blank" rel="noopener noreferrer">
              <FaPinterest style={SOCIAL_ICON_STYLES} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white border-b border-gray-100" style={{ padding: '6px 0' }}>
        <div className="max-w-300 mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="Digital Marketing King Logo" className="h-18 w-auto object-contain" />
          </div>

          {/* Navigation Menu */}
          <ul className="flex items-center gap-10 ml-20">
            {/* Home Link */}
            <li>
              <Link to="/" className="font-medium hover:text-yellow-500 transition" style={NAV_LINK_STYLES}>
                Home
              </Link>
            </li>

            {/* About Link */}
            <li>
              <Link to="/about" className="font-medium hover:text-yellow-500 transition" style={NAV_LINK_STYLES}>
                About Us
              </Link>
            </li>

            {/* Services Dropdown */}
            <li
              className="relative"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <span className="font-medium cursor-pointer flex items-center gap-1 hover:text-yellow-600 transition" style={NAV_LINK_STYLES}>
                Our Services <FaAngleDown size={12} />
              </span>

              {/* Services Dropdown Menu */}
              {showDropdown && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 bg-white shadow-xl rounded-lg p-8 min-w-max max-w-6xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 z-50">
                  {/* Website Designing Services */}
                  <div className="text-left">
                    <h3 style={SERVICE_HEADING_STYLES}>Website Designing</h3>
                    <ul className="space-y-2">
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Static Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Dynamic Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Ecommerce Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Custom Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Wordpress Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Landing Page Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>MLM Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>News Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Business Website Design</li>
                    </ul>
                  </div>

                  {/* Website Development Services */}
                  <div className="text-left">
                    <h3 style={SERVICE_HEADING_STYLES}>Website Development</h3>
                    <ul className="space-y-2">
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>PHP Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Ecommerce Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Wordpress Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Custom Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>MLM Software Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Payment Gateway Integration</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Multi Vendor Ecommerce Website</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>CMS Web Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>CRM Software Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Web Portal Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>News Portal Development</li>
                    </ul>
                  </div>

                  {/* App & Design Services */}
                  <div>
                    {/* Mobile App Development */}
                    <div className="text-left mb-6">
                      <h3 style={SERVICE_HEADING_STYLES}>Mobile App Development</h3>
                      <ul className="space-y-2">
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Android App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>IOS App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Native App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Hybrid App Development</li>
                      </ul>
                    </div>

                    {/* Graphic Designing */}
                    <div className="text-left">
                      <h3 style={SERVICE_HEADING_STYLES}>Graphic Designing</h3>
                      <ul className="space-y-2">
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Business Explainer Video</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Logo Designing</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Social Media Post Design</li>
                      </ul>
                    </div>
                  </div>

                  {/* Digital Marketing Services */}
                  <div className="text-left">
                    <h3 style={SERVICE_HEADING_STYLES}>Digital Marketing</h3>
                    <ul className="space-y-2">
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Search Engine Optimization</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Google My Business Service</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Local SEO</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>E-Commerce SEO</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Google Ads</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Google Promotion</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Online Reputation Management</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Performance Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Facebook Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Instagram Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Email Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Social Media Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Social Media Optimization</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={SERVICE_ITEM_STYLES}>Lead Generation</li>
                    </ul>
                  </div>
                </div>
              )}
            </li>

            {/* Portfolio Link */}
            <li>
              <Link to="/portfolio" className="font-medium hover:text-yellow-500 transition" style={NAV_LINK_STYLES}>
                Portfolio
              </Link>
            </li>

            {/* Blog Link */}
            <li>
              <Link to="/blog" className="font-medium hover:text-yellow-500 transition" style={NAV_LINK_STYLES}>
                Blogs
              </Link>
            </li>

            {/* Contact Link */}
            <li>
              <Link to="/contact" className="font-medium hover:text-yellow-500 transition" style={NAV_LINK_STYLES}>
                Contact Us
              </Link>
            </li>

            {/* Mobile Menu Toggle Button */}
            <div className="hidden lg:inline-block">
              <div
                id="open-button"
                className="bg-black w-18.75 h-12.5 rounded-full flex items-center justify-center cursor-pointer"
                aria-label="Open mobile menu"
              >
                <div className="relative w-8 h-8 -rotate-45">
                  {/* Hamburger Icon Lines */}
                  <span className="absolute top-1.75 left-1 w-6 h-[2.5px] bg-white rounded-full"></span>
                  <span className="absolute top-3.5 left-0 w-8 h-0.5 bg-white rounded-full"></span>
                  <span className="absolute top-5.25 left-1 w-6 h-[2.5px] bg-white rounded-full"></span>
                </div>
              </div>
            </div>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

