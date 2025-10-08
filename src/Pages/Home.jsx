import React from 'react';
import Hero from './HeroComponents/Hero';
import Banner from './HeroComponents/Banner';
import FeaturesCourse from './HeroComponents/FeaturesCourse';

const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <Banner></Banner>
            <FeaturesCourse></FeaturesCourse>
        </div>
    );
};

export default Home;