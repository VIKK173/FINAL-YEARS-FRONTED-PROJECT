// User Types
export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  memberSince: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
}

// Service Types
export interface Service {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  isActive: boolean;
}

export interface ServiceCategory {
  name: string;
  icon: string;
  description: string;
}

// Professional Types
export interface Professional {
  id: number;
  name: string;
  email: string;
  phone: string;
  category: string;
  rating: number;
  totalJobs: number;
  currentLocation: string;
  avatar?: string;
}

// Booking Types
export interface Booking {
  id: string;
  userId: number;
  serviceId: number;
  serviceName: string;
  price: number;
  date: string;
  timeSlot: string;
  urgency: 'normal' | 'urgent';
  address: string;
  description?: string;
  paymentMethod: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  professionalId?: number;
  professional?: Professional;
  createdAt: string;
  updatedAt: string;
}

// Tracking Types
export interface TrackingStatus {
  id: number;
  status: 'pending' | 'completed' | 'in-progress';
  title: string;
  description: string;
  location: string;
  timestamp: string | null;
  estimatedTime: string;
  icon?: React.ReactNode;
}

export interface TrackingData {
  bookingId: string;
  service: string;
  status: string;
  estimatedTime: number;
  actualTime: number | null;
  professional: Professional;
  statusFlow: TrackingStatus[];
  timeline: TrackingStatus[];
  currentLocation: {
    lat: number;
    lng: number;
    address: string;
    distance: string;
    eta: string;
  };
}

// API Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

export interface BookingFormData {
  serviceId: number;
  date: string;
  timeSlot: string;
  urgency: 'normal' | 'urgent';
  address: string;
  description?: string;
  paymentMethod: string;
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

// Modal Types
export interface ModalState {
  isOpen: boolean;
  data?: any;
}

// Component Props Types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  data?: any;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

// Utility Types
export type StatusType = 'pending' | 'active' | 'inactive' | 'completed' | 'cancelled';
export type PriorityType = 'low' | 'medium' | 'high';
export type PaymentMethod = 'cash' | 'card' | 'upi' | 'netbanking';

// Event Types
export interface CustomEventData {
  [key: string]: any;
}

declare global {
  interface Window {
    dispatchEvent: (event: CustomEvent) => void;
  }
}
