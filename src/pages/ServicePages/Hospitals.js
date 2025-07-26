import React from 'react';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const Hospitals = () => (
  <div className="service-page">
    <BannerWithBreadcrumb
      title="Hospitals"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Hospitals' }
      ]}
    />
    <section className="content-section">
      <h1>Hospitals</h1>
      <p>Locate hospitals and healthcare providers.</p>
    </section>
  </div>
);

export default Hospitals;
