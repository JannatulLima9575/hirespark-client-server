import React from 'react';

const Community = () => {
    return (
            <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Left: Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="https://i.ibb.co/kgCP5SP3/image.png"
            alt="Freelancer Dashboard"
            className="rounded-xl shadow-xl"
          />
        </div>

        {/* Right: Text */}
        <div className="w-full lg:w-1/2">
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
            Connecting you with top talent
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Discover skilled freelancers for your needs
          </h1>
          <p className="text-gray-600 mb-6 text-lg">
            Join a community of professionals ready to tackle your projects.
          </p>
          <p className="text-gray-500 mb-8">
            Browse tasks and find the perfect match for your project. From
            design to development, we have experts ready to help.
          </p>
          <button className="bg-green-600 text-white px-6 py-3 rounded-md text-lg hover:bg-green-700 transition">
            Start now
          </button>
        </div>
      </div>
    </section>
    );
};

export default Community;