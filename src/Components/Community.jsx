import React from "react";

const Community = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 w-full py-16 px-4 sm:px-6 md:px-10 lg:px-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Image */}
        <div className="w-full md:w-1/2 order-1 md:order-none">
          <img
            src="https://i.ibb.co/kgCP5SP3/image.png"
            alt="Freelancer Dashboard"
            className="rounded-xl shadow-xl w-full h-auto"
          />
        </div>

        {/* Text */}
        <div className="w-full order-2 md:order-none md:w-1/2 text-center md:text-left">
          <p className="text-sm text-gray-500 dark:text-white uppercase tracking-wide mb-2">
            Connecting you with top talent
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white  mb-6 leading-tight">
            Discover skilled freelancers for your needs
          </h1>
          <p className="text-gray-600 mb-4 text-base dark:text-white md:text-lg">
            Join a community of professionals ready to tackle your projects.
          </p>
          <p className="text-gray-500 mb-8 text-sm dark:text-white md:text-base">
            Browse tasks and find the perfect match for your project. From
            design to development, we have experts ready to help.
          </p>
          <button className="bg-green-600 text-white px-5 py-2 rounded-full text-sm sm:text-base hover:bg-green-700 transition">
            Start now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Community;
