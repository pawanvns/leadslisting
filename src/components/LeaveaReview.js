import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import { reviewsApi } from '../services/api';

const LeaveReview = ({ business_id, reviews, setReviews }) => {
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const data = await reviewsApi.getByBusinessId(business_id);
        setReviews(data);
      } catch (err) {
        console.error('Error fetching reviews:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (business_id) {
      fetchReviews();
    }
  }, [business_id, setReviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const reviewData = {
        business_id,
        rating,
        review_text: review
      };

      await reviewsApi.submit(reviewData);
      setSuccess(true);
      setReview('');
      setRating(5);

      // Refresh reviews after submission
      const updatedReviews = await reviewsApi.getByBusinessId(business_id);
      setReviews(updatedReviews);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-4">
      <h3>Leave a Review</h3>
      
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="info">Review submitted successfully!</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Rating</Form.Label>
          <Form.Select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            disabled={loading}
          >
            <option value="5">⭐⭐⭐⭐⭐ (5 stars)</option>
            <option value="4">⭐⭐⭐⭐ (4 stars)</option>
            <option value="3">⭐⭐⭐ (3 stars)</option>
            <option value="2">⭐⭐ (2 stars)</option>
            <option value="1">⭐ (1 star)</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Your Review</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Write your review here..."
            disabled={loading}
            required
          />
        </Form.Group>

        <Button variant="primary" className="text-white" type="submit" disabled={loading}>
          {loading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
                className="me-2"
              />
              Submitting...
            </>
          ) : (
            'Submit Review'
          )}
        </Button>
      </Form>

      {reviews && reviews.length > 0 && (
        <div className="mt-4">
          <h4>Recent Reviews</h4>
          {reviews.map((review, index) => (
            <div key={index} className="card mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div className="star-rating">
                    {'⭐'.repeat(review.rating)}
                  </div>
                  <small className="text-muted">
                    {new Date(review.created_at).toLocaleDateString()}
                  </small>
                </div>
                <p className="card-text mt-2">{review.review_text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeaveReview;
