import axios from 'axios';

const API_URL = process.env.REACT_APP_API_BASE_URL || 'https://blistbackend.aihelth.com/blistserver/api/businesses.php';

export const fetchBusinesses = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createBusiness = async (businessData) => {
    const response = await axios.post(API_URL, businessData);
    return response.data;
};
