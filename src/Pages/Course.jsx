import React from 'react';
import CourseBanner from '../Components/Shared/CourseBanner';
import AllCards from './HeroComponents/FeaturesCompo/AllCards';

const Course = () => {
    return (
        <div className='container mx-auto px-16 pb-10'>
            
            <CourseBanner Location="Home/Courses" MainTitle="Courses"></CourseBanner> 
            <AllCards></AllCards>
        </div>
    );
};

export default Course;