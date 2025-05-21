import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router";
import Home from './../Components/Home';

const RootLayout = () => {
  return (
    <div className="bg-blue-50 min-h-screen flex flex-col">
      <Navbar />
      <div className="min-h-[80vh]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default RootLayout;
