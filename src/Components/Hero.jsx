import React from 'react';

const Hero = () => {
    return (
        <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        {/* Left - Images */}
        <div className="flex-1 grid grid-cols-2 gap-4">
          <img
            src="https://i.ibb.co/F4dnyFf2/image.png"
            alt="freelancer1"
            className="rounded-xl shadow-md"
          />
          <img
            src="https://i.ibb.co/rRKxG78C/image.png"
            alt="freelancer2"
            className="rounded-xl shadow-md"
          />
          <img
            src="https://i.ibb.co/hxsfFbLV/image.png"
            alt="freelancer3"
            className="rounded-xl shadow-md"
          />
          <img
            src="https://i.ibb.co/SXKdF2NB/image.png"
            alt="freelancer4"
            className="rounded-xl shadow-md"
          />
        </div>

        {/* Right - Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Connect with skilled <span className="text-green-600">freelancers</span> <br />
            and get your tasks done <span className="text-green-600">seamlessly</span>.
          </h1>
          <p className="text-gray-600 mt-4 mb-6">
            Discover your ideal task community to post tasks, bid on projects, and collaborate with talented freelancers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="btn btn-success">Browse Tasks</button>
            <button className="btn btn-outline btn-success">Sign Up</button>
          </div>
        </div>
      </div>
    </section>
    );
};

export default Hero;