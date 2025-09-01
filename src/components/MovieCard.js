import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.title} />
      <div className="movie-card-content">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        <p className="rating">Note: {movie.rating}/5</p>
      </div>
    </div>
  );
};

export default MovieCard;
