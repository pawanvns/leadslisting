import React from 'react';
import './ServicePage.css';

const NotFound = () => (
  <div className="service-page" style={{minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <h1 style={{fontSize: '3rem', color: '#ef4444', marginBottom: '16px'}}>404</h1>
    <h2 style={{fontWeight: 700, marginBottom: '12px'}}>Page Not Found</h2>
    <p style={{fontSize: '1.2rem', color: '#374151', marginBottom: '24px'}}>The page you're looking for doesn't exist or has been moved.</p>
    <a href="/" style={{color: '#3b82f6', fontWeight: 600, textDecoration: 'underline'}}>Go to Home</a>
  </div>
);

export default NotFound;
