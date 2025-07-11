import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, InputGroup } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
    FaSearch, 
    FaMapMarkerAlt, 
    FaStar, 
    FaClock, 
    FaPhone, 
    FaGlobe,
    FaFilter,
    FaSort,
    FaUserMd,
    FaStethoscope,
    FaHeartbeat,
    FaTooth,
    FaEye,
    FaBrain,
    FaBaby
} from 'react-icons/fa';
import './About.css';

const Healthcare = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    const [selectedInsurance, setSelectedInsurance] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Mock healthcare data
    const healthcareProviders = [
        {
            id: 1,
            name: "Dr. Sarah Johnson",
            specialty: "Primary Care",
            insurance: "Blue Cross, Aetna, Medicare",
            rating: 4.9,
            reviews: 234,
            address: "123 Medical Center Dr, Downtown",
            phone: "+1 (555) 123-4567",
            website: "www.drsarahjohnson.com",
            hours: "Mon-Fri: 8:00 AM - 5:00 PM",
            description: "Comprehensive primary care services for all ages. Accepting new patients.",
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop",
            features: ["New Patients Welcome", "Telemedicine", "Preventive Care", "Vaccinations"]
        },
        {
            id: 2,
            name: "Dr. Michael Chen",
            specialty: "Cardiology",
            insurance: "Blue Cross, Cigna, Medicare",
            rating: 4.8,
            reviews: 189,
            address: "456 Heart Center Ave, Midtown",
            phone: "+1 (555) 234-5678",
            website: "www.drmichaelchen.com",
            hours: "Mon-Fri: 9:00 AM - 6:00 PM",
            description: "Specialized cardiac care with state-of-the-art diagnostic equipment.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
            features: ["EKG", "Echocardiogram", "Stress Tests", "Cardiac Rehabilitation"]
        },
        {
            id: 3,
            name: "Dr. Emily Rodriguez",
            specialty: "Dentistry",
            insurance: "Delta Dental, MetLife, Aetna",
            rating: 4.7,
            reviews: 156,
            address: "789 Dental Plaza, Westside",
            phone: "+1 (555) 345-6789",
            website: "www.dremilyrodriguez.com",
            hours: "Mon-Thu: 8:00 AM - 6:00 PM, Fri: 8:00 AM - 2:00 PM",
            description: "Comprehensive dental care including cosmetic and restorative procedures.",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop",
            features: ["Cleanings", "Fillings", "Crowns", "Cosmetic Dentistry"]
        },
        {
            id: 4,
            name: "Dr. Robert Wilson",
            specialty: "Orthopedics",
            insurance: "Blue Cross, UnitedHealth, Medicare",
            rating: 4.6,
            reviews: 203,
            address: "321 Orthopedic Center, Eastside",
            phone: "+1 (555) 456-7890",
            website: "www.drrobertwilson.com",
            hours: "Mon-Fri: 8:00 AM - 5:00 PM",
            description: "Specialized treatment for bone and joint conditions, sports injuries, and rehabilitation.",
            image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
            features: ["Joint Replacement", "Sports Medicine", "Physical Therapy", "Arthroscopy"]
        },
        {
            id: 5,
            name: "Dr. Lisa Thompson",
            specialty: "Pediatrics",
            insurance: "Blue Cross, Aetna, Medicaid",
            rating: 4.9,
            reviews: 178,
            address: "654 Children's Medical Dr, Southside",
            phone: "+1 (555) 567-8901",
            website: "www.drlisathompson.com",
            hours: "Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 1:00 PM",
            description: "Comprehensive pediatric care from birth through adolescence.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
            features: ["Well-Child Visits", "Vaccinations", "Sick Visits", "Developmental Screening"]
        },
        {
            id: 6,
            name: "Dr. James Park",
            specialty: "Ophthalmology",
            insurance: "Blue Cross, VSP, Medicare",
            rating: 4.8,
            reviews: 145,
            address: "987 Vision Center Ln, Northside",
            phone: "+1 (555) 678-9012",
            website: "www.drjamespark.com",
            hours: "Mon-Fri: 9:00 AM - 5:00 PM",
            description: "Comprehensive eye care including surgery, laser treatments, and routine exams.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
            features: ["Eye Exams", "Cataract Surgery", "Glaucoma Treatment", "Contact Lenses"]
        }
    ];

    const specialties = ["All", "Primary Care", "Cardiology", "Dentistry", "Orthopedics", "Pediatrics", "Ophthalmology"];
    const insuranceOptions = ["All", "Blue Cross", "Aetna", "Cigna", "Medicare", "Medicaid"];
    const ratingOptions = ["All", "4.5+", "4.0+", "3.5+"];

    const filteredProviders = healthcareProviders.filter(provider => {
        const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            provider.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSpecialty = selectedSpecialty === '' || selectedSpecialty === 'All' || provider.specialty === selectedSpecialty;
        const matchesInsurance = selectedInsurance === '' || selectedInsurance === 'All' || 
                               provider.insurance.includes(selectedInsurance);
        const matchesRating = selectedRating === '' || selectedRating === 'All' || 
                            (selectedRating === '4.5+' && provider.rating >= 4.5) ||
                            (selectedRating === '4.0+' && provider.rating >= 4.0) ||
                            (selectedRating === '3.5+' && provider.rating >= 3.5);
        
        return matchesSearch && matchesSpecialty && matchesInsurance && matchesRating;
    });

    const sortedProviders = [...filteredProviders].sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'rating':
                return b.rating - a.rating;
            case 'reviews':
                return b.reviews - a.reviews;
            default:
                return 0;
        }
    });

    const getSpecialtyIcon = (specialty) => {
        switch (specialty.toLowerCase()) {
            case 'primary care':
                return <FaUserMd />;
            case 'cardiology':
                return <FaHeartbeat />;
            case 'dentistry':
                return <FaTooth />;
            case 'orthopedics':
                return <FaStethoscope />;
            case 'pediatrics':
                return <FaBaby />;
            case 'ophthalmology':
                return <FaEye />;
            default:
                return <FaUserMd />;
        }
    };

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="hero-section">
                <Container>
                    <Row className="justify-content-center text-center">
                        <Col lg={8}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="hero-icon">
                                    <FaUserMd />
                                </div>
                                <h1 className="hero-title">Healthcare</h1>
                                <p className="hero-subtitle">
                                    Find trusted healthcare providers in your area. From primary care to specialists, 
                                    connect with medical professionals who care about your health.
                                </p>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Search and Filters */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="search-filters"
                            >
                                <Row className="g-3">
                                    <Col md={6}>
                                        <InputGroup>
                                            <InputGroup.Text>
                                                <FaSearch />
                                            </InputGroup.Text>
                                            <Form.Control
                                                type="text"
                                                placeholder="Search healthcare providers..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </InputGroup>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedSpecialty}
                                            onChange={(e) => setSelectedSpecialty(e.target.value)}
                                        >
                                            {specialties.map(specialty => (
                                                <option key={specialty} value={specialty}>{specialty}</option>
                                            ))}
                                        </Form.Select>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedInsurance}
                                            onChange={(e) => setSelectedInsurance(e.target.value)}
                                        >
                                            {insuranceOptions.map(insurance => (
                                                <option key={insurance} value={insurance}>{insurance}</option>
                                            ))}
                                        </Form.Select>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedRating}
                                            onChange={(e) => setSelectedRating(e.target.value)}
                                        >
                                            {ratingOptions.map(rating => (
                                                <option key={rating} value={rating}>{rating}</option>
                                            ))}
                                        </Form.Select>
                                    </Col>
                                </Row>
                                
                                <Row className="mt-3">
                                    <Col md={6}>
                                        <div className="d-flex align-items-center gap-2">
                                            <FaSort />
                                            <span>Sort by:</span>
                                            <Form.Select
                                                value={sortBy}
                                                onChange={(e) => setSortBy(e.target.value)}
                                                style={{ width: 'auto' }}
                                            >
                                                <option value="name">Name</option>
                                                <option value="rating">Rating</option>
                                                <option value="reviews">Reviews</option>
                                            </Form.Select>
                                        </div>
                                    </Col>
                                    <Col md={6} className="text-end">
                                        <span className="text-muted">
                                            {sortedProviders.length} providers found
                                        </span>
                                    </Col>
                                </Row>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Provider Listings */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <Row className="g-4">
                                {sortedProviders.map((provider, index) => (
                                    <Col lg={6} key={provider.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                        >
                                            <Card className="restaurant-card h-100">
                                                <div className="restaurant-image">
                                                    <img 
                                                        src={provider.image} 
                                                        alt={provider.name}
                                                        className="card-img-top"
                                                    />
                                                    <div className="restaurant-overlay">
                                                        <Badge bg="primary" className="cuisine-badge">
                                                            {getSpecialtyIcon(provider.specialty)} {provider.specialty}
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
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <Badge bg="secondary">{provider.specialty}</Badge>
                                                    </div>
                                                    <p className="card-text">{provider.description}</p>
                                                    <div className="restaurant-details">
                                                        <div className="detail-item">
                                                            <FaMapMarkerAlt className="detail-icon" />
                                                            <span>{provider.address}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaClock className="detail-icon" />
                                                            <span>{provider.hours}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaPhone className="detail-icon" />
                                                            <span>{provider.phone}</span>
                                                        </div>
                                                    </div>
                                                    <div className="restaurant-features mt-3">
                                                        {provider.features.map((feature, idx) => (
                                                            <Badge key={idx} bg="light" text="dark" className="me-1">
                                                                {feature}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </Card.Body>
                                                <Card.Footer className="bg-transparent">
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <Button variant="outline-primary" size="sm">
                                                            View Details
                                                        </Button>
                                                        <div className="d-flex gap-2">
                                                            <Button variant="outline-secondary" size="sm">
                                                                <FaPhone /> Call
                                                            </Button>
                                                            <Button variant="outline-secondary" size="sm">
                                                                <FaGlobe /> Website
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </Card.Footer>
                                            </Card>
                                        </motion.div>
                                    </Col>
                                ))}
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default Healthcare; 