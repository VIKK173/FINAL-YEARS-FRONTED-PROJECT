import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaUsers, FaBox, FaChartBar, FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter, FaDownload, FaCalendar, FaMoneyBillWave, FaStar, FaClock, FaCheckCircle, FaTimes, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AdminContainer = styled.div`
  min-height: 100vh;
  background: #f8fafc;
  display: flex;
`;

const AdminSidebar = styled.div`
  width: 250px;
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  padding: 2rem 0;
  position: fixed;
  height: 100vh;
  overflow-y: auto;
  z-index: 1000;
  
  @media (max-width: 768px) {
    width: 200px;
  }
`;

const SidebarHeader = styled.div`
  padding: 0 2rem 2rem;
  border-bottom: 1px solid rgba(255,255,255,0.2);
`;

const AdminTitle = styled.h2`
  font-size: 1.5rem;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SidebarNav = styled.nav`
  padding: 2rem 0;
`;

const NavItem = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  border: none;
  background: none;
  color: white;
  text-align: left;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  
  &:hover {
    background: rgba(255,255,255,0.1);
  }
  
  &.active {
    background: rgba(255,255,255,0.2);
    border-left: 4px solid white;
  }
`;

const AdminMain = styled.div`
  flex: 1;
  margin-left: 250px;
  padding: 2rem;
  
  @media (max-width: 768px) {
    margin-left: 200px;
  }
`;

const AdminHeader = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const HeaderTitle = styled.h1`
  font-size: 2rem;
  margin: 0;
  color: #1a1a1a;
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 1rem;
`;

const ActionButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &.primary {
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    }
  }
  
  &.secondary {
    background: #f3f4f6;
    color: #374151;
    
    &:hover {
      background: #e5e7eb;
    }
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  border-left: 4px solid ${props => props.color || '#ec4899'};
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StatIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  background: ${props => props.color || '#ec4899'};
  margin-bottom: 1rem;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
`;

const TabContainer = styled.div`
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  overflow: hidden;
`;

const TabHeader = styled.div`
  display: flex;
  background: #f8fafc;
  border-bottom: 1px solid #e5e7eb;
`;

const TabButton = styled.button`
  padding: 1rem 2rem;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: 600;
  color: ${props => props.active ? '#ec4899' : '#6b7280'};
  border-bottom: 3px solid ${props => props.active ? '#ec4899' : 'transparent'};
  transition: all 0.3s ease;
  
  &:hover {
    color: #ec4899;
    background: #f1f5f9;
  }
`;

const TabContent = styled.div`
  padding: 2rem;
`;

const TableContainer = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  padding: 1rem;
  text-align: left;
  background: #f8fafc;
  font-weight: 600;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
`;

const TableCell = styled.td`
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
`;

const TableRow = styled.tr`
  &:hover {
    background: #f8fafc;
  }
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => {
    switch (props.status) {
      case 'arriving': return '#ec4899';
      case 'inactive': return '#fee2e2';
      case 'pending': return '#fef3c7';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'active': return '#16a34a';
      case 'inactive': return '#dc2626';
      case 'pending': return '#d97706';
      default: return '#6b7280';
    }
  }};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButtonSmall = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &.view {
    background: #dbeafe;
    color: #1e40af;
    
    &:hover {
      background: #bfdbfe;
    }
  }
  
  &.edit {
    background: #fef3c7;
    color: #d97706;
    
    &:hover {
      background: #fed7aa;
    }
  }
  
  &.delete {
    background: #fee2e2;
    color: #dc2626;
    
    &:hover {
      background: #fecaca;
    }
  }
`;

const SearchBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 200px;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
  }
`;

const FilterButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: 2px solid #e5e7eb;
  background: white;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  color: #374151;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ec4899;
    color: #ec4899;
  }
`;

const AddButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }
`;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [providers, setProviders] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProviders: 0,
    totalServices: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeBookings: 0,
    pendingBookings: 0,
    completedBookings: 0
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load mock data for demonstration
      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1234567890', memberSince: '2024-01-15', status: 'active', bookings: 5 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+0987654321', memberSince: '2024-02-20', status: 'active', bookings: 3 },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '+1122334455', memberSince: '2024-03-10', status: 'inactive', bookings: 8 }
      ]);

      setProviders([
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh@servicehub.com', phone: '+919876543210', category: 'Plumbing', rating: 4.8, totalJobs: 156, status: 'active', earnings: 125000 },
        { id: 2, name: 'Amit Sharma', email: 'amit@servicehub.com', phone: '+919876543211', category: 'Electrician', rating: 4.9, totalJobs: 203, status: 'active', earnings: 189000 },
        { id: 3, name: 'Priya Patel', email: 'priya@servicehub.com', phone: '+919876543212', category: 'House Cleaning', rating: 4.7, totalJobs: 189, status: 'pending', earnings: 98000 }
      ]);

      setServices([
        { id: 1, name: 'Plumbing', category: 'plumbing', price: 449, description: 'Expert plumbing repairs', status: 'active', bookings: 45 },
        { id: 2, name: 'Electrician', category: 'electrical', price: 399, description: 'Licensed electricians', status: 'active', bookings: 32 },
        { id: 3, name: 'House Cleaning', category: 'cleaning', price: 599, description: 'Professional cleaning', status: 'active', bookings: 28 },
        { id: 4, name: 'Carpentry', category: 'carpentry', price: 699, description: 'Wood repairs', status: 'active', bookings: 15 },
        { id: 5, name: 'Painting', category: 'painting', price: 999, description: 'Interior painting', status: 'active', bookings: 22 },
        { id: 6, name: 'AC Repair & Installation', category: 'ac', price: 299, description: 'AC services', status: 'active', bookings: 38 },
        { id: 7, name: 'Appliance Repair', category: 'appliance', price: 349, description: 'Appliance services', status: 'active', bookings: 19 },
        { id: 8, name: 'Pest Control', category: 'pest', price: 599, description: 'Pest removal', status: 'active', bookings: 26 },
        { id: 9, name: 'Home Sanitization', category: 'sanitization', price: 799, description: 'Sanitization services', status: 'active', bookings: 31 }
      ]);

      setBookings([
        { id: 1, userId: 1, service: 'Plumbing', provider: 'Rajesh Kumar', date: '2024-03-15', status: 'completed', amount: 449 },
        { id: 2, userId: 2, service: 'Electrician', provider: 'Amit Sharma', date: '2024-03-16', status: 'pending', amount: 399 },
        { id: 3, userId: 3, service: 'House Cleaning', provider: 'Priya Patel', date: '2024-03-17', status: 'in-progress', amount: 599 }
      ]);

      setStats({
        totalUsers: 1247,
        totalProviders: 9,
        totalServices: 9,
        totalBookings: 3456,
        totalRevenue: 2847500,
        activeBookings: 234,
        pendingBookings: 45,
        completedBookings: 3177
      });
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const handleUserAction = (action, userId) => {
    toast.info(`${action} user ${userId}`);
  };

  const handleProviderAction = (action, providerId) => {
    toast.info(`${action} provider ${providerId}`);
  };

  const handleServiceAction = (action, serviceId) => {
    toast.info(`${action} service ${serviceId}`);
  };

  const handleLogout = () => {
    toast.info('Logging out...');
    setTimeout(() => {
      window.location.href = '/';
    }, 1000);
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredProviders = providers.filter(provider =>
    provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminContainer>
      <AdminSidebar>
        <SidebarHeader>
          <AdminTitle>
            <FaCog />
            Admin Panel
          </AdminTitle>
        </SidebarHeader>

        <SidebarNav>
          <NavItem
            className={activeSection === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveSection('dashboard')}
          >
            <FaChartBar />
            Dashboard
          </NavItem>
          <NavItem
            className={activeSection === 'users' ? 'active' : ''}
            onClick={() => setActiveSection('users')}
          >
            <FaUsers />
            Users
          </NavItem>
          <NavItem
            className={activeSection === 'providers' ? 'active' : ''}
            onClick={() => setActiveSection('providers')}
          >
            <FaUsers />
            Providers
          </NavItem>
          <NavItem
            className={activeSection === 'services' ? 'active' : ''}
            onClick={() => setActiveSection('services')}
          >
            <FaBox />
            Services
          </NavItem>
          <NavItem
            className={activeSection === 'bookings' ? 'active' : ''}
            onClick={() => setActiveSection('bookings')}
          >
            <FaCalendar />
            Bookings
          </NavItem>
          <NavItem
            onClick={handleLogout}
            style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.2)' }}
          >
            <FaSignOutAlt />
            Logout
          </NavItem>
        </SidebarNav>
      </AdminSidebar>

      <AdminMain>
        <AdminHeader>
          <HeaderTitle>
            {activeSection === 'dashboard' && 'Dashboard Overview'}
            {activeSection === 'users' && 'User Management'}
            {activeSection === 'providers' && 'Provider Management'}
            {activeSection === 'services' && 'Service Management'}
            {activeSection === 'bookings' && 'Booking Management'}
          </HeaderTitle>
          <HeaderActions>
            <ActionButton className="secondary">
              <FaDownload />
              Export
            </ActionButton>
            <ActionButton className="primary">
              <FaPlus />
              Add New
            </ActionButton>
          </HeaderActions>
        </AdminHeader>

        {activeSection === 'dashboard' && (
          <>
            <StatsGrid>
              <StatCard color="#ec4899">
                <StatIcon color="#ec4899">
                  <FaUsers />
                </StatIcon>
                <StatValue>{stats.totalUsers.toLocaleString()}</StatValue>
                <StatLabel>Total Users</StatLabel>
              </StatCard>

              <StatCard color="#10b981">
                <StatIcon color="#10b981">
                  <FaUsers />
                </StatIcon>
                <StatValue>{stats.totalProviders}</StatValue>
                <StatLabel>Service Providers</StatLabel>
              </StatCard>

              <StatCard color="#f59e0b">
                <StatIcon color="#f59e0b">
                  <FaBox />
                </StatIcon>
                <StatValue>{stats.totalServices}</StatValue>
                <StatLabel>Services</StatLabel>
              </StatCard>

              <StatCard color="#ef4444">
                <StatIcon color="#ef4444">
                  <FaMoneyBillWave />
                </StatIcon>
                <StatValue>₹{(stats.totalRevenue / 100000).toFixed(1)}L</StatValue>
                <StatLabel>Total Revenue</StatLabel>
              </StatCard>
            </StatsGrid>

            <StatsGrid>
              <StatCard color="#ec4899">
                <StatIcon color="#ec4899">
                  <FaCalendar />
                </StatIcon>
                <StatValue>{stats.totalBookings.toLocaleString()}</StatValue>
                <StatLabel>Total Bookings</StatLabel>
              </StatCard>

              <StatCard color="#10b981">
                <StatIcon color="#10b981">
                  <FaCheckCircle />
                </StatIcon>
                <StatValue>{stats.completedBookings.toLocaleString()}</StatValue>
                <StatLabel>Completed</StatLabel>
              </StatCard>

              <StatCard color="#f59e0b">
                <StatIcon color="#f59e0b">
                  <FaClock />
                </StatIcon>
                <StatValue>{stats.activeBookings.toLocaleString()}</StatValue>
                <StatLabel>Active</StatLabel>
              </StatCard>

              <StatCard color="#ef4444">
                <StatIcon color="#ef4444">
                  <FaClock />
                </StatIcon>
                <StatValue>{stats.pendingBookings.toLocaleString()}</StatValue>
                <StatLabel>Pending</StatLabel>
              </StatCard>
            </StatsGrid>
          </>
        )}

        {activeSection === 'users' && (
          <TabContainer>
            <TabHeader>
              <TabButton
                active={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
              >
                All Users
              </TabButton>
              <TabButton
                active={activeTab === 'active'}
                onClick={() => setActiveTab('active')}
              >
                Active
              </TabButton>
              <TabButton
                active={activeTab === 'inactive'}
                onClick={() => setActiveTab('inactive')}
              >
                Inactive
              </TabButton>
            </TabHeader>

            <TabContent>
              <SearchBar>
                <SearchInput
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FilterButton>
                  <FaFilter /> Filter
                </FilterButton>
                <AddButton>
                  <FaPlus /> Add User
                </AddButton>
              </SearchBar>

              <TableContainer>
                <Table>
                  <thead>
                    <tr>
                      <TableHeader>ID</TableHeader>
                      <TableHeader>Name</TableHeader>
                      <TableHeader>Email</TableHeader>
                      <TableHeader>Phone</TableHeader>
                      <TableHeader>Member Since</TableHeader>
                      <TableHeader>Status</TableHeader>
                      <TableHeader>Bookings</TableHeader>
                      <TableHeader>Actions</TableHeader>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(user => (
                      <TableRow key={user.id}>
                        <TableCell>{user.id}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone}</TableCell>
                        <TableCell>{user.memberSince}</TableCell>
                        <TableCell>
                          <StatusBadge status={user.status}>
                            {user.status}
                          </StatusBadge>
                        </TableCell>
                        <TableCell>{user.bookings}</TableCell>
                        <TableCell>
                          <ActionButtons>
                            <ActionButtonSmall className="view" onClick={() => handleUserAction('View', user.id)}>
                              <FaEye /> View
                            </ActionButtonSmall>
                            <ActionButtonSmall className="edit" onClick={() => handleUserAction('Edit', user.id)}>
                              <FaEdit /> Edit
                            </ActionButtonSmall>
                            <ActionButtonSmall className="delete" onClick={() => handleUserAction('Delete', user.id)}>
                              <FaTrash /> Delete
                            </ActionButtonSmall>
                          </ActionButtons>
                        </TableCell>
                      </TableRow>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            </TabContent>
          </TabContainer>
        )}

        {activeSection === 'providers' && (
          <TabContainer>
            <TabHeader>
              <TabButton
                active={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
              >
                All Providers
              </TabButton>
              <TabButton
                active={activeTab === 'active'}
                onClick={() => setActiveTab('active')}
              >
                Active
              </TabButton>
              <TabButton
                active={activeTab === 'pending'}
                onClick={() => setActiveTab('pending')}
              >
                Pending
              </TabButton>
            </TabHeader>

            <TabContent>
              <SearchBar>
                <SearchInput
                  type="text"
                  placeholder="Search providers by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FilterButton>
                  <FaFilter /> Filter
                </FilterButton>
                <AddButton>
                  <FaPlus /> Add Provider
                </AddButton>
              </SearchBar>

              <TableContainer>
                <Table>
                  <thead>
                    <tr>
                      <TableHeader>ID</TableHeader>
                      <TableHeader>Name</TableHeader>
                      <TableHeader>Email</TableHeader>
                      <TableHeader>Phone</TableHeader>
                      <TableHeader>Category</TableHeader>
                      <TableHeader>Rating</TableHeader>
                      <TableHeader>Total Jobs</TableHeader>
                      <TableHeader>Earnings</TableHeader>
                      <TableHeader>Status</TableHeader>
                      <TableHeader>Actions</TableHeader>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProviders.map(provider => (
                      <TableRow key={provider.id}>
                        <TableCell>{provider.id}</TableCell>
                        <TableCell>{provider.name}</TableCell>
                        <TableCell>{provider.email}</TableCell>
                        <TableCell>{provider.phone}</TableCell>
                        <TableCell>{provider.category}</TableCell>
                        <TableCell>
                          <FaStar style={{ color: '#f59e0b' }} /> {provider.rating}
                        </TableCell>
                        <TableCell>{provider.totalJobs}</TableCell>
                        <TableCell>₹{provider.earnings.toLocaleString()}</TableCell>
                        <TableCell>
                          <StatusBadge status={provider.status}>
                            {provider.status}
                          </StatusBadge>
                        </TableCell>
                        <TableCell>
                          <ActionButtons>
                            <ActionButtonSmall className="view" onClick={() => handleProviderAction('View', provider.id)}>
                              <FaEye /> View
                            </ActionButtonSmall>
                            <ActionButtonSmall className="edit" onClick={() => handleProviderAction('Edit', provider.id)}>
                              <FaEdit /> Edit
                            </ActionButtonSmall>
                            <ActionButtonSmall className="delete" onClick={() => handleProviderAction('Delete', provider.id)}>
                              <FaTrash /> Delete
                            </ActionButtonSmall>
                          </ActionButtons>
                        </TableCell>
                      </TableRow>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            </TabContent>
          </TabContainer>
        )}

        {activeSection === 'services' && (
          <TabContainer>
            <TabHeader>
              <TabButton
                active={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
              >
                All Services
              </TabButton>
              <TabButton
                active={activeTab === 'active'}
                onClick={() => setActiveTab('active')}
              >
                Active
              </TabButton>
              <TabButton
                active={activeTab === 'inactive'}
                onClick={() => setActiveTab('inactive')}
              >
                Inactive
              </TabButton>
            </TabHeader>

            <TabContent>
              <SearchBar>
                <SearchInput
                  type="text"
                  placeholder="Search services by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FilterButton>
                  <FaFilter /> Filter
                </FilterButton>
                <AddButton>
                  <FaPlus /> Add Service
                </AddButton>
              </SearchBar>

              <TableContainer>
                <Table>
                  <thead>
                    <tr>
                      <TableHeader>ID</TableHeader>
                      <TableHeader>Name</TableHeader>
                      <TableHeader>Category</TableHeader>
                      <TableHeader>Price</TableHeader>
                      <TableHeader>Description</TableHeader>
                      <TableHeader>Status</TableHeader>
                      <TableHeader>Bookings</TableHeader>
                      <TableHeader>Actions</TableHeader>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredServices.map(service => (
                      <TableRow key={service.id}>
                        <TableCell>{service.id}</TableCell>
                        <TableCell>{service.name}</TableCell>
                        <TableCell>{service.category}</TableCell>
                        <TableCell>₹{service.price}</TableCell>
                        <TableCell>{service.description}</TableCell>
                        <TableCell>
                          <StatusBadge status={service.status}>
                            {service.status}
                          </StatusBadge>
                        </TableCell>
                        <TableCell>{service.bookings}</TableCell>
                        <TableCell>
                          <ActionButtons>
                            <ActionButtonSmall className="view" onClick={() => handleServiceAction('View', service.id)}>
                              <FaEye /> View
                            </ActionButtonSmall>
                            <ActionButtonSmall className="edit" onClick={() => handleServiceAction('Edit', service.id)}>
                              <FaEdit /> Edit
                            </ActionButtonSmall>
                            <ActionButtonSmall className="delete" onClick={() => handleServiceAction('Delete', service.id)}>
                              <FaTrash /> Delete
                            </ActionButtonSmall>
                          </ActionButtons>
                        </TableCell>
                      </TableRow>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            </TabContent>
          </TabContainer>
        )}

        {activeSection === 'bookings' && (
          <TabContainer>
            <TabHeader>
              <TabButton
                active={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
              >
                All Bookings
              </TabButton>
              <TabButton
                active={activeTab === 'pending'}
                onClick={() => setActiveTab('pending')}
              >
                Pending
              </TabButton>
              <TabButton
                active={activeTab === 'active'}
                onClick={() => setActiveTab('active')}
              >
                Active
              </TabButton>
              <TabButton
                active={activeTab === 'completed'}
                onClick={() => setActiveTab('completed')}
              >
                Completed
              </TabButton>
            </TabHeader>

            <TabContent>
              <SearchBar>
                <SearchInput
                  type="text"
                  placeholder="Search bookings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FilterButton>
                  <FaFilter /> Filter
                </FilterButton>
                <AddButton>
                  <FaDownload /> Export
                </AddButton>
              </SearchBar>

              <TableContainer>
                <Table>
                  <thead>
                    <tr>
                      <TableHeader>ID</TableHeader>
                      <TableHeader>User ID</TableHeader>
                      <TableHeader>Service</TableHeader>
                      <TableHeader>Provider</TableHeader>
                      <TableHeader>Date</TableHeader>
                      <TableHeader>Status</TableHeader>
                      <TableHeader>Amount</TableHeader>
                      <TableHeader>Actions</TableHeader>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(booking => (
                      <TableRow key={booking.id}>
                        <TableCell>{booking.id}</TableCell>
                        <TableCell>{booking.userId}</TableCell>
                        <TableCell>{booking.service}</TableCell>
                        <TableCell>{booking.provider}</TableCell>
                        <TableCell>{booking.date}</TableCell>
                        <TableCell>
                          <StatusBadge status={booking.status}>
                            {booking.status}
                          </StatusBadge>
                        </TableCell>
                        <TableCell>₹{booking.amount}</TableCell>
                        <TableCell>
                          <ActionButtons>
                            <ActionButtonSmall className="view" onClick={() => handleUserAction('View', booking.id)}>
                              <FaEye /> View
                            </ActionButtonSmall>
                          </ActionButtons>
                        </TableCell>
                      </TableRow>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            </TabContent>
          </TabContainer>
        )}
      </AdminMain>
    </AdminContainer>
  );
};

export default AdminDashboard;
