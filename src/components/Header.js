import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthContext } from '../context/AuthContext'; // Import AuthContext

const Header = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext); // Use AuthContext for user and logout

    const handleLogout = () => {
        logout(); // Call logout from AuthContext
        alert("Logged out successfully!");
        navigate("/login");
    };

    return (
        <Navbar className="custom-navbar" bg="dark" variant="dark" expand="lg">
            <Navbar.Brand as={Link} to="/">Business Directory</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ml-auto">
                    <Nav.Link as={Link} to="/">Business List</Nav.Link>
                    <Nav.Link as={Link} to="/about">About</Nav.Link>
                    <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                    <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

                    {user ? (
                        <>
                            <Nav.Link disabled>Hello, {user.name}</Nav.Link>
                            <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                        </>
                    ) : (
                        <>
                            <Nav.Link as={Link} to="/login">Login</Nav.Link>
                            <Nav.Link as={Link} to="/signup">Sign Up</Nav.Link>
                        </>
                    )}
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
};

export default Header;
