import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDollarSign } from '@fortawesome/free-solid-svg-icons';


import { FaPhoneVolume, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPinterest, FaAngleDown } from 'react-icons/fa';
import { IoMdMailOpen } from 'react-icons/io';


import logo from '../assets/logo.webp';

const TopBar = {
  backgroundColor: '#fec658',
  borderBottom: '1px solid #F2F2F2',
  padding: '10px 0'
};

const NavLink = {
  color: '#2e2c2d',
  fontWeight: 600,
  fontSize: '17px',
  fontFamily: 'Poppins, sans-serif'
};

const Social_Icon = {
  color: '#000',
  fontSize: '1rem',
  fontWeight: '900'
};

const Servic_DropdownStyles = {
  color: '#f59e0b',
  fontWeight: 'bold',
  fontSize: '1.125rem',
  marginBottom: '1rem',
  paddingBottom: '0.5rem',
  borderBottom: '2px solid #f59e0b'
};

const ServicItem = {
  color: '#2e2c2d',
  fontSize: '0.875rem'
};


const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  
  const handleDropdownEnter = () => setShowDropdown(true);
  const handleDropdownLeave = () => setShowDropdown(false);

  return (
    <div>
     
      <div className="py-2 text-sm" style={TopBar}>
        <div className="max-w-300 mx-auto flex items-center justify-between px-4">
         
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

         
          <div className="flex items-center gap-5 text-sm">
            <span className="flex items-center gap-2" style={NavLink}>
              <FontAwesomeIcon icon={faDollarSign} style={{ fontSize: '15px' }} />
              Pay Online
            </span>
            <a href="https://www.facebook.com/digitalmarketingking.in/" target="_blank" rel="noopener noreferrer">
              <FaFacebookF style={Social_Icon} />
            </a>
            <a href="https://x.com/dmarketking" target="_blank" rel="noopener noreferrer">
              <FaTwitter style={Social_Icon} />
            </a>
            <a href="https://www.linkedin.com/company/digitalmarketingking/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn style={Social_Icon} />
            </a>
            <a href="https://www.instagram.com/digitalmarketingking.in/" target="_blank" rel="noopener noreferrer">
              <FaInstagram style={Social_Icon} />
            </a>
            <a href="https://in.pinterest.com/digitalmarketingking/" target="_blank" rel="noopener noreferrer">
              <FaPinterest style={Social_Icon} />
            </a>
          </div>
        </div>
      </div>

     
      <nav className="bg-white border-b border-gray-100" style={{ padding: '6px 0' }}>
        <div className="max-w-300 mx-auto flex items-center justify-between">
          
          <div className="flex items-center">
            <img src={logo} alt="Digital Marketing King Logo" className="h-18 w-auto object-contain" />
          </div>

        
          <ul className="flex items-center gap-10 ml-20">
          
            <li>
              <Link to="/" className="font-medium hover:text-yellow-500 transition" style={NavLink}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="font-medium hover:text-yellow-500 transition" style={NavLink}>
                About Us
              </Link>
            </li>

          
            <li
              className="relative"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <span className="font-medium cursor-pointer flex items-center gap-1 hover:text-yellow-600 transition" style={NavLink}>
                Our Services <FaAngleDown size={12} />
              </span>

            
              {showDropdown && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 bg-white shadow-xl rounded-lg p-8 min-w-max max-w-6xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 z-50">
                
                  <div className="text-left">
                    <h3 style={Servic_DropdownStyles}>Website Designing</h3>
                    <ul className="space-y-2">
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Static Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Dynamic Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Ecommerce Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Custom Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Wordpress Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Landing Page Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>MLM Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>News Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Business Website Design</li>
                    </ul>
                  </div>

                  
                  <div className="text-left">
                    <h3 style={Servic_DropdownStyles}>Website Development</h3>
                    <ul className="space-y-2">
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>PHP Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Ecommerce Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Wordpress Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Custom Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>MLM Software Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Payment Gateway Integration</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Multi Vendor Ecommerce Website</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>CMS Web Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>CRM Software Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Web Portal Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>News Portal Development</li>
                    </ul>
                  </div>

                
                  <div>
                
                    <div className="text-left mb-6">
                      <h3 style={Servic_DropdownStyles}>Mobile App Development</h3>
                      <ul className="space-y-2">
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Android App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>IOS App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Native App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Hybrid App Development</li>
                      </ul>
                    </div>

                  
                    <div className="text-left">
                      <h3 style={Servic_DropdownStyles}>Graphic Designing</h3>
                      <ul className="space-y-2">
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Business Explainer Video</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Logo Designing</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Social Media Post Design</li>
                      </ul>
                    </div>
                  </div>

          
                  <div className="text-left">
                    <h3 style={Servic_DropdownStyles}>Digital Marketing</h3>
                    <ul className="space-y-2">
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Search Engine Optimization</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Google My Business Service</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Local SEO</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>E-Commerce SEO</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Google Ads</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Google Promotion</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Online Reputation Management</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Performance Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Facebook Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Instagram Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Email Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Social Media Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Social Media Optimization</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition" style={ServicItem}>Lead Generation</li>
                    </ul>
                  </div>
                </div>
              )}
            </li>

            <li>
              <Link to="/portfolio" className="font-medium hover:text-yellow-500 transition" style={NavLink}>
                Portfolio
              </Link>
            </li>

          
            <li>
              <Link to="/blog" className="font-medium hover:text-yellow-500 transition" style={NavLink}>
                Blogs
              </Link>
            </li>

            <li>
              <Link to="/contact" className="font-medium hover:text-yellow-500 transition" style={NavLink}>
                Contact Us
              </Link>
            </li>

      
            <div className="hidden lg:inline-block">
              <div
                id="open-button"
                className="bg-black w-18.75 h-12.5 rounded-full flex items-center justify-center cursor-pointer"
                aria-label="Open mobile menu"
              >
                <div className="relative w-8 h-8 -rotate-45">
                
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

