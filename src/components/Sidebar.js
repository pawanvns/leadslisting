import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Use Link for client-side navigation

const Sidebar = ({ collapsed, onLinkClick }) => (
  <div className={`sidebar${collapsed ? ' collapsed' : ''} bg-dark text-white vh-100`}>
    <Nav className="flex-column p-3">
      <Nav.Link as={Link} to="/dashboard/overview" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">🏠</span>
        {!collapsed && 'Overview'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/my-businesses" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">📋</span>
        {!collapsed && 'My Businesses'}
      </Nav.Link>
      <Nav.Link as={Link} to="/add-business" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">➕</span>
        {!collapsed && 'Add Business'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/reviews" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">⭐</span>
        {!collapsed && 'Reviews'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/messages" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">✉️</span>
        {!collapsed && 'Messages'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/gallery" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">🖼️</span>
        {!collapsed && 'Gallery'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/favorites" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">❤️</span>
        {!collapsed && 'Favorites'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/analytics" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">📊</span>
        {!collapsed && 'Analytics'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/profile-settings" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">👤</span>
        {!collapsed && 'Profile Settings'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/billing" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">💳</span>
        {!collapsed && 'Billing'}
      </Nav.Link>
      <Nav.Link as={Link} to="/dashboard/support" className="text-white" onClick={onLinkClick}>
        <span className="sidebar-icon">❓</span>
        {!collapsed && 'Support'}
      </Nav.Link>
    </Nav>
  </div>
);

export default Sidebar;
