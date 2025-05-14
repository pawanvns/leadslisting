import React from 'react';
import Sidebar from '../components/Sidebar';
import { Container, Row, Col } from 'react-bootstrap';

const DashboardLayout = ({ children }) => {
  return (
    <Container fluid>
      <Row>
        <Col md={2} className="p-0">
          <Sidebar />
        </Col>
        <Col md={10} className="p-4">
          {children}
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardLayout;
