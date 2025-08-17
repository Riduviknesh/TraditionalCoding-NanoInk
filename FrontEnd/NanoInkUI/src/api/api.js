import axios from 'axios';

// Create Axios instance with base URL from .env
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Automatically add token if exists (for protected endpoints)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ======= AUTH =======
export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (userData) => API.post('/auth/login', userData);

// ======= INK RECOMMENDER =======
export const getInkRecommendation = (data) => API.post('/nanoink/recommender', data);

// ======= CLOSED LOOP =======
//export const runClosedLoopMock = (data) => API.post('/closedloop/mock', data);
//export const runClosedLoopGPT = (data) => API.post('/closedloop/gpt', data);

// Use Mock API instead
export const runClosedLoopGPT = (data) => API.post('/closedloop/mock', data);


export default API;
