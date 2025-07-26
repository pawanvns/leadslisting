import React from 'react';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const Contractors = () => (
  <div className="service-page">
    <BannerWithBreadcrumb
      title="Contractors"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Contractors' }
      ]}
    />
    <section className="content-section">
      <h1>Contractors</h1>
      <p>Find contractors for your needs.</p>
    </section>
  </div>
);

export default Contractors;
