import MovieCard from './MovieCard.jsx';

function MovieList({ movies, onRemove, onRate }) {
  if (movies.length === 0) {
    return (
      <p className="empty-state">
        Your watchlist is empty. Add the first movie above.
      </p>
    );
  }

  return (
    <section className="list-section">
      <h2>Watched ({movies.length})</h2>
      <ul className="movie-list">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onRemove={onRemove}
            onRate={onRate}
          />
        ))}
      </ul>
    </section>
  );
}

export default MovieList;
