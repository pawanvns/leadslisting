import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaBars, FaTimes } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import '../pages/Dashboard.css'; // Common dashboard styles

const AppLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="dashboard-page">
      {/* Mobile Hamburger Button */}
      <button
        className="mobile-sidebar-toggle-btn d-md-none"
        onClick={() => setIsMobileSidebarOpen(true)}
      >
        <FaBars />
      </button>

      {/* Sidebar Overlay for Mobile */}
      {isMobileSidebarOpen && (
        <>
          <div
            className="sidebar-backdrop"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="sidebar-overlay">
            <button
              className="mobile-sidebar-close-btn"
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
          {/* Desktop Sidebar */}
          <Col md={sidebarCollapsed ? 1 : 2} className="p-0 position-relative d-none d-md-block">
            <button
              className="sidebar-toggle-btn"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
            >
              {sidebarCollapsed ? <FaBars /> : <FaTimes />}
            </button>
            <Sidebar collapsed={sidebarCollapsed} />
          </Col>

          {/* Main Content */}
          <Col md={sidebarCollapsed ? 11 : 10} className="p-4">
            {children}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AppLayout; 