import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './routes/Routes'; // Import AppRoutes

const App = () => {
    return (
        <div className="App">
            <Header /> {/* Display the Header on all pages */}
            <AppRoutes /> {/* Use AppRoutes for routing */}
            <Footer />
        </div>
    );
};

export default App;
