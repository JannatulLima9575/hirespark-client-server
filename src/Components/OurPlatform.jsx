import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const OurPlatform = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="px-4 sm:px-6 md:px-10 py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          What Users Say
        </h2>
        <Slider {...settings}>

          <div className="px-2 sm:px-3">
            <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://i.ibb.co/3YyJcnBH/image.png"
                  alt="Ayesha Rahman"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-700"
                />
                <div>
                  <h4 className="font-semibold text-lg">Ayesha Rahman</h4>
                  <p className="text-sm text-gray-400">Task Poster</p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                “HireSpark made it so easy to find reliable freelancers for my urgent design task. Highly recommended!”
              </p>
            </div>
          </div>


          <div className="px-2 sm:px-3">
            <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://i.ibb.co/3yY1NYrj/image.png"
                  alt="Nayeem Ahmed"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-700"
                />
                <div>
                  <h4 className="font-semibold text-lg">Nayeem Ahmed</h4>
                  <p className="text-sm text-gray-400">Freelancer</p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                “Thanks to HireSpark, I found amazing clients and steady work. The bidding system is smooth and fair.”
              </p>
            </div>
          </div>

          <div className="px-2 sm:px-3">
            <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://i.ibb.co/0pLWZZx2/image.png"
                  alt="Sarah Karim"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-700"
                />
                <div>
                  <h4 className="font-semibold text-lg">Sarah Karim</h4>
                  <p className="text-sm text-gray-400">Task Poster</p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                “Very professional service. Loved the smooth experience!”
              </p>
            </div>
          </div>

          <div className="px-2 sm:px-3">
            <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://i.ibb.co/ns9k9wsV/image.png"
                  alt="Mahmudul Hasan"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-700"
                />
                <div>
                  <h4 className="font-semibold text-lg">Mahmudul Hasan</h4>
                  <p className="text-sm text-gray-400">Freelancer</p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                “Got paid on time and the communication was awesome.”
              </p>
            </div>
          </div>

          <div className="px-2 sm:px-3">
            <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://i.ibb.co/xSYwRH08/image.png"
                  alt="Tanisha Aktar"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-700"
                />
                <div>
                  <h4 className="font-semibold text-lg">Tanisha Aktar</h4>
                  <p className="text-sm text-gray-400">Task Poster</p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                “I posted a task and got responses within minutes!”
              </p>
            </div>
          </div>

        </Slider>
      </div>
    </section>
  );
};

export default OurPlatform;