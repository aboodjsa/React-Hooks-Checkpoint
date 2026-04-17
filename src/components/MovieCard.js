import React from "react";
// MovieCard component receives a movie object as a prop
const MovieCard = ({ movie }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        width: "250px",
        padding: "10px",
        backgroundColor: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
        {/* Movie Poster */}
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
          borderRadius: "6px"
        }}
      />

      <h3>{movie.title}</h3>

      <p>{movie.description}</p>

      <p>⭐ {movie.rating}</p>
    </div>
  );
};

export default MovieCard;