import React, { useState, useCallback } from 'react';
import { Form, Button, Container, Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Cropper from 'react-easy-crop';
import getCroppedImg from './cropImage';

const API_URL = process.env.REACT_APP_ADD_BUSINESS_API || 'https://blistbackend.aihelth.com/blistserver/api/addBusiness.php';

const AddBusiness = () => {
  const [business, setBusiness] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    state: '',
    country: '',
    zip_code: '',
    phone: '',
    email: '',
    website: '',
    category: '',
  });

  const [imageSrc, setImageSrc] = useState(null);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBusiness((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result);
        setShowModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCropSave = async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
      setProfilePhoto(croppedImage);
      setShowModal(false);
    } catch (err) {
      console.error('Crop error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(business).forEach((key) => formData.append(key, business[key]));

    if (profilePhoto) {
      formData.append('profile_photo', profilePhoto);
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Business added successfully!');
        setBusiness({
          name: '',
          description: '',
          address: '',
          city: '',
          state: '',
          country: '',
          zip_code: '',
          phone: '',
          email: '',
          website: '',
          category: '',
        });
        setProfilePhoto(null);
      } else {
        setError(data.message || 'Failed to add business.');
      }
    } catch (err) {
      setError('Error occurred while adding the business');
      console.error('Error:', err);
    }
  };

  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">Add New Business</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formBusinessName">
          <Form.Label>Business Name</Form.Label>
          <Form.Control type="text" name="name" value={business.name} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="formDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} name="description" value={business.description} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="formProfilePhoto">
          <Form.Label>Profile Photo</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={handleFileChange} required />
        </Form.Group>

        <Form.Group controlId="formAddress">
          <Form.Label>Address</Form.Label>
          <Form.Control type="text" name="address" value={business.address} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="formCity">
          <Form.Label>City</Form.Label>
          <Form.Control type="text" name="city" value={business.city} onChange={handleChange} required />
        </Form.Group>

        {/* <Form.Group controlId="formState">
          <Form.Label>State</Form.Label>
          <Form.Control type="text" name="state" value={business.state} onChange={handleChange} required />
        </Form.Group> */}

        {/* <Form.Group controlId="formCountry">
          <Form.Label>Country</Form.Label>
          <Form.Control type="text" name="country" value={business.country} onChange={handleChange} required />
        </Form.Group> */}

        {/* <Form.Group controlId="formZipCode">
          <Form.Label>Zip Code</Form.Label>
          <Form.Control type="text" name="zip_code" value={business.zip_code} onChange={handleChange} required />
        </Form.Group> */}

        <Form.Group controlId="formPhone">
          <Form.Label>Phone</Form.Label>
          <Form.Control type="text" name="phone" value={business.phone} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="formEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" name="email" value={business.email} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="formWebsite">
          <Form.Label>Website</Form.Label>
          <Form.Control type="url" name="website" value={business.website} onChange={handleChange} />
        </Form.Group>

        <Form.Group controlId="formCategory">
          <Form.Label>Category</Form.Label>
          <Form.Control type="text" name="category" value={business.category} onChange={handleChange} required />
        </Form.Group>

        <Button variant="primary" type="submit">Add Business</Button>
      </Form>

      {/* Modal for cropping image */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Body>
          <div style={{ position: 'relative', width: '100%', height: 400 }}>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleCropSave}>Crop & Save</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AddBusiness;
