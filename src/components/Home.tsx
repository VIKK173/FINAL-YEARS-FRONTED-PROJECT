import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaTools, FaClock, FaShieldAlt, FaStar, FaArrowRight, FaCheck, FaUsers, FaAward } from 'react-icons/fa';

// Types
interface HeroSectionProps {
  children: React.ReactNode;
}

interface StatCardProps {
  children: React.ReactNode;
}

interface FeatureCardProps {
  children: React.ReactNode;
}

// Styled Components
const HomeContainer = styled.div`
  min-height: 100vh;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="%23ffffff" fill-opacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') no-repeat bottom;
    background-size: cover;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CTAButton = styled.button`
  background: white;
  color: #667eea;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  }
`;

const FeaturesSection = styled.section`
  padding: 4rem 2rem;
  background: #f8fafc;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin: 0 auto 1rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const FeatureDescription = styled.p`
  color: #6b7280;
  line-height: 1.6;
`;

const StatsSection = styled.section`
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
`;

const StatCard = styled.div`
  padding: 2rem;
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1.1rem;
  opacity: 0.9;
`;

const CTASection = styled.section`
  padding: 4rem 2rem;
  background: #f8fafc;
  text-align: center;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const CTASubtitle = styled.p`
  font-size: 1.1rem;
  color: #6b7280;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

// Component
const Home: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('authToken');
    setIsLoggedIn(!!token);
  }, []);

  const scrollToServices = (): void => {
    if (isLoggedIn) {
      window.location.href = '/services';
    } else {
      window.dispatchEvent(new CustomEvent('openAuthModal'));
    }
  };

  const testBooking = (): void => {
    // Simulate opening booking modal
    window.dispatchEvent(new CustomEvent('openBookingModal'));
  };

  const testTracking = (): void => {
    // Simulate opening tracking modal directly
    window.dispatchEvent(new CustomEvent('openTrackingModal', {
      detail: { bookingId: 'BK' + Date.now().toString().slice(-8) }
    }));
  };

  const viewBookings = (): void => {
    if (isLoggedIn) {
      window.dispatchEvent(new CustomEvent('openProfileModal'));
    } else {
      window.dispatchEvent(new CustomEvent('openAuthModal'));
    }
  };

  const contactSupport = (): void => {
    window.location.href = '/contact';
  };

  return (
    <HomeContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>Professional Home Services<br />at Your Doorstep</HeroTitle>
          <HeroSubtitle>Book trusted professionals for all your home service needs in minutes</HeroSubtitle>
          <CTAButton onClick={scrollToServices}>
            Get Started <FaArrowRight />
          </CTAButton>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              onClick={testBooking}
              style={{
                background: '#10b981',
                color: 'white',
                border: 'none',
                padding: '0.8rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              📅 Test Booking
            </button>
            <button 
              onClick={testTracking}
              style={{
                background: '#f59e0b',
                color: 'white',
                border: 'none',
                padding: '0.8rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              📍 Test Tracking
            </button>
          </div>
        </HeroContent>
      </HeroSection>

      {/* Features Section */}
      <FeaturesSection>
        <SectionHeader>
          <SectionTitle>Why Choose Service Hub?</SectionTitle>
          <SectionSubtitle>We provide reliable, professional, and affordable home services</SectionSubtitle>
        </SectionHeader>
        
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon>
              <FaTools />
            </FeatureIcon>
            <FeatureTitle>Expert Professionals</FeatureTitle>
            <FeatureDescription>All our service providers are verified, trained, and experienced professionals with background checks.</FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>
              <FaClock />
            </FeatureIcon>
            <FeatureTitle>Quick Service</FeatureTitle>
            <FeatureDescription>Book services instantly and get professionals at your doorstep within the promised time frame.</FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>
              <FaShieldAlt />
            </FeatureIcon>
            <FeatureTitle>Safe & Secure</FeatureTitle>
            <FeatureDescription>Your safety is our priority. We provide insurance coverage and secure payment options.</FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>
              <FaStar />
            </FeatureIcon>
            <FeatureTitle>Quality Assured</FeatureTitle>
            <FeatureDescription>We maintain high quality standards and ensure customer satisfaction with every service.</FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>
              <FaUsers />
            </FeatureIcon>
            <FeatureTitle>24/7 Support</FeatureTitle>
            <FeatureDescription>Our customer support team is available round the clock to assist you with any queries.</FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>
              <FaAward />
            </FeatureIcon>
            <FeatureTitle>Best Prices</FeatureTitle>
            <FeatureDescription>Get competitive pricing with no hidden charges. We offer transparent and affordable rates.</FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>

      {/* Stats Section */}
      <StatsSection>
        <StatsGrid>
          <StatCard>
            <StatNumber>10,000+</StatNumber>
            <StatLabel>Happy Customers</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatNumber>500+</StatNumber>
            <StatLabel>Service Professionals</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatNumber>50,000+</StatNumber>
            <StatLabel>Services Completed</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatNumber>4.8</StatNumber>
            <StatLabel>Average Rating</StatLabel>
          </StatCard>
        </StatsGrid>
      </StatsSection>

      {/* CTA Section */}
      <CTASection>
        <CTATitle>Ready to Get Started?</CTATitle>
        <CTASubtitle>Join thousands of satisfied customers who trust Service Hub for their home service needs</CTASubtitle>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <CTAButton onClick={scrollToServices}>
            Book Now <FaArrowRight />
          </CTAButton>
          <CTAButton onClick={viewBookings} style={{ background: 'transparent', border: '2px solid #667eea', color: '#667eea' }}>
            My Bookings
          </CTAButton>
          <CTAButton onClick={contactSupport} style={{ background: 'transparent', border: '2px solid #667eea', color: '#667eea' }}>
            Contact Support
          </CTAButton>
        </div>
      </CTASection>
    </HomeContainer>
  );
};

export default Home;
