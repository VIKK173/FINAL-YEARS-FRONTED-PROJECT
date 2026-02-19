const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'service-hub-secret-key-2024';

// Basic middleware
app.use(cors());
app.use(express.json());

// In-memory data stores so the server always runs
// (no SQLite or Twilio dependencies that can break startup)
const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@servicehub.com',
    password: '$2a$10$YourHashedPasswordHere', // hashed 'admin123'
    role: 'admin',
    memberSince: '2024-01-01T00:00:00.000Z'
  }
];
// Helper to hash password for initial admin (only for demo purposes, usually done via script)
bcrypt.hash('admin123', 10).then(hash => users[0].password = hash);
const services = [
  {
    id: 1,
    name: 'Plumbing',
    category: 'plumbing',
    price: 449,
    description: 'Expert plumbing repairs and installations by licensed plumbers.',
    imageUrl: 'https://images.unsplash.com/photo-1603792553768-2dba5312db6c?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 2,
    name: 'Electrician',
    category: 'electrical',
    price: 399,
    description: 'Expert electrical repairs and installations by licensed electricians.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 3,
    name: 'House Cleaning',
    category: 'cleaning',
    price: 599,
    description: 'Professional deep cleaning services for your home.',
    imageUrl: 'https://images.unsplash.com/photo-1581465194664-92222c55c0a6?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 4,
    name: 'AC Service & Repair',
    category: 'ac',
    price: 299,
    description: 'Complete AC servicing, repair and installation services.',
    imageUrl: 'https://images.unsplash.com/photo-1580114818148-77ea0a9961ca?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 5,
    name: 'Interior Painting',
    category: 'painting',
    price: 999,
    description: 'Professional interior painting with premium quality paints.',
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 6,
    name: 'Carpentry Services',
    category: 'carpentry',
    price: 699,
    description: 'Custom furniture design and wood repairs.',
    imageUrl: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 7,
    name: 'Appliance Repair',
    category: 'appliance',
    price: 349,
    description: 'Professional repair of kitchen and home appliances.',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 8,
    name: 'Pest Control',
    category: 'pest',
    price: 799,
    description: 'Safe and effective pest control treatments.',
    imageUrl: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 9,
    name: 'Home Sanitization',
    category: 'sanitization',
    price: 999,
    description: 'Professional sanitization for homes and offices.',
    imageUrl: 'https://images.unsplash.com/photo-1583947581924-860bda6a26e1?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 10,
    name: 'Gardening & Landscaping',
    category: 'gardening',
    price: 549,
    description: 'Professional garden maintenance and landscaping services.',
    imageUrl: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 11,
    name: 'Beauty & Spa at Home',
    category: 'beauty',
    price: 899,
    description: 'Professional beauty and spa services at your doorstep.',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 12,
    name: 'Home Tutoring',
    category: 'tutoring',
    price: 499,
    description: 'Expert tutors for all subjects and competitive exams.',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 13,
    name: 'Packers & Movers',
    category: 'moving',
    price: 2999,
    description: 'Reliable packing and moving services for home and office.',
    imageUrl: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 14,
    name: 'Car Wash & Detailing',
    category: 'carwash',
    price: 399,
    description: 'Professional car washing and detailing at your location.',
    imageUrl: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 15,
    name: 'Laundry & Dry Cleaning',
    category: 'laundry',
    price: 199,
    description: 'Pickup and delivery laundry and dry cleaning services.',
    imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 16,
    name: 'Home Repair & Maintenance',
    category: 'repair',
    price: 449,
    description: 'General home repair and maintenance services.',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 17,
    name: 'Yoga & Fitness Trainer',
    category: 'fitness',
    price: 599,
    description: 'Personal yoga and fitness training at home.',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 18,
    name: 'Photography Services',
    category: 'photography',
    price: 1999,
    description: 'Professional photography for events and portraits.',
    imageUrl: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 19,
    name: 'CCTV Installation',
    category: 'security',
    price: 1499,
    description: 'Professional security camera setup and configuration.',
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 20,
    name: 'Smart Lock Setup',
    category: 'security',
    price: 899,
    description: 'Upgrade your home security with a digital smart lock.',
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 21,
    name: 'Kitchen Deep Cleaning',
    category: 'cleaning',
    price: 1299,
    description: 'Intense cleaning of stovetops, chimneys, and cabinets.',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15206da6389?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 22,
    name: 'Sofa Shampooing',
    category: 'cleaning',
    price: 799,
    description: 'Revitalize your sofa with deep dry and wet cleaning.',
    imageUrl: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 23,
    name: 'Home Theatre Installation',
    category: 'electronics',
    price: 2499,
    description: 'Expert setup for cinematic experience at home.',
    imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 24,
    name: 'Solar Panel Repair',
    category: 'solar',
    price: 1999,
    description: 'Fast and reliable maintenance for your solar energy system.',
    imageUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 25,
    name: 'Pet Grooming at Home',
    category: 'pets',
    price: 649,
    description: 'Professional nail trimming and bath for your pets.',
    imageUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 26,
    name: 'Mobile Phone Repair',
    category: 'electronics',
    price: 599,
    description: 'Screen replacement and general mobile repairs.',
    imageUrl: 'https://images.unsplash.com/photo-1512499617640-c74ae3a49dd5?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 27,
    name: 'Water Tank Cleaning',
    category: 'cleaning',
    price: 899,
    description: 'Hygienic cleaning and disinfection of overhead tanks.',
    imageUrl: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 28,
    name: 'Computer & Laptop Repair',
    category: 'it',
    price: 749,
    description: 'Hardware and software support for your devices.',
    imageUrl: 'https://images.unsplash.com/photo-1597872200370-493dea23930b?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 29,
    name: 'Waterproofing Service',
    category: 'construction',
    price: 4999,
    description: 'Stop leaks and dampness with high-quality waterproofing.',
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592dea58ef21?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 30,
    name: 'Disinfection Service',
    category: 'health',
    price: 1199,
    description: 'Fumigation and deep sanitization for safety.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 31,
    name: 'Chimney Repair',
    category: 'appliance',
    price: 499,
    description: 'Deep cleaning and motor repair for kitchen chimneys.',
    imageUrl: 'https://images.unsplash.com/photo-1527239441953-caffd968d952?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 32,
    name: 'Full Home Painting',
    category: 'painting',
    price: 14999,
    description: 'Complete home painting with consultation.',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 33,
    name: 'Bathroom Reconstruction',
    category: 'construction',
    price: 24999,
    description: 'Modernize your bathroom with custom tile work.',
    imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 34,
    name: 'Washing Machine Repair',
    category: 'appliance',
    price: 549,
    description: 'Quick fixing for front load and top load machines.',
    imageUrl: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
  {
    id: 35,
    name: 'Refrigerator Repair',
    category: 'appliance',
    price: 649,
    description: 'Expert technicians for gas filling and cooling issues.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
    isActive: true,
    availableAreas: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'],
  },
];

const professionals = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh@servicehub.com',
    phone: '+91 9876543210',
    category: 'plumbing',
    rating: 4.8,
    totalJobs: 156,
    isAvailable: true,
    currentLocation: 'Ranchi',
    status: 'active',
  },
  {
    id: 2,
    name: 'Amit Sharma',
    email: 'amit@servicehub.com',
    phone: '+91 9876543211',
    category: 'electrical',
    rating: 4.9,
    totalJobs: 203,
    isAvailable: true,
    currentLocation: 'Ranchi',
    status: 'active',
  },
];

