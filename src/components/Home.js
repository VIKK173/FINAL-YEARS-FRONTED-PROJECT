import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaSearch, FaMapMarkerAlt, FaUsers, FaBriefcase, FaStar, FaArrowRight, FaCheckCircle, FaAward } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { servicesAPI } from '../services/api';
import { mockServices } from '../data/mockData';

const HomeContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
`;

// Hero Section
const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.05) 0%, rgba(244, 63, 94, 0.05) 100%);
  padding: 4rem 2rem 6rem;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem 3rem;
  }
`;

const HeroContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const HeroLeft = styled.div`
  color: #1a1a1a;
`;

const HeroTitle = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
  color: #1a1a1a;
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
    line-height: 1.2;
    margin-bottom: 0.4rem;
  }
`;

const HeroHighlight = styled.span`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1rem;
  margin-bottom: 2rem;
  color: #6b7280;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    margin-bottom: 1.2rem;
  }
`;

const SearchBox = styled.div`
  background: white;
  border-radius: 12px;
  padding: 0.6rem;
  display: flex;
  gap: 0.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 0.5rem;
  border: 1px solid #e5e7eb;
  position: relative;
  z-index: 10;
  
  @media (max-width: 768px) {
    padding: 0.3rem;
    gap: 0.2rem;
    border-radius: 8px;
  }
  
  &:focus-within {
    border-color: #ec4899;
    box-shadow: 0 10px 40px rgba(236, 72, 153, 0.15);
  }
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  padding: 0.8rem 1rem;
  font-size: 0.95rem;
  outline: none;
  
  &::placeholder {
    color: #9ca3af;
  }

  @media (max-width: 768px) {
    padding: 0.4rem 0.3rem;
    font-size: 0.75rem;
  }
`;

const LocationInput = styled.input`
  border: none;
  border-left: 2px solid #e5e7eb;
  padding: 0.8rem 1rem;
  font-size: 0.95rem;
  outline: none;
  width: 200px;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  @media (max-width: 768px) {
    width: 75px;
    padding: 0.4rem 0.3rem;
    font-size: 0.75rem;
  }
`;

const SearchResults = styled.div`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.15);
  border: 1px solid #e5e7eb;
  max-height: 400px;
  overflow-y: auto;
  z-index: 100;
  padding: 0.5rem;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const ResultItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(236, 72, 153, 0.05);
    transform: translateX(5px);
  }
`;

const ResultIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #ec4899;
  flex-shrink: 0;
`;

const ResultInfo = styled.div`
  flex: 1;
`;

const ResultName = styled.div`
  font-weight: 600;
  color: #1a1a1a;
  font-size: 0.95rem;
`;

const ResultCategory = styled.div`
  font-size: 0.8rem;
  color: #64748b;
  text-transform: capitalize;
`;

const ResultPrice = styled.div`
  font-weight: 700;
  color: #ec4899;
  font-size: 0.9rem;
`;

const SearchButton = styled.button`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  border: none;
  padding: 0.8rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    padding: 0.5rem 0.8rem;
    font-size: 0.75rem;
    white-space: nowrap;
    border-radius: 6px;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(236, 72, 153, 0.4);
  }
`;

const PopularSearches = styled.div`
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
    gap: 0.5rem;
  }
`;

const PopularLabel = styled.span`
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 500;
`;

const PopularTag = styled.button`
  background: white;
  color: #4b5563;
  border: 1px solid #e5e7eb;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ec4899;
    color: #ec4899;
    background: rgba(236, 72, 153, 0.05);
  }
`;

const HeroStats = styled.div`
  display: flex;
  gap: 2.5rem;
  
  @media (max-width: 768px) {
    gap: 1rem;
    justify-content: space-between;
  }
`;

const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const StatIcon = styled.div`
  width: 50px;
  height: 50px;
  background: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #ec4899;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    width: 35px;
    height: 35px;
    font-size: 1.1rem;
    border-radius: 8px;
  }
`;

const StatContent = styled.div``;

const StatNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const StatLabel = styled.div`
  font-size: 0.85rem;
  color: #6b7280;

  @media (max-width: 768px) {
    font-size: 0.75rem;
  }
`;

const HeroRight = styled.div`
  position: relative;
  
  @media (max-width: 968px) {
    display: none;
  }
`;

const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
`;

const HeroImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url(${props => props.imageUrl}) center/cover;
  opacity: ${props => (props.active ? 1 : 0)};
  transition: opacity 1s ease-in-out;
  border-radius: 16px;
`;

const RatingBadge = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  text-align: center;
`;

const RatingStars = styled.div`
  color: #fbbf24;
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
`;

const RatingText = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
`;

const RatingSubtext = styled.div`
  font-size: 0.85rem;
  color: #6b7280;
`;

const ServiceBadge = styled.div`
  position: absolute;
  top: 20px;
  left: -20px;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

// Categories Section
const CategoriesSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
  background: white;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const SectionTitleHighlight = styled.span`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SectionSubtitle = styled.p`
  font-size: 1rem;
  color: #6b7280;
  max-width: 700px;
  margin: 0 auto;
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const CategoryCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #e5e7eb;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    border-color: #ec4899;
  }
`;

