// Footer.jsx
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#fcfcfc] text-black px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48 py-12">
      {/* Top Section */}
      <div className="text-center mb-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f37112]">
          Let's Make Something Amazing Together
        </h1>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-center md:justify-evenly gap-6 md:gap-10 mb-8 text-center md:text-left">
        {/* Home Section */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-[#f37112]">
            Home
          </h2>
          <ul className="space-y-2">
            <li className="hover:text-gray-400 cursor-pointer">Services</li>
            <li className="hover:text-gray-400 cursor-pointer">Pricing</li>
            <li className="hover:text-gray-400 cursor-pointer">About</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-[#f37112]">
            Contact Us
          </h2>
          <ul className="space-y-2">
            <li>24 Lekki Street, Lagos, Nigeria</li>
            <li>Call: +234 1234 5678</li>
            <li>Email: 0xH8y@example.com</li>
          </ul>
        </div>

        {/* Learn More Section */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-[#f37112]">
            Learn More
          </h2>
          <ul className="space-y-2">
            <li className="hover:text-gray-400 cursor-pointer">How It Works</li>
            <li className="hover:text-gray-400 cursor-pointer">
              Privacy Policy
            </li>
            <li className="hover:text-gray-400 cursor-pointer">FAQ</li>
          </ul>
        </div>
      </div>

      {/* Social Media Section */}
      <div className="flex justify-center gap-4 sm:gap-6 mt-4 text-xl">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f37112] hover:text-gray-400"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f37112] hover:text-gray-400"
        >
          <FaTwitter />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f37112] hover:text-gray-400"
        >
          <FaInstagram />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f37112] hover:text-gray-400"
        >
          <FaLinkedinIn />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
