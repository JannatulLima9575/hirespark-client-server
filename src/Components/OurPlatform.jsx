import React from 'react';

const testimonials = [
  {
    name: "Ayesha Rahman",
    role: "Task Poster",
    text: "HireSpark made it so easy to find reliable freelancers for my urgent design task. Highly recommended!",
    img: "https://i.ibb.co/7GDRnMg/user1.jpg",
  },
  {
    name: "Nayeem Ahmed",
    role: "Freelancer",
    text: "Thanks to HireSpark, I found amazing clients and steady work. The bidding system is smooth and fair.",
    img: "https://i.ibb.co/KxJfKhW/user2.jpg",
  },
];

const OurPlatform = () => {
    return (
        <section className="px-4 md:px-10 py-16 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        What Users Say
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={t.img}
                alt={t.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
            <p className="text-gray-600">“{t.text}”</p>
          </div>
        ))}
      </div>
    </section>
    );
};

export default OurPlatform;