import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { FaTimes, FaMapMarkerAlt, FaClock, FaUser, FaCheckCircle, FaTools, FaTruck, FaBox, FaHome, FaPhone, FaStar, FaCalendarAlt, FaPackage, FaRoute, FaHandshake, FaFileInvoice, FaCreditCard, FaShare } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { bookingsAPI } from '../services/api';

const ModalOverlay = styled.div`
  display: ${props => props.isOpen ? 'flex' : 'none'};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.8);
  backdrop-filter: blur(5px);
  z-index: 3000;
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

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
`;

const ModalHeader = styled.div`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  padding: 2rem;
  border-radius: 20px 20px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ModalTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CloseButton = styled.button`
  background: rgba(255,255,255,0.2);
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255,255,255,0.3);
  }
`;

const ModalBody = styled.div`
  padding: 2rem;
`;

const TrackingHeader = styled.div`
  background: var(--bg-light);
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid var(--primary);
  box-shadow: var(--shadow-sm);
`;

const TrackingTitle = styled.h4`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const TrackingId = styled.div`
  font-size: 0.9rem;
  color: #6b7280;
  font-family: 'Courier New', monospace;
  background: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  display: inline-block;
  margin-top: 0.5rem;
`;

// Enhanced Status Cards with E-commerce Style
const StatusCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatusCard = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.2rem;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  border-color: ${props => props.active ? '#ec4899' : '#e5e7eb'};
  background: ${props => props.active ? 'rgba(236, 72, 153, 0.05)' : 'white'};
  box-shadow: ${props => props.active ? '0 4px 12px rgba(236, 72, 153, 0.1)' : 'none'};
  
  ${props => props.active && css`
    animation: ${pulse} 2s infinite;
  `}
`;

const StatusIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => {
    switch (props.status) {
      case 'completed': return 'var(--secondary)';
      case 'processing': return '#3b82f6';
      case 'shipped': return 'var(--accent)';
      case 'arriving': return '#ec4899';
      case 'in-progress': return 'var(--primary)';
      case 'pending': return 'var(--text-secondary)';
      default: return 'var(--text-secondary)';
    }
  }};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  margin: 0 auto 0.8rem;
`;

const StatusTitle = styled.div`
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
`;

const StatusTime = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
`;

const StatusDescription = styled.div`
  font-size: 0.8rem;
  color: #6b7280;
  margin-top: 0.5rem;
`;

const ETASection = styled.div`
  background: linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%);
  border: 2px solid #fda4af;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  margin-bottom: 2rem;
`;

const ETATitle = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: #e11d48;
  margin-bottom: 0.5rem;
`;

const ETATime = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #be123c;
  margin-bottom: 0.3rem;
`;

const ETADescription = styled.div`
  color: #fb7185;
  font-size: 0.95rem;
  font-weight: 500;
`;

const TimelineSection = styled.div`
  background: #f8fafc;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const TimelineTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Timeline = styled.div`
  position: relative;
  padding-left: 3rem;
`;

const TimelineLine = styled.div`
  position: absolute;
  left: 1rem;
  top: 2rem;
  bottom: 2rem;
  width: 2px;
  background: linear-gradient(to bottom, #ec4899, #f43f5e);
`;

const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 2rem;
  animation: fadeInUp 0.5s ease;
`;

const TimelineDot = styled.div`
  position: absolute;
  left: -2rem;
  top: 0.5rem;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${props => {
    switch (props.status) {
      case 'completed': return '#10b981';
      case 'processing': return '#3b82f6';
      case 'shipped': return '#f59e0b';
      case 'arriving': return '#ec4899';
      case 'in-progress': return '#06b6d4';
      case 'pending': return '#6b7280';
      default: return '#6b7280';
    }
  }};
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  color: white;
`;

const TimelineContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  border-left: 3px solid ${props => {
    switch (props.status) {
      case 'completed': return '#10b981';
      case 'processing': return '#3b82f6';
      case 'shipped': return '#f59e0b';
      case 'arriving': return '#ec4899';
      case 'in-progress': return '#06b6d4';
      case 'pending': return '#6b7280';
      default: return '#6b7280';
    }
  }};
`;

const TimelineHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const TimelineStatus = styled.div`
  font-weight: 700;
  color: #1a1a1a;
  font-size: 1.1rem;
`;

const TimelineTime = styled.div`
  font-size: 0.85rem;
  color: #6b7280;
`;

const TimelineDetails = styled.div`
  color: #4b5563;
  line-height: 1.5;
`;

const TimelineLocation = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #6b7280;
`;

const ProfessionalInfo = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: var(--shadow-md);
  border: 1px solid rgba(0,0,0,0.05);
`;

const ProfessionalHeader = styled.h4`
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-primary);
`;

const ProfessionalDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ProfessionalAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--bg-light);
  color: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  border: 2px solid var(--primary);
`;

