import React from 'react';

import '../ServicePage.css';

import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';

const rentServices = [
  {
    id: 1,
    name: 'Car Rentals',
    description: 'Affordable car rental services for all occasions.',
    address: '123 Car St, City',
    phone: '+91-9876543210',
    image: '/images/car-rental.png'
  },
  {
    id: 2,
    name: 'Event Equipment Hire',
    description: 'Rent sound, lighting, and event equipment.',
    address: '456 Event Ave, City',
    phone: '+91-9123456780',
    image: '/images/equipment-hire.png'
  },
];

const RentHire = () => (
  <div className="service-page">
    <BannerWithBreadcrumb
      title="Rent & Hire"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Rent & Hire' }
      ]}
    />
    <section className="content-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row g-4">
              {rentServices.map((service) => (
                <div className="col-lg-4" key={service.id}>
                  <div className="card restaurant-card h-100">
                    <div className="restaurant-image">
                      <img src={service.image} alt={service.name} className="card-img-top" />
                      <div className="restaurant-overlay">
                        <span className="badge bg-primary cuisine-badge">Rent & Hire</span>
                      </div>
                    </div>
                    <div className="card-body">
                      <h5 className="card-title mb-0">{service.name}</h5>
                      <p className="card-text">{service.description}</p>
                      <div className="restaurant-details">
                        <div className="detail-item">{service.address}</div>
                        <div className="detail-item">{service.phone}</div>
                      </div>
                    </div>
                    <div className="card-footer bg-transparent">
                      <button className="btn btn-outline-primary btn-sm">Book Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default RentHire;
