import React from 'react';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const CourierService = () => (
  <div className="service-page">
    <BannerWithBreadcrumb
      title="Courier Service"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Courier Service' }
      ]}
    />
    <section className="content-section">
      <h1>Courier Service</h1>
      <p>Find courier and delivery services.</p>
    </section>
  </div>
);

export default CourierService;
