import React from "react";
import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const Hero = () => {
  return (
    <section className="min-h-[70vh] py-14 px-4 md:px-8 lg:px-16 bg-base-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:mt-20 items-center gap-12">
        {/* Left - Auto Slider */}
        <div className="w-full md:w-1/2">
          <Carousel
            autoPlay
            infiniteLoop
            interval={3000}
            showThumbs={false}
            showStatus={false}
            showIndicators={false}
            className="rounded-xl shadow-md"
          >
            <div>
              <img
                src="https://i.ibb.co/F4dnyFf2/image.png"
                alt="freelancer1"
                className="h-80 object-cover rounded-xl"
              />
            </div>
            <div>
              <img
                src="https://i.ibb.co/rRKxG78C/image.png"
                alt="freelancer2"
                className="h-80 object-cover rounded-xl"
              />
            </div>
            <div>
              <img
                src="https://i.ibb.co/hxsfFbLV/image.png"
                alt="freelancer3"
                className="h-80 object-cover rounded-xl"
              />
            </div>
            <div>
              <img
                src="https://i.ibb.co/SXKdF2NB/image.png"
                alt="freelancer4"
                className="h-80 object-cover rounded-xl"
              />
            </div>
          </Carousel>
        </div>

        {/* Right - Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            Connect with skilled{" "}
            <span className="text-green-600 dark:text-green-400">
              <Typewriter
                words={["freelancers", "developers", "designers", "editors"]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>{" "}
            and get your tasks done{" "}
            <span className="text-green-600 dark:text-green-400">seamlessly</span>.
          </h1>
          <p className="text-gray-600 mt-4 mb-6 dark:text-gray-300">
            Discover your ideal task community to post tasks, bid on projects,
            and collaborate with talented freelancers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <div className="flex gap-2 justify-center items-center flex-wrap">
              <Link
                to="/browse-tasks"
                className="btn btn-success rounded-4xl px-3 py-2 text-[14px] md:px-6 md:py-2 md:text-sm"
              >
                Browse Tasks
              </Link>
              <Link
                to="/auth/login"
                className="btn btn-outline btn-success rounded-4xl px-3 py-2 text-[14px] md:px-6 md:py-2 md:text-sm"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;