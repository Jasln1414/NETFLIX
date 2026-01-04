
import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow from '../../assets/back_arrow_icon.png';
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const { id } = useParams();
  const navigate=useNavigate();
  const [apiData, setApiData] = useState({
    name: '',
    key: '',
    published_at: '',
    type: ''
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNmE2ZTUxMjRjZGU2M2YzOWZmNmQyNWEyNjg4YmE4NiIsIm5iZiI6MTczNDczMTkxOS4xODMsInN1YiI6IjY3NjVlODhmMzMwYmNlNmVjOTkwZTcwMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lakXFKOmlUjd9qYlKRNKPnGnIfvyxL5RdTtel6K0Vlc'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0])) // Set the API data correctly
      .catch(err => console.error(err));
  }, [id]);

  return (
    <>
    <div className="player">
   <img
  src={back_arrow}
  alt="Back arrow"
  onClick={() => {
    console.log('Back arrow clicked');
    navigate(-1);
  }}
  className="back-arrow"
/>
      {/* YouTube iframe */}
      {apiData.key && (
        <iframe
          className="player-iframe"
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title="trailer"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      )}

      {/* Player info */}
      <div className="player-info">
        <p>{apiData.published_at?.slice(0, 10)}</p> {/* Display date */}
        <p>{apiData.name}</p> {/* Display name */}
        <p>{apiData.type}</p> {/* Display type */}
      </div>
      </div>
    </>
  );
};

export default Player;
