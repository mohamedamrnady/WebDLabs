import { useState } from 'react';
import MovieForm from './components/MovieForm.jsx';
import MovieList from './components/MovieList.jsx';

const initialMovies = [
  {
    id: 'grand-budapest',
    title: 'The Grand Budapest Hotel',
    rating: 5,
    review: 'Every frame is a painting. Wes Anderson at his most playful.',
  },
  {
    id: 'blade-runner-2049',
    title: 'Blade Runner 2049',
    rating: 4,
    review: 'Slow, gorgeous, and surprisingly moving. The sound design alone is worth it.',
  },
  {
    id: 'arrival',
    title: 'Arrival',
    rating: 0,
    review: '',
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);

  function addMovie(movie) {
    setMovies((current) => [{ ...movie, id: crypto.randomUUID() }, ...current]);
  }

  function removeMovie(id) {
    setMovies((current) => current.filter((movie) => movie.id !== id));
  }

  function rateMovie(id, rating) {
    setMovies((current) =>
      current.map((movie) => (movie.id === id ? { ...movie, rating } : movie))
    );
  }

  const ratedMovies = movies.filter((movie) => movie.rating > 0);
  const averageRating = ratedMovies.length
    ? (ratedMovies.reduce((total, movie) => total + movie.rating, 0) / ratedMovies.length).toFixed(1)
    : '0.0';

  return (
    <main className="app">
      <header className="app-header">
        <h1>Movie Watchlist</h1>

        <dl className="stats">
          <div>
            <dt>Watched</dt>
            <dd>{movies.length}</dd>
          </div>
          <div>
            <dt>Average rating</dt>
            <dd>{averageRating} ⭐</dd>
          </div>
        </dl>
      </header>

      <MovieForm onAdd={addMovie} />

      <MovieList movies={movies} onRemove={removeMovie} onRate={rateMovie} />
    </main>
  );
}

export default App;
