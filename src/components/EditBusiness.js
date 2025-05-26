import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ADD_BUSINESS_API, GET_SINGLE_BUSINESS_API } from '../constants/Constants';
import { Alert, Form, Button, Container, Row, Col } from 'react-bootstrap';
import { FaBars } from 'react-icons/fa';

const EditBusiness = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [business, setBusiness] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    category: '',
  });

  const [profilePhoto, setProfilePhoto] = useState(null);
  const [validated, setValidated] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [collapsed, setCollapsed] = useState(false);

  // Redirect if ID is missing
  useEffect(() => {
    if (!id) {
      navigate('/');
    }
  }, [id, navigate]);

  // Fetch business details using the ID
  useEffect(() => {
    const fetchBusinessDetails = async () => {
      try {
        const url = `${GET_SINGLE_BUSINESS_API}?id=${id}`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to fetch business details. Status: ${response.status}`);
        }

        const data = await response.json();

        console.log("Fetch response:", data);

        if (data.success && data.business) {
          setBusiness(data.business);
        } else {
          throw new Error(data.message || 'Failed to fetch business details.');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setErrorMessage(err.message || 'Something went wrong while fetching business details.');
      }
    };

    fetchBusinessDetails();
  }, [id]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBusiness((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setProfilePhoto(e.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      setValidated(true);
      return;
    }

    const formData = new FormData();
    Object.entries(business).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (profilePhoto) {
      formData.append('profile_photo', profilePhoto);
    }

    // Assuming the backend supports PUT via POST with _method override (common with PHP)
    formData.append('id', id); // pass ID to backend
    formData.append('_method', 'PUT');

    // Debug: Log the form data
    for (let [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }

    try {
      const response = await fetch(ADD_BUSINESS_API, {
        method: 'POST', // Change to 'PUT' if the backend expects it
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSuccessMessage('Business updated successfully!');
        setErrorMessage('');
        setTimeout(() => navigate('/view-business'), 2000); // Redirect to the business list
      } else {
        setErrorMessage(data.message || 'Failed to update business.');
        setSuccessMessage('');
      }
    } catch (err) {
      console.error('Submit error:', err);
      setErrorMessage('Something went wrong while updating the business.');
      setSuccessMessage('');
    }
  };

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

          {successMessage && <Alert variant="success">{successMessage}</Alert>}
          {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

          <Form noValidate validated={validated} onSubmit={handleSubmit} encType="multipart/form-data">
            <Form.Group className="mb-3" controlId="formBusinessName">
              <Form.Label>Business Name</Form.Label>
              <Form.Control
                required
                type="text"
                name="name"
                value={business.name}
                onChange={handleChange}
                placeholder="Enter business name"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={business.description}
                onChange={handleChange}
                rows={3}
                placeholder="Enter description"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formAddress">
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={business.address}
                onChange={handleChange}
                placeholder="Enter address"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formCity">
              <Form.Label>City</Form.Label>
              <Form.Control
                required
                type="text"
                name="city"
                value={business.city}
                onChange={handleChange}
                placeholder="Enter city"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPhone">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                required
                type="text"
                name="phone"
                value={business.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                name="email"
                value={business.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formCategory">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                name="category"
                value={business.category}
                onChange={handleChange}
                placeholder="Enter category"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formFile">
              <Form.Label>Profile Photo</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} />
            </Form.Group>

            <Button type="submit" variant="primary">
              Update Business
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default EditBusiness;
