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
    FaBriefcase,
    FaGraduationCap,
    FaHammer,
    FaPaintBrush,
    FaCalculator,
    FaShieldAlt,
    FaLeaf
} from 'react-icons/fa';
import './About.css';

const Services = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedService, setSelectedService] = useState('');
    const [selectedPrice, setSelectedPrice] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Mock services data
    const serviceProviders = [
        {
            id: 1,
            name: "Legal Solutions LLC",
            service: "Legal Services",
            price: "$$$",
            rating: 4.8,
            reviews: 156,
            address: "123 Legal Plaza, Downtown",
            phone: "+1 (555) 123-4567",
            website: "www.legalsolutions.com",
            hours: "Mon-Fri: 9:00 AM - 6:00 PM",
            description: "Comprehensive legal services including family law, business law, and estate planning.",
            image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
            features: ["Free Consultation", "Payment Plans", "24/7 Support", "Expert Attorneys"]
        },
        {
            id: 2,
            name: "Tutor Pro",
            service: "Education",
            price: "$$",
            rating: 4.9,
            reviews: 234,
            address: "456 Education Center, Midtown",
            phone: "+1 (555) 234-5678",
            website: "www.tutorpro.com",
            hours: "Mon-Sun: 8:00 AM - 10:00 PM",
            description: "Professional tutoring services for all subjects and grade levels.",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
            features: ["Online Tutoring", "Test Prep", "Homework Help", "Certified Teachers"]
        },
        {
            id: 3,
            name: "Fix-It Right",
            service: "Home Repair",
            price: "$$",
            rating: 4.7,
            reviews: 189,
            address: "789 Repair Ave, Westside",
            phone: "+1 (555) 345-6789",
            website: "www.fixitright.com",
            hours: "Mon-Sat: 7:00 AM - 7:00 PM",
            description: "Reliable home repair and maintenance services for all your household needs.",
            image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
            features: ["Emergency Service", "Warranty", "Licensed", "Insured"]
        },
        {
            id: 4,
            name: "Creative Design Studio",
            service: "Design Services",
            price: "$$",
            rating: 4.6,
            reviews: 145,
            address: "321 Design Blvd, Eastside",
            phone: "+1 (555) 456-7890",
            website: "www.creativedesignstudio.com",
            hours: "Mon-Fri: 9:00 AM - 6:00 PM",
            description: "Professional graphic design, web design, and branding services.",
            image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
            features: ["Logo Design", "Web Design", "Print Design", "Branding"]
        },
        {
            id: 5,
            name: "Tax Masters",
            service: "Financial Services",
            price: "$$",
            rating: 4.8,
            reviews: 203,
            address: "654 Finance St, Southside",
            phone: "+1 (555) 567-8901",
            website: "www.taxmasters.com",
            hours: "Mon-Fri: 8:00 AM - 5:00 PM, Sat: 9:00 AM - 2:00 PM",
            description: "Professional tax preparation and financial planning services.",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
            features: ["Tax Preparation", "Financial Planning", "Bookkeeping", "IRS Representation"]
        },
        {
            id: 6,
            name: "Green Clean",
            service: "Cleaning Services",
            price: "$",
            rating: 4.5,
            reviews: 178,
            address: "987 Clean Lane, Northside",
            phone: "+1 (555) 678-9012",
            website: "www.greenclean.com",
            hours: "Mon-Sun: 7:00 AM - 8:00 PM",
            description: "Eco-friendly cleaning services for homes and businesses.",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
            features: ["Eco-Friendly", "Regular Service", "One-Time Cleaning", "Commercial"]
        }
    ];

    const services = ["All", "Legal Services", "Education", "Home Repair", "Design Services", "Financial Services", "Cleaning Services"];
    const priceRanges = ["All", "$", "$$", "$$$"];
    const ratingOptions = ["All", "4.5+", "4.0+", "3.5+"];

    const filteredProviders = serviceProviders.filter(provider => {
        const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            provider.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesService = selectedService === '' || selectedService === 'All' || provider.service === selectedService;
        const matchesPrice = selectedPrice === '' || selectedPrice === 'All' || provider.price === selectedPrice;
        const matchesRating = selectedRating === '' || selectedRating === 'All' || 
                            (selectedRating === '4.5+' && provider.rating >= 4.5) ||
                            (selectedRating === '4.0+' && provider.rating >= 4.0) ||
                            (selectedRating === '3.5+' && provider.rating >= 3.5);
        
        return matchesSearch && matchesService && matchesPrice && matchesRating;
    });

    const sortedProviders = [...filteredProviders].sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'rating':
                return b.rating - a.rating;
            case 'price':
                return a.price.length - b.price.length;
            case 'reviews':
                return b.reviews - a.reviews;
            default:
                return 0;
        }
    });

    const getServiceIcon = (service) => {
        switch (service.toLowerCase()) {
            case 'legal services':
                return <FaBriefcase />;
            case 'education':
                return <FaGraduationCap />;
            case 'home repair':
                return <FaHammer />;
            case 'design services':
                return <FaPaintBrush />;
            case 'financial services':
                return <FaCalculator />;
            case 'cleaning services':
                return <FaLeaf />;
            default:
                return <FaBriefcase />;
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
                                    <FaBriefcase />
                                </div>
                                <h1 className="hero-title">Professional Services</h1>
                                <p className="hero-subtitle">
                                    Find trusted professionals for all your service needs. From legal advice to home repair, 
                                    connect with experts who deliver quality results.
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
                                                placeholder="Search service providers..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </InputGroup>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedService}
                                            onChange={(e) => setSelectedService(e.target.value)}
                                        >
                                            {services.map(service => (
                                                <option key={service} value={service}>{service}</option>
                                            ))}
                                        </Form.Select>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedPrice}
                                            onChange={(e) => setSelectedPrice(e.target.value)}
                                        >
                                            {priceRanges.map(price => (
                                                <option key={price} value={price}>{price}</option>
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
                                                <option value="price">Price</option>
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
                                                            {getServiceIcon(provider.service)} {provider.service}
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
                                                        <Badge bg="secondary">{provider.price}</Badge>
                                                        <span className="text-muted">•</span>
                                                        <span className="text-muted">{provider.service}</span>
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

export default Services; 