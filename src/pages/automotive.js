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
    FaCar,
    FaTools,
    FaGasPump,
    FaShieldAlt,
    FaCreditCard,
    FaWrench,
    FaCarSide
} from 'react-icons/fa';
import './About.css';

const Automotive = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedPrice, setSelectedPrice] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Mock automotive data
    const automotiveBusinesses = [
        {
            id: 1,
            name: "Premium Auto Sales",
            category: "Car Dealership",
            price: "$$$",
            rating: 4.7,
            reviews: 234,
            address: "123 Auto Row, Downtown",
            phone: "+1 (555) 123-4567",
            website: "www.premiumautosales.com",
            hours: "Mon-Sat: 9:00 AM - 8:00 PM, Sun: 10:00 AM - 6:00 PM",
            description: "Premium car dealership offering new and used vehicles with financing options.",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
            features: ["New Cars", "Used Cars", "Financing", "Trade-In"]
        },
        {
            id: 2,
            name: "Quick Fix Auto Repair",
            category: "Auto Repair",
            price: "$$",
            rating: 4.8,
            reviews: 189,
            address: "456 Mechanic Ave, Midtown",
            phone: "+1 (555) 234-5678",
            website: "www.quickfixautorepair.com",
            hours: "Mon-Fri: 7:00 AM - 6:00 PM, Sat: 8:00 AM - 4:00 PM",
            description: "Reliable auto repair and maintenance services with certified mechanics.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0f08d3?w=400&h=300&fit=crop",
            features: ["Oil Change", "Brake Service", "Engine Repair", "Warranty"]
        },
        {
            id: 3,
            name: "Express Lube",
            category: "Oil Change",
            price: "$",
            rating: 4.5,
            reviews: 156,
            address: "789 Lube St, Westside",
            phone: "+1 (555) 345-6789",
            website: "www.expresslube.com",
            hours: "Mon-Sat: 7:00 AM - 7:00 PM, Sun: 8:00 AM - 5:00 PM",
            description: "Fast and efficient oil change services with premium oil options.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0f08d3?w=400&h=300&fit=crop",
            features: ["Quick Service", "Premium Oil", "Multi-Point Inspection", "Coupons"]
        },
        {
            id: 4,
            name: "Tire World",
            category: "Tire Service",
            price: "$$",
            rating: 4.6,
            reviews: 203,
            address: "321 Tire Blvd, Eastside",
            phone: "+1 (555) 456-7890",
            website: "www.tireworld.com",
            hours: "Mon-Sat: 8:00 AM - 6:00 PM, Sun: 9:00 AM - 4:00 PM",
            description: "Complete tire services including sales, installation, and repair.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0f08d3?w=400&h=300&fit=crop",
            features: ["Tire Sales", "Installation", "Rotation", "Balance"]
        },
        {
            id: 5,
            name: "Auto Insurance Plus",
            category: "Insurance",
            price: "$$",
            rating: 4.4,
            reviews: 178,
            address: "654 Insurance Dr, Southside",
            phone: "+1 (555) 567-8901",
            website: "www.autoinsuranceplus.com",
            hours: "Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM",
            description: "Comprehensive auto insurance coverage with competitive rates.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0f08d3?w=400&h=300&fit=crop",
            features: ["Liability", "Collision", "Comprehensive", "Roadside Assistance"]
        },
        {
            id: 6,
            name: "Car Wash Express",
            category: "Car Wash",
            price: "$",
            rating: 4.3,
            reviews: 267,
            address: "987 Wash Ln, Northside",
            phone: "+1 (555) 678-9012",
            website: "www.carwashexpress.com",
            hours: "Mon-Sun: 7:00 AM - 9:00 PM",
            description: "Professional car wash and detailing services for all vehicle types.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0f08d3?w=400&h=300&fit=crop",
            features: ["Exterior Wash", "Interior Cleaning", "Waxing", "Detailing"]
        }
    ];

    const categories = ["All", "Car Dealership", "Auto Repair", "Oil Change", "Tire Service", "Insurance", "Car Wash"];
    const priceRanges = ["All", "$", "$$", "$$$"];
    const ratingOptions = ["All", "4.5+", "4.0+", "3.5+"];

    const filteredBusinesses = automotiveBusinesses.filter(business => {
        const matchesSearch = business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            business.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === '' || selectedCategory === 'All' || business.category === selectedCategory;
        const matchesPrice = selectedPrice === '' || selectedPrice === 'All' || business.price === selectedPrice;
        const matchesRating = selectedRating === '' || selectedRating === 'All' || 
                            (selectedRating === '4.5+' && business.rating >= 4.5) ||
                            (selectedRating === '4.0+' && business.rating >= 4.0) ||
                            (selectedRating === '3.5+' && business.rating >= 3.5);
        
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    const sortedBusinesses = [...filteredBusinesses].sort((a, b) => {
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

    const getCategoryIcon = (category) => {
        switch (category.toLowerCase()) {
            case 'car dealership':
                return <FaCar />;
            case 'auto repair':
                return <FaWrench />;
            case 'oil change':
                return <FaGasPump />;
            case 'tire service':
                return <FaCarSide />;
            case 'insurance':
                return <FaShieldAlt />;
            case 'car wash':
                return <FaTools />;
            default:
                return <FaCar />;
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
                                    <FaCar />
                                </div>
                                <h1 className="hero-title">Automotive</h1>
                                <p className="hero-subtitle">
                                    Find trusted automotive services in your area. From car dealerships to repair shops, 
                                    connect with professionals who keep your vehicle running smoothly.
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
                                                placeholder="Search automotive services..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </InputGroup>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedCategory}
                                            onChange={(e) => setSelectedCategory(e.target.value)}
                                        >
                                            {categories.map(category => (
                                                <option key={category} value={category}>{category}</option>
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
                                            {sortedBusinesses.length} businesses found
                                        </span>
                                    </Col>
                                </Row>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Business Listings */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <Row className="g-4">
                                {sortedBusinesses.map((business, index) => (
                                    <Col lg={6} key={business.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                        >
                                            <Card className="restaurant-card h-100">
                                                <div className="restaurant-image">
                                                    <img 
                                                        src={business.image} 
                                                        alt={business.name}
                                                        className="card-img-top"
                                                    />
                                                    <div className="restaurant-overlay">
                                                        <Badge bg="primary" className="cuisine-badge">
                                                            {getCategoryIcon(business.category)} {business.category}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <h5 className="card-title mb-0">{business.name}</h5>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <FaStar className="text-warning" />
                                                            <span className="rating">{business.rating}</span>
                                                            <span className="text-muted">({business.reviews})</span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <Badge bg="secondary">{business.price}</Badge>
                                                        <span className="text-muted">•</span>
                                                        <span className="text-muted">{business.category}</span>
                                                    </div>
                                                    <p className="card-text">{business.description}</p>
                                                    <div className="restaurant-details">
                                                        <div className="detail-item">
                                                            <FaMapMarkerAlt className="detail-icon" />
                                                            <span>{business.address}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaClock className="detail-icon" />
                                                            <span>{business.hours}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaPhone className="detail-icon" />
                                                            <span>{business.phone}</span>
                                                        </div>
                                                    </div>
                                                    <div className="restaurant-features mt-3">
                                                        {business.features.map((feature, idx) => (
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

export default Automotive; 