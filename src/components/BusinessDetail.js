import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const BusinessDetail = () => {
  const { id } = useParams();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchBusiness = async () => {
      try {
        const response = await fetch(`https://blistbackend.aihelth.com/blistserver/api/businesses.php?id=${id}`);
        if (!response.ok) {
          throw new Error('Business not found');
        }
        const data = await response.json();

        // If API returns array with single item (e.g., [business]), extract first item
        setBusiness(Array.isArray(data) ? data[0] : data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!business) return <div>No business found.</div>;

  return (
    <div className="business-detail" style={{ padding: '20px' }}>
      <h2>{business.name}</h2>
      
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
    </div>
  );
};

export default BusinessDetail;
