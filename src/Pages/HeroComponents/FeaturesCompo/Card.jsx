import React from 'react';

const Card = ({card}) => {
    return (
        <div>
            <div className=''>
                <img src={card.img} className='rounded-md pb-2' alt="" />
               <div className='space-y-1 font-normal'>
                 <h3 className='bg-blue-200 text-blue-800 w-max rounded-sm px-2'>{card.category}</h3>
                <h1 className='text-md font-semibold'>{card.title}</h1>
                <h3 className='text-blue-700'>{card.author}</h3>
                <h3 className='text-red-600 font-semibold'>${card.price}</h3>
               </div>
            </div>
        </div>
    );
};

export default Card;