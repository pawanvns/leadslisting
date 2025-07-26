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
    FaUserMd,
    FaStethoscope,
    FaHeartbeat,
    FaTooth,
    FaEye,
    FaBrain,
    FaBaby
} from 'react-icons/fa';
import '../About.css';
import { businessApi } from '../../services/api';
import { getImageUrl } from '../../constants/Constants';
import { useNavigate } from 'react-router-dom';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';

const Healthcare = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    const [selectedInsurance, setSelectedInsurance] = useState('');
    const [selectedRating, setSelectedRating] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchBusinesses = async () => {
            setLoading(true);
            setError(null);
            try {
                const allBusinesses = await businessApi.fetchAll();
                setBusinesses(allBusinesses.filter(b => (b.category || '').toLowerCase() === 'healthcare'));
            } catch (err) {
                setError(err.message || 'Failed to load businesses');
            } finally {
                setLoading(false);
            }
        };
        fetchBusinesses();
    }, []);

    
    const filteredProviders = businesses.filter(provider => {
        const matchesSearch = provider.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            provider.description?.toLowerCase().includes(searchTerm.toLowerCase());
        // You can add specialty/insurance/rating filters if your data supports it
        return matchesSearch;
    });

    const sortedProviders = [...filteredProviders].sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'rating':
                return (b.rating || 0) - (a.rating || 0);
            case 'reviews':
                return (b.reviews || 0) - (a.reviews || 0);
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
            <BannerWithBreadcrumb
                title="Healthcare"
                breadcrumbItems={[
                    { label: 'Home', link: '/' },
                    { label: 'Healthcare' }
                ]}
            />

            {/* Provider Listings */}
            <section className="content-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            {loading ? (
                                <div className="text-center my-5">
                                    <div className="spinner-border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            ) : error ? (
                                <div className="alert alert-danger text-center">{error}</div>
                            ) : (
                            <Row className="g-4">
                                {sortedProviders.map((provider, index) => (
                                    <Col lg={4} key={provider.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                        >
                                            <Card className="restaurant-card h-100">
                                                <div className="restaurant-image">
                                                    <img 
                                                        src={getImageUrl(provider.profile_photo || provider.photo || provider.image)}
                                                        alt={provider.name}
                                                        className="card-img-top"
                                                    />
                                                    <div className="restaurant-overlay">
                                                        <Badge bg="primary" className="cuisine-badge">
                                                            <FaUserMd /> Healthcare
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <h5 className="card-title mb-0">{provider.name}</h5>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <FaStar className="text-warning" />
                                                            <span className="rating">{provider.rating || '--'}</span>
                                                            <span className="text-muted">({provider.reviews || 0})</span>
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
                                                        <div className="detail-item">
                                                            <FaGlobe className="detail-icon" />
                                                            <span>{provider.website}</span>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                                <Card.Footer className="bg-transparent">
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <Button
                                                            variant="outline-primary"
                                                            size="sm"
                                                            onClick={() => navigate(`/business/${provider.id}`)}
                                                        >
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
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default Healthcare; 