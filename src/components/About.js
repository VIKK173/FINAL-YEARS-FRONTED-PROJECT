import React from 'react';
import styled from 'styled-components';
import { FaUsers, FaAward, FaClock, FaChartLine, FaHandshake, FaCheck } from 'react-icons/fa';

const AboutContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
  border-radius: 20px;
  margin-bottom: 4rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
`;

const HeroSubtitle = styled.p`
  font-size: 1.3rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
`;

const Section = styled.section`
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 3rem;
  color: #1a1a1a;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StatIcon = styled.div`
  font-size: 2.5rem;
  color: #ec4899;
  margin-bottom: 1rem;
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #6b7280;
  font-weight: 600;
`;

const StoryContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #4b5563;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const ValueCard = styled.div`
  padding: 2rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const ValueIcon = styled.div`
  font-size: 2rem;
  color: #ec4899;
  margin-bottom: 1rem;
`;

const ValueTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const ValueDescription = styled.p`
  color: #6b7280;
  line-height: 1.6;
`;

function About() {
  return (
    <AboutContainer>
      <HeroSection>
        <HeroTitle>About Service Hub</HeroTitle>
        <HeroSubtitle>
          We're dedicated to providing professional, reliable, and affordable home services to make your life easier
        </HeroSubtitle>
      </HeroSection>

      <Section>
        <SectionTitle>Our Impact</SectionTitle>
        <StatsGrid>
          <StatCard>
            <StatIcon><FaUsers /></StatIcon>
            <StatNumber>10,000+</StatNumber>
            <StatLabel>Happy Customers</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon><FaAward /></StatIcon>
            <StatNumber>4.9★</StatNumber>
            <StatLabel>Average Rating</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon><FaClock /></StatIcon>
            <StatNumber>15 Min</StatNumber>
            <StatLabel>Avg. Service Time</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon><FaChartLine /></StatIcon>
            <StatNumber>50+</StatNumber>
            <StatLabel>Expert Professionals</StatLabel>
          </StatCard>
        </StatsGrid>
      </Section>

      <Section>
        <SectionTitle>Our Story</SectionTitle>
        <StoryContent>
          <p>
            Service Hub was founded with a simple mission: to make home services accessible, reliable, and affordable for everyone.
            We noticed that finding trusted professionals for home repairs and maintenance was often a frustrating experience.
          </p>
          <p>
            Today, we're proud to serve thousands of customers across the country, connecting them with verified professionals
            who deliver exceptional service. Our commitment to quality, transparency, and customer satisfaction remains at the heart
            of everything we do.
          </p>
        </StoryContent>
      </Section>

      <Section>
        <SectionTitle>Our Values</SectionTitle>
        <ValuesGrid>
          <ValueCard>
            <ValueIcon><FaCheck /></ValueIcon>
            <ValueTitle>Quality First</ValueTitle>
            <ValueDescription>
              We never compromise on quality. Every professional is verified and trained to deliver exceptional service.
            </ValueDescription>
          </ValueCard>
          <ValueCard>
            <ValueIcon><FaClock /></ValueIcon>
            <ValueTitle>Time Efficient</ValueTitle>
            <ValueDescription>
              We respect your time. Our services are designed to be quick and efficient without compromising quality.
            </ValueDescription>
          </ValueCard>
          <ValueCard>
            <ValueIcon><FaHandshake /></ValueIcon>
            <ValueTitle>Trust & Safety</ValueTitle>
            <ValueDescription>
              Your safety is our priority. All professionals are background-checked and insured for your peace of mind.
            </ValueDescription>
          </ValueCard>
        </ValuesGrid>
      </Section>
    </AboutContainer>
  );
}

export default About;
