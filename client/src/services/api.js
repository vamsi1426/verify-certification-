import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    loginWallet: (walletAddress) => api.post('/auth/login-wallet', { walletAddress }),
    getCurrentUser: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/me', data),
    deleteAccount: () => api.delete('/auth/me'),
    forgotPassword: (email, newPassword) => api.post('/auth/forgot-password', { email, newPassword })
};

// Student API
export const studentAPI = {
    create: (data) => api.post('/students', data),
    getAll: (params) => api.get('/students', { params }),
    getById: (id) => api.get(`/students/${id}`),
    update: (id, data) => api.put(`/students/${id}`, data),
    delete: (id) => api.delete(`/students/${id}`)
};

// Certificate API
export const certificateAPI = {
    issue: (formData) => api.post('/certificates', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    getAll: (params) => api.get('/certificates', { params }),
    getByStudent: (studentId) => api.get(`/certificates/student/${studentId}`),
    verify: (certificateId) => api.get(`/certificates/verify/${certificateId}`),
    verifyFile: (formData) => api.post('/certificates/verify-file', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    revoke: (id, reason) => api.post(`/certificates/revoke/${id}`, { reason }),
    delete: (id) => api.delete(`/certificates/${id}`)
};

export default api;
