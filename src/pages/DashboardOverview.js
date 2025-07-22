import React, { useEffect, useState } from 'react';
import { Card, Row, Col, ListGroup, Badge, Spinner, Alert, Container, Button } from 'react-bootstrap';
import { FaBuilding, FaHourglassHalf, FaEnvelope, FaStar ,FaBars,FaTimes} from 'react-icons/fa';
import { API_BASE_URL } from '../services/api';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';


const DashboardOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  useEffect(() => {
    fetch(`${API_BASE_URL}/dashboard_overview.php`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load dashboard data');
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner animation="border" className="d-block mx-auto my-5" />;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!stats) return null;

  return (
    <div className="dashboard-page">
    <button
        className="mobile-sidebar-toggle-btn d-md-none"
        style={{
          position: 'fixed',
          top: 20,
          left: 20,
          zIndex: 2100,
          background: 'white',
          border: 'none',
          borderRadius: 8,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          fontSize: 28,
          width: 48,
          height: 48,
          display: window.innerWidth > 768 ? 'none' : 'block',
        }}
        onClick={() => setIsMobileSidebarOpen(true)}
      >
        <FaBars />
      </button>
       {/* Sidebar Overlay for Mobile */}
       {isMobileSidebarOpen && window.innerWidth <= 768 && (
        <>
          <div
            className="sidebar-backdrop"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0,0,0,0.4)',
              zIndex: 1999,
            }}
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div
            className="sidebar-overlay"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              height: '100vh',
              width: '80vw',
              maxWidth: 300,
              background: '#222',
              color: 'white',
              zIndex: 2000,
              boxShadow: '2px 0 16px rgba(0,0,0,0.2)',
              transition: 'transform 0.3s',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: 28,
                alignSelf: 'flex-end',
                margin: 16,
                zIndex: 2001,
              }}
              onClick={() => setIsMobileSidebarOpen(false)}
            >
              <FaTimes />
            </button>
            <Sidebar
              collapsed={false}
              onLinkClick={() => setIsMobileSidebarOpen(false)}
            />
          </div>
        </>
      )}

      <Container fluid>
        <Row>
          {/* Sidebar */}
          <Col md={3} lg={2} className={`sidebar-container d-none d-md-block ${sidebarCollapsed ? 'collapsed' : ''}`}>
            <Sidebar collapsed={sidebarCollapsed} />
          </Col>

          {/* Mobile Sidebar (off-canvas) */}
         
          {sidebarCollapsed && <div className="overlay d-md-none" onClick={() => setSidebarCollapsed(false)}></div>}

          {/* Main Content */}
          <Col md={9} lg={10} className="main-content">
            
            {/* Header Section (like Dashboard.js) */}
            <div className="dashboard-header">
              <h1 className="dashboard-title">Dashboard Overview</h1>
              <p className="dashboard-subtitle">Here is a summary of your business activity.</p>
            </div>

            {/* Stats Cards */}
            <Row className="mb-4 g-4">
              <Col md={3} sm={6}>
                <Card className="shadow-sm text-center h-100">
                  <Card.Body>
                    <FaBuilding size={36} className="mb-2 text-primary" />
                    <h4>{stats.totalBusinesses}</h4>
                    <div className="text-muted">Total Businesses</div>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3} sm={6}>
                <Card className="shadow-sm text-center h-100">
                  <Card.Body>
                    <FaHourglassHalf size={36} className="mb-2 text-warning" />
                    <h4>{stats.pendingApprovals}</h4>
                    <div className="text-muted">Pending Approvals</div>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3} sm={6}>
                <Card className="shadow-sm text-center h-100">
                  <Card.Body>
                    <FaEnvelope size={36} className="mb-2 text-success" />
                    <h4>{(stats.recentMessages || []).length}</h4>
                    <div className="text-muted">Recent Messages</div>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3} sm={6}>
                <Card className="shadow-sm text-center h-100">
                  <Card.Body>
                    <FaStar size={36} className="mb-2 text-info" />
                    <h4>{(stats.latestReviews || []).length}</h4>
                    <div className="text-muted">Latest Reviews</div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Messages and Reviews Lists */}
            <Row className="mb-4 g-4">
              <Col md={6}>
                <Card className="shadow-sm h-100">
                  <Card.Header className="bg-white fw-bold">Recent Messages & Inquiries</Card.Header>
                  <ListGroup variant="flush">
                    {(stats.recentMessages || []).map(msg => (
                      <ListGroup.Item key={msg.id}>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <strong>{msg.from}</strong> <span className="text-muted">- {msg.message}</span>
                          </div>
                          <span className="text-muted small">{msg.time}</span>
                        </div>
                      </ListGroup.Item>
                    ))}
                    {(stats.recentMessages || []).length === 0 && <ListGroup.Item>No recent messages.</ListGroup.Item>}
                  </ListGroup>
                </Card>
              </Col>
              <Col md={6}>
                <Card className="shadow-sm h-100">
                  <Card.Header className="bg-white fw-bold">Latest Reviews</Card.Header>
                  <ListGroup variant="flush">
                    {(stats.latestReviews || []).map(review => (
                      <ListGroup.Item key={review.id}>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <Badge bg="info" className="ms-2">{review.rating} <FaStar className="mb-1" /></Badge>
                            <span className="text-muted ms-2">{review.text}</span>
                          </div>
                          <span className="text-muted small">{review.time}</span>
                        </div>
                      </ListGroup.Item>
                    ))}
                    {(stats.latestReviews || []).length === 0 && <ListGroup.Item>No recent reviews.</ListGroup.Item>}
                  </ListGroup>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default DashboardOverview; 