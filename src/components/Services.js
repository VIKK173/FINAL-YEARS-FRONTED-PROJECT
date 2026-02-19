import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaSpinner, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { servicesAPI } from '../services/api';
import { mockServices } from '../data/mockData';

const ServicesContainer = styled.div`
  min-height: 100vh;
  padding: 3rem 2rem;
  background: #f8f9fa;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: #6b7280;
  margin-bottom: 2rem;
`;

const SearchContainer = styled.div`
  max-width: 600px;
  margin: 0 auto 2rem;
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1.5rem 1rem 3.5rem;
  border-radius: 50px;
  border: 2px solid #e5e7eb;
  font-size: 1rem;
  transition: all 0.3s ease;
  outline: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

  &:focus {
    border-color: #ec4899;
    box-shadow: 0 4px 20px rgba(236, 72, 153, 0.15);
  }
`;

const SearchIcon = styled(FaSearch)`
  position: absolute;
  left: 1.5rem;
  color: #9ca3af;
  font-size: 1.2rem;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-4px);
  }
`;

const ServiceImage = styled.div`
  width: 100%;
  height: 200px;
  background-image: url(${props => props.imageUrl});
  background-size: cover;
  background-position: center;
  position: relative;
`;

const ServiceContent = styled.div`
  padding: 1.5rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const ServiceDescription = styled.p`
  color: #6b7280;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  min-height: 45px;
`;

const ServiceFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
`;

const ServicePrice = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a1a;
`;

const BookButton = styled.button`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  border: none;
  padding: 0.7rem 1.8rem;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(236, 72, 153, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const CategoryLink = styled.div`
  color: #ec4899;
  font-weight: 600;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: gap 0.3s ease;
  
  ${ServiceCard}:hover & {
    gap: 0.8rem;
  }
`;

// HeroHeader removed

const ResultsCount = styled.div`
  text-align: center;
  margin: 0 auto 2rem;
  color: #64748b;
  font-weight: 600;
  font-size: 1.1rem;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 1rem;
`;

const LoadingSpinner = styled(FaSpinner)`
  font-size: 3rem;
  color: #ec4899;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.p`
  font-size: 1.2rem;
  color: #6b7280;
  font-weight: 500;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 8px;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const EmptyStateIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const EmptyStateTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const EmptyStateText = styled.p`
  font-size: 1rem;
  color: #6b7280;
`;

function Services() {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await servicesAPI.getAll();

      if (response.data && response.data.services && response.data.services.length > 0) {
        setServices(response.data.services);
      } else {
        // Fallback to mock data if empty
        setServices(mockServices);
        toast.info('Using demo service data');
      }
    } catch (error) {
      console.error('Error loading services:', error);
      // Fallback to mock data on error
      setServices(mockServices);
      toast.info('Using demo service data');
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (service.description && service.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const initiateBooking = (serviceName, price) => {
    if (!isLoggedIn) {
      window.dispatchEvent(new CustomEvent('openAuthModal'));
      return;
    }

    window.dispatchEvent(new CustomEvent('openBookingModal', {
      detail: { serviceName, price }
    }));
  };

  if (loading) {
    return (
      <ServicesContainer>
        <LoadingContainer>
          <LoadingSpinner />
          <LoadingText>Loading services...</LoadingText>
        </LoadingContainer>
      </ServicesContainer>
    );
  }

  return (
    <ServicesContainer>
      <SectionHeader>
        <SectionTitle>Our Services</SectionTitle>
        <SectionSubtitle>
          Professional solutions for every home service need, delivered with excellence
        </SectionSubtitle>
        <SearchContainer>
          <SearchIcon />
          <SearchInput
            type="text"
            placeholder="Search for services (e.g. Cleaning, AC, Plumber)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchContainer>
      </SectionHeader>

      <ResultsCount>
        {searchTerm ? (
          <>Showing {filteredServices.length} results for "{searchTerm}"</>
        ) : (
          <>Explored {services.length} Premium Services</>
        )}
      </ResultsCount>

      {filteredServices.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>{searchTerm ? '🔍' : '🧹'}</EmptyStateIcon>
          <EmptyStateTitle>
            {searchTerm ? `No results for "${searchTerm}"` : 'No Services Available'}
          </EmptyStateTitle>
          <EmptyStateText>
            {searchTerm
              ? "We couldn't find any services matching your search. Please try a different keyword."
              : "We're currently updating our services. Please check back soon!"}
          </EmptyStateText>
        </EmptyState>
      ) : (
        <ServicesGrid>
          {filteredServices.map((service) => (
            <ServiceCard key={service.id}>
              <ServiceImage imageUrl={service.imageUrl || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800'} />

              <ServiceContent>
                <ServiceTitle>{service.name}</ServiceTitle>
                <ServiceDescription>
                  {service.description || 'Professional service at your doorstep'}
                </ServiceDescription>

                <ServiceFooter>
                  <ServicePrice>₹{service.price}</ServicePrice>
                  <BookButton onClick={() => initiateBooking(service.name, service.price)}>
                    Book Now
                  </BookButton>
                </ServiceFooter>
              </ServiceContent>
            </ServiceCard>
          ))}
        </ServicesGrid>
      )}
    </ServicesContainer>
  );
}

export default Services;
