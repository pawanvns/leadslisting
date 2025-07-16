import React, { useEffect, useState } from 'react';
import { Container, Card, Button, Row, Col, Alert, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaEdit, FaTrash, FaPlus, FaMapMarkerAlt, FaPhone, FaGlobe, FaStar, FaBars, FaTimes } from 'react-icons/fa';
import { businessApi } from '../services/api';
import { ROUTES } from '../constants/Constants';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const [userBusinesses, setUserBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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

  // Function to get a default image based on business category
  const getDefaultImage = (category) => {
    const categoryImages = {
      'restaurant': 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      'healthcare': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop',
      'retail': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      'services': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
      'entertainment': 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=300&fit=crop',
      'automotive': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
      'default': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
    };
    return categoryImages[category?.toLowerCase()] || categoryImages.default;
  };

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
    <div className="dashboard-page">
      <Container fluid>
        <Row>
          <Col md={sidebarCollapsed ? 1 : 2} className="p-0 position-relative">
            <button
              className="sidebar-toggle-btn"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              style={{
                position: 'absolute',
                top: 10,
                left: sidebarCollapsed ? 10 : 180,
                zIndex: 1001,
                background: 'none',
                border: 'none',
                color: '#333',
                fontSize: 24,
                cursor: 'pointer',
                transition: 'left 0.2s',
              }}
            >
              {sidebarCollapsed ? <FaBars /> : <FaTimes />}
            </button>
            <Sidebar collapsed={sidebarCollapsed} />
          </Col>
          <Col md={sidebarCollapsed ? 11 : 10} className="p-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="dashboard-header">
                <h1 className="dashboard-title">My Businesses</h1>
                <p className="dashboard-subtitle">Manage and update your business listings</p>
                <Button className="add-business-btn" onClick={handleAddBusiness}>
                  <FaPlus className="me-2" />
                  Add New Business
                </Button>
              </div>
              {loading ? (
                <div className="loading-container">
                  <div className="spinner-border loading-spinner" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : error ? (
                <Alert variant="danger" className="error-alert">{error}</Alert>
              ) : userBusinesses.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <FaUser />
                  </div>
                  <h3 className="empty-state-title">No Businesses Yet</h3>
                  <p className="empty-state-text">Start by adding your first business to the directory</p>
                  <Button className="add-business-btn" onClick={handleAddBusiness}>
                    <FaPlus className="me-2" />
                    Add Your First Business
                  </Button>
                </div>
              ) : (
                <Row>
                  {userBusinesses.map((business, index) => (
                    <Col key={business.id} md={6} lg={4} className="mb-4">
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="business-card h-100 shadow-sm">
                          <div className="business-image-container">
                            <img
                              src={business.profile_photo || getDefaultImage(business.category)}
                              alt={business.name}
                              className="business-image"
                              onError={(e) => {
                                e.target.src = getDefaultImage(business.category);
                              }}
                            />
                            <div className="business-overlay">
                              <Badge bg="primary" className="category-badge">
                                {business.category || 'Business'}
                              </Badge>
                            </div>
                          </div>
                          <Card.Body className="d-flex flex-column">
                            <div className="mb-3">
                              <Card.Title className="business-title">{business.name}</Card.Title>
                              <Card.Text className="business-description">
                                {business.description || 'No description available'}
                              </Card.Text>
                            </div>
                            
                            <div className="business-details mb-3">
                              {business.address && (
                                <div className="detail-item">
                                  <FaMapMarkerAlt className="detail-icon" />
                                  <span className="detail-text">{business.address}</span>
                                </div>
                              )}
                              {business.phone && (
                                <div className="detail-item">
                                  <FaPhone className="detail-icon" />
                                  <span className="detail-text">{business.phone}</span>
                                </div>
                              )}
                              {business.website && (
                                <div className="detail-item">
                                  <FaGlobe className="detail-icon" />
                                  <span className="detail-text">{business.website}</span>
                                </div>
                              )}
                            </div>
                            
                            <div className="mt-auto">
                              <div className="d-flex gap-2">
                                <Button
                                  variant="outline-primary"
                                  size="sm"
                                  className="flex-fill"
                                  onClick={() => handleEdit(business.id)}
                                >
                                  <FaEdit className="me-1" />
                                  Edit
                                </Button>
                                <Button
                                  variant="outline-danger"
                                  size="sm"
                                  className="flex-fill"
                                  onClick={() => handleDelete(business.id)}
                                >
                                  <FaTrash className="me-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              )}
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Dashboard; 