import { useState, useCallback } from 'react';
import { MESSAGES } from '../constants/Constants';

const useApiError = () => {
    const [error, setError] = useState(null);

    const handleError = useCallback((error) => {
        if (error.response) {
            // Handle server errors
            switch (error.response.status) {
                case 400:
                    setError(error.response.data?.message || MESSAGES.ERROR.GENERAL);
                    break;
                case 401:
                    setError(MESSAGES.ERROR.UNAUTHORIZED);
                    break;
                case 403:
                    setError(MESSAGES.ERROR.FORBIDDEN);
                    break;
                case 404:
                    setError(MESSAGES.ERROR.NOT_FOUND);
                    break;
                case 422:
                    // Handle validation errors
                    const validationErrors = error.response.data?.errors;
                    if (validationErrors) {
                        setError(Object.values(validationErrors).join(', '));
                    } else {
                        setError(MESSAGES.ERROR.GENERAL);
                    }
                    break;
                case 500:
                    setError(MESSAGES.ERROR.GENERAL);
                    break;
                default:
                    setError(error.response.data?.message || MESSAGES.ERROR.GENERAL);
            }
        } else if (error.request) {
            // Handle network errors
            setError(MESSAGES.ERROR.NETWORK_ERROR);
        } else {
            // Handle other errors
            setError(error.message || MESSAGES.ERROR.GENERAL);
        }

        // Log error for debugging
        if (process.env.NODE_ENV === 'development') {
            console.error('API Error:', error);
        }
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        error,
        setError,
        handleError,
        clearError
    };
};

export default useApiError; 