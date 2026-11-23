import StarRating from './StarRating.jsx';

function MovieCard({ movie, onRemove, onRate }) {
  return (
    <li className="movie">
      <div className="movie-top">
        <h3>{movie.title}</h3>
        <button
          type="button"
          className="remove"
          onClick={() => onRemove(movie.id)}
          aria-label={`Remove ${movie.title}`}
        >
          Remove
        </button>
      </div>

      <StarRating value={movie.rating} onChange={(rating) => onRate(movie.id, rating)} />

      {movie.review ? (
        <p className="review">“{movie.review}”</p>
      ) : (
        <p className="review muted">No review yet.</p>
      )}
    </li>
  );
}

export default MovieCard;
