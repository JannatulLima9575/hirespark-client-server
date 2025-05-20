import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router";
import Home from './../Components/Home';

const RootLayout = () => {
  return (
    <div className="bg-blue-50 min-h-screen flex flex-col">
        <div className="">
      <Navbar />
      <div className="flex-1">
         <Home/>
        <Outlet>
              
        </Outlet>
      </div>
      <Footer/>
      </div>
    </div>
  );
};

export default RootLayout;
