import React from 'react';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const Hotels = () => (
  <div className="service-page">
    <BannerWithBreadcrumb
      title="Hotels"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Hotels' }
      ]}
    />
    <section className="content-section">
      <h1>Hotels</h1>
      <p>Find the best hotels near you.</p>
    </section>
  </div>
);

export default Hotels;