const CategoryIcon = styled.div`
  font-size: 3.5rem;
  margin-bottom: 1rem;
`;

const CategoryName = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const CategoryDescription = styled.p`
  font-size: 0.9rem;
  color: #6b7280;
  margin-bottom: 1rem;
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
  
  ${CategoryCard}:hover & {
    gap: 0.8rem;
  }
`;

// Why Choose Us Section
const WhyChooseSection = styled.section`
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.03) 0%, rgba(139, 92, 246, 0.03) 100%);
  padding: 4rem 2rem;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }
`;

const WhyChooseContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2.5rem;
`;

const FeatureCard = styled.div`
  text-align: center;
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 2rem;
  color: white;
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);
`;

const FeatureTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.8rem;
`;

const FeatureDescription = styled.p`
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
`;

const heroImages = [
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800', // Cleaning
  'https://images.unsplash.com/photo-1504148417531-13728fc3a287?w=800', // Plumbing
  'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800', // Electrical
  'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800', // Painting
  'https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?w=800', // AC Repair
];

const categories = [
  { id: 'cleaning', name: 'Cleaning Services', icon: '🧹', description: 'Professional home & office cleaning' },
  { id: 'plumbing', name: 'Plumbing', icon: '🔧', description: 'Expert plumbing solutions 24/7' },
  { id: 'electrical', name: 'Electrical Work', icon: '💡', description: 'Licensed electricians at your service' },
  { id: 'painting', name: 'Painting', icon: '🎨', description: 'Interior & exterior painting experts' },
  { id: 'carpentry', name: 'Carpentry', icon: '🪚', description: 'Custom furniture & wood repairs' },
  { id: 'ac', name: 'AC Services', icon: '❄️', description: 'AC installation & maintenance' },
  { id: 'appliance', name: 'Appliance Repair', icon: '🔌', description: 'Fridge, washer, RO & more' },
  { id: 'pest', name: 'Pest Control', icon: '🐜', description: 'Termite, cockroach & rodent control' },
];

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [allServices, setAllServices] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await servicesAPI.getAll();
      if (response.data && response.data.services && response.data.services.length > 0) {
        setAllServices(response.data.services);
      } else {
        setAllServices(mockServices);
      }
    } catch (error) {
      console.error('Error fetching services for home search:', error);
      setAllServices(mockServices);
    }
  };

  useEffect(() => {
    if (searchQuery.trim().length > 1 || location.trim().length > 1) {
      const filtered = allServices.filter(service => {
        const matchesQuery = searchQuery.trim().length > 1 ? (
          service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          service.category.toLowerCase().includes(searchQuery.toLowerCase())
        ) : true;

        const matchesLocation = location.trim().length > 1 ? (
          service.availableAreas && service.availableAreas.some(area =>
            area.toLowerCase().includes(location.toLowerCase())
          )
        ) : true;

        return matchesQuery && matchesLocation;
      });
      setFilteredResults(filtered.slice(0, 6));
      setShowResults(true);
    } else {
      setFilteredResults([]);
      setShowResults(false);
    }
  }, [searchQuery, location, allServices]);

  const handleSearch = () => {
    navigate('/services');
  };

  const handleResultClick = (service) => {
    setSearchQuery(service.name);
    setShowResults(false);
    navigate('/services');
  };

  const handleCategoryClick = (categoryId) => {
    navigate('/services');
  };

  const handlePopularSearch = (query) => {
    setSearchQuery(query);
    navigate('/services');
  };

  return (
    <HomeContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroLeft>
            <HeroTitle>
              Connect with Nearby Top-rated Professional <HeroHighlight>Carpenters</HeroHighlight>
            </HeroTitle>
            <HeroSubtitle>
              We can connect you to the right Service, first time and every time.
            </HeroSubtitle>

            <SearchBox>
              <FaSearch style={{ margin: 'auto 0 auto 0.4rem', color: '#9ca3af', fontSize: '0.8rem' }} />
              <SearchInput
                type="text"
                placeholder="Search For Service"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
                onFocus={() => searchQuery.length > 1 && setShowResults(true)}
              />
              <FaMapMarkerAlt style={{ margin: 'auto 0', color: '#9ca3af', fontSize: '0.8rem' }} />
              <LocationInput
                type="text"
                placeholder="Enter Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <SearchButton onClick={handleSearch}>Get a Quote</SearchButton>

              {showResults && filteredResults.length > 0 && (
                <SearchResults>
                  {filteredResults.map(result => (
                    <ResultItem key={result.id} onClick={() => handleResultClick(result)}>
                      <ResultIcon>
                        {result.name.includes('Cleaning') ? '🧹' :
                          result.name.includes('AC') ? '❄️' :
                            result.name.includes('Plumb') ? '🔧' :
                              result.name.includes('Elect') ? '💡' : '✨'}
                      </ResultIcon>
                      <ResultInfo>
                        <ResultName>{result.name}</ResultName>
                        <ResultCategory>{result.category}</ResultCategory>
                      </ResultInfo>
                      <ResultPrice>₹{result.price}</ResultPrice>
                    </ResultItem>
                  ))}
                  <ResultItem onClick={handleSearch} style={{ borderTop: '1px solid #f1f5f9', marginTop: '0.5rem' }}>
                    <div style={{ color: '#ec4899', fontWeight: '600', textAlign: 'center', width: '100%' }}>
                      View All Services <FaArrowRight size={12} />
                    </div>
                  </ResultItem>
                </SearchResults>
              )}
            </SearchBox>

            <PopularSearches>
              <PopularLabel>Popular Searches:</PopularLabel>
              <PopularTag onClick={() => handlePopularSearch('Plumber')}>Plumber</PopularTag>
              <PopularTag onClick={() => handlePopularSearch('Interior')}>Interior</PopularTag>
              <PopularTag onClick={() => handlePopularSearch('Cleaner')}>Cleaner</PopularTag>
              <PopularTag onClick={() => handlePopularSearch('Nail Technician')}>Nail Technician</PopularTag>
            </PopularSearches>

            <HeroStats>
              <StatItem>
                <StatIcon>
                  <FaUsers />
                </StatIcon>
                <StatContent>
                  <StatNumber>215,292+</StatNumber>
                  <StatLabel>Trusted Providers</StatLabel>
                </StatContent>
              </StatItem>
              <StatItem>
                <StatIcon>
                  <FaBriefcase />
                </StatIcon>
                <StatContent>
                  <StatNumber>80,000+</StatNumber>
                  <StatLabel>Services Offered</StatLabel>
                </StatContent>
              </StatItem>
              <StatItem>
                <StatIcon>
                  <FaCheckCircle />
                </StatIcon>
                <StatContent>
                  <StatNumber>2,390,968</StatNumber>
                  <StatLabel>Services Completed</StatLabel>
                </StatContent>
              </StatItem>
            </HeroStats>
          </HeroLeft>

          <HeroRight>
            <CarouselWrapper>
              {heroImages.map((image, index) => (
                <HeroImage
                  key={index}
                  imageUrl={image}
                  active={index === currentImageIndex}
                />
              ))}
              <ServiceBadge>
                <FaCheckCircle /> 100 Booked Completed
              </ServiceBadge>
              <RatingBadge>
                <RatingStars>★★★★★</RatingStars>
                <RatingText>4.8/5</RatingText>
                <RatingSubtext>User ratings</RatingSubtext>
              </RatingBadge>
            </CarouselWrapper>
          </HeroRight>
        </HeroContent>
      </HeroSection>

      {/* Categories Section */}
      <CategoriesSection>
        <SectionHeader>
          <SectionTitle>
            Explore our <SectionTitleHighlight>Popular Categories</SectionTitleHighlight>
          </SectionTitle>
          <SectionSubtitle>
            Service categories help organize and structure the offerings on a marketplace, making it easier for users to find what they need.
          </SectionSubtitle>
        </SectionHeader>

        <CategoriesGrid>
          {categories.map((category) => (
            <CategoryCard key={category.id} onClick={() => handleCategoryClick(category.id)}>
              <CategoryIcon>{category.icon}</CategoryIcon>
              <CategoryName>{category.name}</CategoryName>
              <CategoryDescription>{category.description}</CategoryDescription>
              <CategoryLink>
                View Services <FaArrowRight />
              </CategoryLink>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      </CategoriesSection>

      {/* Why Choose Us Section */}
      <WhyChooseSection>
        <WhyChooseContent>
          <SectionHeader>
            <SectionTitle>
              Why Choose <SectionTitleHighlight>Service Hub</SectionTitleHighlight>
            </SectionTitle>
            <SectionSubtitle>
              We provide the best service experience with verified professionals
            </SectionSubtitle>
          </SectionHeader>

          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon><FaUsers /></FeatureIcon>
              <FeatureTitle>Verified Professionals</FeatureTitle>
              <FeatureDescription>
                All our service providers are thoroughly verified and background checked for your safety
              </FeatureDescription>
            </FeatureCard>

            <FeatureCard>
              <FeatureIcon><FaStar /></FeatureIcon>
              <FeatureTitle>Top Rated Services</FeatureTitle>
              <FeatureDescription>
                Access to highly rated professionals with proven track records and customer reviews
              </FeatureDescription>
            </FeatureCard>

            <FeatureCard>
              <FeatureIcon><FaAward /></FeatureIcon>
              <FeatureTitle>Professional Quality</FeatureTitle>
              <FeatureDescription>
                Expert service providers with years of experience in their respective fields
              </FeatureDescription>
            </FeatureCard>
          </FeaturesGrid>
        </WhyChooseContent>
      </WhyChooseSection>
    </HomeContainer>
  );
}

export default Home;
