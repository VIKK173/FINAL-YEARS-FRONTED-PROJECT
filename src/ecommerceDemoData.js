// Enhanced demo data with complete e-commerce style tracking flow
import { getServiceImage } from './assets/serviceImages';

const ecommerceDemoBookings = [
  {
    id: 'SH-2024-0215-789',
    service: 'Deep Home Cleaning',
    price: 599,
    date: '2024-02-15',
    timeSlot: '11:00 AM',
    status: 'arriving',
    urgency: 'normal',
    address: '123 Main Street, Ranchi, Jharkhand 834001',
    description: 'Complete deep cleaning of 3BHK apartment',
    paymentMethod: 'card',
    professional: {
      name: 'Rajesh Kumar',
      phone: '+91 9876543210',
      rating: 4.8,
      totalJobs: 156,
      avatar: 'RK'
    },
    trackingId: 'SH-2024-0215-789',
    estimatedTime: 15,
    actualTime: null,
    image: getServiceImage('cleaning', 0),
    statusFlow: [
      {
        id: 1,
        status: 'completed',
        title: 'Order Placed',
        description: 'Your booking has been received and confirmed',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 2,
        status: 'completed',
        title: 'Payment Confirmed',
        description: 'Payment has been successfully processed',
        location: 'Payment Gateway',
        timestamp: new Date(Date.now() - 6600000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 3,
        status: 'completed',
        title: 'Processing',
        description: 'Your order is being processed and professional assigned',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(Date.now() - 5400000).toISOString(),
        estimatedTime: '10 min'
      },
      {
        id: 4,
        status: 'completed',
        title: 'Shipped',
        description: 'Professional has been dispatched and is on the way',
        location: 'Professional Location: Main Road, Ranchi',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        estimatedTime: '15 min'
      },
      {
        id: 5,
        status: 'in-progress',
        title: 'Arriving',
        description: 'Professional is arriving at your location',
        location: 'Current Location: 2.1 km away from your address',
        timestamp: new Date(Date.now() - 1200000).toISOString(),
        estimatedTime: '5 min'
      },
      {
        id: 6,
        status: 'pending',
        title: 'Service In Progress',
        description: 'Professional has arrived and started the service',
        location: 'Your Location',
        timestamp: null,
        estimatedTime: '45 min'
      },
      {
        id: 7,
        status: 'pending',
        title: 'Completed',
        description: 'Service has been completed successfully',
        location: 'Your Location',
        timestamp: null,
        estimatedTime: '0 min'
      }
    ]
  },
  {
    id: 'SH-2024-0215-790',
    service: 'Plumbing Services',
    price: 449,
    date: '2024-02-15',
    timeSlot: '2:00 PM',
    status: 'shipped',
    urgency: 'urgent',
    address: '456 Park Avenue, Ranchi, Jharkhand 834002',
    description: 'Fix kitchen sink leak and bathroom faucet',
    paymentMethod: 'upi',
    professional: {
      name: 'Amit Sharma',
      phone: '+91 9876543211',
      rating: 4.9,
      totalJobs: 203,
      avatar: 'AS'
    },
    trackingId: 'SH-2024-0215-790',
    estimatedTime: 17,
    actualTime: null,
    image: getServiceImage('plumbing', 0),
    statusFlow: [
      {
        id: 1,
        status: 'completed',
        title: 'Order Placed',
        description: 'Your booking has been received and confirmed',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(Date.now() - 5400000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 2,
        status: 'completed',
        title: 'Payment Confirmed',
        description: 'Payment has been successfully processed',
        location: 'Payment Gateway',
        timestamp: new Date(Date.now() - 4800000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 3,
        status: 'completed',
        title: 'Processing',
        description: 'Your order is being processed and professional assigned',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        estimatedTime: '10 min'
      },
      {
        id: 4,
        status: 'in-progress',
        title: 'Shipped',
        description: 'Professional has been dispatched and is on the way',
        location: 'Professional Location: Park Avenue, Ranchi',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        estimatedTime: '17 min'
      },
      {
        id: 5,
        status: 'pending',
        title: 'Arriving',
        description: 'Professional is arriving at your location',
        location: 'Current Location: 8.5 km away from your address',
        timestamp: null,
        estimatedTime: '10 min'
      },
      {
        id: 6,
        status: 'pending',
        title: 'Service In Progress',
        description: 'Professional has arrived and started the service',
        location: 'Your Location',
        timestamp: null,
        estimatedTime: '30 min'
      },
      {
        id: 7,
        status: 'pending',
        title: 'Completed',
        description: 'Service has been completed successfully',
        location: 'Your Location',
        timestamp: null,
        estimatedTime: '0 min'
      }
    ]
  },
  {
    id: 'SH-2024-0215-791',
    service: 'Electrical Services',
    price: 399,
    date: '2024-02-15',
    timeSlot: '4:00 PM',
    status: 'processing',
    urgency: 'emergency',
    address: '789 College Road, Ranchi, Jharkhand 834003',
    description: 'Install new ceiling fan and repair light switch',
    paymentMethod: 'cash',
    professional: {
      name: 'Priya Patel',
      phone: '+91 9876543212',
      rating: 4.7,
      totalJobs: 189,
      avatar: 'PP'
    },
    trackingId: 'SH-2024-0215-791',
    estimatedTime: 20,
    actualTime: null,
    image: getServiceImage('electrical', 0),
    statusFlow: [
      {
        id: 1,
        status: 'completed',
        title: 'Order Placed',
        description: 'Your booking has been received and confirmed',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 2,
        status: 'completed',
        title: 'Payment Confirmed',
        description: 'Payment will be collected after service completion',
        location: 'Payment Gateway',
        timestamp: new Date(Date.now() - 3000000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 3,
        status: 'in-progress',
        title: 'Processing',
        description: 'Your order is being processed and professional assigned',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        estimatedTime: '20 min'
      },
      {
        id: 4,
        status: 'pending',
        title: 'Shipped',
        description: 'Professional will be dispatched shortly',
        location: 'Professional Location: College Road, Ranchi',
        timestamp: null,
        estimatedTime: '15 min'
      },
      {
        id: 5,
        status: 'pending',
        title: 'Arriving',
        description: 'Professional will arrive at your location',
        location: 'Current Location: 12.3 km away from your address',
        timestamp: null,
        estimatedTime: '20 min'
      },
      {
        id: 6,
        status: 'pending',
        title: 'Service In Progress',
        description: 'Professional will arrive and start the service',
        location: 'Your Location',
        timestamp: null,
        estimatedTime: '60 min'
      },
      {
        id: 7,
        status: 'pending',
        title: 'Completed',
        description: 'Service will be completed successfully',
        location: 'Your Location',
        timestamp: null,
        estimatedTime: '0 min'
      }
    ]
  }
];

// Update localStorage with enhanced demo data
if (typeof window !== 'undefined') {
  localStorage.setItem('userBookings', JSON.stringify(ecommerceDemoBookings));
  
  // Function to open enhanced tracking modal
  window.openEcommerceTracking = (bookingId) => {
    window.dispatchEvent(new CustomEvent('openTrackingModal', {
      detail: { bookingId }
    }));
  };
  
  window.ecommerceDemoBookings = ecommerceDemoBookings;
}

export default ecommerceDemoBookings;
