import { useState } from "react";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");
  const [filter, setFilter] = useState("All");

  const addMovie = () => {
    if (!title) return;

    setMovies([
      ...movies,
      {
        id: Date.now().toString(),
        title: title,
        genre: genre,
        watched: false,
      },
    ]);

    setTitle("");
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map((m) =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    );
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((m) => m.id !== id));
  };

  const filteredMovies = movies.filter((m) => {
    if (filter === "Watched") return m.watched;
    if (filter === "Unwatched") return !m.watched;
    return true;
  });

  const total = movies.length;
  const watched = movies.filter((m) => m.watched).length;
  const unwatched = total - watched;

  return (
    <div>
      <h1>Movie Watchlist</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Movie title"
      />

      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option>Action</option>
        <option>Drama</option>
        <option>Comedy</option>
      </select>

      <button onClick={addMovie}>Add Movie</button>

      <div>
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Watched")}>Watched</button>
        <button onClick={() => setFilter("Unwatched")}>Unwatched</button>
      </div>

      <p>Total: {total}</p>
      <p>Watched: {watched}</p>
      <p>Unwatched: {unwatched}</p>

      {filteredMovies.length === 0 && (
        <p>No movies found. Add one!</p>
      )}

      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>
            {movie.title} - {movie.genre} -{" "}
            {movie.watched ? "Watched" : "Unwatched"}

            <button onClick={() => toggleWatched(movie.id)}>
              Toggle
            </button>
            <button onClick={() => deleteMovie(movie.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
