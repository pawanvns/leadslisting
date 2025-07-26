import React from 'react';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const BeautySpa = () => (
  <div className="service-page">
    <BannerWithBreadcrumb
      title="Beauty Spa"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Beauty Spa' }
      ]}
    />
    <section className="content-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row g-4">
              {/* Example static cards, replace with dynamic data if needed */}
              <div className="col-lg-4">
                <div className="card restaurant-card h-100">
                  <div className="restaurant-image">
                    <img src="/images/spa1.png" alt="Luxury Spa" className="card-img-top" />
                    <div className="restaurant-overlay">
                      <span className="badge bg-primary cuisine-badge">Beauty Spa</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title mb-0">Luxury Spa</h5>
                    <p className="card-text">Relax and rejuvenate with our premium spa treatments.</p>
                    <div className="restaurant-details">
                      <div className="detail-item">123 Spa St, City</div>
                      <div className="detail-item">+91-9876543210</div>
                    </div>
                  </div>
                  <div className="card-footer bg-transparent">
                    <button className="btn btn-outline-primary btn-sm">Book Now</button>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="card restaurant-card h-100">
                  <div className="restaurant-image">
                    <img src="/images/spa2.png" alt="Urban Spa" className="card-img-top" />
                    <div className="restaurant-overlay">
                      <span className="badge bg-primary cuisine-badge">Beauty Spa</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title mb-0">Urban Spa</h5>
                    <p className="card-text">Modern spa services for busy professionals.</p>
                    <div className="restaurant-details">
                      <div className="detail-item">456 City Rd, City</div>
                      <div className="detail-item">+91-9123456780</div>
                    </div>
                  </div>
                  <div className="card-footer bg-transparent">
                    <button className="btn btn-outline-primary btn-sm">Book Now</button>
                  </div>
                </div>
              </div>
              {/* Add more cards as needed */}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default BeautySpa;
