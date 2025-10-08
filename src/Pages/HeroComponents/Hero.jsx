import React from 'react';

const Hero = () => {
    return (
        <div className='bg-[#EEF0F4]'>
           <div className='flex justify-between container px-16 mx-auto pt-10'>
            {/* left */}
            <div className='py-15 space-y-8 font-semibold'>
                <p className='text-2xl text-blue-500'>Keep Learning</p>
                <h1 className='text-5xl'>Connect With Our <br /> Expert</h1>
                <p className='text-2xl font-normal'>Acquire global knowledge and build your <br /> professional skills</p>
                <button className='btn btn-primary px-16 py-6 text-lg hover:bg-yellow-500 hover:text-black'>Find Courses</button>
            </div>
            {/* right */}
            <div>
                <img src="https://edumall-4437.kxcdn.com/main/wp-content/uploads/sites/2/2021/03/course-hub-hero-image.png" alt="" />
            </div>
            </div> 
        </div>
    );
};

export default Hero;