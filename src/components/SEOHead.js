import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SEOHead = () => {
    const location = useLocation();

    const seoData = {
        '/': {
            title: 'Find Local Businesses Near You | Business Directory | Trusted Reviews & Contact Info',
            description: 'Find trusted local businesses near you. Browse restaurants, healthcare, retail, automotive, and more with verified reviews and contact info.',
            keywords: 'business directory, local businesses near me, business listings, find local businesses, business directory online, trusted business directory, local business finder, business directory search, verified business listings, local business network, best business directory for local services, free business directory listings, local business directory with reviews, business directory with contact information, verified local business directory',
            ogTitle: 'Find Local Businesses Near You | Business Directory',
            ogDescription: 'Find trusted local businesses near you. Browse restaurants, healthcare, retail, automotive, and more with verified reviews and contact info.',
            twitterTitle: 'Find Local Businesses Near You | Business Directory',
            twitterDescription: 'Find trusted local businesses near you. Browse restaurants, healthcare, retail, automotive, and more with verified reviews and contact info.'
        },
        '/restaurants': {
            title: 'Restaurants Near Me | Find Local Dining with Reviews & Menus | Business Directory',
            description: 'Discover top restaurants near you. Browse menus, read real customer reviews, and find the best local dining options for every occasion.',
            keywords: 'restaurants near me, local restaurants, restaurant directory, find restaurants, best restaurants in city, restaurant reviews, local dining options, restaurant listings, fine dining restaurants, casual restaurants, best restaurants for occasion, restaurants with delivery near me, family-friendly restaurants, restaurants with outdoor seating, restaurants open late',
            ogTitle: 'Restaurants Near Me | Find Local Dining with Reviews',
            ogDescription: 'Discover top restaurants near you. Browse menus, read real customer reviews, and find the best local dining options for every occasion.',
            twitterTitle: 'Restaurants Near Me | Find Local Dining with Reviews',
            twitterDescription: 'Discover top restaurants near you. Browse menus, read real customer reviews, and find the best local dining options for every occasion.'
        },
        '/healthcare': {
            title: 'Find Healthcare Providers Near Me | Doctors, Dentists & Medical Services | Business Directory',
            description: 'Find trusted healthcare providers near you. Connect with doctors, dentists, clinics, and specialists with verified reviews and credentials.',
            keywords: 'healthcare services near me, doctors near me, medical professionals, healthcare providers, medical directory, dentists near me, specialists near me, clinics near me, healthcare reviews, medical services, best doctors in city, healthcare providers accepting new patients, specialist doctors near me, medical clinics with reviews, healthcare services with insurance',
            ogTitle: 'Find Healthcare Providers Near Me | Doctors & Medical Services',
            ogDescription: 'Find trusted healthcare providers near you. Connect with doctors, dentists, clinics, and specialists with verified reviews and credentials.',
            twitterTitle: 'Find Healthcare Providers Near Me | Doctors & Medical Services',
            twitterDescription: 'Find trusted healthcare providers near you. Connect with doctors, dentists, clinics, and specialists with verified reviews and credentials.'
        },
        '/retail': {
            title: 'Find Retail Stores Near Me | Local Shopping with Reviews & Hours | Business Directory',
            description: 'Find local retail stores near you. Browse clothing, electronics, home goods, and specialty shops with reviews, hours, and contact info.',
            keywords: 'retail stores near me, local shopping, retail directory, shopping near me, local stores, clothing stores near me, electronics stores, home goods stores, specialty shops, retail shopping, best shopping areas in city, local boutiques near me, retail stores with parking, shopping centers near me, local retail with reviews',
            ogTitle: 'Find Retail Stores Near Me | Local Shopping with Reviews',
            ogDescription: 'Find local retail stores near you. Browse clothing, electronics, home goods, and specialty shops with reviews, hours, and contact info.',
            twitterTitle: 'Find Retail Stores Near Me | Local Shopping with Reviews',
            twitterDescription: 'Find local retail stores near you. Browse clothing, electronics, home goods, and specialty shops with reviews, hours, and contact info.'
        },
        '/services': {
            title: 'Find Local Professional Services Near Me | Legal, Financial & Home Services | Business Directory',
            description: 'Find local professional services near you. Connect with legal, financial, consulting, and home service providers with verified reviews.',
            keywords: 'local services near me, professional services, service providers, local service directory, business services, legal services near me, financial services, consulting services, home services, professional consultants, best service providers in city, local services with reviews, professional services near me, service providers with experience, local business services',
            ogTitle: 'Find Local Professional Services Near Me | Legal & Financial Services',
            ogDescription: 'Find local professional services near you. Connect with legal, financial, consulting, and home service providers with verified reviews.',
            twitterTitle: 'Find Local Professional Services Near Me | Legal & Financial Services',
            twitterDescription: 'Find local professional services near you. Connect with legal, financial, consulting, and home service providers with verified reviews.'
        },
        '/entertainment': {
            title: 'Find Entertainment Near Me | Theaters, Events & Fun Activities | Business Directory',
            description: 'Discover entertainment near you. Browse theaters, cinemas, events, and fun activities with reviews, booking info, and upcoming events.',
            keywords: 'entertainment near me, local entertainment, entertainment venues, entertainment directory, fun activities near me, theaters near me, cinemas near me, event venues, recreational activities, entertainment services, family entertainment near me, entertainment venues with parking, local entertainment with reviews, entertainment for occasion, entertainment venues with food',
            ogTitle: 'Find Entertainment Near Me | Theaters, Events & Fun Activities',
            ogDescription: 'Discover entertainment near you. Browse theaters, cinemas, events, and fun activities with reviews, booking info, and upcoming events.',
            twitterTitle: 'Find Entertainment Near Me | Theaters, Events & Fun Activities',
            twitterDescription: 'Discover entertainment near you. Browse theaters, cinemas, events, and fun activities with reviews, booking info, and upcoming events.'
        },
        '/automotive': {
            title: 'Find Auto Services Near Me | Car Repair, Dealerships & Maintenance | Business Directory',
            description: 'Find auto services near you. Connect with car repair shops, dealerships, and maintenance providers with verified reviews and pricing.',
            keywords: 'automotive services near me, auto services, car services near me, automotive professionals, auto repair near me, car dealerships near me, auto repair shops, car washes near me, auto parts stores, automotive services, best auto repair shops in city, automotive services with warranty, car services with reviews, automotive professionals near me, auto services with experience',
            ogTitle: 'Find Auto Services Near Me | Car Repair & Dealerships',
            ogDescription: 'Find auto services near you. Connect with car repair shops, dealerships, and maintenance providers with verified reviews and pricing.',
            twitterTitle: 'Find Auto Services Near Me | Car Repair & Dealerships',
            twitterDescription: 'Find auto services near you. Connect with car repair shops, dealerships, and maintenance providers with verified reviews and pricing.'
        },
        '/about': {
            title: 'About Business Directory | Connecting Communities with Trusted Local Businesses',
            description: 'Learn how Business Directory connects communities with trusted local businesses. Discover our mission, values, and commitment to quality.',
            keywords: 'about business directory, business directory company, local business network, business directory mission, community business platform, business directory story, local business community, business directory team, trusted business platform, business directory values, how business directory works, business directory for local communities, business directory company history, business directory mission statement, business directory team members',
            ogTitle: 'About Business Directory | Connecting Communities',
            ogDescription: 'Learn how Business Directory connects communities with trusted local businesses. Discover our mission, values, and commitment to quality.',
            twitterTitle: 'About Business Directory | Connecting Communities',
            twitterDescription: 'Learn how Business Directory connects communities with trusted local businesses. Discover our mission, values, and commitment to quality.'
        },
        '/contact': {
            title: 'Contact Business Directory | Get Help & Support | Customer Service',
            description: 'Contact Business Directory for help with listings, support, or questions. Get quick responses from our customer service team.',
            keywords: 'contact business directory, business directory support, business directory customer service, business directory contact information, business directory help, business directory phone number, business directory email, business directory address, business directory support team, business directory contact form, how to contact business directory, business directory customer support hours, business directory technical support, business directory partnership inquiries, business directory feedback contact',
            ogTitle: 'Contact Business Directory | Get Help & Support',
            ogDescription: 'Contact Business Directory for help with listings, support, or questions. Get quick responses from our customer service team.',
            twitterTitle: 'Contact Business Directory | Get Help & Support',
            twitterDescription: 'Contact Business Directory for help with listings, support, or questions. Get quick responses from our customer service team.'
        },
        '/login': {
            title: 'Login to Business Directory | Access Your Business Dashboard & Analytics',
            description: 'Login to your Business Directory account to manage your business listing, view analytics, and connect with customers securely.',
            keywords: 'business directory login, business account login, business directory sign in, business dashboard login, business directory account access, business directory member login, business profile login, business directory user login, business account dashboard, business directory secure login, how to login to business directory, business directory forgot password, business account recovery, business directory login help, business dashboard access',
            ogTitle: 'Login to Business Directory | Access Your Dashboard',
            ogDescription: 'Login to your Business Directory account to manage your business listing, view analytics, and connect with customers securely.',
            twitterTitle: 'Login to Business Directory | Access Your Dashboard',
            twitterDescription: 'Login to your Business Directory account to manage your business listing, view analytics, and connect with customers securely.'
        },
        '/signup': {
            title: 'Add Your Business to Directory | Free Business Listing | Sign Up Today',
            description: 'Add your business to our directory for free. Create your profile, reach more customers, and grow your local presence in minutes.',
            keywords: 'business directory signup, add business to directory, business registration, join business directory, business listing signup, free business listing, business profile creation, business directory registration, add my business, business directory account, how to add business to directory, free business directory listing, business directory registration process, add business with reviews, business directory signup benefits',
            ogTitle: 'Add Your Business to Directory | Free Business Listing',
            ogDescription: 'Add your business to our directory for free. Create your profile, reach more customers, and grow your local presence in minutes.',
            twitterTitle: 'Add Your Business to Directory | Free Business Listing',
            twitterDescription: 'Add your business to our directory for free. Create your profile, reach more customers, and grow your local presence in minutes.'
        },
        '/dashboard': {
            title: 'Business Dashboard | Manage Your Listing, Analytics & Customer Inquiries',
            description: 'Manage your business listing, view analytics, respond to customer inquiries, and optimize your profile for better visibility.',
            keywords: 'business dashboard, business profile management, business directory dashboard, manage business listing, business analytics dashboard, business profile dashboard, business listing management, business directory analytics, business profile editor, business dashboard tools, how to manage business profile, business dashboard features, business listing optimization, business analytics and insights, business profile dashboard tools',
            ogTitle: 'Business Dashboard | Manage Your Listing & Analytics',
            ogDescription: 'Manage your business listing, view analytics, respond to customer inquiries, and optimize your profile for better visibility.',
            twitterTitle: 'Business Dashboard | Manage Your Listing & Analytics',
            twitterDescription: 'Manage your business listing, view analytics, respond to customer inquiries, and optimize your profile for better visibility.'
        },
        '/search': {
            title: 'Search Results | Find Local Businesses, Services & Professionals | Business Directory',
            description: 'Search local businesses, services, and professionals by category, location, and ratings. Find exactly what you need in your area.',
            keywords: 'business search results, local business search, business directory search, find businesses, business search engine, business search filters, local business finder, business search tool, business directory results, business search platform, how to search for businesses, business search with filters, local business search results, business directory search tips, advanced business search',
            ogTitle: 'Search Results | Find Local Businesses & Services',
            ogDescription: 'Search local businesses, services, and professionals by category, location, and ratings. Find exactly what you need in your area.',
            twitterTitle: 'Search Results | Find Local Businesses & Services',
            twitterDescription: 'Search local businesses, services, and professionals by category, location, and ratings. Find exactly what you need in your area.'
        },
        '/faq': {
            title: 'Business Directory FAQ | Get Help & Answers to Common Questions',
            description: 'Get quick answers to common questions about Business Directory. Learn about listings, account management, and platform features.',
            keywords: 'business directory faq, business directory help, business directory questions, business directory support, business directory frequently asked questions, business directory how to, business directory guide, business directory troubleshooting, business directory user guide, business directory help center, how to use business directory, business directory common questions, business directory user support, business directory help topics, business directory troubleshooting guide',
            ogTitle: 'Business Directory FAQ | Get Help & Answers',
            ogDescription: 'Get quick answers to common questions about Business Directory. Learn about listings, account management, and platform features.',
            twitterTitle: 'Business Directory FAQ | Get Help & Answers',
            twitterDescription: 'Get quick answers to common questions about Business Directory. Learn about listings, account management, and platform features.'
        },
        '/privacy': {
            title: 'Privacy Policy | How We Protect Your Data | Business Directory',
            description: 'Learn how Business Directory protects your data. Read our privacy policy to understand data collection, usage, and your privacy rights.',
            keywords: 'business directory privacy policy, business directory privacy, business directory data protection, business directory privacy rights, business directory personal information, business directory data collection, business directory privacy practices, business directory user privacy, business directory privacy protection, business directory privacy rights, how business directory protects privacy, business directory privacy policy details, business directory data usage, business directory privacy compliance, business directory privacy safeguards',
            ogTitle: 'Privacy Policy | How We Protect Your Data',
            ogDescription: 'Learn how Business Directory protects your data. Read our privacy policy to understand data collection, usage, and your privacy rights.',
            twitterTitle: 'Privacy Policy | How We Protect Your Data',
            twitterDescription: 'Learn how Business Directory protects your data. Read our privacy policy to understand data collection, usage, and your privacy rights.'
        },
        '/terms': {
            title: 'Terms of Service | Platform Rules & User Agreement | Business Directory',
            description: 'Review Business Directory’s terms of service, platform rules, and user agreement. Understand your rights and responsibilities.',
            keywords: 'business directory terms of service, business directory terms, business directory user agreement, business directory platform terms, business directory service terms, business directory terms and conditions, business directory user terms, business directory agreement, business directory platform rules, business directory service agreement, business directory terms of use, business directory user agreement details, business directory platform terms, business directory service conditions, business directory terms compliance',
            ogTitle: 'Terms of Service | Platform Rules & User Agreement',
            ogDescription: 'Review Business Directory’s terms of service, platform rules, and user agreement. Understand your rights and responsibilities.',
            twitterTitle: 'Terms of Service | Platform Rules & User Agreement',
            twitterDescription: 'Review Business Directory’s terms of service, platform rules, and user agreement. Understand your rights and responsibilities.'
        },
        '/cookies': {
            title: 'Cookie Policy | How We Use Cookies | Business Directory',
            description: 'Learn how Business Directory uses cookies to improve your experience. Manage your cookie preferences and privacy choices.',
            keywords: 'business directory cookie policy, business directory cookies, business directory cookie usage, business directory cookie management, business directory cookie settings, business directory cookie types, business directory cookie preferences, business directory cookie consent, business directory cookie information, business directory cookie control, how business directory uses cookies, business directory cookie management options, business directory cookie preferences settings, business directory cookie policy details, business directory cookie consent management',
            ogTitle: 'Cookie Policy | How We Use Cookies',
            ogDescription: 'Learn how Business Directory uses cookies to improve your experience. Manage your cookie preferences and privacy choices.',
            twitterTitle: 'Cookie Policy | How We Use Cookies',
            twitterDescription: 'Learn how Business Directory uses cookies to improve your experience. Manage your cookie preferences and privacy choices.'
        }
    };

    useEffect(() => {
        const currentPath = location.pathname;
        const seo = seoData[currentPath] || seoData['/'];

        // Update document title
        document.title = seo.title;

        // Update meta description
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = seo.description;

        // Update keywords
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
            metaKeywords = document.createElement('meta');
            metaKeywords.name = 'keywords';
            document.head.appendChild(metaKeywords);
        }
        metaKeywords.content = seo.keywords;

        // Update Open Graph tags
        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (!ogTitle) {
            ogTitle = document.createElement('meta');
            ogTitle.setAttribute('property', 'og:title');
            document.head.appendChild(ogTitle);
        }
        ogTitle.content = seo.ogTitle;

        let ogDescription = document.querySelector('meta[property="og:description"]');
        if (!ogDescription) {
            ogDescription = document.createElement('meta');
            ogDescription.setAttribute('property', 'og:description');
            document.head.appendChild(ogDescription);
        }
        ogDescription.content = seo.ogDescription;

        // Update Twitter tags
        let twitterTitle = document.querySelector('meta[name="twitter:title"]');
        if (!twitterTitle) {
            twitterTitle = document.createElement('meta');
            twitterTitle.setAttribute('name', 'twitter:title');
            document.head.appendChild(twitterTitle);
        }
        twitterTitle.content = seo.twitterTitle;

        let twitterDescription = document.querySelector('meta[name="twitter:description"]');
        if (!twitterDescription) {
            twitterDescription = document.createElement('meta');
            twitterDescription.setAttribute('name', 'twitter:description');
            document.head.appendChild(twitterDescription);
        }
        twitterDescription.content = seo.twitterDescription;

        // Update canonical URL
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = `https://yourdomain.com${currentPath}`;

    }, [location]);

    return null;
};

export default SEOHead; 