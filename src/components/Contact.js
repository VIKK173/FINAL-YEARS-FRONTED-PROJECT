import React, { useState } from 'react';
import styled from 'styled-components';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaComments } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { contactAPI } from '../services/api';

const ContactContainer = styled.div`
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

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactFormSection = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.08);
`;

const ContactInfoSection = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.08);
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled.p`
  color: #6b7280;
  margin-bottom: 2rem;
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const FormLabel = styled.label`
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
`;

const FormInput = styled.input`
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.1);
  }
`;

const FormTextarea = styled.textarea`
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.1);
  }
`;

const FormSelect = styled.select`
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.1);
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(236, 72, 153, 0.4);
  }
`;

const ContactMethods = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const ContactMethod = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 15px;
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, rgba(236, 72, 153, 0.05) 0%, rgba(244, 63, 94, 0.05) 100%);
    transform: translateX(5px);
  }
`;

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: white;
  flex-shrink: 0;
`;

const ContactDetails = styled.div``;

const ContactMethodTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.3rem;
`;

const ContactMethodInfo = styled.p`
  color: #6b7280;
  font-size: 0.95rem;
  margin: 0;
`;

const MapSection = styled.section`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.08);
  max-width: 1200px;
  margin: 0 auto;
`;

const MapContainer = styled.div`
  height: 400px;
  background: #e5e7eb;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 1.2rem;
`;

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await contactAPI.submit(formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    } catch (error) {
      console.error('Contact form error:', error);
      const errorMessage = error.response?.data?.error || 'Failed to send message';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ContactContainer>
      <HeroSection>
        <HeroTitle>Get in Touch</HeroTitle>
        <HeroSubtitle>We're here to help with all your home service needs</HeroSubtitle>
      </HeroSection>

      <ContactGrid>
        <ContactFormSection>
          <SectionTitle>Send us a Message</SectionTitle>
          <SectionSubtitle>Fill out the form below and we'll get back to you soon</SectionSubtitle>

          <ContactForm onSubmit={handleSubmit}>
            <FormRow>
              <FormGroup>
                <FormLabel>First Name *</FormLabel>
                <FormInput
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your first name"
                />
              </FormGroup>
              <FormGroup>
                <FormLabel>Last Name *</FormLabel>
                <FormInput
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your last name"
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <FormLabel>Email Address *</FormLabel>
              <FormInput
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </FormGroup>

            <FormGroup>
              <FormLabel>Phone Number</FormLabel>
              <FormInput
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 9153167088"
              />
            </FormGroup>

            <FormGroup>
              <FormLabel>Service Type</FormLabel>
              <FormSelect
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                <option value="">Select a service</option>
                <option value="cleaning">Deep Home Cleaning</option>
                <option value="plumbing">Plumbing Services</option>
                <option value="electrical">Electrical Services</option>
                <option value="painting">Interior Painting</option>
                <option value="ac">AC Service & Repair</option>
                <option value="carpentry">Carpentry Services</option>
                <option value="other">Other</option>
              </FormSelect>
            </FormGroup>

            <FormGroup>
              <FormLabel>Message *</FormLabel>
              <FormTextarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us how we can help you..."
              />
            </FormGroup>

            <SubmitButton type="submit">Send Message</SubmitButton>
          </ContactForm>
        </ContactFormSection>

        <ContactInfoSection>
          <SectionTitle>Contact Information</SectionTitle>
          <SectionSubtitle>Reach out to us through any of these channels</SectionSubtitle>

          <ContactMethods>
            <ContactMethod>
              <ContactIcon>
                <FaPhone />
              </ContactIcon>
              <ContactDetails>
                <ContactMethodTitle>Phone Support</ContactMethodTitle>
                <ContactMethodInfo>+91 9153167088</ContactMethodInfo>
                <ContactMethodInfo>Mon-Sat: 9AM-6PM</ContactMethodInfo>
              </ContactDetails>
            </ContactMethod>

            <ContactMethod>
              <ContactIcon>
                <FaEnvelope />
              </ContactIcon>
              <ContactDetails>
                <ContactMethodTitle>Email Support</ContactMethodTitle>
                <ContactMethodInfo>support@servicehub.com</ContactMethodInfo>
                <ContactMethodInfo>Response within 24 hours</ContactMethodInfo>
              </ContactDetails>
            </ContactMethod>

            <ContactMethod>
              <ContactIcon>
                <FaComments />
              </ContactIcon>
              <ContactDetails>
                <ContactMethodTitle>Live Chat</ContactMethodTitle>
                <ContactMethodInfo>Available on website</ContactMethodInfo>
                <ContactMethodInfo>Mon-Sat: 9AM-6PM</ContactMethodInfo>
              </ContactDetails>
            </ContactMethod>

            <ContactMethod>
              <ContactIcon>
                <FaMapMarkerAlt />
              </ContactIcon>
              <ContactDetails>
                <ContactMethodTitle>Office Address</ContactMethodTitle>
                <ContactMethodInfo>Service Hub Center</ContactMethodInfo>
                <ContactMethodInfo>Ranchi, Jharkhand 834001</ContactMethodInfo>
              </ContactDetails>
            </ContactMethod>
          </ContactMethods>
        </ContactInfoSection>
      </ContactGrid>

      <MapSection>
        <SectionTitle>Find Our Office</SectionTitle>
        <SectionSubtitle>Visit us at our headquarters in Ranchi</SectionSubtitle>
        <MapContainer>
          📍 Interactive Map - Service Hub Center, Ranchi, Jharkhand 834001
        </MapContainer>
      </MapSection>
    </ContactContainer>
  );
}

export default Contact;
