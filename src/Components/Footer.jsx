import React from "react";
import { Link } from 'react-router';

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo & Text */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div>
              <h2 className="text-2xl font-bold text-success">HireSpark</h2>
              <p className="mt-4 text-sm text-gray-400 pb-2">
                Your trusted platform to post tasks, hire freelancers, and get jobs
                done efficiently.
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 text-xl text-white mt-10">
            <Link to="https://www.facebook.com" className="hover:text-green-400"><FaFacebookF /></Link>
            <Link to="https://www.instagram.com/" className="hover:text-green-400"><FaInstagram /></Link>
            <Link to="https://x.com/" className="hover:text-green-400"><FaXTwitter /></Link>
            <Link to="https://www.linkedin.com/" className="hover:text-green-400"><FaLinkedinIn /></Link>
            <Link to="https://www.youtube.com/" className="hover:text-green-400"><FaYoutube /></Link>
          </div>
        </div>

        {/* Discover */}
        <div>
          <h3 className="font-semibold text-gray-400 mb-3">Discover</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <Link to="/" className="hover:text-green-400">Home</Link>
            <Link to="/add-task" className="hover:text-green-400">Add Task</Link>
            <Link to="/browse-tasks" className="hover:text-green-400">Browse Tasks</Link>
            <Link to="/my-posted-tasks" className="hover:text-green-400">My Tasks</Link>
            <Link to="/auth/login" className="hover:text-green-400">Login/Signup</Link>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-gray-400 mb-3">Resources</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <Link to="/" className="hover:text-green-400">Help Center</Link>
            <Link to="/" className="hover:text-green-400">Community</Link>
            <Link to="/" className="hover:text-green-400">Blog</Link>
            <Link to="/" className="hover:text-green-400">Guides</Link>
            <Link to="/" className="hover:text-green-400">Contact</Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-gray-400 mb-3">Company</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <Link to="/" className="hover:text-green-400">About Us</Link>
            <Link to="/" className="hover:text-green-400">Careers</Link>
            <Link to="/" className="hover:text-green-400">Press</Link>
            <Link to="/" className="hover:text-green-400">Partners</Link>
            <Link to="/" className="hover:text-green-400">Privacy</Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto border-t border-gray-700 mt-4 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-2">
        <p className="">© {new Date().getFullYear()} Freelance Task Marketplace</p>
        <div className="flex gap-4">
          <Link to="/" className="hover:text-green-400">Terms</Link>
          <Link to="/" className="hover:text-green-400">Privacy</Link>
          <Link to="/" className="hover:text-green-400">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;