import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaTimes, FaUser, FaCalendarAlt, FaMoneyBillWave, FaHome, FaStar, FaComments, FaEdit, FaSignOutAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { bookingsAPI } from '../services/api';
import { getServiceImage } from '../assets/serviceImages';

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

const ModalContainer = styled.div`
  background: white;
  border-radius: 20px;
  max-width: 900px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
  animation: slideUp 0.4s ease;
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

const WelcomeSection = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const WelcomeTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const WelcomeSubtitle = styled.p`
  color: #6b7280;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
`;

const StatIcon = styled.div`
  font-size: 2rem;
  color: #ec4899;
  margin-bottom: 0.5rem;
`;

const StatNumber = styled.div`
  font-size: 1.8rem;
  font-weight: 800;
  color: #1a1a1a;
`;

const StatLabel = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
`;

const Section = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
`;

const ActionButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.5rem;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  color: #1a1a1a;
  
  &:hover {
    border-color: #ec4899;
    background: #f8fafc;
    transform: translateY(-2px);
  }
`;

const ActionIcon = styled.div`
  font-size: 1.5rem;
  color: #ec4899;
`;

const BookingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const BookingImage = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  flex-shrink: 0;
`;

const BookingItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 15px;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ec4899;
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.1);
  }
`;

const BookingInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const BookingIcon = styled.div`
  width: 40px;
  height: 40px;
  background: #f3f4f6;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const BookingDetails = styled.div``;

const BookingService = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.2rem;
`;

const BookingMeta = styled.p`
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0;
`;

const BookingStatus = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
`;

const StatusBadge = styled.div`
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => {
    switch (props.status) {
      case 'completed': return '#dcfce7';
      case 'in-progress': return '#dbeafe';
      case 'pending': return '#fef3c7';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'completed': return '#166534';
      case 'in-progress': return '#1e40af';
      case 'pending': return '#92400e';
      default: return '#6b7280';
    }
  }};
`;

const BookingPrice = styled.div`
  font-weight: 700;
  color: #1a1a1a;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const InfoItem = styled.div`
  background: #f9fafb;
  padding: 1.2rem;
  border-radius: 10px;
  border-left: 4px solid #ec4899;
`;

const InfoLabel = styled.div`
  color: #6b7280;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const InfoValue = styled.div`
  color: #1a1a1a;
  font-weight: 600;
  font-size: 1rem;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding: 2rem;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
