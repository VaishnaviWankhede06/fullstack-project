import React from "react";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
const FooterSection = () => {
  return (
    <footer className="bg-[#045366] text-white py-10 px-6 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Institute Info */}
        <div>
          <h3 className="text-2xl font-bold mb-2 text-[#35AC81]">SkillOrbit</h3>
          <p className="text-sm">
            A leading offline training institute for NEET, JEE, 11-12th Science & Commerce,
            Polytechnic, Competitive Exams, and Foundation Batches from Nursery to 10th.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold mb-3 text-[#35AC81]">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/admissions" className="hover:underline">Admission</Link></li>
            <li><Link to="/gallery" className="hover:underline">Gallery</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold mb-3 text-[#35AC81]">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> Shedegaon, Chimur, Maharashtra
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> <a href="tel:+919876543210" className="hover:underline">+91 98765 43210</a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> <a href="mailto:info@shiksha.com" className="hover:underline">info@shiksha.com</a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-xl font-semibold mb-3 text-[#35AC81]">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#35AC81]">
              <FaFacebookF size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#35AC81]">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-10 text-sm text-gray-300 border-t border-gray-600 pt-4">
        &copy; {new Date().getFullYear()} Shiksha Institute. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
