import React, { useEffect, useState } from 'react';
import Title from '../../../Components/TextComponents/Title';

const Level = () => {
    const [category, setCategory] = useState([]);

    useEffect(() =>
    {fetch("category.json")
        .then((res) => res.json())
        .then((data) => setCategory(data))}
        , [])
return (
    <div>
        <div className='flex justify-between items-center'>
            <div>
                <Title textTitle="Explore Featured Courses"></Title>
            </div>
            <div className='flex gap-4 pl-35'>
                {
                    category.map(category =>(
                        <button className='text-sm font-semibold cursor-pointer hover:text-blue-700'>{category.name}</button>
                    ))
                }
            </div>
        </div>
    </div>
);
};

export default Level;