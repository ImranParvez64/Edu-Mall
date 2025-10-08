import React from 'react';

const CourseBanner = ({MainTitle,Location}) => {
    return (
        <div className='bg-gray-100'>
            <div className='container mx-auto px-16 p-15'>
                <p className='text-gray-400'>{Location}</p>
                <h1 className='text-5xl font-semibold text-center'>{MainTitle}</h1>
            </div>
        </div>
    );
};

export default CourseBanner;