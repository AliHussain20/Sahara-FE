import axios from 'axios';

const api = axios.create({
    // Aligned to match the exact network IP address your application is using
    baseURL: 'http://192.168.0.120:8000/api', 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Automatically attach the Bearer token to every request if it exists
api.interceptors.request.use((config) => {
    // Check 'admin_token' first, fall back to 'token' just in case
    const token = localStorage.getItem('admin_token') || localStorage.getItem('token');
    
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;