import { getServiceImage, serviceImages } from '../assets/serviceImages';

export const mockStats = {
    totalUsers: 1250,
    totalProviders: 45,
    totalServices: 12,
    totalBookings: 342,
    totalRevenue: 450000,
    activeBookings: 12,
    pendingBookings: 5,
    completedBookings: 325
};

export const mockServices = [
    {
        id: 1,
        name: 'Deep Home Cleaning',
        category: 'cleaning',
        price: 599,
        description: 'Complete deep cleaning of your home using professional grade equipment and eco-friendly products.',
        imageUrl: serviceImages.cleaning.main,
        isActive: true,
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: 'Plumbing Repair',
        category: 'plumbing',
        price: 449,
        description: 'Expert plumbing solutions for leaks, blocks, and installations.',
        imageUrl: serviceImages.plumbing.main,
        isActive: true,
        rating: 4.9,
        reviews: 89
    },
    {
        id: 3,
        name: 'Electrical Services',
        category: 'electrical',
        price: 399,
        description: 'Professional electrical maintenance, repair, and installation services.',
        imageUrl: serviceImages.electrical.main,
        isActive: true,
        rating: 4.7,
        reviews: 156
    },
    {
        id: 4,
        name: 'Home Painting',
        category: 'painting',
        price: 799,
        description: 'Premium home painting services with color consultation.',
        imageUrl: serviceImages.painting.main,
        isActive: true,
        rating: 4.6,
        reviews: 203
    },
    {
        id: 5,
        name: 'AC Installation',
        category: 'ac',
        price: 1299,
        description: 'Professional AC installation, servicing, and repair.',
        imageUrl: serviceImages.ac.main,
        isActive: true,
        rating: 4.8,
        reviews: 67
    },
    {
        id: 6,
        name: 'Furniture Assembly',
        category: 'carpentry',
        price: 349,
        description: 'Expert assembly and repair of all types of furniture.',
        imageUrl: serviceImages.carpentry.main,
        isActive: true,
        rating: 4.5,
        reviews: 94
    },
    {
        id: 7,
        name: 'Appliance Repair',
        category: 'appliance',
        price: 349,
        description: 'Diagnosis and repair of home appliances like washing machines and refrigerators.',
        imageUrl: serviceImages.appliance.main,
        isActive: true,
        rating: 4.7,
        reviews: 132
    },
    {
        id: 8,
        name: 'Pest Control',
        category: 'pest',
        price: 799,
        description: 'Safe and effective pest control treatments for your home.',
        imageUrl: serviceImages.pest.main,
        isActive: true,
        rating: 4.6,
        reviews: 88
    },
    {
        id: 9,
        name: 'Home Sanitization',
        category: 'sanitization',
        price: 999,
        description: 'Comprehensive home sanitization to keep your family safe.',
        imageUrl: serviceImages.sanitization.main,
        isActive: true,
        rating: 4.8,
        reviews: 64
    }
];

export const mockProviders = [
    {
        id: 1,
        name: 'Rajesh Kumar',
        category: 'Cleaning',
        rating: 4.8,
        totalJobs: 156,
        status: 'active',
        phone: '+91 9876543210',
        email: 'rajesh.k@example.com'
    },
    {
        id: 2,
        name: 'Amit Sharma',
        category: 'Plumbing',
        rating: 4.9,
        totalJobs: 203,
        status: 'active',
        phone: '+91 9876543211',
        email: 'amit.s@example.com'
    },
    {
        id: 3,
        name: 'Priya Patel',
        category: 'Electrical',
        rating: 4.7,
        totalJobs: 189,
        status: 'active',
        phone: '+91 9876543212',
        email: 'priya.p@example.com'
    },
    {
        id: 4,
        name: 'Sunil Singh',
        category: 'Painting',
        rating: 4.6,
        totalJobs: 142,
        status: 'pending',
        phone: '+91 9876543213',
        email: 'sunil.s@example.com'
    },
    {
        id: 5,
        name: 'Anita Desai',
        category: 'AC Services',
        rating: 4.8,
        totalJobs: 98,
        status: 'active',
        phone: '+91 9876543214',
        email: 'anita.d@example.com'
    }
];
