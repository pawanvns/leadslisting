import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { businessApi, API_BASE_URL } from '../services/api';
import { ROUTES, MESSAGES } from '../constants/Constants';
import { validateForm, businessValidationSchema } from '../utils/validation';
import Sidebar from './Sidebar'; // Import the reusable Sidebar component
import { Row, Col } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import './AddBusiness.css';
import { FaUser, FaEnvelope, FaMapMarkerAlt, FaCity, FaFlag, FaGlobe, FaPhone, FaListAlt, FaFileImage, FaAlignLeft, FaHashtag } from 'react-icons/fa';
import { Typeahead } from 'react-bootstrap-typeahead';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import { indianStates, majorIndianCities } from '../constants/IndianLocations';
import { businessCategories } from '../constants/BusinessCategories';
import { useDropzone } from 'react-dropzone';


const AddBusiness = () => {
     // ...other state...
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');
  const [generating, setGenerating] = useState(false);

  // ...rest of your code...

  const handleGenerateDescription = async () => {
    setGenerating(true);
    try {
      const res = await fetch(`${API_BASE_URL}/generate_description.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          category: formData.category,
          city: formData.city
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormData({ ...formData, description: data.description });
      } else {
        alert(data.error || 'Failed to generate description');
      }
    } catch (err) {
      alert('Error connecting to AI API');
    }
    setGenerating(false);
  };
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        address: '',
        city: '',
        state: '',
    
        zip_code: '',
        phone: '',
        email: '',
       
        category: ''
    });
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { isAuthenticated, logout, user, setUser } = useAuth();

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            setProfilePhoto(files[0]);
        } else {
            setFormData(prevState => ({
                ...prevState,
                [name]: value
            }));
        }
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate form
        const validationErrors = validateForm(formData, businessValidationSchema);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const formDataToSend = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                formDataToSend.append(key, value);
            });
            if (profilePhoto) {
                formDataToSend.append('profile_photo', profilePhoto);
            } else {
                formDataToSend.append('profile_photo', '');
            }
            // Add user ID to the form data
            if (user && user.id) {
                formDataToSend.append('userId', user.id); // ya 'ownerId', jo aapke backend me hai
            }

            const response = await fetch(`${API_BASE_URL}/addBusiness.php`, {
                method: 'POST',
                body: formDataToSend
            });

            if (!response.ok) {
                throw new Error('Error creating business');
            }

            navigate(ROUTES.BUSINESS.LIST);
        } catch (err) {
            setError(err.message || MESSAGES.ERROR.GENERAL);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container fluid>
            <Row>
                {/* Main Content Only - Sidebar removed */}
                <Col md={{ span: 8, offset: 2 }} className="p-4">
                    <h2 className="mb-4">Add New Business</h2>

                    {error && (
                        <Alert variant="danger" className="mt-3">
                            {error}
                        </Alert>
                    )}

                    <Form onSubmit={handleSubmit} className="mt-3 add-business-grid0">
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Business Name</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaUser />
                                        </span>
                                        <Form.Control
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            isInvalid={!!errors.name}
                                            placeholder="Business Name"
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.name}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaEnvelope />
                                        </span>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            isInvalid={!!errors.email}
                                            placeholder="Business Email"
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Address</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaMapMarkerAlt />
                                        </span>
                                        <Form.Control
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            isInvalid={!!errors.address}
                                            placeholder="Address"
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.address}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                             <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>State</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaFlag />
                                        </span>
                                        {/* <Form.Control
                                            type="text"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleChange}
                                            isInvalid={!!errors.state}
                                            placeholder="State"
                                        /> */}
                                         {/* Autocomplete for state */}
                                       <Typeahead
                                         id="state-typeahead"
                                         labelKey="state"
                                         onChange={selected => setFormData({ ...formData, state: selected[0] || '' })}
                                         options={indianStates}
                                         placeholder="Start typing state..."
                                         selected={formData.state ? [formData.state] : []}
                                         className="mb-2"
                                       />
                                    </div>

                                    
                                    <Form.Control.Feedback type="invalid">
                                        {errors.state}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            
                        </Row>
                        <Row>
                           <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>City</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaCity />
                                        </span>
                                        {/* <Form.Control
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={e => setFormData({ ...formData, city: e.target.value })}
                                            isInvalid={!!errors.city}
                                            placeholder="City"
                                        /> */}
                                       {/* Autocomplete for city */}
                                       <Typeahead
                                         id="city-typeahead"
                                         labelKey="city"
                                         onChange={selected => setFormData({ ...formData, city: selected[0] || '' })}
                                         options={majorIndianCities}
                                         placeholder="Start typing city..."
                                         selected={formData.city ? [formData.city] : []}
                                         className="mb-2"
                                       />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.city}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Zip Code</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaHashtag />
                                        </span>
                                        <Form.Control
                                            type="text"
                                            name="zip_code"
                                            value={formData.zip_code}
                                            onChange={handleChange}
                                            isInvalid={!!errors.zip_code}
                                            placeholder="Zip Code"
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.zip_code}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                           
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaPhone />
                                        </span>
                                        <Form.Control
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            isInvalid={!!errors.phone}
                                            placeholder="Phone"
                                        />
                                      
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.phone}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaListAlt />
                                        </span>
                                        {/* <Form.Control
                                            type="text"
                                            name="category"
                                            value={formData.category}
                                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                                            isInvalid={!!errors.category}
                                            placeholder="Category"
                                        /> */}
                                       {/* Autocomplete for category */}
                                       <Typeahead
                                         id="category-typeahead"
                                         labelKey="category"
                                         onChange={selected => setFormData({ ...formData, category: selected[0] || '' })}
                                         options={businessCategories}
                                         placeholder="Start typing category..."
                                         selected={formData.category ? [formData.category] : []}
                                         className="mb-2"
                                       />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.category}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                      
                        <Row>
                            <Col md={12}>
                                {/* AI Description Button */}
                                <Button
                                    type="button"
                                    variant="outline-info"
                                    onClick={handleGenerateDescription}
                                    disabled={generating || !formData.name || !formData.category || !formData.city}
                                    className="mb-2"
                                >
                                    {generating ? 'Generating...' : 'Generate Description with AI'}
                                </Button>
                                {/* Description Field */}
                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaAlignLeft />
                                        </span>
                                        <Form.Control
                                            as="textarea"
                                            rows={3}
                                            name="description"
                                            value={formData.description}
                                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                                            isInvalid={!!errors.description}
                                            placeholder="Description"
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.description}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={12}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Profile Photo</Form.Label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaFileImage />
                                        </span>
                                        <Form.Control
                                            type="file"
                                            name="profile_photo"
                                            accept="image/*"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Button 
                            variant="primary" 
                            type="submit" 
                            disabled={loading}
                        >
                            {loading ? 'Adding...' : 'Add Business'}
                        </Button>
                    </Form>
                </Col>
            </Row>
        </Container>
    );
};

export default AddBusiness;
