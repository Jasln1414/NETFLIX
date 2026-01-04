import React, { useState, useEffect, useRef } from 'react';
import './TitleCards.css';

import { Link } from 'react-router-dom';


const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);  // Make sure apiData is always an array
  const cardsRef = useRef();
  
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNmE2ZTUxMjRjZGU2M2YzOWZmNmQyNWEyNjg4YmE4NiIsIm5iZiI6MTczNDczMTkxOS4xODMsInN1YiI6IjY3NjVlODhmMzMwYmNlNmVjOTkwZTcwMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lakXFKOmlUjd9qYlKRNKPnGnIfvyxL5RdTtel6K0Vlc'
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += e.deltaY;
    }
  };

  useEffect(() => {
    const categoryParam = category ? category : 'now_playing'; // Default category if none is provided
    
    // Fetch data from the API
    fetch(`https://api.themoviedb.org/3/movie/${categoryParam}?language=en-US&page=1`, options)
      .then((res) => res.json())
      .then((res) => setApiData(res.results || []))  // Ensure results are always an array
      .catch((err) => console.error(err));

    if (cardsRef.current) {
      cardsRef.current.addEventListener('wheel', handleWheel);
    }

    // Cleanup event listener when the component unmounts or is updated
    return () => {
      if (cardsRef.current) {
        cardsRef.current.removeEventListener('wheel', handleWheel);
      }
    };
  }, [category]);  // Dependency array to re-run when category changes
   return (
    <div className='title-cards'>
        <h2>{title?title:'Popular on Netflix'}</h2>
        <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
    return (
        <Link to={`/player/${card.id}`} className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt={card.original_title} />
            <p>{card.original_title}</p>
        </Link>
    );
})}

        </div>
      
    </div>
  );
}
 

export default TitleCards;


















