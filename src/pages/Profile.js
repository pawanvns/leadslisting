import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Badge, Tab, Tabs } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaEdit, 
  FaSave, 
  FaTimes, 
  FaCamera,
  FaLinkedin,
  FaTwitter,
  FaGlobe,
  FaBuilding,
  FaCalendarAlt,
  FaShieldAlt,
  FaHeart,
  FaHistory,
  FaStar
} from 'react-icons/fa';
import './Profile.css';

// Mock user data - replace with actual user data from your backend
const mockUser = {
  id: 1,
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  location: 'New York, NY',
  company: 'Tech Solutions Inc.',
  position: 'Senior Developer',
  bio: 'Experienced software developer with 5+ years of experience in React, Node.js, and cloud technologies. Passionate about creating innovative solutions and mentoring junior developers.',
  website: 'https://johndoe.dev',
  linkedin: 'https://linkedin.com/in/johndoe',
  twitter: 'https://twitter.com/johndoe',
  avatar: 'https://via.placeholder.com/150',
  joinDate: '2023-01-15',
  lastActive: '2024-01-20',
  verified: true,
  preferences: {
    emailNotifications: true,
    pushNotifications: false,
    newsletter: true
  },
  stats: {
    businessesListed: 12,
    reviewsPosted: 8,
    favorites: 24,
    connections: 156
  }
};

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('profile');

  // Form state for editing
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    company: '',
    position: '',
    bio: '',
    website: '',
    linkedin: '',
    twitter: ''
  });

  useEffect(() => {
    // Simulate loading user data
    const loadUserData = async () => {
      try {
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check if user is logged in from localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser({ ...mockUser, ...parsedUser });
        } else {
          setUser(mockUser);
        }
        
        // Initialize form data
        setFormData({
          firstName: mockUser.firstName,
          lastName: mockUser.lastName,
          email: mockUser.email,
          phone: mockUser.phone,
          location: mockUser.location,
          company: mockUser.company,
          position: mockUser.position,
          bio: mockUser.bio,
          website: mockUser.website,
          linkedin: mockUser.linkedin,
          twitter: mockUser.twitter
        });
      } catch (error) {
        setError('Failed to load profile data');
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
    setSuccess('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original values
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      location: user.location,
      company: user.company,
      position: user.position,
      bio: user.bio,
      website: user.website,
      linkedin: user.linkedin,
      twitter: user.twitter
    });
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Simulate API call to update profile
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update user state
      setUser(prevUser => ({
        ...prevUser,
        ...formData
      }));
      
      setIsEditing(false);
      setSuccess('Profile updated successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Simulate file upload
      const reader = new FileReader();
      reader.onload = (e) => {
        setUser(prev => ({
          ...prev,
          avatar: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (isLoading && !user) {
    return (
      <div className="profile-loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <h4>Profile Not Found</h4>
          <p>Unable to load profile data. Please try again later.</p>
        </Alert>
      </Container>
    );
  }

  return (
    <div className="profile-page">
      <Container fluid className="profile-container">
        {/* Header Section */}
        <motion.div
          className="profile-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-header-content">
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                <img src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
                {isEditing && (
                  <div className="avatar-upload">
                    <label htmlFor="avatar-upload" className="avatar-upload-btn">
                      <FaCamera />
                    </label>
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      style={{ display: 'none' }}
                    />
                  </div>
                )}
              </div>
              <div className="profile-info">
                <h1>{user.firstName} {user.lastName}</h1>
                <p className="profile-position">{user.position} at {user.company}</p>
                <div className="profile-badges">
                  {user.verified && (
                    <Badge bg="success" className="me-2">
                      <FaShieldAlt className="me-1" />
                      Verified
                    </Badge>
                  )}
                  <Badge bg="info" className="me-2">
                    Member since {new Date(user.joinDate).toLocaleDateString()}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="profile-actions">
              {!isEditing ? (
                <Button variant="outline-primary" onClick={handleEdit}>
                  <FaEdit className="me-2" />
                  Edit Profile
                </Button>
              ) : (
                <div className="edit-actions">
                  <Button variant="primary" className="text-white" onClick={handleSave} disabled={isLoading}>
                    <FaSave className="me-2" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                  <Button variant="outline-secondary" onClick={handleCancel} className="ms-2">
                    <FaTimes className="me-2" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Alert Messages */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert variant="info" dismissible onClose={() => setSuccess('')}>
            {success}
          </Alert>
        )}

        {/* Main Content */}
        <Row className="profile-content">
          <Col lg={8}>
            <Tabs
              activeKey={activeTab}
              onSelect={(k) => setActiveTab(k)}
              className="profile-tabs"
            >
              <Tab eventKey="profile" title="Profile">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="profile-card">
                    <Card.Body>
                      {isEditing ? (
                        <Form>
                          <Row>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>First Name</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="firstName"
                                  value={formData.firstName}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Last Name</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="lastName"
                                  value={formData.lastName}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                          <Row>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                  type="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                  type="tel"
                                  name="phone"
                                  value={formData.phone}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                          <Row>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Location</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="location"
                                  value={formData.location}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Company</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="company"
                                  value={formData.company}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                          <Form.Group className="mb-3">
                            <Form.Label>Position</Form.Label>
                            <Form.Control
                              type="text"
                              name="position"
                              value={formData.position}
                              onChange={handleInputChange}
                            />
                          </Form.Group>
                          <Form.Group className="mb-3">
                            <Form.Label>Bio</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={4}
                              name="bio"
                              value={formData.bio}
                              onChange={handleInputChange}
                            />
                          </Form.Group>
                          <Row>
                            <Col md={4}>
                              <Form.Group className="mb-3">
                                <Form.Label>Website</Form.Label>
                                <Form.Control
                                  type="url"
                                  name="website"
                                  value={formData.website}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                            <Col md={4}>
                              <Form.Group className="mb-3">
                                <Form.Label>LinkedIn</Form.Label>
                                <Form.Control
                                  type="url"
                                  name="linkedin"
                                  value={formData.linkedin}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                            <Col md={4}>
                              <Form.Group className="mb-3">
                                <Form.Label>Twitter</Form.Label>
                                <Form.Control
                                  type="url"
                                  name="twitter"
                                  value={formData.twitter}
                                  onChange={handleInputChange}
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                        </Form>
                      ) : (
                        <div className="profile-details">
                          <div className="detail-item">
                            <FaUser className="detail-icon" />
                            <div className="detail-content">
                              <strong>Name:</strong> {user.firstName} {user.lastName}
                            </div>
                          </div>
                          <div className="detail-item">
                            <FaEnvelope className="detail-icon" />
                            <div className="detail-content">
                              <strong>Email:</strong> {user.email}
                            </div>
                          </div>
                          <div className="detail-item">
                            <FaPhone className="detail-icon" />
                            <div className="detail-content">
                              <strong>Phone:</strong> {user.phone}
                            </div>
                          </div>
                          <div className="detail-item">
                            <FaMapMarkerAlt className="detail-icon" />
                            <div className="detail-content">
                              <strong>Location:</strong> {user.location}
                            </div>
                          </div>
                          <div className="detail-item">
                            <FaBuilding className="detail-icon" />
                            <div className="detail-content">
                              <strong>Company:</strong> {user.company}
                            </div>
                          </div>
                          <div className="detail-item">
                            <FaUser className="detail-icon" />
                            <div className="detail-content">
                              <strong>Position:</strong> {user.position}
                            </div>
                          </div>
                          <div className="detail-item">
                            <FaCalendarAlt className="detail-icon" />
                            <div className="detail-content">
                              <strong>Member since:</strong> {new Date(user.joinDate).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="detail-item">
                            <div className="detail-content">
                              <strong>Bio:</strong>
                              <p className="bio-text">{user.bio}</p>
                            </div>
                          </div>
                          <div className="social-links">
                            <h6>Social Links</h6>
                            <div className="social-buttons">
                              {user.website && (
                                <a href={user.website} target="_blank" rel="noopener noreferrer" className="social-btn">
                                  <FaGlobe />
                                </a>
                              )}
                              {user.linkedin && (
                                <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">
                                  <FaLinkedin />
                                </a>
                              )}
                              {user.twitter && (
                                <a href={user.twitter} target="_blank" rel="noopener noreferrer" className="social-btn">
                                  <FaTwitter />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </Card.Body>
                  </Card>
                </motion.div>
              </Tab>

              <Tab eventKey="activity" title="Activity">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="profile-card">
                    <Card.Body>
                      <h5>Recent Activity</h5>
                      <div className="activity-list">
                        <div className="activity-item">
                          <FaStar className="activity-icon" />
                          <div className="activity-content">
                            <strong>Posted a review</strong> for "Tech Solutions Inc."
                            <small className="text-muted">2 days ago</small>
                          </div>
                        </div>
                        <div className="activity-item">
                          <FaHeart className="activity-icon" />
                          <div className="activity-content">
                            <strong>Added to favorites</strong> "Digital Marketing Agency"
                            <small className="text-muted">1 week ago</small>
                          </div>
                        </div>
                        <div className="activity-item">
                          <FaBuilding className="activity-icon" />
                          <div className="activity-content">
                            <strong>Listed a business</strong> "Web Development Studio"
                            <small className="text-muted">2 weeks ago</small>
                          </div>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Tab>

              <Tab eventKey="settings" title="Settings">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="profile-card">
                    <Card.Body>
                      <h5>Notification Preferences</h5>
                      <Form>
                        <Form.Check
                          type="switch"
                          id="email-notifications"
                          label="Email Notifications"
                          checked={user.preferences.emailNotifications}
                          className="mb-3"
                        />
                        <Form.Check
                          type="switch"
                          id="push-notifications"
                          label="Push Notifications"
                          checked={user.preferences.pushNotifications}
                          className="mb-3"
                        />
                        <Form.Check
                          type="switch"
                          id="newsletter"
                          label="Newsletter"
                          checked={user.preferences.newsletter}
                          className="mb-3"
                        />
                      </Form>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Tab>
            </Tabs>
          </Col>

          <Col lg={4}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Stats Card */}
              <Card className="stats-card mb-4">
                <Card.Body>
                  <h5>Your Stats</h5>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-number">{user.stats.businessesListed}</div>
                      <div className="stat-label">Businesses Listed</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{user.stats.reviewsPosted}</div>
                      <div className="stat-label">Reviews Posted</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{user.stats.favorites}</div>
                      <div className="stat-label">Favorites</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{user.stats.connections}</div>
                      <div className="stat-label">Connections</div>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* Quick Actions */}
              <Card className="quick-actions-card">
                <Card.Body>
                  <h5>Quick Actions</h5>
                  <div className="quick-actions">
                    <Button variant="primary" className="w-100 mb-2 text-white">
                      <FaBuilding className="me-2" />
                      List a Business
                    </Button>
                    <Button variant="primary" className="w-100 mb-2 text-white">
                      <FaStar className="me-2" />
                      Write a Review
                    </Button>
                    <Button variant="primary" className="w-100 mb-2 text-white">
                      <FaHeart className="me-2" />
                      View Favorites
                    </Button>
                    <Button variant="outline-secondary" className="w-100">
                      <FaHistory className="me-2" />
                      View History
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile; 