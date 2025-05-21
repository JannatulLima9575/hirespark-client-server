import React from "react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <section className="min-h-[70vh] py-14 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:mt-20 items-center gap-12">
        {/* Left - Slider */}
        <div className="w-full md:w-1/2">
          <div className="carousel w-full rounded-xl shadow-md">
            <div id="slide1" className="carousel-item relative w-full">
              <img
                src="https://i.ibb.co/F4dnyFf2/image.png"
                className="w-full h-80 object-cover rounded-xl"
                alt="freelancer1"
              />
              <a href="#slide4" className="btn btn-circle absolute left-2 top-1/2 transform -translate-y-1/2">❮</a>
              <a href="#slide2" className="btn btn-circle absolute right-2 top-1/2 transform -translate-y-1/2">❯</a>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
              <img
                src="https://i.ibb.co/rRKxG78C/image.png"
                className="w-full h-80 object-cover rounded-xl"
                alt="freelancer2"
              />
              <a href="#slide1" className="btn btn-circle absolute left-2 top-1/2 transform -translate-y-1/2">❮</a>
              <a href="#slide3" className="btn btn-circle absolute right-2 top-1/2 transform -translate-y-1/2">❯</a>
            </div>
            <div id="slide3" className="carousel-item relative w-full">
              <img
                src="https://i.ibb.co/hxsfFbLV/image.png"
                className="w-full h-80 object-cover rounded-xl"
                alt="freelancer3"
              />
              <a href="#slide2" className="btn btn-circle absolute left-2 top-1/2 transform -translate-y-1/2">❮</a>
              <a href="#slide4" className="btn btn-circle absolute right-2 top-1/2 transform -translate-y-1/2">❯</a>
            </div>
            <div id="slide4" className="carousel-item relative w-full">
              <img
                src="https://i.ibb.co/SXKdF2NB/image.png"
                className="w-full h-80 object-cover rounded-xl"
                alt="freelancer4"
              />
              <a href="#slide3" className="btn btn-circle absolute left-2 top-1/2 transform -translate-y-1/2">❮</a>
              <a href="#slide1" className="btn btn-circle absolute right-2 top-1/2 transform -translate-y-1/2">❯</a>
            </div>
          </div>
        </div>

        {/* Right - Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Connect with skilled <span className="text-green-600">freelancers </span>
            and get your tasks done <span className="text-green-600">seamlessly</span>.
          </h1>
          <p className="text-gray-600 mt-4 mb-6">
            Discover your ideal task community to post tasks, bid on projects,
            and collaborate with talented freelancers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link to="/browse-tasks" className="btn btn-success rounded-4xl px-6 py-2 text-sm">
              Browse Tasks
            </Link>
            <Link to="/auth/login" className="btn btn-outline btn-success rounded-4xl px-6 py-2 text-sm">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;