import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const BusinessDetail = () => {
  const { id } = useParams();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState([]);

  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    if (!id) return;

    const fetchBusiness = async () => {
      try {
        const response = await fetch(`https://blistbackend.aihelth.com/blistserver/api/businesses.php?id=${id}`);
        if (!response.ok) throw new Error('Business not found');
        const data = await response.json();
        setBusiness(Array.isArray(data) ? data[0] : data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [id]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!rating || !reviewText.trim()) return;

    const newReview = {
      rating,
      text: reviewText.trim(),
      date: new Date().toLocaleDateString()
    };

    setReviews([newReview, ...reviews]);
    setRating(0);
    setReviewText('');
  };

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const openingHours = {
    Monday: '9am - 6pm',
    Tuesday: '9am - 6pm',
    Wednesday: '9am - 6pm',
    Thursday: '9am - 6pm',
    Friday: '9am - 6pm',
    Saturday: '10am - 4pm',
    Sunday: 'Closed'
  };

  const handleBookmark = () => {
    localStorage.setItem(`bookmark-${business.id}`, JSON.stringify(business));
    alert('Business bookmarked!');
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPhotos = files.map(file => URL.createObjectURL(file));
    setPhotos(prev => [...prev, ...newPhotos]);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!business) return <div>No business found.</div>;

  return (
    <div className="business-detail" style={{ padding: '20px' }}>
      <h2>
        {business.name}
        {business.verified && (
          <span style={{ backgroundColor: 'green', color: 'white', padding: '4px 8px', borderRadius: '5px', marginLeft: '10px' }}>
            ✔ Verified
          </span>
        )}
        {averageRating && (
          <span style={{ marginLeft: '10px', color: '#ffc107' }}>
            {'★'.repeat(Math.round(averageRating))} ({averageRating})
          </span>
        )}
      </h2>

      <img
        src={`https://blistbackend.aihelth.com/blistserver/api/${business.profile_photo}`}
        alt={business.name}
        style={{ width: '200px', height: 'auto', marginBottom: '20px' }}
      />

      <p><strong>Description:</strong> {business.description}</p>
      <p><strong>Address:</strong> {business.address}, {business.city}, {business.state}, {business.country} - {business.zip_code}</p>
      <p><strong>Phone:</strong> {business.phone}</p>
      <p><strong>Email:</strong> {business.email}</p>
      <p><strong>Website:</strong> <a href={business.website} target="_blank" rel="noopener noreferrer">{business.website}</a></p>
      <p><strong>Category:</strong> {business.category}</p>

      <hr />

      {/* Bookmark, Print & Share */}
      <button onClick={handleBookmark}>🔖 Bookmark</button>
      <button onClick={() => window.print()} style={{ marginLeft: '10px' }}>🖨️ Print</button>
      <button
        onClick={() => navigator.share?.({ title: business.name, url: window.location.href })}
        style={{ marginLeft: '10px' }}
      >
        📤 Share
      </button>

      <hr />

      {/* Map */}
      <h3>Location</h3>
      <iframe
        src={`https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`}
        width="100%"
        height="250"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        title="Business Location"
      />

      {/* Opening Hours */}
      <h3>Opening Hours</h3>
      <table>
        <tbody>
          {Object.entries(openingHours).map(([day, hours]) => (
            <tr key={day}>
              <td style={{ paddingRight: '10px' }}><strong>{day}:</strong></td>
              <td>{hours}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      {/* Photo Gallery */}
      <h3>Photo Gallery</h3>
      <input type="file" multiple onChange={handlePhotoUpload} />
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
        {photos.map((src, i) => (
          <img key={i} src={src} alt="upload" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
        ))}
      </div>

      <hr />

      {/* Social Media Links (example) */}
      <h3>Connect with us</h3>
      <div>
        {business.facebook && <a href={business.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        {business.instagram && <a href={business.instagram} target="_blank" rel="noreferrer" style={{ marginLeft: '10px' }}>Instagram</a>}
        {business.linkedin && <a href={business.linkedin} target="_blank" rel="noreferrer" style={{ marginLeft: '10px' }}>LinkedIn</a>}
      </div>

      <hr />

      {/* Contact Form */}
      <h3>Contact This Business</h3>
      <form>
        <input type="text" placeholder="Your Name" required style={{ width: '100%', marginBottom: '10px' }} />
        <input type="email" placeholder="Your Email" required style={{ width: '100%', marginBottom: '10px' }} />
        <textarea rows="3" placeholder="Your Message" style={{ width: '100%', marginBottom: '10px' }} />
        <button type="submit" style={{ padding: '8px 16px' }}>Send Message</button>
      </form>

      <hr />

      {/* Reviews Section */}
      <h3>Leave a Review</h3>
      <form onSubmit={handleReviewSubmit}>
        <div style={{ marginBottom: '10px' }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              style={{
                cursor: 'pointer',
                color: star <= (hover || rating) ? '#ffc107' : '#e4e5e9',
                fontSize: '24px'
              }}
            >
              ★
            </span>
          ))}
        </div>
        <textarea
          rows="3"
          placeholder="Write your review..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>Submit Review</button>
      </form>

      <h3>Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((rev, index) => (
          <div key={index} style={{ marginBottom: '10px' }}>
            <div>
              {[...Array(rev.rating)].map((_, i) => (
                <span key={i} style={{ color: '#ffc107' }}>★</span>
              ))}
              {[...Array(5 - rev.rating)].map((_, i) => (
                <span key={i} style={{ color: '#e4e5e9' }}>★</span>
              ))}
            </div>
            <p style={{ margin: '5px 0' }}>{rev.text}</p>
            <small style={{ color: '#777' }}>Posted on {rev.date}</small>
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default BusinessDetail;
