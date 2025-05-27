import React, { useEffect, useState } from 'react';
import { Card, Button, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { GET_BUSINESSES_API } from '../constants/Constants';

const BusinessList = () => {
    const navigate = useNavigate();
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [cities, setCities] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCity, setSelectedCity] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        const fetchBusinesses = async () => {
            try {
                const response = await fetch(GET_BUSINESSES_API); // ✅ Use constant
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.json();
                setBusinesses(data);

                const citySet = new Set(data.map((b) => b.city));
                const categorySet = new Set(data.map((b) => b.category));
                setCities(Array.from(citySet));
                setCategories(Array.from(categorySet));
            } catch (err) {
                setError('Failed to fetch businesses');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBusinesses();
    }, []);

    const handleCityChange = (city) => setSelectedCity(city);
    const handleCategoryChange = (category) => setSelectedCategory(category);

    const filteredBusinesses = businesses.filter((b) => {
        const matchesCity = selectedCity ? b.city === selectedCity : true;
        const matchesCategory = selectedCategory ? b.category === selectedCategory : true;
        return matchesCity && matchesCategory;
    });

    if (loading) return <p>Loading businesses...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">Business List pkm</h1>
            
            {/* Filters */}
            <div className="mb-4">
                <div className="row">
                    <div className="col-12 col-md-2 mb-4">
                        <Dropdown>
                            <Dropdown.Toggle variant="success">
                                Filter by City {selectedCity && `(${selectedCity})`}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item onClick={() => handleCityChange('')}>All Cities</Dropdown.Item>
                                {cities.map((city) => (
                                    <Dropdown.Item key={city} onClick={() => handleCityChange(city)}>
                                        {city}
                                    </Dropdown.Item>
                                ))}
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div className="col-12 col-md-2 mb-4">
                        <Dropdown>
                            <Dropdown.Toggle variant="success">
                                Filter by Category {selectedCategory && `(${selectedCategory})`}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item onClick={() => handleCategoryChange('')}>All Categories</Dropdown.Item>
                                {categories.map((category) => (
                                    <Dropdown.Item key={category} onClick={() => handleCategoryChange(category)}>
                                        {category}
                                    </Dropdown.Item>
                                ))}
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>

            {/* Business Cards */}
            {filteredBusinesses.length > 0 ? (
                <div className="row">
                    {filteredBusinesses.map((b) => (
                        <div className="col-12 col-md-3 mb-4" key={b.id}>
                            <Card>
                                {b.profile_photo && (
                                    <Card.Img
                                        variant="top"
                                        src={`https://blistbackend.aihelth.com/blistserver/api/${b.profile_photo}`}
                                        alt={b.name}
                                    />
                                )}
                                <Card.Body>
                                    <Card.Title>{b.name}</Card.Title>
                                    <Card.Text><strong>Description:</strong> {b.description}</Card.Text>
                                    <Card.Text><strong>Address:</strong> {b.address}</Card.Text>
                                    <Card.Text><strong>Email:</strong> {b.email}</Card.Text>
                                    <Card.Text><strong>Category:</strong> {b.category}</Card.Text>
                                    {/* <Button variant="primary" href={b.website} target="_blank">Visit Website</Button>{' '} */}
                                    <Button variant="primary" onClick={() => navigate(`/business/${b.id}`)}>View More</Button>{' '}
                                    <Button variant="primary" href={`https://wa.me/${b.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp</Button>
                                </Card.Body>
                            </Card>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No businesses found.</p>
            )}
        </div>
    );
};

export default BusinessList;
