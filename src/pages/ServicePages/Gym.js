
import React from 'react';
import BannerWithBreadcrumb from '../../components/BannerWithBreadcrumb';
import '../ServicePage.css';

const Gym = () => (
  <div className="about-page">
    <BannerWithBreadcrumb
      title="Gym"
      breadcrumbItems={[
        { label: 'Home', link: '/' },
        { label: 'Gym' }
      ]}
    />
    <section className="content-section">
      <h1>Gym</h1>
      <p>Locate gyms and fitness centers.</p>
    </section>
  </div>
);

export default Gym;
