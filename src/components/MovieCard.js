import React from "react";
import { Link } from "react-router-dom";

// MovieCard receives one movie as props
const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div
        style={{
          width: "270px",
          backgroundColor: "white",
          color: "#222",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          cursor: "pointer"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
          e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.35)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.25)";
        }}
      >
        <img
          src={movie.posterURL}
          alt={movie.title}
          style={{
            width: "100%",
            height: "360px",
            objectFit: "cover"
          }}
        />

        <div style={{ padding: "18px" }}>
          <h3 style={{ marginBottom: "10px", color: "#111" }}>{movie.title}</h3>

          <p style={{ fontSize: "14px", color: "#555", minHeight: "60px" }}>
            {movie.description.length > 90
              ? movie.description.substring(0, 90) + "..."
              : movie.description}
          </p>

          <p
            style={{
              marginTop: "12px",
              fontWeight: "bold",
              color: "#ff9800",
              fontSize: "16px"
            }}
          >
            {"⭐".repeat(movie.rating)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
