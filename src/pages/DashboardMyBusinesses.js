import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Card, Row, Col, Button, Badge, ListGroup, Spinner, Alert } from 'react-bootstrap';
import { FaEdit, FaTrash, FaEye, FaCheckCircle, FaTimesCircle, FaHourglassHalf } from 'react-icons/fa';
import { businessApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/Constants';
import { getImageUrl, getBusinessPhotoUrl, getFallbackImage } from '../utils/imageUtils';

const statusBadge = (status) => {
  switch (status) {
    case 'active':
      return <Badge bg="success"><FaCheckCircle className="mb-1" /> Active</Badge>;
    case 'inactive':
      return <Badge bg="secondary"><FaTimesCircle className="mb-1" /> Inactive</Badge>;
    case 'pending':
      return <Badge bg="warning" text="dark"><FaHourglassHalf className="mb-1" /> Pending</Badge>;
    default:
      return <Badge bg="light">Unknown</Badge>;
  }
};

const DashboardMyBusinesses = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBusinesses = async () => {
      setLoading(true);
      setError(null);
      try {
        const allBusinesses = await businessApi.fetchAll();
        // Filter businesses owned by the logged-in user (try all common field names)
        const myBusinesses = allBusinesses.filter(
          b => String(b.userId) === String(user.id) ||
               String(b.userid) === String(user.id) ||
               String(b.ownerId) === String(user.id) ||
               String(b.ownerid) === String(user.id)
        );
        setBusinesses(myBusinesses);
      } catch (err) {
        setError('Failed to load your businesses.');
        setBusinesses([]);
      } finally {
        setLoading(false);
      }
    };
    if (user && user.id) fetchBusinesses();
  }, [user]);

  const handleEdit = (id) => navigate(ROUTES.BUSINESS.EDIT.replace(':id', id));
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      try {
        await businessApi.delete(id);
        setBusinesses(businesses.filter(b => b.id !== id));
      } catch (err) {
        alert('Failed to delete business.');
      }
    }
  };
  const handleView = (id) => navigate(`/business/${id}`);

  return (
    <DashboardLayout>
      <div>
        <h2 className="mb-4">My Businesses</h2>
        {loading ? (
          <div className="text-center my-5"><Spinner animation="border" /></div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <Row className="g-4">
            {businesses.length === 0 ? (
              <Col>
                <Card className="shadow-sm text-center">
                  <Card.Body>No businesses found.</Card.Body>
                </Card>
              </Col>
            ) : (
              businesses.map(business => (
                <Col md={6} lg={4} key={business.id}>
                  <Card className="shadow-sm h-100">
                    { (getBusinessPhotoUrl(business)) ? (
                      <Card.Img
                        variant="top"
                        src={getBusinessPhotoUrl(business)}
                        alt={business.name}
                        style={{ height: '200px', objectFit: 'cover' }}
                        onError={e => { e.target.src = getFallbackImage('business'); }}
                      />
                    ) : (
                      <Card.Img
                        variant="top"
                        src={getFallbackImage('business')}
                        alt={business.name}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                    )}
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <Card.Title className="mb-0">{business.name}</Card.Title>
                        {statusBadge(business.status)}
                      </div>
                      <ListGroup variant="flush">
                        <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                          <Button variant="outline-primary" size="sm" onClick={() => handleView(business.id)}>
                            <FaEye className="me-1" /> View Listing
                          </Button>
                          <div>
                            <Button variant="outline-success" size="sm" className="me-2" onClick={() => handleEdit(business.id)}>
                              <FaEdit className="me-1" /> Edit
                            </Button>
                            <Button variant="outline-danger" size="sm" onClick={() => handleDelete(business.id)}>
                              <FaTrash className="me-1" /> Delete
                            </Button>
                          </div>
                        </ListGroup.Item>
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DashboardMyBusinesses; 