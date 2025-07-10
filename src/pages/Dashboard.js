import React, { useEffect, useState } from 'react';
import { Container, Card, Button, Row, Col, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt } from 'react-icons/fa';
import { businessApi } from '../services/api';
import { ROUTES } from '../constants/Constants';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [userBusinesses, setUserBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchUserBusinesses = async () => {
      setLoading(true);
      setError(null);
      try {
        const allBusinesses = await businessApi.fetchAll();
        console.log('Fetched businesses:', allBusinesses); // Debug: see structure
        console.log('Current user:', user);
        console.log('Type of user.id:', typeof user.id);
        // Filter businesses owned by the logged-in user (try all common field names)
        const myBusinesses = allBusinesses.filter(
          b => String(b.userId) === String(user.id) ||
               String(b.userid) === String(user.id) ||
               String(b.ownerId) === String(user.id) ||
               String(b.ownerid) === String(user.id)
        );
        setUserBusinesses(myBusinesses);
      } catch (err) {
        setError('Failed to load your businesses.');
        setUserBusinesses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchUserBusinesses();
  }, [user, navigate]);

  const handleEdit = (id) => navigate(ROUTES.BUSINESS.EDIT.replace(':id', id));
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      try {
        await businessApi.delete(id);
        setUserBusinesses(userBusinesses.filter(b => b.id !== id));
      } catch (err) {
        alert('Failed to delete business.');
      }
    }
  };

  const handleAddBusiness = () => navigate(ROUTES.BUSINESS.ADD);

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page" style={{ minHeight: '100vh', background: '#f6f7ff', padding: '40px 0' }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Row className="justify-content-center mb-4">
            <Col md={8} lg={6} className="text-center">
              <h2 style={{ color: '#3a2177', fontWeight: '700' }}>My Businesses</h2>
              <Button variant="primary" className="mt-3 mb-4" onClick={handleAddBusiness}>
                Add Business
              </Button>
            </Col>
          </Row>
          {loading ? (
            <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>
          ) : error ? (
            <Alert variant="danger">{error}</Alert>
          ) : userBusinesses.length === 0 ? (
            <Alert variant="info">You have not added any businesses yet.</Alert>
          ) : (
            <Row>
              {userBusinesses.map(business => (
                <Col key={business.id} md={6} lg={4} className="mb-4">
                  <Card>
                    <Card.Body>
                      <Card.Title>{business.name}</Card.Title>
                      <Card.Text>{business.description}</Card.Text>
                      <Button
                        variant="outline-primary"
                        className="me-2"
                        onClick={() => handleEdit(business.id)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline-danger"
                        onClick={() => handleDelete(business.id)}
                      >
                        Delete
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </motion.div>
      </Container>
    </div>
  );
};

export default Dashboard; 