const bookings = [];
const trackingLogs = [];

// JWT auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// ---------- AUTH ROUTES ----------

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: 'Name, email, and password are required' });
    }

    const existing = users.find((u) => u.email === email);
    if (existing) {
      return res
        .status(400)
        .json({ error: 'User already exists with this email' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: users.length + 1,
      name,
      email,
      phone: phone || '',
      password: hashedPassword,
      role: 'user', // Default role
      memberSince: new Date().toISOString(),
    };
    users.push(newUser);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        memberSince: newUser.memberSince,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: 'Email and password are required' });
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role || 'user' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        memberSince: user.memberSince,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- AUTH ROUTES ----------

app.post('/api/auth/social', async (req, res) => {
  try {
    const { provider, name, email, phone } = req.body;

    if (!provider || !name || !email) {
      return res
        .status(400)
        .json({ error: 'Provider, name, and email are required' });
    }

    let user = users.find((u) => u.email === email);
    if (!user) {
      user = {
        id: users.length + 1,
        name,
        email,
        phone: phone || '',
        password: 'social-login',
        memberSince: new Date().toISOString(),
      };
      users.push(user);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Social login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        memberSince: user.memberSince,
      },
    });
  } catch (error) {
    console.error('Social login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- SERVICES ----------

app.get('/api/services', (req, res) => {
  const active = services.filter((s) => s.isActive);
  res.json({ services: active });
});

// ---------- BOOKINGS & TRACKING ----------

app.post('/api/bookings', authenticateToken, (req, res) => {
  const {
    serviceName,
    price,
    date,
    timeSlot,
    urgency,
    address,
    description,
    paymentMethod,
  } = req.body;

  if (!serviceName || !date || !timeSlot || !address || !paymentMethod) {
    return res.status(400).json({ error: 'Missing booking details' });
  }

  const bookingId = 'BK' + Date.now().toString().slice(-8);
  const estimatedTime = urgency === 'normal' ? 15 : urgency === 'urgent' ? 17 : 20;

  const booking = {
    id: bookingId,
    userId: req.user.id,
    serviceName,
    price,
    date,
    timeSlot,
    urgency,
    address,
    description,
    paymentMethod,
    status: 'pending',
    trackingStatus: 'pending',
    estimatedTime,
    actualTime: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  bookings.push(booking);
  trackingLogs.push({
    id: trackingLogs.length + 1,
    bookingId,
    status: 'pending',
    notes: 'Booking created and awaiting professional assignment',
    location: '',
    timestamp: new Date().toISOString(),
  });

  res.status(201).json({
    message: 'Booking created successfully',
    bookingId,
    booking,
  });
});

app.get('/api/bookings', authenticateToken, (req, res) => {
  const userBookings = bookings.filter((b) => b.userId === req.user.id);
  res.json({ bookings: userBookings });
});

app.get('/api/bookings/:id/tracking', authenticateToken, (req, res) => {
  const bookingId = req.params.id;
  const booking = bookings.find(
    (b) => b.id === bookingId && b.userId === req.user.id
  );

  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  const logs = trackingLogs
    .filter((l) => l.bookingId === bookingId)
    .sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));

  res.json({
    booking,
    trackingLogs: logs,
    currentStatus: booking.trackingStatus,
    estimatedTime: booking.estimatedTime,
    actualTime: booking.actualTime,
  });
});

app.put('/api/bookings/:id/status', authenticateToken, (req, res) => {
  const bookingId = req.params.id;
  const { status, trackingStatus, notes, location, actualTime } = req.body;

  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  booking.status = status || booking.status;
  booking.trackingStatus = trackingStatus || booking.trackingStatus;
  booking.actualTime = actualTime || booking.actualTime;
  booking.updatedAt = new Date().toISOString();

  trackingLogs.push({
    id: trackingLogs.length + 1,
    bookingId,
    status: trackingStatus || status || 'updated',
    notes: notes || '',
    location: location || '',
    timestamp: new Date().toISOString(),
  });

  res.json({
    message: 'Booking status updated successfully',
    bookingId,
    status: booking.status,
    trackingStatus: booking.trackingStatus,
  });
});

// ---------- PROFESSIONALS ----------

app.get('/api/professionals', (req, res) => {
  res.json({ professionals });
});

app.get('/api/professionals/:category', (req, res) => {
  const category = req.params.category;
  const filtered = professionals.filter(
    (p) => p.category === category && p.isAvailable
  );
  res.json({ professionals: filtered });
});

// ---------- CONTACT ----------

app.post('/api/contact', (req, res) => {
  const { firstName, lastName, email, phone, service, message } = req.body;

  if (!firstName || !lastName || !email || !message) {
    return res
      .status(400)
      .json({ error: 'First name, last name, email, and message are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address' });
  }

  console.log('Contact form submission:', {
    firstName,
    lastName,
    email,
    phone,
    service,
    message,
  });

  res.json({
    success: true,
    message: 'Contact form submitted successfully! We will get back to you soon.',
  });
});

// ---------- HEALTH CHECK ----------

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Service Hub API is running',
    timestamp: new Date().toISOString(),
  });
});

// ---------- STATIC FRONTEND (for production builds) ----------

const buildPath = path.join(__dirname, 'build');
app.use(express.static(buildPath));

// Fallback handler for frontend routes (works with Express 5)
app.use((req, res, next) => {
  if (req.method !== 'GET') {
    return next();
  }
  try {
    return res.sendFile(path.join(buildPath, 'index.html'));
  } catch (e) {
    return res.status(404).json({ error: 'Not Found' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Service Hub Backend Server running on port ${PORT}`);
  console.log(`📊 API Health: http://localhost:${PORT}/api/health`);
});

module.exports = app;
