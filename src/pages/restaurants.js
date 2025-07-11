import React, { useState, useEffect } from 'react';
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
    FaUtensils,
    FaPizzaSlice,
    FaHamburger,
    FaCoffee,
    FaIceCream,
    FaWineGlass
} from 'react-icons/fa';
import './About.css';

const Restaurants = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCuisine, setSelectedCuisine] = useState('');
    const [selectedPrice, setSelectedPrice] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Mock restaurant data
    const restaurants = [
        {
            id: 1,
            name: "La Bella Italia",
            cuisine: "Italian",
            price: "$$",
            rating: 4.8,
            reviews: 156,
            address: "123 Main St, Downtown",
            phone: "+1 (555) 123-4567",
            website: "www.labellaitalia.com",
            hours: "11:00 AM - 10:00 PM",
            description: "Authentic Italian cuisine with fresh ingredients and traditional recipes.",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
            features: ["Delivery", "Takeout", "Reservations", "Outdoor Seating"]
        },
        {
            id: 2,
            name: "Sakura Sushi",
            cuisine: "Japanese",
            price: "$$$",
            rating: 4.9,
            reviews: 203,
            address: "456 Oak Ave, Midtown",
            phone: "+1 (555) 234-5678",
            website: "www.sakurasushi.com",
            hours: "12:00 PM - 11:00 PM",
            description: "Fresh sushi and sashimi prepared by expert chefs with premium ingredients.",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
            features: ["Delivery", "Takeout", "Reservations", "Sushi Bar"]
        },
        {
            id: 3,
            name: "Burger Haven",
            cuisine: "American",
            price: "$",
            rating: 4.5,
            reviews: 89,
            address: "789 Pine St, Westside",
            phone: "+1 (555) 345-6789",
            website: "www.burgerhaven.com",
            hours: "10:00 AM - 9:00 PM",
            description: "Gourmet burgers with fresh ingredients and creative toppings.",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
            features: ["Delivery", "Takeout", "Outdoor Seating", "Kids Menu"]
        },
        {
            id: 4,
            name: "Café Paris",
            cuisine: "French",
            price: "$$",
            rating: 4.7,
            reviews: 134,
            address: "321 Elm St, Eastside",
            phone: "+1 (555) 456-7890",
            website: "www.cafeparis.com",
            hours: "7:00 AM - 8:00 PM",
            description: "Charming French café serving pastries, coffee, and light meals.",
            image: "https://images.unsplash.com/photo-1501339847302-ac426a4a87c7?w=400&h=300&fit=crop",
            features: ["Delivery", "Takeout", "Outdoor Seating", "Coffee"]
        },
        {
            id: 5,
            name: "Taco Fiesta",
            cuisine: "Mexican",
            price: "$",
            rating: 4.3,
            reviews: 67,
            address: "654 Maple Dr, Southside",
            phone: "+1 (555) 567-8901",
            website: "www.tacofiesta.com",
            hours: "11:00 AM - 10:00 PM",
            description: "Authentic Mexican tacos and street food with bold flavors.",
            image: "https://images.unsplash.com/photo-1565299585323-2d6f9043690e?w=400&h=300&fit=crop",
            features: ["Delivery", "Takeout", "Outdoor Seating", "Vegetarian Options"]
        },
        {
            id: 6,
            name: "Golden Dragon",
            cuisine: "Chinese",
            price: "$$",
            rating: 4.6,
            reviews: 178,
            address: "987 Cedar Ln, Northside",
            phone: "+1 (555) 678-9012",
            website: "www.goldendragon.com",
            hours: "11:30 AM - 10:30 PM",
            description: "Traditional Chinese cuisine with modern twists and family recipes.",
            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
            features: ["Delivery", "Takeout", "Reservations", "Family Style"]
        }
    ];

    const cuisines = ["All", "Italian", "Japanese", "American", "French", "Mexican", "Chinese"];
    const priceRanges = ["All", "$", "$$", "$$$"];
    const ratingOptions = ["All", "4.5+", "4.0+", "3.5+"];

    const filteredRestaurants = restaurants.filter(restaurant => {
        const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            restaurant.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCuisine = selectedCuisine === '' || selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine;
        const matchesPrice = selectedPrice === '' || selectedPrice === 'All' || restaurant.price === selectedPrice;
        const matchesRating = selectedRating === '' || selectedRating === 'All' || 
                            (selectedRating === '4.5+' && restaurant.rating >= 4.5) ||
                            (selectedRating === '4.0+' && restaurant.rating >= 4.0) ||
                            (selectedRating === '3.5+' && restaurant.rating >= 3.5);
        
        return matchesSearch && matchesCuisine && matchesPrice && matchesRating;
    });

    const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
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

    const getCuisineIcon = (cuisine) => {
        switch (cuisine.toLowerCase()) {
            case 'italian':
                return <FaPizzaSlice />;
            case 'american':
                return <FaHamburger />;
            case 'french':
                return <FaCoffee />;
            case 'japanese':
                return <FaUtensils />;
            case 'mexican':
                return <FaUtensils />;
            case 'chinese':
                return <FaUtensils />;
            default:
                return <FaUtensils />;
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
                                    <FaUtensils />
                                </div>
                                <h1 className="hero-title">Restaurants</h1>
                                <p className="hero-subtitle">
                                    Discover the best restaurants in your area. From fine dining to casual eateries, 
                                    find the perfect place for your next meal.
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
                                                placeholder="Search restaurants..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </InputGroup>
                                    </Col>
                                    <Col md={2}>
                                        <Form.Select
                                            value={selectedCuisine}
                                            onChange={(e) => setSelectedCuisine(e.target.value)}
                                        >
                                            {cuisines.map(cuisine => (
                                                <option key={cuisine} value={cuisine}>{cuisine}</option>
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
                                            {sortedRestaurants.length} restaurants found
                                        </span>
                                    </Col>
                                </Row>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Restaurant Listings */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <Row className="g-4">
                                {sortedRestaurants.map((restaurant, index) => (
                                    <Col lg={6} key={restaurant.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                        >
                                            <Card className="restaurant-card h-100">
                                                <div className="restaurant-image">
                                                    <img 
                                                        src={restaurant.image} 
                                                        alt={restaurant.name}
                                                        className="card-img-top"
                                                    />
                                                    <div className="restaurant-overlay">
                                                        <Badge bg="primary" className="cuisine-badge">
                                                            {getCuisineIcon(restaurant.cuisine)} {restaurant.cuisine}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <h5 className="card-title mb-0">{restaurant.name}</h5>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <FaStar className="text-warning" />
                                                            <span className="rating">{restaurant.rating}</span>
                                                            <span className="text-muted">({restaurant.reviews})</span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <Badge bg="secondary">{restaurant.price}</Badge>
                                                        <span className="text-muted">•</span>
                                                        <span className="text-muted">{restaurant.cuisine}</span>
                                                    </div>
                                                    <p className="card-text">{restaurant.description}</p>
                                                    <div className="restaurant-details">
                                                        <div className="detail-item">
                                                            <FaMapMarkerAlt className="detail-icon" />
                                                            <span>{restaurant.address}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaClock className="detail-icon" />
                                                            <span>{restaurant.hours}</span>
                                                        </div>
                                                        <div className="detail-item">
                                                            <FaPhone className="detail-icon" />
                                                            <span>{restaurant.phone}</span>
                                                        </div>
                                                    </div>
                                                    <div className="restaurant-features mt-3">
                                                        {restaurant.features.map((feature, idx) => (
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

export default Restaurants; 