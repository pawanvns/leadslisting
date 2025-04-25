import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';

const LeaveReview = ({ address, business_id }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch reviews for the specific business_id
  const fetchReviews = async () => {
    try {
      const response = await fetch(
        `https://blistbackend.aihelth.com/blistserver/api/get_reviews.php?business_id=${business_id}`
      );
      const data = await response.json();
      if (data.success) {
        setReviews(data.reviews);
      } else {
        setError('Failed to fetch reviews.');
      }
    } catch (err) {
      setError('Error fetching reviews.');
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [business_id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0 || reviewText.trim() === '') return;

    const reviewData = {
      business_id,
      rating,
      text: reviewText.trim(),
    };

    try {
      setLoading(true);
      const response = await fetch(
        'https://blistbackend.aihelth.com/blistserver/api/submit_review.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(reviewData),
        }
      );
      const data = await response.json();

      if (data.success) {
        setReviews([reviewData, ...reviews]);
        setRating(0);
        setHover(0);
        setReviewText('');
      } else {
        setError('Failed to submit review.');
      }
    } catch (err) {
      setError('Error submitting review.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Leave a Review for {address}</h3>

      <Form onSubmit={handleReviewSubmit}>
        <div className="mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              style={{
                cursor: 'pointer',
                color: star <= (hover || rating) ? '#ffc107' : '#e4e5e9',
                fontSize: '24px',
                marginRight: '4px',
              }}
            >
              ★
            </span>
          ))}
        </div>

        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Write your review..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          className="mb-3"
        />

        <Button
          variant="primary"
          type="submit"
          disabled={loading || rating === 0 || reviewText.trim() === ''}
        >
          {loading ? 'Submitting...' : 'Submit Review'}
        </Button>
      </Form>

      {error && <p className="text-danger mt-3">{error}</p>}

      <hr />

      <h3>Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((rev, idx) => (
          <div key={idx} className="mb-4 p-3 border rounded">
            <div className="mb-1">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    color: i < rev.rating ? '#ffc107' : '#e4e5e9',
                    fontSize: '20px',
                  }}
                >
                  ★
                </span>
              ))}
            </div>
            <p className="mb-1">{rev.text}</p>
            <small className="text-muted">Posted on {rev.date || 'N/A'}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default LeaveReview;
