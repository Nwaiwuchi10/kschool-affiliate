import axios from 'axios';
import { storageService } from './storage.service';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'https://kschool-backend.vercel.app';

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

api.interceptors.request.use(
  (config) => {
    const token = storageService.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'An unexpected error occurred. Please try again.';
    if (error.response?.data) {
      const data = error.response.data;
      if (Array.isArray(data.message)) {
        message = data.message.join(', ');
      } else if (typeof data.message === 'string') {
        message = data.message;
      } else if (typeof data.error === 'string') {
        message = data.error;
      }
    } else if (error.code === 'ECONNABORTED' || error.message?.toLowerCase().includes('timeout')) {
      message = 'Request timed out. Please check your internet connection and try again.';
    } else if (error.message?.toLowerCase().includes('network error')) {
      message = 'No internet connection. Please verify your network and try again.';
    }

    const url = error.config?.url || '';
    const isAuthRoute = url.includes('/affiliates/login') || url.includes('/affiliates/register');
    if (error.response?.status === 401 && !isAuthRoute) {
      storageService.clearAuth();
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }

    return Promise.reject(new Error(message));
  },
);
