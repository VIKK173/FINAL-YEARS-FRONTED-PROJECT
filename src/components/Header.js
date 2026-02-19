import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FaUser, FaTimes, FaBars, FaCog } from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: var(--glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--text-primary);
  padding: 1rem 0;
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid rgba(0,0,0,0.05);
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 800;
  cursor: pointer;
  color: var(--primary);
  letter-spacing: -0.5px;
  
  &:hover {
    opacity: 0.9;
  }
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  box-shadow: var(--shadow-md);
`;

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 2.5rem;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 2rem;
    box-shadow: var(--shadow-lg);
    border-top: 1px solid #eee;
  }
`;

const NavLink = styled.li`
  a {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s;
    position: relative;
    font-size: 0.95rem;
    
    &:hover {
      color: var(--primary);
    }
    
    &.active {
      color: var(--primary);
      font-weight: 600;
    }

    &.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--primary);
      border-radius: 2px;
    }
  }
`;

const AuthButton = styled.button`
  background: var(--primary);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
    background: var(--primary-dark);
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    right: 2rem;
    margin-top: 2rem;
  }
`;

const UserName = styled.span`
  font-weight: 600;
  color: var(--text-primary);
`;

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  background: var(--bg-light);
  color: var(--primary);
  border: 2px solid var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    background: var(--primary);
    color: white;
  }
`;

const MobileMenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--text-primary);
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAuthStatus();

    // Listen for auth success events
    const handleAuthSuccess = () => {
      checkAuthStatus();
    };

    window.addEventListener('authSuccess', handleAuthSuccess);

    return () => {
      window.removeEventListener('authSuccess', handleAuthSuccess);
    };
  }, []);

  const checkAuthStatus = () => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const name = localStorage.getItem('userName') || '';
    const role = localStorage.getItem('userRole') || '';

    setIsLoggedIn(loggedIn);
    setUserName(name);
    setUserRole(role);
  };

  const openAuthModal = () => {
    window.dispatchEvent(new CustomEvent('openAuthModal'));
    setIsMobileMenuOpen(false);
  };

  const openProfileModal = () => {
    window.dispatchEvent(new CustomEvent('openProfileModal'));
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <HeaderContainer>
      <Nav>
        <Logo onClick={() => window.location.href = '/'}>
          <LogoIcon>⚡</LogoIcon>
          Service Hub
        </Logo>

        <MobileMenuToggle onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuToggle>

        <NavLinks isOpen={isMobileMenuOpen}>
          <NavLink>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          </NavLink>
          <NavLink>
            <Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>Services</Link>
          </NavLink>
          <NavLink>
            <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
          </NavLink>
          <NavLink>
            <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
          </NavLink>
          <NavLink>
            <Link to="/chat" className={location.pathname === '/chat' ? 'active' : ''}>Live Chat</Link>
          </NavLink>
          {userRole === 'admin' && (
            <NavLink>
              <Link to="/admin/dashboard" className={location.pathname.startsWith('/admin') ? 'active' : ''}>Admin Panel</Link>
            </NavLink>
          )}
        </NavLinks>

        {isLoggedIn ? (
          <UserMenu isOpen={isMobileMenuOpen}>
            <UserName>{userName}</UserName>
            <UserAvatar onClick={openProfileModal}>
              {userName.charAt(0).toUpperCase()}
            </UserAvatar>
          </UserMenu>
        ) : (
          <AuthButton onClick={openAuthModal}>
            Login / Sign Up
          </AuthButton>
        )}
      </Nav>
    </HeaderContainer>
  );
}

export default Header;
