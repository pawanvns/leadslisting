import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADD_BUSINESS_API } from '../constants/Constants';
import { Alert, Form, Button, Container, Row, Col } from 'react-bootstrap';
import Sidebar from './Sidebar'; // Import the reusable Sidebar component

const AddBusiness = () => {
  const navigate = useNavigate();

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

    try {
      const response = await fetch(ADD_BUSINESS_API, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSuccessMessage('Business added successfully!');
        setErrorMessage('');
        setTimeout(() => navigate('/view-business'), 2000);
      } else {
        setErrorMessage(data.message || 'Failed to add business.');
        setSuccessMessage('');
      }
    } catch (err) {
      console.error('Error:', err);
      setErrorMessage('Something went wrong while adding the business.');
      setSuccessMessage('');
    }
  };

  return (
    <Container fluid>
      <Row>
        {/* Sidebar */}
        <Col md={2} className="p-0">
          <Sidebar collapsed={false} /> {/* Use the reusable Sidebar component */}
        </Col>

        {/* Main Content */}
        <Col md={10} className="p-4">
          <h2 className="mb-4">Add New Business</h2>

          {successMessage && <Alert variant="success">{successMessage}</Alert>}
          {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

          <Form noValidate validated={validated} onSubmit={handleSubmit} encType="multipart/form-data">
            <Row>
              <Col md={6}>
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
              </Col>
              <Col md={6}>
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
              </Col>
            </Row>

            <Row>
              <Col md={6}>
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
              </Col>
              <Col md={6}>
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
              </Col>
            </Row>

            <Row>
              <Col md={6}>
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
              </Col>
              <Col md={6}>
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
              </Col>
            </Row>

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

            <Form.Group className="mb-3" controlId="formFile">
              <Form.Label>Profile Photo</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} />
            </Form.Group>

            <Button type="submit" variant="primary">
              Add Business
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default AddBusiness;
