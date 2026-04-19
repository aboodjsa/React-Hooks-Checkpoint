import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieDescription from "./pages/MovieDescription";

function App() {
  // State that stores the list of movies
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Breaking Bad",
      description:
        "A high school chemistry teacher turns to making meth after being diagnosed with cancer.",
      posterURL:
        "https://m.media-amazon.com/images/I/81VStYnDGrL.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/HhesaQXLuRY"
    },
    {
      id: 2,
      title: "Interstellar",
      description:
        "A team of explorers travel through a wormhole in space in an attempt to save humanity.",
      posterURL:
        "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
      id: 3,
      title: "The Dark Knight",
      description:
        "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Hwh27ez0mQbGB_4IiEeZLGGvP7B7GbjtoUYdLpCVR36dkkdLRiLzfLtmh3hdAZbVb04RtJK6QDgdAebygEaM5vU6HR-Y2QuB0kOuwgbT&s=10",
      rating: 5,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    }
  ]);

  // State used to filter movies by title
  const [titleFilter, setTitleFilter] = useState("");

  // State used to filter movies by rating
  const [rateFilter, setRateFilter] = useState(0);

  // State for the new movie form
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailer: ""
  });

  // Function to add a new movie
  const addMovie = () => {
    if (
      newMovie.title.trim() === "" ||
      newMovie.description.trim() === "" ||
      newMovie.posterURL.trim() === "" ||
      newMovie.rating === "" ||
      newMovie.trailer.trim() === ""
    ) {
      alert("Please fill in all fields");
      return;
    }

    const movieToAdd = {
      ...newMovie,
      id: movies.length + 1,
      rating: Number(newMovie.rating)
    };

    setMovies([...movies, movieToAdd]);

    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
      trailer: ""
    });
  };

  // Filter movies depending on title and rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= rateFilter
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            style={{
              maxWidth: "1200px",
              margin: "auto",
              padding: "30px 20px",
              textAlign: "center"
            }}
          >
            <h1
              style={{
                fontSize: "42px",
                marginBottom: "10px",
                color: "#ffcc70"
              }}
            >
              🎬Gomycode Movie App
            </h1>

            <p style={{ color: "#ddd", marginBottom: "30px" }}>
              Discover movies, filter your favorites, and watch trailers
            </p>

            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                padding: "20px",
                borderRadius: "16px",
                marginBottom: "30px"
              }}
            >
              <h2 style={{ marginBottom: "15px", color: "#ffd369" }}>
                Filter Movies
              </h2>

              <Filter
                setTitleFilter={setTitleFilter}
                setRateFilter={setRateFilter}
              />
            </div>

            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                padding: "25px",
                borderRadius: "16px",
                marginBottom: "30px"
              }}
            >
              <h2 style={{ marginBottom: "20px", color: "#ffd369" }}>
                Add New Movie
              </h2>

              <input
                type="text"
                placeholder="Movie Title"
                value={newMovie.title}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, title: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Description"
                value={newMovie.description}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, description: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Poster URL"
                value={newMovie.posterURL}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, posterURL: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="Rating"
                value={newMovie.rating}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, rating: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Trailer Embed Link"
                value={newMovie.trailer}
                onChange={(e) =>
                  setNewMovie({ ...newMovie, trailer: e.target.value })
                }
              />

              <br />

              <button onClick={addMovie}>Add Movie</button>
            </div>

            <MovieList movies={filteredMovies} />
          </div>
        }
      />

      <Route
        path="/movie/:id"
        element={<MovieDescription movies={movies} />}
      />
    </Routes>
  );
}

export default App;