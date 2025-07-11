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
    FaShoppingBag,
    FaTshirt,
    FaLaptop,
    FaHome,
    FaCar,
    FaGift,
    FaBook
} from 'react-icons/fa';
import './About.css';

const Retail = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedPrice, setSelectedPrice] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Mock retail data
    const retailStores = [
        {
            id: 1,
            name: "Fashion Forward",
            category: "Clothing",
            price: "$$",
            rating: 4.6,
            reviews: 189,
            address: "123 Fashion Ave, Downtown",
            phone: "+1 (555) 123-4567",
            website: "www.fashionforward.com",
            hours: "Mon-Sat: 10:00 AM - 8:00 PM, Sun: 12:00 PM - 6:00 PM",
            description: "Trendy clothing store offering the latest fashion for men and women.",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
            features: ["Online Shopping", "Returns", "Loyalty Program", "Personal Styling"]
        },
        {
            id: 2,
            name: "Tech Hub",
            category: "Electronics",
            price: "$$$",
            rating: 4.8,
            reviews: 234,
            address: "456 Tech Plaza, Midtown",
            phone: "+1 (555) 234-5678",
            website: "www.techhub.com",
            hours: "Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 7:00 PM",
            description: "Premium electronics store with the latest gadgets and tech accessories.",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
            features: ["Tech Support", "Warranty", "Trade-In", "Installation"]
        },
        {
            id: 3,
            name: "Home & Garden",
            category: "Home & Garden",
            price: "$$",
            rating: 4.5,
            reviews: 156,
            address: "789 Garden St, Westside",
            phone: "+1 (555) 345-6789",
            website: "www.homeandgarden.com",
            hours: "Mon-Sat: 8:00 AM - 7:00 PM, Sun: 9:00 AM - 5:00 PM",
            description: "Everything you need for your home and garden, from furniture to plants.",
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
            features: ["Delivery", "Assembly", "Garden Center", "Design Services"]
        },
        {
            id: 4,
            name: "Auto Parts Plus",
            category: "Automotive",
            price: "$$",
            rating: 4.7,
            reviews: 203,
            address: "321 Auto Center Dr, Eastside",
            phone: "+1 (555) 456-7890",
            website: "www.autopartsplus.com",
            hours: "Mon-Sat: 7:00 AM - 8:00 PM, Sun: 8:00 AM - 6:00 PM",
            description: "Complete automotive parts and accessories for all vehicle types.",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0f08d3?w=400&h=300&fit=crop",
            features: ["Installation", "Warranty", "OEM Parts", "Expert Advice"]
        },
        {
            id: 5,
            name: "Gift Gallery",
            category: "Gifts",
            price: "$",
            rating: 4.4,
            reviews: 98,
            address: "654 Gift Lane, Southside",
            phone: "+1 (555) 567-8901",
            website: "www.giftgallery.com",
            hours: "Mon-Sat: 10:00 AM - 7:00 PM, Sun: 11:00 AM - 5:00 PM",
            description: "Unique gifts for every occasion, from birthdays to holidays.",
            image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=300&fit=crop",
            features: ["Gift Wrapping", "Personalization", "Gift Cards", "Seasonal Items"]
        },
        {
            id: 6,
            name: "Book Nook",
            category: "Books",
            price: "$",
            rating: 4.9,
            reviews: 267,
            address: "987 Literary Blvd, Northside",
            phone: "+1 (555) 678-9012",
            website: "www.booknook.com",
            hours: "Mon-Sat: 9:00 AM - 9:00 PM, Sun: 10:00 AM - 6:00 PM",
            description: "Independent bookstore with a curated selection of books for all ages.",
            image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
            features: ["Author Events", "Book Clubs", "Used Books", "Coffee Shop"]
        }
    ];

    const categories = ["All", "Clothing", "Electronics", "Home & Garden", "Automotive", "Gifts", "Books"];
    const priceRanges = ["All", "$", "$$", "$$$"];
    const ratingOptions = ["All", "4.5+", "4.0+", "3.5+"];

    const filteredStores = retailStores.filter(store => {
        const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            store.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === '' || selectedCategory === 'All' || store.category === selectedCategory;
        const matchesPrice = selectedPrice === '' || selectedPrice === 'All' || store.price === selectedPrice;
        const matchesRating = selectedRating === '' || selectedRating === 'All' || 
                            (selectedRating === '4.5+' && store.rating >= 4.5) ||
                            (selectedRating === '4.0+' && store.rating >= 4.0) ||
                            (selectedRating === '3.5+' && store.rating >= 3.5);
        
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    const sortedStores = [...filteredStores].sort((a, b) => {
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
            case 'clothing':
                return <FaTshirt />;
            case 'electronics':
                return <FaLaptop />;
            case 'home & garden':
                return <FaHome />;
            case 'automotive':
                return <FaCar />;
            case 'gifts':
                return <FaGift />;
            case 'books':
                return <FaBook />;
            default:
                return <FaShoppingBag />;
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
                                    <FaShoppingBag />
                                </div>
                                <h1 className="hero-title">Retail Stores</h1>
                                <p className="hero-subtitle">
                                    Discover the best retail stores in your area. From clothing to electronics, 
                                    find everything you need for shopping and lifestyle.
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
                                                placeholder="Search retail stores..."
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
                                            {sortedStores.length} stores found
                                        </span>
                                    </Col>
                                </Row>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Store Listings */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <Row className="g-4">
                                {sortedStores.map((store, index) => (
                                    <Col lg={6} key={store.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                        >
                                            <Card className="restaurant-card h-100">
                                                <div className="restaurant-image">
                                                    <img 
                                                        src={store.image} 
                                                        alt={store.name}
                                                        className="card-img-top"
                                                    />
                                                    <div className="restaurant-overlay">
                                                        <Badge bg="primary" className="cuisine-badge">
                                                            {getCategoryIcon(store.category)} {store.category}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <h5 className="card-title mb-0">{store.name}</h5>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <FaStar className="text-warning" />
                                                            <span className="rating">{store.rating}</span>
                                                            <span className="text-muted">({store.reviews})</span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <Badge bg="secondary">{store.price}</Badge>
                                                        <span className="text-muted">•</span>
                                                        <span className="text-muted">{store.category}</span>
                                                    </div>
                                                    <p className="card-text">{store.description}</p>
                                                    <div className="restaurant-details">
                                                        <div className="detail-item">
                                                            <FaMapMarkerAlt className="detail-icon" />
                                                            <span>{store.address}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaClock className="detail-icon" />
                                                            <span>{store.hours}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaPhone className="detail-icon" />
                                                            <span>{store.phone}</span>
                                                        </div>
                                                    </div>
                                                    <div className="restaurant-features mt-3">
                                                        {store.features.map((feature, idx) => (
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

export default Retail; 