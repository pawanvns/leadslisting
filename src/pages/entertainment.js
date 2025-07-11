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
    FaFilm,
    FaMusic,
    FaGamepad,
    FaBowlingBall,
    FaTheaterMasks,
    FaTicketAlt,
    FaChild
} from 'react-icons/fa';
import './About.css';

const Entertainment = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedPrice, setSelectedPrice] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Mock entertainment data
    const entertainmentVenues = [
        {
            id: 1,
            name: "Cinema Palace",
            category: "Movies",
            price: "$$",
            rating: 4.6,
            reviews: 234,
            address: "123 Movie Blvd, Downtown",
            phone: "+1 (555) 123-4567",
            website: "www.cinemapalace.com",
            hours: "Daily: 10:00 AM - 11:00 PM",
            description: "State-of-the-art movie theater with IMAX and 3D screens.",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=300&fit=crop",
            features: ["IMAX", "3D Movies", "Recliner Seats", "Snack Bar"]
        },
        {
            id: 2,
            name: "Jazz Lounge",
            category: "Live Music",
            price: "$$$",
            rating: 4.8,
            reviews: 189,
            address: "456 Music Ave, Midtown",
            phone: "+1 (555) 234-5678",
            website: "www.jazzlounge.com",
            hours: "Wed-Sat: 7:00 PM - 2:00 AM",
            description: "Intimate jazz venue featuring local and touring musicians.",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
            features: ["Live Music", "Craft Cocktails", "Reservations", "VIP Seating"]
        },
        {
            id: 3,
            name: "Arcade Zone",
            category: "Gaming",
            price: "$",
            rating: 4.4,
            reviews: 156,
            address: "789 Game St, Westside",
            phone: "+1 (555) 345-6789",
            website: "www.arcadezone.com",
            hours: "Mon-Sun: 11:00 AM - 10:00 PM",
            description: "Classic arcade games and modern gaming experiences for all ages.",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
            features: ["Classic Games", "VR Gaming", "Tournaments", "Party Packages"]
        },
        {
            id: 4,
            name: "Strike Zone",
            category: "Bowling",
            price: "$$",
            rating: 4.5,
            reviews: 203,
            address: "321 Bowl Ln, Eastside",
            phone: "+1 (555) 456-7890",
            website: "www.strikezone.com",
            hours: "Mon-Sun: 10:00 AM - 12:00 AM",
            description: "Modern bowling alley with cosmic bowling and league play.",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
            features: ["Cosmic Bowling", "League Play", "Food & Drinks", "Party Rooms"]
        },
        {
            id: 5,
            name: "Comedy Club",
            category: "Comedy",
            price: "$$",
            rating: 4.7,
            reviews: 178,
            address: "654 Laugh St, Southside",
            phone: "+1 (555) 567-8901",
            website: "www.comedyclub.com",
            hours: "Thu-Sat: 8:00 PM - 11:00 PM",
            description: "Premier comedy venue featuring stand-up comedians and improv shows.",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
            features: ["Stand-up Comedy", "Improv Shows", "Open Mic", "Food Service"]
        },
        {
            id: 6,
            name: "Family Fun Center",
            category: "Family Entertainment",
            price: "$$",
            rating: 4.6,
            reviews: 267,
            address: "987 Fun Dr, Northside",
            phone: "+1 (555) 678-9012",
            website: "www.familyfuncenter.com",
            hours: "Mon-Sun: 9:00 AM - 9:00 PM",
            description: "Complete family entertainment center with activities for all ages.",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
            features: ["Mini Golf", "Go-Karts", "Laser Tag", "Birthday Parties"]
        }
    ];

    const categories = ["All", "Movies", "Live Music", "Gaming", "Bowling", "Comedy", "Family Entertainment"];
    const priceRanges = ["All", "$", "$$", "$$$"];
    const ratingOptions = ["All", "4.5+", "4.0+", "3.5+"];

    const filteredVenues = entertainmentVenues.filter(venue => {
        const matchesSearch = venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            venue.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === '' || selectedCategory === 'All' || venue.category === selectedCategory;
        const matchesPrice = selectedPrice === '' || selectedPrice === 'All' || venue.price === selectedPrice;
        const matchesRating = selectedRating === '' || selectedRating === 'All' || 
                            (selectedRating === '4.5+' && venue.rating >= 4.5) ||
                            (selectedRating === '4.0+' && venue.rating >= 4.0) ||
                            (selectedRating === '3.5+' && venue.rating >= 3.5);
        
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    const sortedVenues = [...filteredVenues].sort((a, b) => {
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
            case 'movies':
                return <FaFilm />;
            case 'live music':
                return <FaMusic />;
            case 'gaming':
                return <FaGamepad />;
            case 'bowling':
                return <FaBowlingBall />;
            case 'comedy':
                return <FaTheaterMasks />;
            case 'family entertainment':
                return <FaChild />;
            default:
                return <FaTicketAlt />;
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
                                    <FaTicketAlt />
                                </div>
                                <h1 className="hero-title">Entertainment</h1>
                                <p className="hero-subtitle">
                                    Discover the best entertainment venues in your area. From movies to live music, 
                                    find exciting activities and experiences for all ages.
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
                                                placeholder="Search entertainment venues..."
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
                                            {sortedVenues.length} venues found
                                        </span>
                                    </Col>
                                </Row>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Venue Listings */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <Row className="g-4">
                                {sortedVenues.map((venue, index) => (
                                    <Col lg={6} key={venue.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                        >
                                            <Card className="restaurant-card h-100">
                                                <div className="restaurant-image">
                                                    <img 
                                                        src={venue.image} 
                                                        alt={venue.name}
                                                        className="card-img-top"
                                                    />
                                                    <div className="restaurant-overlay">
                                                        <Badge bg="primary" className="cuisine-badge">
                                                            {getCategoryIcon(venue.category)} {venue.category}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <h5 className="card-title mb-0">{venue.name}</h5>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <FaStar className="text-warning" />
                                                            <span className="rating">{venue.rating}</span>
                                                            <span className="text-muted">({venue.reviews})</span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <Badge bg="secondary">{venue.price}</Badge>
                                                        <span className="text-muted">•</span>
                                                        <span className="text-muted">{venue.category}</span>
                                                    </div>
                                                    <p className="card-text">{venue.description}</p>
                                                    <div className="restaurant-details">
                                                        <div className="detail-item">
                                                            <FaMapMarkerAlt className="detail-icon" />
                                                            <span>{venue.address}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaClock className="detail-icon" />
                                                            <span>{venue.hours}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaPhone className="detail-icon" />
                                                            <span>{venue.phone}</span>
                                                        </div>
                                                    </div>
                                                    <div className="restaurant-features mt-3">
                                                        {venue.features.map((feature, idx) => (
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

export default Entertainment; 