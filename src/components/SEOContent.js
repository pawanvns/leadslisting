import React from 'react';

const SEOContent = ({ pageType }) => {
    const contentData = {
        homepage: {
            hero: {
                title: "Find Trusted Local Businesses Near You",
                subtitle: "Connect with verified businesses in your area",
                description: "Discover the best local businesses in your community with our comprehensive business directory. Browse restaurants, healthcare providers, retail stores, automotive services, and professional services - all with verified reviews and contact information. Find exactly what you need, when you need it.",
                cta: "Search Local Businesses",
                benefits: [
                    "Verified business listings with real customer reviews",
                    "Comprehensive contact information and business hours",
                    "Local business directory with detailed descriptions",
                    "Trusted business network in your community"
                ]
            },
            about: {
                title: "Your Local Business Directory",
                description: "Business Directory connects communities with trusted local businesses. Our platform helps you find the best restaurants, healthcare providers, retail stores, and professional services in your area. With verified reviews and comprehensive business information, we make it easy to discover and connect with local businesses that meet your needs.",
                features: [
                    "Find local businesses with verified reviews",
                    "Browse business categories and specialties",
                    "Access contact information and business hours",
                    "Read customer reviews and ratings"
                ]
            }
        },
        restaurants: {
            hero: {
                title: "Find the Best Restaurants Near You",
                subtitle: "Local dining with verified reviews and menus",
                description: "Discover top-rated restaurants in your area with our comprehensive restaurant directory. Browse local dining options from fine dining to casual eateries, read authentic customer reviews, view menus, and find your next favorite restaurant. Get directions, check hours, and make reservations with confidence.",
                cta: "Browse Restaurants",
                benefits: [
                    "Local restaurants with verified customer reviews",
                    "Restaurant menus, photos, and contact information",
                    "Find restaurants by cuisine type and location",
                    "Read authentic reviews before you visit"
                ]
            },
            content: {
                title: "Local Restaurant Directory",
                description: "Our restaurant directory helps you find the best local dining options in your area. Whether you're looking for fine dining, casual restaurants, family-friendly eateries, or quick service options, we connect you with verified restaurants that have been reviewed by real customers. Browse by cuisine type, location, or ratings to find your perfect dining experience.",
                categories: [
                    "Fine dining restaurants near you",
                    "Casual dining and family restaurants",
                    "Local restaurants with delivery options",
                    "Restaurants with outdoor seating"
                ]
            }
        },
        healthcare: {
            hero: {
                title: "Find Trusted Healthcare Providers Near You",
                subtitle: "Doctors, dentists, and medical services with verified credentials",
                description: "Connect with qualified healthcare professionals in your area through our comprehensive healthcare directory. Find doctors, dentists, specialists, and medical clinics with verified credentials and patient reviews. Book appointments, check insurance acceptance, and access quality healthcare services with confidence.",
                cta: "Find Healthcare Providers",
                benefits: [
                    "Verified healthcare providers with credentials",
                    "Patient reviews and ratings for medical professionals",
                    "Healthcare services accepting new patients",
                    "Medical specialists and clinics near you"
                ]
            },
            content: {
                title: "Healthcare Provider Directory",
                description: "Our healthcare directory connects you with trusted medical professionals in your community. Find primary care doctors, specialists, dentists, and medical clinics with verified credentials and patient feedback. Browse by specialty, location, or insurance acceptance to find healthcare providers that meet your needs.",
                categories: [
                    "Primary care doctors near you",
                    "Medical specialists and healthcare services",
                    "Dental care and oral health providers",
                    "Healthcare clinics with patient reviews"
                ]
            }
        },
        retail: {
            hero: {
                title: "Find Local Retail Stores Near You",
                subtitle: "Shopping with store hours and customer reviews",
                description: "Discover local retail stores and shopping options in your area with our comprehensive retail directory. Browse clothing stores, electronics retailers, home goods stores, and specialty shops with verified reviews, store hours, and contact information. Get directions and read customer reviews before you shop.",
                cta: "Browse Retail Stores",
                benefits: [
                    "Local retail stores with verified reviews",
                    "Store hours, locations, and contact information",
                    "Retail shopping by category and location",
                    "Customer reviews for local businesses"
                ]
            },
            content: {
                title: "Local Retail Store Directory",
                description: "Our retail directory helps you find the best local shopping experiences in your community. Browse clothing stores, electronics retailers, home goods stores, and specialty shops with detailed information including store hours, locations, and customer reviews. Find exactly what you need from trusted local retailers.",
                categories: [
                    "Clothing stores and fashion retailers",
                    "Electronics stores and technology retailers",
                    "Home goods and furniture stores",
                    "Specialty shops and local boutiques"
                ]
            }
        },
        services: {
            hero: {
                title: "Find Local Professional Services Near You",
                subtitle: "Legal, financial, and home services with verified credentials",
                description: "Connect with qualified professional service providers in your area through our comprehensive services directory. Find legal services, financial advisors, consulting professionals, and home services with verified credentials and client reviews. Access trusted professionals for all your business and personal needs.",
                cta: "Find Professional Services",
                benefits: [
                    "Verified professional service providers",
                    "Legal services and financial advisors near you",
                    "Home services and consulting professionals",
                    "Client reviews and credentials verification"
                ]
            },
            content: {
                title: "Professional Services Directory",
                description: "Our professional services directory connects you with qualified experts in your community. Find legal services, financial advisors, consulting professionals, and home services with verified credentials and client feedback. Browse by service type, location, or ratings to find professionals that meet your specific needs.",
                categories: [
                    "Legal services and attorneys near you",
                    "Financial advisors and consulting services",
                    "Home services and maintenance professionals",
                    "Business consulting and professional services"
                ]
            }
        },
        entertainment: {
            hero: {
                title: "Find Local Entertainment Near You",
                subtitle: "Theaters, events, and fun activities in your area",
                description: "Discover exciting entertainment options in your community with our comprehensive entertainment directory. Browse theaters, cinemas, event venues, and recreational activities with verified reviews and booking information. Find upcoming events, book tickets, and enjoy the best entertainment experiences in your area.",
                cta: "Browse Entertainment",
                benefits: [
                    "Local entertainment venues with verified reviews",
                    "Theaters, cinemas, and event venues near you",
                    "Entertainment activities and recreational options",
                    "Book tickets and find upcoming events"
                ]
            },
            content: {
                title: "Local Entertainment Directory",
                description: "Our entertainment directory helps you discover the best local entertainment options in your community. Browse theaters, cinemas, event venues, and recreational activities with detailed information including reviews, booking options, and upcoming events. Find fun activities and entertainment experiences for all ages.",
                categories: [
                    "Movie theaters and cinemas near you",
                    "Event venues and entertainment centers",
                    "Recreational activities and family entertainment",
                    "Local entertainment with booking options"
                ]
            }
        },
        automotive: {
            hero: {
                title: "Find Auto Services Near You",
                subtitle: "Car repair, dealerships, and maintenance with verified reviews",
                description: "Connect with trusted automotive service providers in your area through our comprehensive auto services directory. Find car repair shops, dealerships, auto parts stores, and maintenance services with verified reviews and competitive pricing. Compare services and connect with certified automotive professionals for reliable service.",
                cta: "Find Auto Services",
                benefits: [
                    "Verified auto service providers with reviews",
                    "Car repair shops and dealerships near you",
                    "Auto parts stores and maintenance services",
                    "Compare prices and read customer reviews"
                ]
            },
            content: {
                title: "Automotive Services Directory",
                description: "Our automotive services directory connects you with trusted auto service providers in your community. Find car repair shops, dealerships, auto parts stores, and maintenance services with verified reviews and competitive pricing. Browse by service type, location, or ratings to find automotive professionals that meet your needs.",
                categories: [
                    "Car repair shops and auto mechanics",
                    "Car dealerships and automotive sales",
                    "Auto parts stores and maintenance services",
                    "Automotive professionals with verified credentials"
                ]
            }
        },
        about: {
            hero: {
                title: "About Business Directory",
                subtitle: "Connecting communities with trusted local businesses",
                description: "Business Directory is dedicated to connecting communities with trusted local businesses. Our platform helps people discover and connect with the best restaurants, healthcare providers, retail stores, and professional services in their area. With verified reviews, comprehensive business information, and a commitment to quality, we build strong local business networks that benefit everyone.",
                cta: "Learn More",
                benefits: [
                    "Verified business listings with real customer reviews",
                    "Comprehensive local business directory",
                    "Community-focused business platform",
                    "Trusted business network in your area"
                ]
            },
            content: {
                title: "Our Mission",
                description: "We're committed to building strong local business communities by connecting people with trusted businesses in their area. Our comprehensive business directory features verified listings, real customer reviews, and detailed business information to help you make informed decisions. Whether you're looking for restaurants, healthcare providers, retail stores, or professional services, we connect you with the best local businesses.",
                values: [
                    "Community-focused business directory",
                    "Verified business listings with reviews",
                    "Comprehensive local business information",
                    "Trusted business network in your community"
                ]
            }
        },
        contact: {
            hero: {
                title: "Contact Business Directory",
                subtitle: "Get help and support for business listings",
                description: "Contact our customer service team for help with business listings, technical support, or general questions about our business directory. Get quick responses from our experienced team and access comprehensive support for all your business directory needs. We're here to help you succeed.",
                cta: "Get Support",
                benefits: [
                    "Quick customer service responses",
                    "Business listing support and assistance",
                    "Technical support for business directory",
                    "Comprehensive help and guidance"
                ]
            },
            content: {
                title: "Customer Support",
                description: "Our customer service team is dedicated to helping you with all aspects of our business directory. Whether you need help with business listings, technical support, or general questions, we provide comprehensive assistance to ensure your success. Contact us for quick, reliable support from our experienced team.",
                services: [
                    "Business listing support and assistance",
                    "Technical support for business directory",
                    "General inquiries and customer service",
                    "Partnership opportunities and business development"
                ]
            }
        },
        signup: {
            hero: {
                title: "Add Your Business to Our Directory",
                subtitle: "Free business listing with verified reviews",
                description: "Join thousands of businesses already listed in our comprehensive business directory. Add your business for free and reach more customers in your local community. Create your business profile, showcase your services, and connect with potential customers through our trusted business network. Sign up in just 2 minutes.",
                cta: "Add Your Business",
                benefits: [
                    "Free business listing in local directory",
                    "Reach more customers in your community",
                    "Verified business profile with reviews",
                    "Quick signup process in 2 minutes"
                ]
            },
            content: {
                title: "Business Directory Registration",
                description: "Join our trusted business network and connect with customers in your local community. Our free business listing service helps you showcase your business, reach more customers, and grow your local presence. With verified reviews, comprehensive business information, and a user-friendly platform, we help businesses succeed in the digital age.",
                features: [
                    "Free business listing with comprehensive profile",
                    "Verified business status with customer reviews",
                    "Local business directory with community focus",
                    "Business growth tools and analytics"
                ]
            }
        },
        login: {
            hero: {
                title: "Login to Your Business Dashboard",
                subtitle: "Access your business profile and analytics",
                description: "Login to your Business Directory account to manage your business listing, update information, view analytics, and connect with customers. Access your comprehensive business dashboard with real-time insights, customer inquiries, and performance metrics. Secure access to all your business management tools.",
                cta: "Login Now",
                benefits: [
                    "Secure access to business dashboard",
                    "Manage business listing and profile information",
                    "View analytics and performance metrics",
                    "Connect with customers and respond to inquiries"
                ]
            },
            content: {
                title: "Business Account Management",
                description: "Access your comprehensive business dashboard to manage all aspects of your business listing. Update your business information, view customer analytics, respond to inquiries, and optimize your listing for better visibility. Our secure platform provides all the tools you need to grow your business and connect with customers.",
                features: [
                    "Business profile management and updates",
                    "Customer analytics and performance metrics",
                    "Inquiry management and customer communication",
                    "Business listing optimization tools"
                ]
            }
        },
        dashboard: {
            hero: {
                title: "Business Dashboard",
                subtitle: "Manage your listing, analytics, and customer inquiries",
                description: "Access your comprehensive business dashboard to manage your business listing, view analytics, respond to customer inquiries, and optimize for better visibility. Track performance metrics, update business information, and grow your business with our powerful management tools. Everything you need to succeed in one place.",
                cta: "Manage Business",
                benefits: [
                    "Comprehensive business dashboard with analytics",
                    "Customer inquiry management and responses",
                    "Business listing optimization tools",
                    "Performance tracking and growth metrics"
                ]
            },
            content: {
                title: "Business Management Tools",
                description: "Your business dashboard provides comprehensive tools to manage your business listing, track performance, and connect with customers. Update business information, view customer analytics, respond to inquiries, and optimize your listing for better visibility. Our platform helps you grow your business and build strong customer relationships.",
                features: [
                    "Business profile management and updates",
                    "Customer analytics and performance tracking",
                    "Inquiry management and customer communication",
                    "Business listing optimization and SEO tools"
                ]
            }
        },
        faq: {
            hero: {
                title: "Business Directory FAQ",
                subtitle: "Get quick answers to common questions",
                description: "Find quick answers to frequently asked questions about our business directory. Learn about business listings, account management, features, and how to maximize your business visibility on our platform. Get comprehensive help and guidance for all your business directory needs.",
                cta: "Get Help",
                benefits: [
                    "Quick answers to common questions",
                    "Comprehensive business directory help",
                    "Account management and feature guidance",
                    "Business visibility optimization tips"
                ]
            },
            content: {
                title: "Frequently Asked Questions",
                description: "Our comprehensive FAQ section provides quick answers to common questions about our business directory. Whether you need help with business listings, account management, features, or maximizing your business visibility, we provide detailed guidance and support. Find the information you need to succeed with our platform.",
                categories: [
                    "Business listing and account management",
                    "Business directory features and functionality",
                    "Customer support and technical assistance",
                    "Business visibility and optimization"
                ]
            }
        }
    };

    const content = contentData[pageType] || contentData.homepage;

    return (
        <div className="seo-content">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <h1 className="hero-title">{content.hero.title}</h1>
                            <h2 className="hero-subtitle">{content.hero.subtitle}</h2>
                            <p className="hero-description">{content.hero.description}</p>
                            <div className="hero-benefits">
                                {content.hero.benefits.map((benefit, index) => (
                                    <div key={index} className="benefit-item">
                                        <span className="benefit-icon">✓</span>
                                        <span className="benefit-text">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="btn btn-primary btn-lg">{content.hero.cta}</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="content-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <h2 className="content-title">{content.content.title}</h2>
                            <p className="content-description">{content.content.description}</p>
                            
                            {content.content.categories && (
                                <div className="categories-section">
                                    <h3>Browse by Category</h3>
                                    <div className="row">
                                        {content.content.categories.map((category, index) => (
                                            <div key={index} className="col-md-6">
                                                <div className="category-item">
                                                    <span className="category-icon">•</span>
                                                    <span className="category-text">{category}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {content.content.features && (
                                <div className="features-section">
                                    <h3>Key Features</h3>
                                    <div className="row">
                                        {content.content.features.map((feature, index) => (
                                            <div key={index} className="col-md-6">
                                                <div className="feature-item">
                                                    <span className="feature-icon">✓</span>
                                                    <span className="feature-text">{feature}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {content.content.values && (
                                <div className="values-section">
                                    <h3>Our Values</h3>
                                    <div className="row">
                                        {content.content.values.map((value, index) => (
                                            <div key={index} className="col-md-6">
                                                <div className="value-item">
                                                    <span className="value-icon">•</span>
                                                    <span className="value-text">{value}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {content.content.services && (
                                <div className="services-section">
                                    <h3>Our Services</h3>
                                    <div className="row">
                                        {content.content.services.map((service, index) => (
                                            <div key={index} className="col-md-6">
                                                <div className="service-item">
                                                    <span className="service-icon">•</span>
                                                    <span className="service-text">{service}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SEOContent; 