import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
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
    <DashboardLayout>
    <div className="dashboard-page">
   
   
   

      <Container fluid>
        <Row>
          {/* Sidebar */}
          

          {/* Mobile Sidebar (off-canvas) */}
          {sidebarCollapsed && (
  <div className="mobile-sidebar d-md-none">
    <button className="close-btn" onClick={() => setSidebarCollapsed(false)}>
      <FaTimes />
    </button>
    <Sidebar collapsed={false} />
  </div>
)}

          {/* Main Content */}
          <Col md={12} lg={12} className="main-content">
            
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
    </DashboardLayout>
  );
};

export default DashboardOverview;