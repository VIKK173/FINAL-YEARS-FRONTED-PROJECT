import React, { useState } from 'react';
import styled from 'styled-components';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { FaChartBar, FaUsers, FaBox, FaCalendar, FaSignOutAlt, FaCog } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AdminContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f0f2f5;
  font-family: 'Inter', sans-serif;
`;

const Sidebar = styled.div`
  width: 280px;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 4px 0 10px rgba(0,0,0,0.1);
  
  @media (max-width: 768px) {
    transform: translateX(${props => props.isOpen ? '0' : '-100%'});
  }
`;

const SidebarHeader = styled.div`
  padding: 2.5rem 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.5rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.5px;
  
  svg {
    font-size: 2rem;
    color: #3b82f6;
    filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.5));
  }
`;

const NavSection = styled.div`
  flex: 1;
  padding: 1rem 0;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
  }
`;

const NavItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.875rem 2rem;
  color: #94a3b8;
  text-decoration: none;
  transition: all 0.3s ease;
  font-weight: 500;
  margin: 0.25rem 1rem;
  border-radius: 12px;

  svg {
    font-size: 1.25rem;
  }

  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(5px);
  }

  &.active {
    color: #fff;
    background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    
    svg {
      color: #fff;
    }
  }
`;

const LogoutButton = styled.button`
  margin: 1rem;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.1);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  width: calc(100% - 2rem);

  &:hover {
    background: #ef4444;
    color: white;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
  }
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 280px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const TopBar = styled.header`
  height: 70px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 900;
`;

const Breadcrumb = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  span {
    color: #1e293b;
    font-weight: 600;
    text-transform: capitalize;
  }
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AdminAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #3b82f6;
  border: 2px solid #e2e8f0;
`;

const PageWrapper = styled.div`
  padding: 2.5rem;
  flex: 1;
`;

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const userName = localStorage.getItem('userName') || 'Admin';

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('isLoggedIn');
    toast.info('Logged out successfully');
    navigate('/');
  };

  const menuItems = [
    { path: '/admin/dashboard', icon: <FaChartBar />, label: 'Dashboard' },
    { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
    { path: '/admin/providers', icon: <FaUsers />, label: 'Providers' },
    { path: '/admin/services', icon: <FaBox />, label: 'Services' },
    { path: '/admin/bookings', icon: <FaCalendar />, label: 'Bookings' },
  ];

  const currentPath = location.pathname.split('/').pop();

  return (
    <AdminContainer>
      <Sidebar isOpen={isSidebarOpen}>
        <SidebarHeader>
          <FaCog /> ServiceHub
        </SidebarHeader>
        <NavSection>
          {menuItems.map((item) => (
            <NavItem
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              {item.icon}
              {item.label}
            </NavItem>
          ))}
        </NavSection>
        <LogoutButton onClick={handleLogout}>
          <FaSignOutAlt /> Log Out
        </LogoutButton>
      </Sidebar>

      <MainContent>
        <TopBar>
          <Breadcrumb>
            Admin / <span>{currentPath}</span>
          </Breadcrumb>
          <UserProfile>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 600, color: '#1e293b' }}>{userName}</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>System Administrator</div>
            </div>
            <AdminAvatar>{userName.charAt(0)}</AdminAvatar>
          </UserProfile>
        </TopBar>
        <PageWrapper>
          <Outlet />
        </PageWrapper>
      </MainContent>
    </AdminContainer>
  );
};

export default AdminLayout;
