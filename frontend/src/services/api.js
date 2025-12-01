import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (formData) => api.post('/auth/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  verifyOTP: (data) => api.post('/auth/verify-otp', data),
  setPassword: (data) => api.post('/auth/set-password', data),
  login: (data) => api.post('/auth/login', data),
};

export const userAPI = {
  getAgencies: () => api.get('/users/agencies'),
  getJobSeekers: () => api.get('/users/job-seekers'),
  getMyAgencies: () => api.get('/users/my-agencies'),
  getMyProfile: () => api.get('/users/my-profile'),
  updateRequestStatus: (data) => api.post('/users/update-request-status', data),
  sendRequest: (data) => api.post('/users/send-request', data),
  sendRequestToAgency: (data) => api.post('/users/send-request-to-agency', data),
};

export const chatAPI = {
  sendMessage: (data) => api.post('/chat/send', data),
  getChatHistory: (userId) => api.get(`/chat/history/${userId}`),
  getChatList: () => api.get('/chat/list'),
};

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getAllUsers: () => api.get('/admin/users'),
  getAllRequests: () => api.get('/admin/requests'),
  getAllChats: () => api.get('/admin/chats'),
  sendMessage: (data) => api.post('/admin/send-message', data),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
};

export default api;
