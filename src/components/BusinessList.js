import React, { useEffect, useState } from 'react';
import { Card, Button, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';



// Update API URL if necessary
const API_URL = process.env.REACT_APP_API_URL || 'https://blistbackend.aihelth.com/blistserver/api/businesses.php';


const BusinessList = () => {
    // Inside BusinessList component
const navigate = useNavigate();
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [cities, setCities] = useState([]); // Store cities for dropdown
    const [categories, setCategories] = useState([]); // Store categories for dropdown
    const [selectedCity, setSelectedCity] = useState(''); // Store selected city
    const [selectedCategory, setSelectedCategory] = useState(''); // Store selected category

    useEffect(() => {
        const fetchBusinesses = async () => {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.json();
                console.log('Fetched businesses:', data); // Debug log
                setBusinesses(data);

                // Extract unique cities and categories
                const citySet = new Set(data.map((business) => business.city));
                const categorySet = new Set(data.map((business) => business.category));
                setCities(Array.from(citySet));
                setCategories(Array.from(categorySet));
            } catch (err) {
                setError('Failed to fetch businesses');
                console.error('Error fetching businesses:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchBusinesses();
    }, []);

    const handleCityChange = (city) => {
        setSelectedCity(city);
    };

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    };

    const filteredBusinesses = businesses.filter((business) => {
        const matchesCity = selectedCity ? business.city === selectedCity : true;
        const matchesCategory = selectedCategory ? business.category === selectedCategory : true;
        return matchesCity && matchesCategory;
    });

    if (loading) return <p>Loading businesses...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">Business List</h1>
          
            {/* City filter dropdown start */}
            <div className="mb-4">
            <div className="row">
                 <div className="col-12 col-md-2 mb-4">
                <Dropdown className="mb-2">
                    <Dropdown.Toggle variant="success" id="dropdown-basic">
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
                 {/* City filter dropdown start */}
                 </div>
                 <div className="col-12 col-md-2 mb-4">
                {/* Category filter dropdown start*/}
                <Dropdown>
                    <Dropdown.Toggle variant="success" id="dropdown-basic">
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
                   {/* Category filter dropdown end*/}
                   </div>
                   </div>
            </div>

            {filteredBusinesses.length > 0 ? (
                <div className="row">
                    {filteredBusinesses.map((business) => (
                        <div className="col-12 col-md-4 mb-4" key={business.id}>
                            <Card>
                            {business.profile_photo && (
  <Card.Img
    variant="top"
    src={`https://blistbackend.aihelth.com/blistserver/api/${business.profile_photo}`}
    alt={business.name}
  />
)}


                                <Card.Body>
                                    <Card.Title>{business.name}</Card.Title>
                                    <Card.Text>
                                        <strong>Description:</strong> {business.description}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Address:</strong> {business.address}
                                    </Card.Text>
                                    {/* <Card.Text>
                                        <strong>City:</strong> {business.city}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>State:</strong> {business.state}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Country:</strong> {business.country}
                                    </Card.Text> */}
                                    {/* <Card.Text>
                                        <strong>Zip Code:</strong> {business.zip_code}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Phone:</strong> {business.phone}
                                    </Card.Text> */}
                                    <Card.Text>
                                        <strong>Email:</strong> {business.email}
                                    </Card.Text>
                                    {/* <Card.Text>
                                        <strong>Website:</strong> <a href={business.website} target="_blank" rel="noopener noreferrer">{business.website}</a>
                                    </Card.Text> */}
                                    <Card.Text>
                                        <strong>Category:</strong> {business.category}
                                    </Card.Text>
                                    <Button variant="primary" href={business.website} target="_blank">
                                        Visit Website
                                    </Button>
                                    <Button 
    variant="primary" 
    onClick={() => navigate(`/business/${business.id}`)}
>
    View more
</Button>
                                    <Button 
    variant="primary" 
    href={`https://wa.me/${business.phone}`} 
    target="_blank"
    rel="noopener noreferrer"
>
    WhatsApp
</Button>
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
