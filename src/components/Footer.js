import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-dark text-light py-3 bluebg">
            <Container>
                <Row>
                    <Col md={6}>
                        <p>&copy; {new Date().getFullYear()} Business Directory. All rights reserved.</p>
                    </Col>
                    <Col md={6} className="text-md-end">
                        <Link to="/" className="text-light me-3">Home</Link>
                        <Link to="/add-business" className="text-light me-3">Add Business</Link>
                        <Link to="/contact" className="text-light">Contact</Link>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