const ProfessionalInfoContent = styled.div`
  flex: 1;
`;

const ProfessionalName = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
`;

const ProfessionalRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.3rem;
`;

const ProfessionalContact = styled.a`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.9rem;
  color: inherit;
  text-decoration: none;
  transition: all 0.3s ease;
  padding: 0.5rem 0.8rem;
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
  
  &:hover {
    background: rgba(255,255,255,0.2);
    transform: translateX(3px);
  }
`;

const MapSection = styled.div`
  background: #e5e7eb;
  border-radius: 12px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: fixed;
  left: 2rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1000;
  
  @media (max-width: 768px) {
    position: static;
    transform: none;
    flex-direction: row;
    justify-content: center;
    margin-top: 2rem;
  }
`;

const ActionButton = styled.button`
  padding: 1.2rem 1.5rem;
  border-radius: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  min-width: 150px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  border: 2px solid transparent;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
  }
  
  &.primary {
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #f43f5e 0%, #ec4899 100%);
    }
  }
  
  &.secondary {
    background: linear-gradient(135deg, #f472b6 0%, #fb7185 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #fb7185 0%, #f472b6 100%);
    }
  }
  
  &.success {
    background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #db2777 0%, #ec4899 100%);
    }
  }
  
  &.warning {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #ea608a 0%, #eed130 100%);
    }
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

// Enhanced demo data with real-time location simulation
const getDemoTrackingData = () => {
  const currentTime = new Date();
  const bookingId = 'BK' + Date.now().toString().slice(-8);

  return {
    bookingId: bookingId,
    service: 'Deep Home Cleaning',
    status: 'in-progress',
    estimatedTime: 15,
    actualTime: null,
    professional: {
      name: 'Rajesh Kumar',
      phone: '+91 9876543210',
      rating: 4.8,
      totalJobs: 156,
      avatar: 'RK'
    },
    statusFlow: [
      {
        id: 1,
        status: 'completed',
        title: 'Booking Confirmed',
        description: 'Your booking has been confirmed',
        timestamp: new Date(currentTime - 3600000).toISOString(),
        icon: <FaBox />
      },
      {
        id: 2,
        status: 'completed',
        title: 'Professional Assigned',
        description: 'Rajesh Kumar has been assigned to your service',
        timestamp: new Date(currentTime - 1800000).toISOString(),
        icon: <FaUser />
      },
      {
        id: 3,
        status: 'in-progress',
        title: 'On The Way',
        description: 'Professional is traveling to your location',
        timestamp: new Date(currentTime - 600000).toISOString(),
        icon: <FaTruck />
      },
      {
        id: 4,
        status: 'pending',
        title: 'Service Started',
        description: 'Professional has arrived and started the service',
        timestamp: null,
        icon: <FaTools />
      },
      {
        id: 5,
        status: 'pending',
        title: 'Service Completed',
        description: 'Service has been completed successfully',
        timestamp: null,
        icon: <FaCheckCircle />
      }
    ],
    timeline: [
      {
        id: 1,
        status: 'completed',
        title: 'Booking Confirmed',
        description: 'Your booking has been confirmed',
        location: 'Service Hub Center, Ranchi',
        timestamp: new Date(currentTime - 3600000).toISOString(),
        estimatedTime: '0 min'
      },
      {
        id: 2,
        status: 'completed',
        title: 'Professional Assigned',
        description: 'Rajesh Kumar has been assigned to your service',
        location: 'Professional Location: Main Road, Ranchi',
        timestamp: new Date(currentTime - 1800000).toISOString(),
        estimatedTime: '15 min away'
      },
      {
        id: 3,
        status: 'in-progress',
        title: 'On The Way',
        description: 'Professional is traveling to your location',
        location: 'Current Location: 5.2 km away - Arriving soon',
        timestamp: new Date(currentTime - 600000).toISOString(),
        estimatedTime: '20 min to arrive'
      },
      {
        id: 4,
        status: 'pending',
        title: 'Service Started',
        description: 'Professional has arrived and started the service',
        location: 'Your Address',
        timestamp: null,
        estimatedTime: '45 min to complete'
      },
      {
        id: 5,
        status: 'pending',
        title: 'Service Completed',
        description: 'Service has been completed successfully',
        location: 'Your Address',
        timestamp: null,
        estimatedTime: '0 min'
      }
    ],
    currentLocation: {
      lat: 23.3441,
      lng: 85.3096,
      address: 'Near your location - 5.2 km away',
      distance: '5.2 km',
      eta: '20 minutes'
    }
  };
};

function EnhancedTrackingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [booking, setBooking] = useState(null);
  const [trackingLogs, setTrackingLogs] = useState([]);
  const [currentETA, setCurrentETA] = useState(15);

  useEffect(() => {
    const handleOpenTrackingModal = (e) => {
      const { bookingId } = e.detail;
      loadTrackingData(bookingId);
    };

    const handleCloseTrackingModal = () => {
      setIsOpen(false);
      setBooking(null);
      setTrackingLogs([]);
    };

    window.addEventListener('openTrackingModal', handleOpenTrackingModal);
    window.addEventListener('closeTrackingModal', handleCloseTrackingModal);

    return () => {
      window.removeEventListener('openTrackingModal', handleOpenTrackingModal);
      window.removeEventListener('closeTrackingModal', handleCloseTrackingModal);
    };
  }, []);

  useEffect(() => {
    if (isOpen && booking?.status === 'arriving') {
      const interval = setInterval(() => {
        setCurrentETA(prev => Math.max(0, prev - 1));
        // Simulate real-time updates
        if (Math.random() > 0.7) {
          updateTrackingStatus();
        }
      }, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [isOpen, booking]);

  const loadTrackingData = async (bookingId) => {
    try {
      // Get fresh demo data with current time
      const demoData = getDemoTrackingData();

      // Initialize with demo data immediately to prevent undefined errors
      setBooking(demoData);
      setTrackingLogs(demoData.timeline || []);
      setIsOpen(true);

      // Simulate API call
      setTimeout(() => {
        setBooking(demoData);
        setTrackingLogs(demoData.timeline || []);
        toast.success('Live tracking activated!');
      }, 500);
    } catch (error) {
      console.error('Tracking error:', error);
      toast.error('Failed to load tracking information');
      // Set demo data even on error
      const demoData = getDemoTrackingData();
      setBooking(demoData);
      setTrackingLogs(demoData.timeline || []);
      setIsOpen(true);
    }
  };

  const updateTrackingStatus = () => {
    // Simulate real-time status updates and location changes
    setTrackingLogs(prev => (prev || []).map(log => {
      if (log.status === 'in-progress' && Math.random() > 0.7) {
        return {
          ...log,
          status: 'completed',
          timestamp: new Date().toISOString()
        };
      }
      if (log.status === 'pending' && Math.random() > 0.8) {
        return {
          ...log,
          status: 'in-progress',
          timestamp: new Date().toISOString()
        };
      }
      return log;
    }));

    // Update ETA and distance
    setCurrentETA(prev => Math.max(1, prev - 1));

    // Show random location updates
    if (Math.random() > 0.6) {
      const distances = ['4.8 km away', '3.2 km away', '2.1 km away', '1.5 km away', '500m away'];
      const randomDistance = distances[Math.floor(Math.random() * distances.length)];
      toast.info(`Professional is currently ${randomDistance}`);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <FaClock />;
      case 'processing': return <FaTools />;
      case 'shipped': return <FaTruck />;
      case 'arriving': return <FaRoute />;
      case 'in-progress': return <FaTools />;
      case 'completed': return <FaCheckCircle />;
      default: return <FaClock />;
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'Pending';
    return new Date(timestamp).toLocaleString();
  };

  const contactProfessional = () => {
    const phoneNumber = booking?.professional?.phone || '+91 9876543210';
    window.location.href = `tel:${phoneNumber.replace(/\s+/g, '')}`;
    toast.info(`Calling ${booking?.professional?.name || 'Professional'}...`);
  };

  const trackOnMap = () => {
    toast.info('Opening live map tracking...');
  };

  const downloadInvoice = () => {
    toast.info('Downloading invoice...');
  };

  const shareLocation = () => {
    toast.info('Sharing live location...');
  };

  const emergencyContact = () => {
    toast.info('Emergency contact activated!');
  };

  const refreshTracking = () => {
    toast.info('Refreshing tracking data...');
    // Simulate refresh
    setTimeout(() => {
      toast.success('Tracking data updated!');
    }, 1000);
  };

  if (!booking) return null;

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>
            <FaMapMarkerAlt />
            Live Service Tracking
          </ModalTitle>
          <CloseButton onClick={() => setIsOpen(false)}>
            <FaTimes />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <TrackingHeader>
            <TrackingTitle>{booking?.service || 'Service'}</TrackingTitle>
            <TrackingId>Tracking ID: {booking?.bookingId || 'N/A'}</TrackingId>
          </TrackingHeader>

          <StatusCards>
            {(booking?.statusFlow || []).map((status, index) => (
              <StatusCard
                key={status.id}
                active={status.status === 'in-progress' || status.status === 'completed'}
              >
                <StatusIcon status={status.status}>
                  {status.icon}
                </StatusIcon>
                <StatusTitle>{status.title}</StatusTitle>
                <StatusTime>
                  {status.timestamp ? new Date(status.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                </StatusTime>
                <StatusDescription>{status.estimatedTime}</StatusDescription>
              </StatusCard>
            ))}
          </StatusCards>

          <ETASection>
            <ETATitle>Estimated Time of Arrival</ETATitle>
            <ETATime>{currentETA} minutes</ETATime>
            <ETADescription>Professional is arriving at your location</ETADescription>
          </ETASection>

          <ProfessionalInfo>
            <ProfessionalHeader>
              <FaUser />
              Service Professional
            </ProfessionalHeader>
            <ProfessionalDetails>
              <ProfessionalAvatar>{booking?.professional?.avatar || 'P'}</ProfessionalAvatar>
              <ProfessionalInfoContent>
                <ProfessionalName>{booking?.professional?.name || 'Professional'}</ProfessionalName>
                <ProfessionalRating>
                  <FaStar />
                  {booking?.professional?.rating || '5.0'} ({booking?.professional?.totalJobs || '0'} jobs completed)
                </ProfessionalRating>
                <ProfessionalContact href={`tel:${(booking?.professional?.phone || '').replace(/\s+/g, '')}`}>
                  <FaPhone />
                  {booking?.professional?.phone || 'Phone not available'}
                </ProfessionalContact>
              </ProfessionalInfoContent>
            </ProfessionalDetails>
          </ProfessionalInfo>

          <TimelineSection>
            <TimelineTitle>
              <FaClock />
              Detailed Tracking Timeline
            </TimelineTitle>
            <Timeline>
              <TimelineLine />
              {(trackingLogs || []).map((log, index) => (
                <TimelineItem key={log.id}>
                  <TimelineDot status={log.status}>
                    {getStatusIcon(log.status)}
                  </TimelineDot>
                  <TimelineContent status={log.status}>
                    <TimelineHeader>
                      <TimelineStatus>{log.title}</TimelineStatus>
                      <TimelineTime>{formatTime(log.timestamp)}</TimelineTime>
                    </TimelineHeader>
                    <TimelineDetails>{log.description}</TimelineDetails>
                    <TimelineLocation>
                      <FaMapMarkerAlt />
                      {log.location}
                    </TimelineLocation>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </TimelineSection>

          <MapSection>
            📍 🚗 Live Location Tracking
            <div style={{ marginTop: '1rem', fontSize: '1.1rem', fontWeight: '600' }}>
              Professional is currently {currentETA <= 5 ? 'very close' : `${currentETA * 0.3} km away`}
            </div>
            <div style={{ marginTop: '0.5rem', color: '#667eea', fontSize: '0.9rem' }}>
              ⏱️ ETA: {currentETA} minutes
            </div>
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              background: '#f0f9ff',
              borderRadius: '10px',
              border: '2px dashed #3b82f6'
            }}>
              📍 Current Location: Main Road, Near HDFC Bank, Ranchi
            </div>
          </MapSection>

          <ActionButtons>
            <ActionButton className="primary" onClick={contactProfessional}>
              <FaPhone />
              Call Professional
            </ActionButton>
            <ActionButton className="success" onClick={trackOnMap}>
              <FaMapMarkerAlt />
              Track on Map
            </ActionButton>
            <ActionButton className="warning" onClick={refreshTracking}>
              <FaRoute />
              Refresh
            </ActionButton>
            <ActionButton className="secondary" onClick={shareLocation}>
              <FaShare />
              Share Location
            </ActionButton>
            <ActionButton className="primary" onClick={emergencyContact}>
              <FaPhone />
              Emergency
            </ActionButton>
            <ActionButton className="secondary" onClick={downloadInvoice}>
              <FaFileInvoice />
              Invoice
            </ActionButton>
          </ActionButtons>
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default EnhancedTrackingModal;
