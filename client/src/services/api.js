import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL?.trim();
const API_BASE_URL = rawApiUrl
  ? (() => {
      const cleaned = rawApiUrl.replace(/\/+$/, '');
      return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
    })()
  : '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('secretgift_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      const isAuthEndpoint = error.config?.url?.includes('/auth/login') || error.config?.url?.includes('/auth/register');
      if (!isAuthEndpoint) {
        localStorage.removeItem('secretgift_token');
        localStorage.removeItem('secretgift_user');
        if (currentPath !== '/login' && currentPath !== '/register' && currentPath !== '/') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  logout: () => api.post('/auth/logout'),
};

export const groupAPI = {
  getAll: () => api.get('/groups'),
  getById: (id) => api.get(`/groups/${id}`),
  create: (data) => api.post('/groups', data),
  join: (inviteCode) => api.post('/groups/join', { inviteCode }),
  update: (id, data) => api.put(`/groups/${id}`, data),
  delete: (id) => api.delete(`/groups/${id}`),
  leave: (id) => api.post(`/groups/${id}/leave`),
  startExchange: (groupId) => api.post(`/assignments/${groupId}/assign`),
};

export const assignmentAPI = {
  getMine: (groupId) => api.get(`/assignments/${groupId}/me`),
  getReveal: (groupId) => api.get(`/assignments/${groupId}/reveal`),
};

export const wishlistAPI = {
  getMine: () => api.get('/wishlists/mine'),
  create: (data) => api.post('/wishlists', data),
  update: (id, data) => api.put(`/wishlists/${id}`, data),
  delete: (id) => api.delete(`/wishlists/${id}`),
  getRecipientWishlist: (groupId) => api.get(`/wishlists/recipient/${groupId}`),
};

export default api;
