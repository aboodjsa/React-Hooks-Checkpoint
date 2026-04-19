import React from "react";
import { useParams, Link } from "react-router-dom";

const MovieDescription = ({ movies }) => {
  // Get id from URL
  const { id } = useParams();

  // Find movie by id
  const movie = movies.find((movie) => movie.id === Number(id));

  // If movie doesn't exist
  if (!movie) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "white" }}>
        <h2>Movie not found</h2>
        <Link to="/">
          <button>Back Home</button>
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "auto",
        padding: "40px 20px",
        textAlign: "center",
        color: "white"
      }}
    >
      <h1 style={{ color: "#ffd369", marginBottom: "20px" }}>{movie.title}</h1>

      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "280px",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
          marginBottom: "25px"
        }}
      />

      <p
        style={{
          maxWidth: "700px",
          margin: "0 auto 20px",
          fontSize: "18px",
          lineHeight: "1.6",
          color: "#eee"
        }}
      >
        {movie.description}
      </p>

      <h3 style={{ color: "#ffcc70" }}>Rating: {"⭐".repeat(movie.rating)}</h3>

      <div style={{ margin: "30px 0" }}>
        <iframe
          width="760"
          height="415"
          src={movie.trailer}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
          style={{
            maxWidth: "100%",
            borderRadius: "14px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.35)"
          }}
        ></iframe>
      </div>

      <Link to="/">
        <button>⬅ Back Home</button>
      </Link>
    </div>
  );
};

export default MovieDescription;