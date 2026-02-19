import React, { useState, useEffect, FormEvent } from 'react';
import styled from 'styled-components';
import { FaGoogle, FaFacebook, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { authAPI } from '../services/api';
import { LoginFormData, RegisterFormData, User } from '../types';

// Types
interface AuthModalProps {
  isOpen?: boolean;
}

interface FormData {
  name?: string;
  email: string;
  phone?: string;
  password: string;
}

// Styled Components
interface ModalOverlayProps {
  isOpen: boolean;
}

const ModalOverlay = styled.div<ModalOverlayProps>`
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

const ModalContainer = styled.div`
  background: white;
  border-radius: 20px;
  max-width: 450px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
  animation: slideUp 0.4s ease;
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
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
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  transition: color 0.3s ease;
  
  &:hover {
    color: #374151;
  }
`;

const ModalBody = styled.div`
  padding: 2rem;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 2rem;
  border-bottom: 1px solid #e5e7eb;
`;

interface TabButtonProps {
  active: boolean;
}

const TabButton = styled.button<TabButtonProps>`
  flex: 1;
  padding: 1rem;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: 600;
  color: ${props => props.active ? '#667eea' : '#6b7280'};
  border-bottom: 3px solid ${props => props.active ? '#667eea' : 'transparent'};
  transition: all 0.3s ease;
  
  &:hover {
    color: #667eea;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const SubmitButton = styled.button`
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  color: #6b7280;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #e5e7eb;
  }
  
  span {
    padding: 0 1rem;
    font-size: 0.9rem;
  }
`;

const SocialButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialButton = styled.button`
  flex: 1;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  background: white;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  color: #374151;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    border-color: #667eea;
    color: #667eea;
  }
`;

// Component
const AuthModal: React.FC<AuthModalProps> = ({ isOpen: propIsOpen }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const handleOpenAuthModal = (): void => setIsOpen(true);
    const handleCloseAuthModal = (): void => setIsOpen(false);

    window.addEventListener('openAuthModal', handleOpenAuthModal);
    window.addEventListener('closeAuthModal', handleCloseAuthModal);

    return () => {
      window.removeEventListener('openAuthModal', handleOpenAuthModal);
      window.removeEventListener('closeAuthModal', handleCloseAuthModal);
    };
  }, []);

  const handleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const response = await authAPI.login({ email, password });
      const data = response.data;

      if (response.data) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('userPhone', data.user.phone || '');
        localStorage.setItem('memberSince', data.user.memberSince);

        toast.success('Login successful! Welcome back!');
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
      }
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.error || 'Login failed';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const password = formData.get('password') as string;

    try {
      const response = await authAPI.register({ name, email, phone, password });
      const data = response.data;

      if (response.data) {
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
    } catch (error: any) {
      console.error('Signup error:', error);
      const errorMessage = error.response?.data?.error || 'Registration failed';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook'): Promise<void> => {
    setIsLoading(true);

    const userData = {
      google: { name: 'Google User', email: 'user@gmail.com' },
      facebook: { name: 'Facebook User', email: 'user@facebook.com' }
    };

    const user = userData[provider];
    if (!user) return;

    try {
      const response = await authAPI.socialLogin({
        provider,
        name: user.name,
        email: user.email
      });
      const data = response.data;

      if (response.data) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('memberSince', data.user.memberSince);

        toast.success(`Login successful with ${provider}!`);
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('authSuccess'));
      }
    } catch (error: any) {
      console.error('Social login error:', error);
      const errorMessage = error.response?.data?.error || `${provider} login failed`;
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const actualIsOpen = propIsOpen !== undefined ? propIsOpen : isOpen;

  if (!actualIsOpen) return null;

  return (
    <ModalOverlay isOpen={actualIsOpen}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>Welcome to Service Hub</ModalTitle>
          <CloseButton onClick={() => setIsOpen(false)}>
            <FaTimes />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <TabContainer>
            <TabButton 
              active={activeTab === 'login'} 
              onClick={() => setActiveTab('login')}
            >
              Login
            </TabButton>
            <TabButton 
              active={activeTab === 'register'} 
              onClick={() => setActiveTab('register')}
            >
              Register
            </TabButton>
          </TabContainer>

          {activeTab === 'login' ? (
            <Form onSubmit={handleLogin}>
              <FormGroup>
                <Label>Email</Label>
                <Input 
                  type="email" 
                  name="email" 
                  placeholder="Enter your email"
                  required 
                />
              </FormGroup>

              <FormGroup>
                <Label>Password</Label>
                <Input 
                  type="password" 
                  name="password" 
                  placeholder="Enter your password"
                  required 
                />
              </FormGroup>

              <SubmitButton type="submit" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </SubmitButton>
            </Form>
          ) : (
            <Form onSubmit={handleRegister}>
              <FormGroup>
                <Label>Full Name</Label>
                <Input 
                  type="text" 
                  name="name" 
                  placeholder="Enter your full name"
                  required 
                />
              </FormGroup>

              <FormGroup>
                <Label>Email</Label>
                <Input 
                  type="email" 
                  name="email" 
                  placeholder="Enter your email"
                  required 
                />
              </FormGroup>

              <FormGroup>
                <Label>Phone (Optional)</Label>
                <Input 
                  type="tel" 
                  name="phone" 
                  placeholder="Enter your phone number"
                />
              </FormGroup>

              <FormGroup>
                <Label>Password</Label>
                <Input 
                  type="password" 
                  name="password" 
                  placeholder="Create a password"
                  required 
                />
              </FormGroup>

              <SubmitButton type="submit" disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </SubmitButton>
            </Form>
          )}

          <Divider>
            <span>Or continue with</span>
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
};

export default AuthModal;
