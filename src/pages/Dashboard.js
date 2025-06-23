import React, { useEffect, useState } from 'react';
import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaGoogle } from 'react-icons/fa';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // Redirect to login if no user data
      navigate('/login');
    }
  }, [navigate]);

  const handleSignOut = () => {
    // Clear user data
    localStorage.removeItem('user');
    
    // Sign out from Google if user signed in with Google
    if (user?.provider === 'google') {
      // You can add Google sign-out logic here if needed
      console.log('Signing out from Google...');
    }
    
    // Redirect to login
    navigate('/login');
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
    <div className="dashboard-page" style={{ minHeight: '100vh', background: '#f6f7ff', padding: '40px 0' }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Row className="justify-content-center">
            <Col md={8} lg={6}>
              <Card className="dashboard-card" style={{ borderRadius: '20px', boxShadow: '0 4px 24px rgba(80, 80, 160, 0.08)' }}>
                <Card.Body className="p-4">
                  <div className="text-center mb-4">
                    <div className="user-avatar mb-3">
                      {user.picture ? (
                        <img 
                          src={user.picture} 
                          alt={user.name || user.email} 
                          style={{ 
                            width: '80px', 
                            height: '80px', 
                            borderRadius: '50%',
                            border: '3px solid #6c47ff'
                          }} 
                        />
                      ) : (
                        <div 
                          style={{ 
                            width: '80px', 
                            height: '80px', 
                            borderRadius: '50%',
                            background: '#6c47ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto'
                          }}
                        >
                          <FaUser size={40} color="white" />
                        </div>
                      )}
                    </div>
                    <h2 className="mb-2" style={{ color: '#3a2177', fontWeight: '700' }}>
                      Welcome, {user.name || user.email}!
                    </h2>
                    <p className="text-muted mb-0">
                      Signed in with {user.provider === 'google' ? (
                        <span><FaGoogle className="me-1" />Google</span>
                      ) : (
                        'Email'
                      )}
                    </p>
                  </div>

                  <div className="user-info mb-4">
                    <Row>
                      <Col md={6}>
                        <div className="info-item">
                          <strong>Email:</strong>
                          <p className="mb-0">{user.email}</p>
                        </div>
                      </Col>
                      {user.name && (
                        <Col md={6}>
                          <div className="info-item">
                            <strong>Name:</strong>
                            <p className="mb-0">{user.name}</p>
                          </div>
                        </Col>
                      )}
                    </Row>
                  </div>

                  <div className="text-center">
                    <Button 
                      variant="outline-danger" 
                      onClick={handleSignOut}
                      style={{ 
                        borderRadius: '10px',
                        padding: '10px 24px',
                        fontWeight: '600'
                      }}
                    >
                      <FaSignOutAlt className="me-2" />
                      Sign Out
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default Dashboard; 