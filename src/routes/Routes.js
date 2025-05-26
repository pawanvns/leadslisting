import React from 'react';
import { Route, Routes } from 'react-router-dom';
import BusinessList from '../components/BusinessList';
import AddBusiness from '../components/AddBusiness';
import EditBusiness from '../components/EditBusiness';
import About from '../pages/about';
import DashboardLayout from '../pages/DashboardLayout';
import Contact from '../pages/contact';
import Login from '../pages/login';
import SignUp from '../pages/signup';
import BusinessDetail from '../pages/BusinessDetail';
import ViewBusiness from '../pages/ViewBusiness';
import Dashboard from '../components/Dashboard';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<BusinessList />} />
            <Route path="/add-business" element={<AddBusiness />} />
            <Route path="/edit-business/:id" element={<EditBusiness />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<DashboardLayout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/business/:id" element={<BusinessDetail />} />
            <Route path="/view-business" element={<ViewBusiness />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    );
};

export default AppRoutes;
