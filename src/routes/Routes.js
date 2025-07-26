import DownloadVisitingCards from '../pages/DownloadVisitingCards';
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
import Login from '../pages/login';
import FAQ from '../pages/faq';
import Restaurants from '../pages/ServicePages/Restaurants';
import Healthcare from '../pages/ServicePages/Healthcare';
import Retail from '../pages/ServicePages/Retail';
import Entertainment from '../pages/ServicePages/Entertainment';
import Automotive from '../pages/ServicePages/Automotive';
import Hotels from '../pages/ServicePages/Hotels';
import Hospitals from '../pages/ServicePages/Hospitals';
import BeautySpa from '../pages/ServicePages/BeautySpa';
import CourierService from '../pages/ServicePages/CourierService';
import Contractors from '../pages/ServicePages/Contractors';
import WeddingPlanning from '../pages/ServicePages/WeddingPlanning';
import RentHire from '../pages/ServicePages/RentHire';
import HomeDecor from '../pages/ServicePages/HomeDecor';
import PetShops from '../pages/ServicePages/PetShops';
import EstateAgent from '../pages/ServicePages/EstateAgent';
import EventOrganisers from '../pages/ServicePages/EventOrganisers';
import Education from '../pages/ServicePages/Education';
import DrivingSchools from '../pages/ServicePages/DrivingSchools';
import Dentists from '../pages/ServicePages/Dentists';
import PGHostels from '../pages/ServicePages/PGHostels';
import PopularCategories from '../pages/PopularCategories';
import Loans from '../pages/ServicePages/Loans';
import Gym from '../pages/ServicePages/Gym';
import Privacy from '../pages/privacy';
import Terms from '../pages/terms';
import Cookies from '../pages/cookies';
import SearchResults from '../pages/SearchResults';
import OurStory from '../pages/ourstory';
import ServiceCategoriesGridPage from '../pages/ServiceCategoriesGridPage';
import { Form } from 'react-bootstrap';
import PhotoGallery from '../components/PhotoGallery';
import DashboardLayout from '../pages/DashboardLayout';
import { getImageUrl } from '../utils/imageUtils';
import DashboardOverview from '../pages/DashboardOverview';
import DashboardMyBusinesses from '../pages/DashboardMyBusinesses';
import DashboardReviews from '../pages/DashboardReviews';
import DashboardMessages from '../pages/DashboardMessages';
import DashboardGallery from '../pages/DashboardGallery';
import DashboardFavorites from '../pages/DashboardFavorites';
import DashboardAnalytics from '../pages/DashboardAnalytics';
import DashboardProfileSettings from '../pages/DashboardProfileSettings';
import DashboardBilling from '../pages/DashboardBilling';
import DashboardSupport from '../pages/DashboardSupport';
import NotFound from '../pages/NotFound';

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
                <Route path="/add-business" element={<DashboardLayout><AddBusiness /></DashboardLayout>} />
                <Route path="/edit-business/:id" element={<EditBusiness />} />
                <Route path="/about" element={<About />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/business/:id" element={<BusinessDetail />} />
                <Route path="/view-business" element={<DashboardLayout><ViewBusiness /></DashboardLayout>} />
                <Route path="/login" element={<Login />} />
                <Route path="/gallery" element={<PhotoGallery businessId={1} />} />
                
                {/* Footer Pages */}
                <Route path="/faq" element={<FAQ />} />
              
                <Route path="/download-visiting-cards" element={<DownloadVisitingCards />} />
                <Route path="/services-grid" element={<ServiceCategoriesGridPage />} />
                <Route path="/restaurants" element={<Restaurants />} />
                <Route path="/healthcare" element={<Healthcare />} />
                <Route path="/retail" element={<Retail />} />
              
                <Route path="/entertainment" element={<Entertainment />} />
                <Route path="/automotive" element={<Automotive />} />
                <Route path="/hotels" element={<Hotels />} />
                <Route path="/hospitals" element={<Hospitals />} />
                <Route path="/beautyspa" element={<BeautySpa />} />
                <Route path="/courierservice" element={<CourierService />} />
                <Route path="/contractors" element={<Contractors />} />
                <Route path="/weddingplanning" element={<WeddingPlanning />} />
                <Route path="/renthire" element={<RentHire />} />
                <Route path="/homedecor" element={<HomeDecor />} />
                <Route path="/petshops" element={<PetShops />} />
                <Route path="/estateagent" element={<EstateAgent />} />
                <Route path="/eventorganisers" element={<EventOrganisers />} />
                <Route path="/education" element={<Education />} />
                <Route path="/drivingschools" element={<DrivingSchools />} />
                <Route path="/dentists" element={<Dentists />} />
                <Route path="/pghostels" element={<PGHostels />} />
                <Route path="/popularcategories" element={<PopularCategories />} />
                <Route path="/loans" element={<Loans />} />
                <Route path="/gym" element={<Gym />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/ourstory" element={<OurStory />} />
                
                {/* Dashboard Pages */}
                <Route path="/dashboard/overview" element={<DashboardOverview />} />
                <Route path="/dashboard/my-businesses" element={<DashboardMyBusinesses />} />
                <Route path="/dashboard/reviews" element={<DashboardReviews />} />
                <Route path="/dashboard/messages" element={<DashboardMessages />} />
                <Route path="/dashboard/gallery" element={<DashboardGallery />} />
                <Route path="/dashboard/favorites" element={<DashboardFavorites />} />
                <Route path="/dashboard/analytics" element={<DashboardAnalytics />} />
                <Route path="/dashboard/profile-settings" element={<DashboardProfileSettings />} />
                <Route path="/dashboard/billing" element={<DashboardBilling />} />
                <Route path="/dashboard/support" element={<DashboardSupport />} />
                
                {/* Catch-all route for 404 */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
