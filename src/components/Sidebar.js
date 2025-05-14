import React from 'react';
import { Nav } from 'react-bootstrap';
//import './Sidebar.css'; // optional: for custom styles

const Sidebar = ({ collapsed }) => {
  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <Nav className="flex-column p-3">
        <Nav.Link href="/dashboard">Dashboard</Nav.Link>
        <Nav.Link href="/add-business">Add Business</Nav.Link>
        <Nav.Link href="/">Business List</Nav.Link>
        <a href="/edit-business/:id" className="text-white">Edit Business</a>
        
      </Nav>
    </div>
  );
};

export default Sidebar;
