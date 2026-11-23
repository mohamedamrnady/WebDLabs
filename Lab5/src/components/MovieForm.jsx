import { useState } from 'react';
import StarRating from './StarRating.jsx';

function MovieForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (cleanTitle === '') return;

    onAdd({ title: cleanTitle, rating, review: review.trim() });
    setTitle('');
    setRating(0);
    setReview('');
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Add a movie</h2>

      <label className="field">
        <span>Title</span>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Perfect Blue"
          autoComplete="off"
        />
      </label>

      <div className="field">
        <span>Your rating</span>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <label className="field">
        <span>Review</span>
        <textarea
          value={review}
          onChange={(event) => setReview(event.target.value)}
          placeholder="What did you think?"
          rows="3"
        />
      </label>

      <button type="submit" className="primary">
        Add to watchlist
      </button>
    </form>
  );
}

export default MovieForm;
