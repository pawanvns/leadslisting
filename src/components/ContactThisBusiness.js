import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

const Contact = ({ address }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_id: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverResponse, setServerResponse] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      try {
        const response = await fetch('https://aihelth.com/server/api/send_email.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams(formData),
        });

        const result = await response.json();
        if (result.status === 'success') {
          setServerResponse('Email sent successfully!');
          setFormData({
            name: '',
            email: '',
            message: '',
           
          });
          window.location.href = 'https://www.google.com';
        } else {
          setServerResponse(result.message || 'Failed to send email.');
        }
      } catch (error) {
        setServerResponse('An error occurred while sending the email.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div>
      <h3>Contact This Business</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Control
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mb-3"
        />
        <Form.Control
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mb-3"
        />
        <Form.Control
          as="textarea"
          name="message"
          rows={3}
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          className="mb-3"
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>
        {serverResponse && <div className="mt-3">{serverResponse}</div>}
      </Form>
    </div>
  );
};

export default Contact;
