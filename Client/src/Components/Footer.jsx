import React from "react";
import { Link } from "react-router-dom";
import whatsapp_icon from "../assets/whatsapp_icon.png";
import instagram_icon from "../assets/instagram_icon.png";
import pintrest_icon from "../assets/pintrest_icon.png";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 border-t border-gray-300 mt-12">
      <div className="max-w-6xl mx-auto py-10 px-6 flex flex-col items-center text-center gap-6">
        {/* Logo / Title */}
        <Link to="/home" className="text-2xl font-bold text-blue-600 hover:text-blue-700">
          E-Notes Sharing
        </Link>

        {/* Links */}
        <ul className="flex flex-wrap justify-center gap-6 text-lg font-medium">
          <Link to="/home" className="hover:text-blue-600 transition">Home</Link>
          <Link to="/aboutus" className="hover:text-blue-600 transition">About Us</Link>
          <Link to="/profile" className="hover:text-blue-600 transition">Profile</Link>
          <Link to="/explore" className="hover:text-blue-600 transition">Explore</Link>
        </ul>

        {/* Social Media */}
        <div className="flex gap-5 items-center justify-center mt-2">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src={whatsapp_icon} alt="WhatsApp" className="h-6 w-6 cursor-pointer hover:scale-110 transition" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="Instagram" className="h-6 w-6 cursor-pointer hover:scale-110 transition" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src={pintrest_icon} alt="Pinterest" className="h-6 w-6 cursor-pointer hover:scale-110 transition" />
          </a>
        </div>

        {/* Divider */}
        <div className="w-2/3 border-t border-gray-300 mt-4" />

        {/* Copyright */}
        <p className="text-sm text-gray-500 mt-2">
          © {new Date().getFullYear()} <b>E-Notes Sharing</b>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
