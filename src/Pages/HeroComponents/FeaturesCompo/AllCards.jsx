import React, { useEffect, useState } from 'react';
import Card from './Card';

const AllCards = () => {
    const [cards, setCards] = useState([]);
    useEffect(()=> {
    fetch("card.json")
    .then((res) => res.json())
    .then((data) => setCards(data))
}, [])




return (
    <div className='grid grid-cols-4 gap-4 pt-10'>
        {
            cards.map(card => 
            <Card card={card}></Card>
            )
        }
    </div>
);
};

export default AllCards;