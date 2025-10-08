import React from 'react';

const BannerCard = ({subtitle,title,button,bannerCardimg}) => {
    return (
        <div>
            <div className='flex bg-[#EDEDED] rounded-xl p-10 gap-4 '>
                <div className='space-y-3'>
                <p className='text-xl text-blue-500'>{subtitle}</p>
                <h1 className='text-2xl font-semibold'>{title}</h1>
                <button className='btn btn-primary px-10 py-3  hover:bg-yellow-500 hover:text-black'>{button}</button>
                </div>
                <div>
                    <img src={bannerCardimg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default BannerCard;