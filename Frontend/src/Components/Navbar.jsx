import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDollarSign } from "@fortawesome/free-solid-svg-icons";
import { FaPhoneVolume } from "react-icons/fa6";
import { IoMdMailOpen } from "react-icons/io";
import { Link } from 'react-router-dom';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { useState } from 'react';
import logo from "../assets/logo.webp"


const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div>
      {/* Top Bar */}

     <div
  className="py-2 text-sm"
  style={{
    backgroundColor: "#fec658",
    borderBottom: "1px solid #F2F2F2",
    padding: "10px 0"
  }}
>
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
      <span
        className="flex items-center "
        style={{
          color: "#000",
          fontWeight: 600,
          fontSize: "15px",
          fontFamily: "Georgia, serif"
        }}
      >
        <FontAwesomeIcon
          icon={faDollarSign}
          style={{
           fontSize: "15px",
    fontWeight: "900",
    color: "#000",
    stroke: "#000",
    strokeWidth: "30px"
          }}
        />
        Pay Online
      </span>
      <a href="https://www.facebook.com/digitalmarketingking.in/" target="_blank" rel="noopener noreferrer">
        <FaFacebookF style={{color:"#000", fontSize: "1rem", fontWeight: "900"}} />
      </a>
      <a href="https://x.com/dmarketking" target="_blank" rel="noopener noreferrer">
        <FaTwitter style={{color:"#000", fontSize: "1rem", fontWeight: "900"}} />
      </a>
      <a href="https://www.linkedin.com/company/digitalmarketingking/" target="_blank" rel="noopener noreferrer">
        <FaLinkedinIn style={{color:"#000", fontSize: "1rem", fontWeight: "900"}} />
      </a>
      <a href="https://www.instagram.com/digitalmarketingking.in/" target="_blank" rel="noopener noreferrer">
        <FaInstagram style={{color:"#000", fontSize: "1rem", fontWeight: "900"}} />
      </a>
      <a href="https://in.pinterest.com/digitalmarketingking/" target="_blank" rel="noopener noreferrer">
        <FaPinterest style={{color:"#000", fontSize: "1rem", fontWeight: "900"}} />
      </a>
    </div>
  </div>
</div>

    
     <nav
  className="bg-white border-b border-gray-100"
  style={{ padding: "6px 0" }}
>
        <div className="max-w-300 mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <img src={logo} alt="Logo" className="h-18 w-auto object-contain" />
          </div>
          
        
          <ul className="flex items-center gap-10 ml-20">
            <li><Link to="/" className="  font-medium hover:text-yellow-500 transition" style={{ color: "#2e2c2d", fontWeight: 600, fontSize: "17px" , fontFamily: "Poppins, sans-serif"}} >Home</Link></li>
            <li><Link to="/about" className="  font-medium hover:text-yellow-500 transition" style={{ color: "#2e2c2d", fontWeight: 600, fontSize: "17px" , fontFamily: "Poppins, sans-serif"}}>About Us</Link></li>

           
            <li
              className="relative"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <span className="  font-medium cursor-pointer flex items-center gap-1 hover:text-yellow-600 transition" style={{ color: "#2e2c2d", fontWeight: 600, fontSize: "17px" , fontFamily: "Poppins, sans-serif"}}>
                Our Services <FaAngleDown size={12} />
              </span>

              {showDropdown && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 bg-white shadow-xl rounded-lg p-8 min-w-max max-w-6xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 z-50">
                 
                  <div className="text-left">
                    <h3 className="text-yellow-500 font-bold text-lg mb-4 pb-2 border-b-2 border-yellow-500">Website Designing</h3>
                    <ul className="space-y-2  text-sm" style={{color:"#2e2c2d"}}>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Static Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Dynamic Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Ecommerce Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Custom Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Wordpress Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Landing Page Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">MLM Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">News Website Designing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Business Website Design</li>
                    </ul>
                  </div>

               
                  <div className="text-left">
                    <h3 className="text-yellow-500 font-bold text-lg mb-4 pb-2 border-b-2 border-yellow-500">Website Development</h3>
                    <ul className="space-y-2  text-sm" style={{color:"#2e2c2d"}}>
                      <li className="hover:text-yellow-500 cursor-pointer transition">PHP Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Ecommerce Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Wordpress Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Custom Website Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">MLM Software Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Payment Gateway Integration</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Multi Vendor Ecommerce Website</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">CMS Web Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">CRM Software Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Web Portal Development</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">News Portal Development</li>
                    </ul>
                  </div>

                  <div>
                    <div className="text-left mb-6">
                      <h3 className="text-yellow-500 font-bold text-lg mb-4 pb-2 border-b-2 border-yellow-500">Mobile App Development</h3>
                      <ul className="space-y-2  text-sm" style={{color:"#2e2c2d"}}>
                        <li className="hover:text-yellow-500 cursor-pointer transition">Android App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition">IOS App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition">Native App Development</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition">Hybrid App Development</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h3 className="text-yellow-500 font-bold text-lg mb-4 pb-2 border-b-2 border-yellow-500">Graphic Designing</h3>
                      <ul className="space-y-2  text-sm" style={{color:"#2e2c2d"}}>
                        <li className="hover:text-yellow-500 cursor-pointer transition">Business Explainer Video</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition">Logo Designing</li>
                        <li className="hover:text-yellow-500 cursor-pointer transition">Social Media Post Design</li>
                      </ul>
                    </div>
                  </div>

                 
                  <div className="text-left">
                    <h3 className="text-yellow-500 font-bold text-lg mb-4 pb-2 border-b-2 border-yellow-500" >Digital Marketing</h3>
                    <ul className="space-y-2  text-sm" style={{color:"#2e2c2d"}}>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Search Engine Optimization</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Google My Business Service</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Local SEO</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">E-Commerce SEO</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Google Ads</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Google Promotion</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Online Reputation Management</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Performance Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Facebook Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Instagram Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Email Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Social Media Marketing</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Social Media Optimization</li>
                      <li className="hover:text-yellow-500 cursor-pointer transition">Lead Generation</li>
                    </ul>
                  </div>
                </div>
              )}
            </li>
            
            <li><Link to="/portfolio" className="  font-medium hover:text-yellow-500 transition" style={{ color: "#2e2c2d", fontWeight: 600, fontSize: "17px" , fontFamily: "Poppins, sans-serif"}}>Portfolio</Link></li>
            <li><Link to="/blog" className="  font-medium hover:text-yellow-500 transition" style={{ color: "#2e2c2d", fontWeight: 600, fontSize: "17px" , fontFamily: "Poppins, sans-serif"}}>Blogs</Link></li>
            <li><Link to="/contact" className="  font-medium hover:text-yellow-500 transition" style={{ color: "#2e2c2d", fontWeight: 600, fontSize: "17px" , fontFamily: "Poppins, sans-serif"}}>Contact Us</Link></li>
            <div className="hidden lg:inline-block">
  <div
    id="open-button"
    className="bg-black w-18.75 h-12.5 rounded-full flex items-center justify-center cursor-pointer"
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
  )
}

export default Navbar
