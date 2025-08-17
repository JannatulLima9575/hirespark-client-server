import React from 'react';

const Gig = () => {
  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

        {/* Left Text Section */}
        <div className="lg:col-span-2 md:px-8 pt-3 space-y-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Explore new freelance gigs
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-base">
            Join a vibrant community of freelancers and clients. Discover diverse tasks and connect with the right talent for your project.
          </p>
        </div>

        {/* Right Cards Section */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-5">
          
          {/* Card 1 - Web Development */}
          <div className="bg-white dark:bg-gray-800 md:p-1 overflow-hidden backdrop-blur active:backdrop-blur-sm cursor-pointer">
            <img
              src="https://i.ibb.co/bM1ZSWMC/image.png"
              alt="Web Development"
              className="w-full h-auto rounded-xl object-cover"
            />
            <div className="py-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Web Development</p>
              <h3 className="text-lg pt-2 font-semibold text-gray-800 dark:text-white">Enhance your digital footprint</h3>
              <p className="text-sm pt-2 text-gray-600 dark:text-gray-300 mt-1">
                Partner with developers to create impactful websites.
              </p>
            </div>
          </div>

          {/* Card 2 - Design */}
          <div className="bg-white dark:bg-gray-800 md:p-1 overflow-hidden backdrop-blur active:backdrop-blur-sm cursor-pointer">
            <img
              src="https://i.ibb.co/jvHK6KvT/image.png"
              alt="Design"
              className="w-full h-auto rounded-xl object-cover"
            />
            <div className="py-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Design</p>
              <h3 className="text-lg pt-2 font-semibold text-gray-800 dark:text-white">Shape your visual identity</h3>
              <p className="text-sm pt-2 text-gray-600 dark:text-gray-300 mt-1">
                Collaborate with creative designers for unique projects.
              </p>
            </div>
          </div>

          {/* Card 3 - Writing */}
          <div className="bg-white dark:bg-gray-800 md:p-1 overflow-hidden backdrop-blur active:backdrop-blur-sm cursor-pointer">
            <img
              src="https://i.ibb.co/MDCFFNxV/image.png"
              alt="Writing"
              className="w-full h-auto rounded-xl object-cover"
            />
            <div className="py-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Writing</p>
              <h3 className="text-lg pt-2 font-semibold text-gray-800 dark:text-white">Captivate with engaging narratives</h3>
              <p className="text-sm pt-2 text-gray-600 dark:text-gray-300 mt-1">
                Work with writers to craft compelling stories.
              </p>
            </div>
          </div>

          {/* Card 4 - Marketing */}
          <div className="bg-white dark:bg-gray-800 md:p-1 overflow-hidden backdrop-blur active:backdrop-blur-sm cursor-pointer">
            <img
              src="https://i.ibb.co/GfW5bPTg/image.png"
              alt="Marketing"
              className="w-full h-auto rounded-xl object-cover"
            />
            <div className="py-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Marketing</p>
              <h3 className="text-lg pt-2 font-semibold text-gray-800 dark:text-white">Expand your market influence</h3>
              <p className="text-sm pt-2 text-gray-600 dark:text-gray-300 mt-1">
                Team up with marketers to elevate your brand’s reach.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Gig;