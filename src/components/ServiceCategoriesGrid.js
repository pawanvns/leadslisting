
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUtensils, FaHotel, FaSpa, FaHome, FaRing, FaGraduationCap, FaTruck, FaHospital,
  FaUserTie, FaDog, FaBed, FaUser, FaTooth, FaDumbbell, FaMoneyBill, FaCalendarAlt,
  FaCar, FaBox, FaShippingFast, FaListUl
} from 'react-icons/fa';
import './ServicePage.css';

const categories = [
  { name: 'Restaurants', icon: <FaUtensils />, link: '/restaurants' },
  { name: 'Hotels', icon: <FaHotel />, link: '/hotels' },
  { name: 'Beauty Spa', icon: <FaSpa />, link: '/beautyspa' },
  { name: 'Home Decor', icon: <FaHome />, link: '/homedecor' },
  { name: 'Wedding Planning', icon: <FaRing />, link: '/weddingplanning' },
  { name: 'Education', icon: <FaGraduationCap />, link: '/education' },
  { name: 'Rent & Hire', icon: <FaTruck />, link: '/renthire' },
  { name: 'Hospitals', icon: <FaHospital />, link: '/hospitals' },
  { name: 'Contractors', icon: <FaUserTie />, link: '/contractors' },
  { name: 'Pet Shops', icon: <FaDog />, link: '/petshops' },
  { name: 'PG/Hostels', icon: <FaBed />, link: '/pghostels' },
  { name: 'Estate Agent', icon: <FaUser />, link: '/estateagent' },
  { name: 'Dentists', icon: <FaTooth />, link: '/dentists' },
  { name: 'Gym', icon: <FaDumbbell />, link: '/gym' },
  { name: 'Loans', icon: <FaMoneyBill />, link: '/loans' },
  { name: 'Event Organisers', icon: <FaCalendarAlt />, link: '/eventorganisers' },
  { name: 'Driving Schools', icon: <FaCar />, link: '/drivingschools' },
  { name: 'Packers & Movers', icon: <FaBox />, link: '/packersmovers' },
  { name: 'Courier Service', icon: <FaShippingFast />, link: '/courierservice' },
  { name: 'Popular Categories', icon: <FaListUl />, link: '/popularcategories' }
];

const ServiceCategoriesGrid = () => {
  const navigate = useNavigate();
  return (
    <div className="service-categories-grid">
      {categories.map(cat => (
        <div className="service-category-card" key={cat.name} onClick={() => navigate(cat.link)}>
          <span className="service-category-icon">{cat.icon}</span>
          <div className="service-category-label">{cat.name}</div>
        </div>
      ))}
    </div>
  );
};

export default ServiceCategoriesGrid;
