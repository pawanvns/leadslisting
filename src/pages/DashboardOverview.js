import React from 'react';
import DashboardLayout from './DashboardLayout';
import { Card, Row, Col, ListGroup, Badge } from 'react-bootstrap';
import { FaBuilding, FaHourglassHalf, FaEnvelope, FaStar, FaChartLine } from 'react-icons/fa';

const mockBusinesses = 12;
const mockPending = 2;
const mockMessages = [
  { id: 1, from: 'John Doe', subject: 'Inquiry about services', time: '2h ago' },
  { id: 2, from: 'Jane Smith', subject: 'Partnership proposal', time: '1d ago' },
];
const mockReviews = [
  { id: 1, user: 'Amit', rating: 5, text: 'Great service!', time: '3h ago' },
  { id: 2, user: 'Priya', rating: 4, text: 'Good experience.', time: '2d ago' },
];

const DashboardOverview = () => (
  <DashboardLayout>
    <div>
      <h2 className="mb-4">Dashboard Overview</h2>
      <Row className="mb-4 g-4">
        <Col md={3} sm={6}>
          <Card className="shadow-sm text-center h-100">
            <Card.Body>
              <FaBuilding size={36} className="mb-2 text-primary" />
              <h4>{mockBusinesses}</h4>
              <div className="text-muted">Total Businesses</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="shadow-sm text-center h-100">
            <Card.Body>
              <FaHourglassHalf size={36} className="mb-2 text-warning" />
              <h4>{mockPending}</h4>
              <div className="text-muted">Pending Approvals</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="shadow-sm text-center h-100">
            <Card.Body>
              <FaEnvelope size={36} className="mb-2 text-success" />
              <h4>{mockMessages.length}</h4>
              <div className="text-muted">Recent Messages</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="shadow-sm text-center h-100">
            <Card.Body>
              <FaStar size={36} className="mb-2 text-info" />
              <h4>{mockReviews.length}</h4>
              <div className="text-muted">Latest Reviews</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row className="mb-4 g-4">
        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white fw-bold">Recent Messages & Inquiries</Card.Header>
            <ListGroup variant="flush">
              {mockMessages.map(msg => (
                <ListGroup.Item key={msg.id}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{msg.from}</strong> <span className="text-muted">- {msg.subject}</span>
                    </div>
                    <span className="text-muted small">{msg.time}</span>
                  </div>
                </ListGroup.Item>
              ))}
              {mockMessages.length === 0 && <ListGroup.Item>No recent messages.</ListGroup.Item>}
            </ListGroup>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white fw-bold">Latest Reviews</Card.Header>
            <ListGroup variant="flush">
              {mockReviews.map(review => (
                <ListGroup.Item key={review.id}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{review.user}</strong> <Badge bg="info" className="ms-2">{review.rating} <FaStar className="mb-1" /></Badge>
                      <span className="text-muted ms-2">{review.text}</span>
                    </div>
                    <span className="text-muted small">{review.time}</span>
                  </div>
                </ListGroup.Item>
              ))}
              {mockReviews.length === 0 && <ListGroup.Item>No recent reviews.</ListGroup.Item>}
            </ListGroup>
          </Card>
        </Col>
      </Row>
      <Row className="mb-4 g-4">
        <Col md={12}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white fw-bold"><FaChartLine className="me-2 text-primary" />Business Performance</Card.Header>
            <Card.Body>
              {/* Placeholder for graphs/charts */}
              <div className="text-center text-muted" style={{ minHeight: 180 }}>
                <p className="mb-2">Visits, Clicks, Leads (Graph Placeholder)</p>
                <div style={{ height: 120, background: '#f5f5f5', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="text-secondary">[Graphs will appear here]</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  </DashboardLayout>
);

export default DashboardOverview; 