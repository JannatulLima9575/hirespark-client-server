import React from 'react';

const gigs = [
  {
    title: 'Enhance your digital footprint',
    subtitle: 'Web Development',
    description: 'Partner with developers to create impactful websites.',
    image: 'https://i.ibb.co/bM1ZSWMC/image.png',
  },
  {
    title: 'Shape your visual identity',
    subtitle: 'Design',
    description: 'Collaborate with creative designers for unique projects.',
    image: 'https://i.ibb.co/jvHK6KvT/image.png',
  },
  {
    title: 'Captivate with engaging narratives',
    subtitle: 'Writing',
    description: 'Work with writers to craft compelling stories.',
    image: 'https://i.ibb.co/MDCFFNxV/image.png',
  },
  {
    title: 'Expand your market influence',
    subtitle: 'Marketing',
    description: "Team up with marketers to elevate your brand’s reach.",
    image: 'https://i.ibb.co/GfW5bPTg/image.png',
  },
];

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
          {gigs.map((gig, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 overflow-hidden backdrop-blur active:backdrop-blur-sm cursor-pointer"
            >
              <img
                src={gig.image}
                alt={gig.title}
                className="w-full h-auto rounded-xl object-cover"
              />
              <div className="py-2">
                <p className="text-sm text-gray-500 dark:text-gray-400">{gig.subtitle}</p>
                <h3 className="text-lg pt-2 font-semibold text-gray-800 dark:text-white">{gig.title}</h3>
                <p className="text-sm pt-2 text-gray-600 dark:text-gray-300 mt-1">{gig.description}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gig;