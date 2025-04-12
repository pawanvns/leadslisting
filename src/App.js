import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import BusinessList from './components/BusinessList';
import AddBusiness from './components/AddBusiness'; // Import the AddBusiness component
import Header from './components/Header'; // Import the Header component
import Footer from './components/Footer'; // Import the Header component

const App = () => {
    return (
        <Router>
            <div className="App">
                <Header /> {/* Display the Header on all pages */}
                <Routes>
                    <Route path="/" element={<BusinessList />} />
                    <Route path="/add-business" element={<AddBusiness />} /> {/* New route for AddBusiness page */}
                </Routes>
                <Footer />
                
            </div>
        </Router>
    );
};

export default App;
