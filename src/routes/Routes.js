import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import BusinessList from '../components/BusinessList';
import AddBusiness from '../components/AddBusiness';
import EditBusiness from '../components/EditBusiness';
import About from '../pages/about';
import Contact from '../pages/contact';
import SignUp from '../pages/signup';
import BusinessDetail from '../pages/BusinessDetail';
import ViewBusiness from '../pages/ViewBusiness';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import Login from '../pages/login';
import { Form } from 'react-bootstrap';

// Component to handle client-side routing redirects
const RouteHandler = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        // Check if we need to redirect from sessionStorage
        const redirectPath = sessionStorage.getItem('redirectPath');
        if (redirectPath && location.pathname === '/') {
            sessionStorage.removeItem('redirectPath');
            navigate(redirectPath, { replace: true });
        }
    }, [location, navigate]);

    return null;
};

// 404 Page Component
const NotFound = () => {
    return (
        <div className="container mt-5 text-center">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h1 className="display-1 text-muted">404</h1>
                    <h2 className="mb-4">Page Not Found</h2>
                    <p className="lead mb-4">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                    <a href="/" className="btn btn-primary">
                        Go to Home
                    </a>
                </div>
            </div>
        </div>
    );
};

const AppRoutes = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        address: '',
        city: '',
        state: '',
        country: '',
        zip_code: '',
        phone: '',
        email: '',
        website: '',
        category: '',
        profile_photo: ''
    });
    const [profilePhoto, setProfilePhoto] = useState(null);

    return (
        <>
            <RouteHandler />
            <Routes>
                <Route path="/" element={<BusinessList />} />
                <Route path="/add-business" element={<AddBusiness />} />
                <Route path="/edit-business/:id" element={<EditBusiness />} />
                <Route path="/about" element={<About />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/business/:id" element={<BusinessDetail />} />
                <Route path="/view-business" element={<ViewBusiness />} />
                <Route path="/login" element={<Login />} />
                {/* Catch-all route for 404 */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
