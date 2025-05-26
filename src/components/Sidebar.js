import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Use Link for client-side navigation

const Sidebar = ({ collapsed }) => {
  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''} bg-dark text-white vh-100`}>
      <Nav className="flex-column p-3">
        <Nav.Link as={Link} to="/dashboard" className="text-white">Dashboard</Nav.Link>
        <Nav.Link as={Link} to="/add-business" className="text-white">Add Business</Nav.Link>
        <Nav.Link as={Link} to="/view-business" className="text-white">View Businesses</Nav.Link>

       
      </Nav>
    </div>
  );
};

export default Sidebar;
