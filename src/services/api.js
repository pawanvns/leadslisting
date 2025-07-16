import axios from 'axios';

// API base URL
const API_BASE_URL = 'https://blistbackend.aihelth.com/blistserver/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add request interceptor
api.interceptors.request.use(
    (config) => {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor for error handling
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        let errorMessage = 'An error occurred while processing your request.';
        
        if (error.response) {
            // Server responded with error
            errorMessage = error.response.data?.message || `Server error: ${error.response.status}`;
        } else if (error.request) {
            // Request made but no response
            errorMessage = 'No response received from server. Please check your connection.';
        } else {
            // Request setup error
            errorMessage = error.message;
        }
        
        throw new Error(errorMessage);
    }
);

// Auth API endpoints
export const authApi = {
    login: async (credentials) => {
        try {
            const response = await api.post('/login.php', credentials);
            return response;
        } catch (error) {
            console.error('Error during login:', error);
            throw error;
        }
    },

    register: async (userData) => {
        try {
            const response = await api.post('/register.php', userData);
            return response;
        } catch (error) {
            console.error('Error during registration:', error);
            throw error;
        }
    },

    logout: async () => {
        try {
            const response = await api.post('/logout.php');
            return response;
        } catch (error) {
            console.error('Error during logout:', error);
            throw error;
        }
    }
};

// Business API endpoints
export const businessApi = {
    fetchAll: async () => {
        try {
            const response = await api.get('/businesses.php');
            return response;
        } catch (error) {
            console.error('Error fetching businesses:', error);
            throw error;
        }
    },

    getById: async (id) => {
        try {
            const response = await api.get(`/businesses.php?id=${id}`);
            return Array.isArray(response) ? response[0] : response;
        } catch (error) {
            console.error(`Error fetching business ${id}:`, error);
            throw error;
        }
    },

    create: async (data) => {
        try {
            const response = await api.post('/businesses.php', data, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            return response;
        } catch (error) {
            console.error('Error creating business:', error);
            throw error;
        }
    },

    update: async (id, data) => {
        try {
            const response = await api.put('/businesses.php', { id, ...data }, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            return response;
        } catch (error) {
            console.error(`Error updating business ${id}:`, error);
            throw error;
        }
    },

    delete: async (id) => {
        try {
            const response = await api.delete(`/businesses.php?id=${id}`);
            return response;
        } catch (error) {
            console.error(`Error deleting business ${id}:`, error);
            throw error;
        }
    },

    uploadPhoto: (id, formData) => api.post(`/upload.php?listing_id=${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
};

// Reviews API endpoints
export const reviewsApi = {
    getByBusinessId: async (businessId) => {
        try {
            const response = await api.get(`/get_reviews.php?business_id=${businessId}`);
            return response;
        } catch (error) {
            console.error(`Error fetching reviews for business ${businessId}:`, error);
            throw error;
        }
    },

    submit: async (reviewData) => {
        try {
            const response = await api.post('/submit_review.php', reviewData);
            return response;
        } catch (error) {
            console.error('Error submitting review:', error);
            throw error;
        }
    },

    replyToReview: async (reviewId, replyText) => {
        try {
            const response = await api.post('/reply_review.php', { reviewId, replyText });
            return response;
        } catch (error) {
            console.error('Error replying to review:', error);
            throw error;
        }
    },

    reportReview: async (reviewId) => {
        try {
            const response = await api.post('/report_review.php', { reviewId });
            return response;
        } catch (error) {
            console.error('Error reporting review:', error);
            throw error;
        }
    },
};

// Contact API endpoints
export const contactApi = {
    sendEmail: async (contactData) => {
        try {
            const response = await api.post('https://blistbackend.aihelth.com/blistserver/api/send_email.php', contactData);
            return response;
        } catch (error) {
            console.error('Error sending contact email:', error);
            throw error;
        }
    },
};

// export async function saveEmails(emails) {
//   const response = await fetch('https://blistbackend.aihelth.com/blistserver/api/save_emails.php', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ emails }), 
//   });
//   return await response.json();
// }

export async function saveContactForm({ name, email, message }) {
  try {
    const response = await fetch('https://blistbackend.aihelth.com/blistserver/api/save_emails.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });
    return await response.json();
  } catch (error) {
    return { success: false, message: 'Network error' };
  }
}

export default api;
