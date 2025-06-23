import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Alert, Form, Button, Container, Row, Col } from 'react-bootstrap';
import { FaBars } from 'react-icons/fa';
import { businessApi } from '../services/api';
import { ROUTES, MESSAGES } from '../constants/Constants';
import { validateForm, businessValidationSchema } from '../utils/validation';
import { useAuth } from '../context/AuthContext';

const EditBusiness = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    category: '',
  });

  const [collapsed, setCollapsed] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Redirect if ID is missing
  useEffect(() => {
    if (!id) {
      navigate('/');
    }
  }, [id, navigate]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  // Fetch business details using the ID
  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        setLoading(true);
        const data = await businessApi.getById(id);
        if (data) {
          setFormData(data);
        }
      } catch (err) {
        setError(err.message || MESSAGES.ERROR.GENERAL);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [id]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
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
      await businessApi.update(id, formData);
      navigate(ROUTES.BUSINESS.LIST);
    } catch (err) {
      setError(err.message || MESSAGES.ERROR.GENERAL);
    } finally {
      setLoading(false);
    }
  };

  // Only allow owner to edit
  if (!authLoading && user && formData.email && user.email !== formData.email) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">You are not authorized to edit this business.</Alert>
      </Container>
    );
  }

  if (loading && !formData.id) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid>
      <Row>
        <Col md={collapsed ? 1 : 2} className="bg-dark text-white vh-100 p-3 transition-all">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5>{!collapsed && 'Dashboard'}</h5>
            <FaBars onClick={() => setCollapsed(!collapsed)} style={{ cursor: 'pointer' }} />
          </div>
          {!collapsed && (
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/add-business" className="text-white">Add Business</Link>
              </li>
              <li className="mb-2">
                <Link to={`/edit-business/${id}`} className="text-white">Edit Business</Link>
              </li>
            </ul>
          )}
        </Col>

        <Col md={collapsed ? 11 : 10} className="p-4">
          <h2 className="mb-4">Edit Business</h2>

          {error && (
            <Alert variant="danger" className="mt-3">
              {error}
            </Alert>
          )}

          <Form noValidate onSubmit={handleSubmit} encType="multipart/form-data">
            <Form.Group className="mb-3" controlId="formBusinessName">
              <Form.Label>Business Name</Form.Label>
              <Form.Control
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter business name"
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {errors.name}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="Enter description"
                isInvalid={!!errors.description}
              />
              <Form.Control.Feedback type="invalid">
                {errors.description}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formAddress">
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                isInvalid={!!errors.address}
              />
              <Form.Control.Feedback type="invalid">
                {errors.address}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formCity">
              <Form.Label>City</Form.Label>
              <Form.Control
                required
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                isInvalid={!!errors.city}
              />
              <Form.Control.Feedback type="invalid">
                {errors.city}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPhone">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                required
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                isInvalid={!!errors.phone}
              />
              <Form.Control.Feedback type="invalid">
                {errors.phone}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                isInvalid={!!errors.email}
              />
              <Form.Control.Feedback type="invalid">
                {errors.email}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formCategory">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Enter category"
                isInvalid={!!errors.category}
              />
              <Form.Control.Feedback type="invalid">
                {errors.category}
              </Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default EditBusiness;
