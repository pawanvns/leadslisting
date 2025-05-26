import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, ListGroup } from 'react-bootstrap';

const Dashboard = () => {
  return (
    <Container fluid>
      <Row>
        <Col md={2} className="bg-dark text-white vh-100 p-3">
          <h5>Dashboard</h5>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <Link to="/add-business" className="text-dark">Add Business</Link>
            </ListGroup.Item>
            <ListGroup.Item>
              <Link to="/view-business" className="text-dark">View Businesses</Link>
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={10} className="p-4">
          <h2>Welcome to the Dashboard</h2>
          <p>Select an option from the menu to get started.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
