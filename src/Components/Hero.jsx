import React from "react";

const Hero = () => {
  return (
    <section className="bg-white py-14 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Left - Images */}
        <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-4">
          {/* Small Image */}
          <img
            src="https://i.ibb.co/F4dnyFf2/image.png"
            alt="freelancer1"
            className="w-full h-full object-cover rounded-xl shadow-md 
           transition-transform duration-500 ease-in-out 
           hover:scale-105"
          />

          {/* Large Image */}
          <img
            src="https://i.ibb.co/rRKxG78C/image.png"
            alt="freelancer2"
            className="rounded-xl shadow-md object-cover w-full h-full row-span-2 rounded-xl shadow-md 
           transition-transform duration-500 ease-in-out 
           hover:scale-105"
          />

          {/* Large Image */}
          <img
            src="https://i.ibb.co/hxsfFbLV/image.png"
            alt="freelancer3"
            className="rounded-xl shadow-md object-cover w-full h-full row-span-2 rounded-xl shadow-md 
           transition-transform duration-500 ease-in-out 
           hover:scale-105"
          />

          {/* Small Image */}
          <img
            src="https://i.ibb.co/SXKdF2NB/image.png"
            alt="freelancer4"
            className="rounded-xl shadow-md object-cover w-full h-full rounded-xl shadow-md 
           transition-transform duration-500 ease-in-out 
           hover:scale-105"
          />
        </div>

        {/* Right - Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Connect with skilled{" "}
            <span className="text-green-600">freelancers </span>
            and get your tasks done{" "}
            <span className="text-green-600">seamlessly</span>.
          </h1>
          <p className="text-gray-600 mt-4 mb-6">
            Discover your ideal task community to post tasks, bid on projects,
            and collaborate with talented freelancers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="btn btn-success rounded-lg px-6 py-2 text-sm">
              Browse Tasks
            </button>
            <button className="btn btn-outline btn-success rounded-lg px-6 py-2 text-sm">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
