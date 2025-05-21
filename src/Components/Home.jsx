import React from "react";
import Hero from "./Hero";
import Gig from "./Gig";
import Horizons from "./Horizons";
import OurPlatform from "./OurPlatform";
import Community from "./Community";
// import FeaturedTasks from "./FeaturedTasks";
import HowItWorks from "./HowItWorks";

const Home = () => {
  return (
    <div className="">
      <Hero />
      {/* <FeaturedTasks/> */}
      <HowItWorks/>
      <Horizons/>
      <OurPlatform/>
      <Gig />
      <Community/>
    </div>
  );
};

export default Home;
