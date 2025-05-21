import React from 'react';
import Hero from '../Components/Hero';
import Community from '../Components/Community';
import Gig from '../Components/Gig';
import Horizons from '../Components/Horizons';
import HowItWorks from '../Components/HowItWorks';
import OurPlatform from '../Components/OurPlatform';
// import FeaturedTasks from '../Components/FeaturedTasks';

const Home = () => {
    return (
        <div>
            <Hero/>
            {/* <FeaturedTasks/> */}
            <Horizons/>
            <HowItWorks/>
            <OurPlatform/>
            <Gig/>
            <Community/>
        </div>
    );
};

export default Home;