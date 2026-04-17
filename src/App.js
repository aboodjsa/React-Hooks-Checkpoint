import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  // State that stores the list of movies
  const [movies, setMovies] = useState([
    {
      title: "Breaking Bad",
      description: "A chemistry teacher becomes a drug dealer.",
      posterURL:
        "https://m.media-amazon.com/images/I/81VStYnDGrL.jpg",
      rating: 5
    },
    {
      title: "Interstellar",
      description: "A journey through space.",
      posterURL:
        "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
      rating: 4
    },
    {
      title: "Stranger Things",
      description: "Netflix has officially announced a new Stranger Things movie. The film is set in 1990 and will feature the same cast portraying our beloved Hawkins kids as adults..",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyxAU5r7WU26MZ0nPj_DB_bXb8PSoMxKS8G3F2NFiUvHZr7Wya",
      rating: 3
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
    rating: ""
  });

  // Function to add a new movie to the movie list
  const addMovie = () => {
    setMovies([...movies, newMovie]);
  };

 // Filter movies depending on title and rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= rateFilter
  );

  return (
    <div style={{ maxWidth: "1000px", margin: "auto" }}>
      <h1>Al-Hilal Movie App</h1>

      <Filter /* Filter Component */
        setTitleFilter={setTitleFilter}
        setRateFilter={setRateFilter}
      />
      
      <h2>Add Movie</h2>

      <input /* Input for movie title */
        placeholder="Title"
        onChange={(e) =>
          setNewMovie({ ...newMovie, title: e.target.value })
        }
      />

      <input /* Input for movie description */
        placeholder="Description"
        onChange={(e) =>
          setNewMovie({ ...newMovie, description: e.target.value })
        }
      />

      <input /* Input for movie poster URL */
        placeholder="Poster URL"
        onChange={(e) =>
          setNewMovie({ ...newMovie, posterURL: e.target.value })
        }
      />

      <input /* Input for movie rating */
        type="number"
        placeholder="Rating"
        onChange={(e) =>
          setNewMovie({ ...newMovie, rating: e.target.value })
        }
      />
           
      <button onClick={addMovie}>Add Movie</button> {/* Button to add the new movie */}

      <MovieList movies={filteredMovies} /> {/* MovieList Component that displays the filtered movies */}
    </div>
  );
}

export default App;