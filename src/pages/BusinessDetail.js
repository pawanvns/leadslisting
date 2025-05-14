import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button, Spinner, Card, Container } from 'react-bootstrap';
 //import PhotoGallery from '../components/PhotoGallery';
import LeaveReview from '../components/LeaveaReview';
// 🚫 You used <ReviewForm /> but it's not imported
// If you meant to include it, make sure it's defined or imported:
import ContactThisBusiness from '../components/ContactThisBusiness'; // <-- Make sure this path is correct



const BusinessDetail = () => {
  const { id } = useParams();
  const [business, setBusiness] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Un-commented
  const [error, setError] = useState(null);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    if (!id) return;

    const fetchBusiness = async () => {
      try {
        const res = await fetch(
          `https://blistbackend.aihelth.com/blistserver/api/businesses.php?id=${id}`
        );
        if (!res.ok) throw new Error('Business not found');
        const data = await res.json();
        setBusiness(Array.isArray(data) ? data[0] : data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [id]);

  const handleBookmark = () => {
    if (business) {
      localStorage.setItem(`bookmark-${business.id}`, JSON.stringify(business));
      alert('Business bookmarked!');
    }
  };

  const handlePhotoUpload = (e) => {
    const newFiles = Array.from(e.target.files).map((f) => URL.createObjectURL(f));
    setPhotos((prev) => [...prev, ...newFiles]);
  };

  if (loading) return <Spinner animation="border" />;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!business) return <div>No business found.</div>;

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <Container className="py-5">
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>
            {business.name}
            {business.verified && (
              <span className="badge bg-success ms-2">✔ Verified</span>
            )}
            {avgRating && (
              <span className="ms-3 text-warning">
                {'★'.repeat(Math.round(avgRating))} ({avgRating})
              </span>
            )}
          </Card.Title>

          <Card.Img
            variant="top"
            src={`https://blistbackend.aihelth.com/blistserver/api/${business.profile_photo}`}
            alt={business.name}
            className="mb-3"
            style={{ width: '200px' }}
          />

          <Card.Text><strong>Description:</strong> {business.description}</Card.Text>
          <Card.Text>
            <strong>Address:</strong>{' '}
            {[business.address, business.city, business.state, business.country, business.zip_code]
              .filter(Boolean)
              .join(', ')}
          </Card.Text>
          <Card.Text><strong>Phone:</strong> {business.phone}</Card.Text>
          <Card.Text><strong>Email:</strong> {business.email}</Card.Text>
          <Card.Text>
            <strong>Website:</strong>{' '}
            <a href={business.website} target="_blank" rel="noopener noreferrer">
              {business.website}
            </a>
          </Card.Text>
          <Card.Text><strong>Category:</strong> {business.category}</Card.Text>

          <Button variant="outline-primary" onClick={handleBookmark} className="me-2">
            🔖 Bookmark
          </Button>
          <Button variant="outline-secondary" className="me-2" onClick={() => window.print()}>
            🖨️ Print
          </Button>
          {navigator.share && (
            <Button
              variant="outline-info"
              onClick={() =>
                navigator.share({ title: business.name, url: window.location.href })
              }
            >
              📤 Share
            </Button>
          )}
        </Card.Body>
      </Card>

      {/* Optional: Photo upload UI if needed */}
      {/* <input type="file" multiple onChange={handlePhotoUpload} /> */}

       {/* <PhotoGallery photos={photos} />  */}

      <LeaveReview address={business.address} business_id={business.id} />
      <ContactThisBusiness /> 
      {/* <ReviewForm /> */}
    </Container>
   
  );
};

export default BusinessDetail;
