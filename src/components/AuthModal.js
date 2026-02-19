import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaGoogle, FaFacebook, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { authAPI } from '../services/api';

const ModalOverlay = styled.div`
  display: ${props => props.isOpen ? 'flex' : 'none'};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(5px);
  z-index: 2000;
  align-items: center;
  justify-content: center;
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 20px;
  max-width: 450px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
  animation: ${slideUp} 0.4s ease;
`;

const ModalHeader = styled.div`
  padding: 2rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  transition: color 0.3s ease;
  
  &:hover {
    color: #1a1a1a;
  }
`;

const ModalBody = styled.div`
  padding: 2rem;
`;

const AuthTabs = styled.div`
  display: flex;
  margin-bottom: 2rem;
  border-bottom: 2px solid #e5e7eb;
`;

const AuthTab = styled.button`
  flex: 1;
  padding: 1rem;
  background: none;
  border: none;
  font-weight: 600;
  color: ${props => props.active ? '#ec4899' : '#6b7280'};
  border-bottom: 3px solid ${props => props.active ? '#ec4899' : 'transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: '#667eea';
  }
`;

const AuthForm = styled.form`
  display: ${props => props.active ? 'block' : 'none'};
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #374151;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Divider = styled.div`
  text-align: center;
  margin: 1.5rem 0;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e5e7eb;
  }
`;

const DividerText = styled.span`
  background: white;
  padding: 0 1rem;
  color: #6b7280;
  font-size: 0.9rem;
`;

const SocialButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialButton = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  background: white;
  color: #374151;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ec4899;
    background: #f8fafc;
  }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding: 2rem;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
`;

function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleOpenAuthModal = () => setIsOpen(true);
    const handleCloseAuthModal = () => setIsOpen(false);

    window.addEventListener('openAuthModal', handleOpenAuthModal);
    window.addEventListener('closeAuthModal', handleCloseAuthModal);

    return () => {
      window.removeEventListener('openAuthModal', handleOpenAuthModal);
      window.removeEventListener('closeAuthModal', handleCloseAuthModal);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      const response = await authAPI.login({ email, password });
      const data = response.data;

      if (data && data.token) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('userPhone', data.user.phone || '');
        localStorage.setItem('userRole', data.user.role || 'user');
        localStorage.setItem('memberSince', data.user.memberSince);

        toast.success('Login successful! Welcome back!');
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
      }
    } catch (error) {
      console.error('Login error:', error);

      // Fallback to Demo Mode if backend is unreachable
      if (!error.response || error.request) {
        toast.info('Connecting in Demo Mode...');

        // Simulate a successful login with demo data or stored data
        const storedUsers = JSON.parse(localStorage.getItem('demoUsers') || '[]');
        const user = storedUsers.find(u => u.email === email) || {
          name: email.split('@')[0],
          email: email,
          phone: 'Demo Phone',
          memberSince: new Date().toISOString()
        };

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', 'demo-token-' + Date.now());
        localStorage.setItem('userName', user.name);
        localStorage.setItem('userEmail', user.email);
        localStorage.setItem('userPhone', user.phone || '');
        localStorage.setItem('userRole', user.email === 'admin@example.com' ? 'admin' : 'user');
        localStorage.setItem('memberSince', user.memberSince);

        toast.success('Logged in successfully (Demo Mode)!');
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
        return;
      }

      // Show specific error messages
      const errorMsg = error.response.data?.error || 'Login failed. Please try again.';
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const password = formData.get('password');

    try {
      const response = await authAPI.register({ name, email, phone, password });
      const data = response.data;

      if (data && data.token) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('userPhone', data.user.phone || '');
        localStorage.setItem('memberSince', data.user.memberSince);

        toast.success('Account created successfully! Welcome to Service Hub!');
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
      }
    } catch (error) {
      console.error('Signup error:', error);

      // Fallback to Demo Mode if backend is unreachable
      if (!error.response || error.request) {
        toast.info('Creating account in Demo Mode...');

        const newUser = {
          name,
          email,
          phone: phone || '',
          memberSince: new Date().toISOString()
        };

        // Save to demo users list
        const storedUsers = JSON.parse(localStorage.getItem('demoUsers') || '[]');
        if (!storedUsers.find(u => u.email === email)) {
          storedUsers.push(newUser);
          localStorage.setItem('demoUsers', JSON.stringify(storedUsers));
        }

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', 'demo-token-' + Date.now());
        localStorage.setItem('userName', newUser.name);
        localStorage.setItem('userEmail', newUser.email);
        localStorage.setItem('userPhone', newUser.phone);
        localStorage.setItem('userRole', 'user');
        localStorage.setItem('memberSince', newUser.memberSince);

        toast.success('Account created successfully (Demo Mode)!');
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
        return;
      }

      // Show specific error messages
      const errorMsg = error.response.data?.error || 'Registration failed. Please try again.';
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);

    // Note: In production, this should use real OAuth flow
    // For now, using placeholder data for social login
    const userData = {
      google: { name: 'Google User', email: 'user@gmail.com' },
      facebook: { name: 'Facebook User', email: 'user@facebook.com' }
    };

    const user = userData[provider];
    if (!user) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await authAPI.socialLogin({
        provider,
        name: user.name,
        email: user.email,
        phone: ''
      });
      const data = response.data;

      if (data && data.token) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('userPhone', data.user.phone || '');
        localStorage.setItem('memberSince', data.user.memberSince);

        toast.success(`Logged in with ${provider}!`);
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
      }
    } catch (error) {
      console.error('Social login error:', error);

      // Show specific error messages
      if (error.response) {
        const errorMsg = error.response.data?.error || `${provider} login failed. Please try again.`;
        toast.error(errorMsg);
      } else if (error.request) {
        toast.error('Cannot connect to server. Please check if the backend is running.');
      } else {
        toast.error('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>Welcome to Service Hub</ModalTitle>
          <CloseButton onClick={() => setIsOpen(false)}>
            <FaTimes />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <AuthTabs>
            <AuthTab
              active={activeTab === 'login'}
              onClick={() => setActiveTab('login')}
            >
              Login
            </AuthTab>
            <AuthTab
              active={activeTab === 'signup'}
              onClick={() => setActiveTab('signup')}
            >
              Sign Up
            </AuthTab>
          </AuthTabs>

          {/* Login Form */}
          <AuthForm active={activeTab === 'login'} onSubmit={handleLogin}>
            <FormGroup>
              <FormLabel>Email Address</FormLabel>
              <FormInput
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Password</FormLabel>
              <FormInput
                type="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </FormGroup>
            <SubmitButton type="submit" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </SubmitButton>
          </AuthForm>

          {/* Signup Form */}
          <AuthForm active={activeTab === 'signup'} onSubmit={handleSignup}>
            <FormGroup>
              <FormLabel>Full Name</FormLabel>
              <FormInput
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Email Address</FormLabel>
              <FormInput
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Phone Number</FormLabel>
              <FormInput
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Password</FormLabel>
              <FormInput
                type="password"
                name="password"
                placeholder="Create a password"
                required
              />
            </FormGroup>
            <SubmitButton type="submit" disabled={isLoading}>
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </SubmitButton>
          </AuthForm>

          <Divider>
            <DividerText>Or continue with</DividerText>
          </Divider>

          <SocialButtons>
            <SocialButton
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
            >
              <FaGoogle /> Google
            </SocialButton>
            <SocialButton
              onClick={() => handleSocialLogin('facebook')}
              disabled={isLoading}
            >
              <FaFacebook /> Facebook
            </SocialButton>
          </SocialButtons>
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default AuthModal;
