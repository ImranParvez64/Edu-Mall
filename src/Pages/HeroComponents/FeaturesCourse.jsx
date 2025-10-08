import React from 'react';
import Level from './FeaturesCompo/Level';
import AllCards from './FeaturesCompo/AllCards';

const FeaturesCourse = () => {
    return (
        <div className='container mx-auto px-16 pb-10'>
            <Level></Level>
            <AllCards></AllCards>
        </div>
    );
};

export default FeaturesCourse;