const STARS = [1, 2, 3, 4, 5];

function StarRating({ value, onChange }) {
  return (
    <div className="star-rating">
      <div className="stars" role="group" aria-label="Star rating">
        {STARS.map((star) => (
          <button
            key={star}
            type="button"
            className={`star ${star <= value ? 'filled' : ''}`}
            onClick={() => onChange(star)}
            aria-label={`${star} out of 5 stars`}
            aria-pressed={star === value}
          >
            {star <= value ? '⭐' : '☆'}
          </button>
        ))}
      </div>
      <span className="star-count">{value} / 5</span>
    </div>
  );
}

export default StarRating;
