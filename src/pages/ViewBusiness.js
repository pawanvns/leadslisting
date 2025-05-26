import React, { useEffect, useState } from 'react';
import { Table, Spinner, Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { GET_BUSINESSES_API } from '../constants/Constants';

const ViewBusiness = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const response = await fetch(GET_BUSINESSES_API);

        if (!response.ok) {
          throw new Error(`Failed to fetch businesses. Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success && data.businesses) {
          setBusinesses(data.businesses);
        } else {
          throw new Error(data.message || 'Failed to fetch businesses.');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message || 'Something went wrong while fetching businesses.');
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, []);

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div className="p-4">
      <h2 className="mb-4">View Businesses</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Category</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {businesses.map((business, index) => (
            <tr key={business.id}>
              <td>{index + 1}</td>
              <td>{business.name}</td>
              <td>{business.category}</td>
              <td>{business.city}</td>
              <td>
                <Link to={`/edit-business/${business.id}`}>
                  <Button variant="warning" size="sm" className="me-2">Edit</Button>
                </Link>
                
                <Link to={`/business/${business.id}`}>
                  <Button variant="info" size="sm">View</Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ViewBusiness;
