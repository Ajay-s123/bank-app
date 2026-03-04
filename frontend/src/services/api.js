import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  register: (data) => api.post('/register/', data),
  login: (data) => api.post('/login/', data),
};

export const bankService = {
  getAccountDetails: () => api.get('/account/'),
  getBalance: () => api.get('/balance/'),
  deposit: (amount) => api.post('/deposit/', { amount }),
  withdraw: (amount) => api.post('/withdraw/', { amount }),
  transfer: (to_account, amount) => api.post('/transfer/', { to_account, amount }),
  getTransactions: () => api.get('/transactions/'),
};

export default api;
