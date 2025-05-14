import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import BusinessList from './components/BusinessList';
import AddBusiness from './components/AddBusiness';
 // Import the AddBusiness component
import About from './pages/about';
import DashboardLayout from './pages/DashboardLayout';
import Contact from './pages/contact';
import Login from './pages/login';
import SignUp from './pages/signup';
import Header from './components/Header'; // Import the Header component
import Footer from './components/Footer'; // Import the Header component
import BusinessDetail from './pages/BusinessDetail'; // Import the BusinessDetail component
import EditBusiness from './components/EditBusiness';



const App = () => {
    return (
        <Router>
            <div className="App">
                <Header /> {/* Display the Header on all pages */}
                <Routes>
                    <Route path="/" element={<BusinessList />} />
                    <Route path="/add-business" element={<AddBusiness />} />{/* New route for AddBusiness page */}
                   <Route path="/edit-business/:id" element={<EditBusiness />} />
                   
                     <Route path="/about" element={<About />} />
                     <Route path="/dashboard" element={<DashboardLayout />} />
                     <Route path="/contact" element={<Contact />} />
                     <Route path="/login" element={<Login />} />
                     <Route path="/signup" element={<SignUp />} />
                     <Route path="/business/:id" element={<BusinessDetail />} />
                    {/* <Route path="/business/:id" element={<BusinessDetail />} /> Route for BusinessDetail page */}
                </Routes>
                <Footer />
                
            </div>
        </Router>
    );
};

export default App;
