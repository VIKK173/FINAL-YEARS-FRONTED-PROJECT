import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  ApiResponse, 
  AuthResponse, 
  LoginFormData, 
  RegisterFormData, 
  BookingFormData, 
  ContactFormData,
  User,
  Service,
  Professional,
  Booking,
  TrackingData
} from '../types';

// API Configuration
const API_BASE_URL: string = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// Create axios instance with default config
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token: string | null = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  login: (credentials: LoginFormData): Promise<AxiosResponse<AuthResponse>> => 
    api.post('/auth/login', credentials),
  
  register: (userData: RegisterFormData): Promise<AxiosResponse<AuthResponse>> => 
    api.post('/auth/register', userData),
  
  socialLogin: (socialData: { provider: string; name: string; email: string; phone?: string }): Promise<AxiosResponse<AuthResponse>> => 
    api.post('/auth/social', socialData),
};

// Services API
export const servicesAPI = {
  getAll: (): Promise<AxiosResponse<Service[]>> => api.get('/services'),
  getById: (id: number): Promise<AxiosResponse<Service>> => api.get(`/services/${id}`),
  getByCategory: (category: string): Promise<AxiosResponse<Service[]>> => api.get(`/services?category=${category}`),
};

// Bookings API
export const bookingsAPI = {
  create: (bookingData: BookingFormData): Promise<AxiosResponse<Booking>> => api.post('/bookings', bookingData),
  getAll: (): Promise<AxiosResponse<Booking[]>> => api.get('/bookings'),
  getById: (id: string): Promise<AxiosResponse<Booking>> => api.get(`/bookings/${id}`),
  update: (id: string, data: Partial<Booking>): Promise<AxiosResponse<Booking>> => api.put(`/bookings/${id}`, data),
  cancel: (id: string): Promise<AxiosResponse<void>> => api.delete(`/bookings/${id}`),
  getTracking: (id: string): Promise<AxiosResponse<TrackingData>> => api.get(`/bookings/${id}/tracking`),
  updateTracking: (id: string, trackingData: Partial<TrackingData>): Promise<AxiosResponse<TrackingData>> => 
    api.post(`/bookings/${id}/tracking`, trackingData),
};

// Professionals API
export const professionalsAPI = {
  getAll: (): Promise<AxiosResponse<Professional[]>> => api.get('/professionals'),
  getById: (id: number): Promise<AxiosResponse<Professional>> => api.get(`/professionals/${id}`),
  getByCategory: (category: string): Promise<AxiosResponse<Professional[]>> => 
    api.get(`/professionals?category=${category}`),
  updateRating: (id: number, rating: number): Promise<AxiosResponse<Professional>> => 
    api.put(`/professionals/${id}/rating`, { rating }),
};

// Contact API
export const contactAPI = {
  submit: (contactData: ContactFormData): Promise<AxiosResponse<ApiResponse>> => 
    api.post('/contact', contactData),
};

// User API
export const userAPI = {
  getProfile: (): Promise<AxiosResponse<User>> => api.get('/user/profile'),
  updateProfile: (data: Partial<User>): Promise<AxiosResponse<User>> => api.put('/user/profile', data),
  getBookings: (): Promise<AxiosResponse<Booking[]>> => api.get('/user/bookings'),
};

// Utility function to handle API errors
export const handleApiError = (error: any): string => {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};

export default api;
