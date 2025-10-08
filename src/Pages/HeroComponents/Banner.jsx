import React from 'react';
import BannerCard from './BannerComponents/BannerCard';

const Banner = () => {
    return (
        <div className='py-10'>
            <div className='flex container mx-auto px-16 justify-between gap-5'>
                <BannerCard title="Online Courses from EduMall University" subtitle="New Certificates" button="Find out more" bannerCardimg="https://edumall-4437.kxcdn.com/main/wp-content/uploads/sites/2/2020/08/banner-image-04.png"></BannerCard>
                <BannerCard title="Master Your Coding Skills In Lockdown" subtitle="
New Collection
" button="View Courses" bannerCardimg="https://edumall-4437.kxcdn.com/main/wp-content/uploads/sites/2/2020/08/banner-image-04.png"></BannerCard>
               
            </div>
        </div>
    );
};

export default Banner;