import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router";
import Hero from "../Components/Hero";

const RootLayout = () => {
  return (
    <div className="bg-blue-50 min-h-screen flex flex-col">
        <div className="">
      <Navbar />
      <Hero/>
      <div className="flex-1">
        <Outlet>
            
        </Outlet>
      </div>
      <Footer />
      </div>
    </div>
  );
};

export default RootLayout;
