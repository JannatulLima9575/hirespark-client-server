import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content py-10 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold text-success">HireSpark</h2>
          <p className="mt-2 text-sm">
            Your trusted platform to post tasks, hire freelancers, and get jobs
            done efficiently.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-success mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <a href="/" className="link link-hover">
                Home
              </a>
            </li>
            <li>
              <a href="/tasks" className="link link-hover">
                Browse Tasks
              </a>
            </li>
            <li>
              <a href="/add-task" className="link link-hover">
                Add Task
              </a>
            </li>
            <li>
              <a href="/my-posts" className="link link-hover">
                My Posted Tasks
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-success mb-2">Contact Us</h3>
          <p>
            Email: <a className="link link-hover">support@hirespark.com</a>
          </p>
          <p>Phone: +880 123 456 789</p>
          <p>Location: Dhaka, Bangladesh</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-semibold text-success mb-2">Follow Us</h3>
          <div className="flex gap-4 mt-2 text-xl">
            <a href="#">
              <FaFacebookF className="hover:text-success" />
            </a>
            <a href="#">
              <FaTwitter className="hover:text-success" />
            </a>
            <a href="#">
              <FaLinkedinIn className="hover:text-success" />
            </a>
            <a href="#">
              <FaGithub className="hover:text-success" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center mt-10 text-sm text-gray-500">
        © {new Date().getFullYear()} HireSpark. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
