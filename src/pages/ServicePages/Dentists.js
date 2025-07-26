import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { FaTooth, FaMapMarkerAlt, FaPhone, FaStar } from 'react-icons/fa';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const dentistServices = [
  {
    id: 1,
    name: 'Smile Dental Clinic',
    description: 'Professional teeth cleaning and whitening.',
    address: '123 Main St, City',
    phone: '+91-9876543210',
    rating: 4.8,
    reviews: 120,
    image: '/images/teeth-cleaning.png'
  },
  {
    id: 2,
    name: 'Bright Smiles',
    description: 'Cavity filling and root canal treatments.',
    address: '456 Park Ave, City',
    phone: '+91-9123456780',
    rating: 4.6,
    reviews: 98,
    image: '/images/root-canal.png'
  },
  // Add more dentist services as needed
];

const Dentists = () => (
  <div className="about-page">
    <BannerWithBreadcrumb
      title="Dentists"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Dentists' }
      ]}
    />
    <section className="content-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={10}>
            <Row className="g-4">
              {dentistServices.map((provider, index) => (
                <Col lg={4} key={provider.id}>
                  <Card className="restaurant-card h-100">
                    <div className="restaurant-image">
                      <img 
                        src={provider.image}
                        alt={provider.name}
                        className="card-img-top"
                      />
                      <div className="restaurant-overlay">
                        <Badge bg="primary" className="cuisine-badge">
                          <FaTooth /> Dentist
                        </Badge>
                      </div>
                    </div>
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title mb-0">{provider.name}</h5>
                        <div className="d-flex align-items-center gap-1">
                          <FaStar className="text-warning" />
                          <span className="rating">{provider.rating}</span>
                          <span className="text-muted">({provider.reviews})</span>
                        </div>
                      </div>
                      <p className="card-text">{provider.description}</p>
                      <div className="restaurant-details">
                        <div className="detail-item">
                          <FaMapMarkerAlt className="detail-icon" />
                          <span>{provider.address}</span>
                        </div>
                        <div className="detail-item">
                          <FaPhone className="detail-icon" />
                          <span>{provider.phone}</span>
                        </div>
                      </div>
                    </Card.Body>
                    <Card.Footer className="bg-transparent">
                      <Button variant="outline-primary" size="sm">
                        Book Appointment
                      </Button>
                    </Card.Footer>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  </div>
);

export default Dentists;
