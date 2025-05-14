// src/constants.js

// Root URL - Set only the active one
export const ROOT_URL = 'https://blistbackend.aihelth.com/blistserver';
// export const ROOT_URL = 'http://15.206.160.97';
// export const ROOT_URL = 'http://localhost:8000';

// Base API path
export const API_PATH = `${ROOT_URL}/api`;

// API Endpoints
export const GET_BUSINESSES_API = `${API_PATH}/businesses.php`;
export const ADD_BUSINESS_API = `${API_PATH}/addBusiness.php`; // Handles both add & edit based on condition
//export const GET_SINGLE_BUSINESS_API = `${API_PATH}/getBusiness.php`;
export const GET_SINGLE_BUSINESS_API = 'https://blistbackend.aihelth.com/blistserver/api/getBusiness.php';


// Common messages
export const SUCCESSFULLY_DELETED = "Deleted successfully";
export const ERROR = "Error";
export const SUCCESS = "Success";
export const LOADING = "Loading...";
