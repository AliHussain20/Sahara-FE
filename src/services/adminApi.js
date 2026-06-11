import axios from 'axios';

const adminApi = axios.create({
    // Points directly to your Laravel API backend
    baseURL: 'http://192.168.0.120:8000/api', 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Dynamic Request Interceptor
adminApi.interceptors.request.use(
    (config) => {
        // Matches the exact key name from your Local Storage!
        const token = localStorage.getItem('admin_token'); 
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default adminApi;