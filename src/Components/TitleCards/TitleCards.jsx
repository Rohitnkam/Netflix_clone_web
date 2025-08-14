import React, { useEffect, useRef, useState } from 'react';
import "./TitleCards.css";
import cards_data from '../../assets/cards/Cards_data';
import { Link } from 'react-router-dom';

function TitleCards({ title, category }) {

  const [apiData, setApidata] = useState([]);

  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2ZjAzYzE2MmY4OWNiOTlkNGZmOTc3ODU4NDM4NTYxOSIsIm5iZiI6MTc1NDQ3Njg4Mi40NzIsInN1YiI6IjY4OTMzMTUyNTM0MmM4OTMyNTFkNWU4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.BUxmNYSAKAmT8Do3JaQdDJ6mhiwPkoEm-UibLJdDk7M'
    }
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApidata(res.results))
      .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel', handleWheel);
  }, []);

  return (

    <div className='titlecards'>

      <h2> {title ? title : "Popular on Netflix"} </h2>

      <div className="card-list" ref={cardsRef}>

        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>

            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>

          </Link>
        })}

      </div>

    </div>
  )
}

export default TitleCards;