`;

const Button = styled.button`
  padding: 1rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.primary {
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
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

function ProfileModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [userStats, setUserStats] = useState({
    totalBookings: 0,
    totalSpent: 0,
    avgRating: 4.8,
    servicesUsed: 6
  });

  useEffect(() => {
    const handleOpenProfileModal = () => {
      setIsOpen(true);
      loadUserData();
    };

    const handleCloseProfileModal = () => setIsOpen(false);

    window.addEventListener('openProfileModal', handleOpenProfileModal);
    window.addEventListener('closeProfileModal', handleCloseProfileModal);

    return () => {
      window.removeEventListener('openProfileModal', handleOpenProfileModal);
      window.removeEventListener('closeProfileModal', handleCloseProfileModal);
    };
  }, []);

  const loadUserData = async () => {
    try {
      // Load bookings from backend API
      const response = await bookingsAPI.getAll();
      if (response.data) {
        const userBookings = response.data.bookings || [];
        setBookings(userBookings.slice(0, 3)); // Show recent 3 bookings

        // Calculate stats
        const totalSpent = userBookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
        setUserStats({
          totalBookings: userBookings.length,
          totalSpent,
          avgRating: 4.8,
          servicesUsed: 6
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      // Fallback to localStorage if backend fails
      const storedBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
      setBookings(storedBookings.slice(0, 3));

      const totalSpent = storedBookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
      setUserStats({
        totalBookings: storedBookings.length,
        totalSpent,
        avgRating: 4.8,
        servicesUsed: storedBookings.length > 0 ? new Set(storedBookings.map(b => b.service)).size : 0
      });

      if (localStorage.getItem('authToken')?.startsWith('demo-token')) {
        // No toast for demo mode to keep it clean
      } else {
        toast.warning('Using cached data - backend unavailable');
      }
    }
  };

  const openTracking = (bookingId) => {
    window.dispatchEvent(new CustomEvent('openTrackingModal', {
      detail: { bookingId }
    }));
  };

  const logout = () => {
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userPhone');
    localStorage.removeItem('memberSince');

    toast.success('Logged out successfully!');
    setIsOpen(false);
    window.location.reload();
  };

  const scrollToServices = () => {
    setIsOpen(false);
    window.location.href = '/services';
  };

  const viewBookings = () => {
    setBookings(JSON.parse(localStorage.getItem('userBookings') || '[]'));
  };

  const contactSupport = () => {
    setIsOpen(false);
    window.location.href = '/contact';
  };

  const editProfile = () => {
    toast.info('Profile editing coming soon!');
  };

  const userName = localStorage.getItem('userName') || 'User';
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
  const userPhone = localStorage.getItem('userPhone') || '+91 9876543210';
  const memberSince = localStorage.getItem('memberSince') || 'Dec 1, 2024';

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>👋 Welcome back, {userName}!</ModalTitle>
          <CloseButton onClick={() => setIsOpen(false)}>
            <FaTimes />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <WelcomeSection>
            <WelcomeTitle>Manage your services and track bookings</WelcomeTitle>
            <WelcomeSubtitle>Your dashboard for all Service Hub activities</WelcomeSubtitle>
          </WelcomeSection>

          <StatsGrid>
            <StatCard>
              <StatIcon><FaCalendarAlt /></StatIcon>
              <StatNumber>{userStats.totalBookings}</StatNumber>
              <StatLabel>Total Bookings</StatLabel>
            </StatCard>
            <StatCard>
              <StatIcon><FaStar /></StatIcon>
              <StatNumber>{userStats.avgRating}</StatNumber>
              <StatLabel>Avg Rating</StatLabel>
            </StatCard>
            <StatCard>
              <StatIcon><FaMoneyBillWave /></StatIcon>
              <StatNumber>₹{userStats.totalSpent}</StatNumber>
              <StatLabel>Total Spent</StatLabel>
            </StatCard>
            <StatCard>
              <StatIcon><FaHome /></StatIcon>
              <StatNumber>{userStats.servicesUsed}</StatNumber>
              <StatLabel>Services Used</StatLabel>
            </StatCard>
          </StatsGrid>

          <Section>
            <SectionTitle>Quick Actions</SectionTitle>
            <ActionButtons>
              <ActionButton onClick={scrollToServices}>
                <ActionIcon><FaHome /></ActionIcon>
                <span>Book Service</span>
              </ActionButton>
              <ActionButton onClick={viewBookings}>
                <ActionIcon><FaCalendarAlt /></ActionIcon>
                <span>View Bookings</span>
              </ActionButton>
              <ActionButton onClick={contactSupport}>
                <ActionIcon><FaComments /></ActionIcon>
                <span>Support</span>
              </ActionButton>
              <ActionButton onClick={editProfile}>
                <ActionIcon><FaEdit /></ActionIcon>
                <span>Edit Profile</span>
              </ActionButton>
            </ActionButtons>
          </Section>

          <Section>
            <SectionTitle>Recent Bookings</SectionTitle>
            <BookingList>
              {bookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                  No bookings yet. Book your first service to get started!
                </div>
              ) : (
                bookings.map(booking => (
                  <BookingItem key={booking.id}>
                    <BookingImage
                      image={booking.image || getServiceImage('cleaning', 0)}
                    />
                    <BookingInfo>
                      <BookingIcon>🔧</BookingIcon>
                      <BookingDetails>
                        <BookingService>{booking.service}</BookingService>
                        <BookingMeta>
                          {new Date(booking.date).toLocaleDateString()} • {booking.timeSlot}
                        </BookingMeta>
                      </BookingDetails>
                    </BookingInfo>
                    <BookingStatus>
                      <StatusBadge status={booking.status}>
                        {booking.status || 'Pending'}
                      </StatusBadge>
                      <BookingPrice>₹{booking.price}</BookingPrice>
                      <button
                        onClick={() => openTracking(booking.id)}
                        style={{
                          background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '20px',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          marginTop: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <FaMapMarkerAlt /> Track
                      </button>
                    </BookingStatus>
                  </BookingItem>
                ))
              )}
            </BookingList>
          </Section>

          <Section>
            <SectionTitle>Personal Information</SectionTitle>
            <InfoGrid>
              <InfoItem>
                <InfoLabel>👤 Full Name</InfoLabel>
                <InfoValue>{userName}</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>✉️ Email Address</InfoLabel>
                <InfoValue>{userEmail}</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>📱 Phone Number</InfoLabel>
                <InfoValue>{userPhone}</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>📅 Member Since</InfoLabel>
                <InfoValue>{memberSince}</InfoValue>
              </InfoItem>
            </InfoGrid>
          </Section>
        </ModalBody>

        <ModalActions>
          <Button className="secondary" onClick={logout}>
            <FaSignOutAlt /> Logout
          </Button>
          <Button className="primary" onClick={() => setIsOpen(false)}>
            Close Dashboard
          </Button>
        </ModalActions>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default ProfileModal;
