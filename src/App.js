import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    { title: "Inception", description: "Un film de science-fiction sur les rêves.", posterURL: "https://m.media-amazon.com/images/I/51s+8mGh8LL._AC_.jpg", rating: 5 },
    { title: "Interstellar", description: "Exploration spatiale et voyage dans le temps.", posterURL: "https://m.media-amazon.com/images/I/71nD4sCJJgL._AC_SY679_.jpg", rating: 4 }
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  const [newMovie, setNewMovie] = useState({ title: "", description: "", posterURL: "", rating: 0 });

  const handleAddMovie = () => {
    if (!newMovie.title || !newMovie.posterURL) return; // Vérifier les champs obligatoires
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
  );

  return (
    <div className="container">
      <h1>Ma Liste de Films</h1>

      <div className="form-add">
        <input type="text" placeholder="Titre" value={newMovie.title} onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })} />
        <input type="text" placeholder="Description" value={newMovie.description} onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })} />
        <input type="text" placeholder="URL de l'affiche" value={newMovie.posterURL} onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })} />
        <input type="number" placeholder="Note" min="0" max="5" value={newMovie.rating} onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })} />
        <button onClick={handleAddMovie}>Ajouter</button>
      </div>

      <Filter filterTitle={filterTitle} setFilterTitle={setFilterTitle} filterRating={filterRating} setFilterRating={setFilterRating} />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
