import React from 'react';

const gigs = [
  {
    title: 'Enhance your digital footprint',
    description: 'Boost your online presence with powerful solutions.',
    image: 'https://i.ibb.co/1LcpmpS/freelancer-gig1.jpg',
  },
  {
    title: 'Shape your visual identity',
    description: 'Collaborate with visual designers for unique projects.',
    image: 'https://i.ibb.co/zPGqf0J/freelancer-gig2.jpg',
  },
  {
    title: 'Captivate with engaging narratives',
    description: 'Hire writers to craft compelling content.',
    image: 'https://i.ibb.co/NrzHHdZ/freelancer-gig3.jpg',
  },
  {
    title: 'Expand your market influence',
    description: 'Use marketing freelancers to increase your reach.',
    image: 'https://i.ibb.co/vXtGrZq/freelancer-gig4.jpg',
  },
];

const Gig = () => {
    return (
           <section className="py-16 px-4 bg-base-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-success">
          Explore New Freelance Gigs
        </h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
          {gigs.map((gig, index) => (
            <div
              key={index}
              className="card bg-white dark:bg-base-200 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <figure>
                <img src={gig.image} alt={gig.title} className="w-full h-40 object-cover" />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-lg">{gig.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{gig.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
};

export default Gig;