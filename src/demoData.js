// Demo booking data for testing enhanced tracking
const demoBookings = [
  {
    id: 'SH-2024-0215-789',
    service: 'Deep Home Cleaning',
    price: 599,
    date: '2024-02-15',
    timeSlot: '11:00 AM',
    status: 'in-progress',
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
    actualTime: null
  },
  {
    id: 'SH-2024-0215-790',
    service: 'Plumbing Services',
    price: 449,
    date: '2024-02-15',
    timeSlot: '2:00 PM',
    status: 'assigned',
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
    actualTime: null
  },
  {
    id: 'SH-2024-0215-791',
    service: 'Electrical Services',
    price: 399,
    date: '2024-02-15',
    timeSlot: '4:00 PM',
    status: 'pending',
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
    actualTime: null
  }
];

// Initialize demo bookings in localStorage
if (!localStorage.getItem('userBookings')) {
  localStorage.setItem('userBookings', JSON.stringify(demoBookings));
}

// Function to open tracking modal
function openTracking(bookingId) {
  window.dispatchEvent(new CustomEvent('openTrackingModal', {
    detail: { bookingId }
  }));
}

// Export for use in components
if (typeof window !== 'undefined') {
  window.openTracking = openTracking;
  window.demoBookings = demoBookings;
}
