import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaTimes, FaMapMarkerAlt, FaClock, FaUser, FaCheckCircle, FaTools, FaTruck, FaBox, FaHome, FaPhone, FaStar, FaCalendarAlt, FaPackage, FaRoute, FaHandshake, FaFileInvoice, FaCreditCard, FaShare } from 'react-icons/fa';
import { toast } from 'react-toastify';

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
  max-width: 800px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
  animation: slideUp 0.4s ease;
`;

const ModalHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  background: #f8fafc;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #667eea;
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

const StatusCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatusCard = styled.div`
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  border-color: ${props => props.active ? '#667eea' : '#e5e7eb'};
  background: ${props => props.active ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)' : 'white'};
`;

const StatusIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => {
    switch (props.status) {
      case 'completed': return '#10b981';
      case 'in-progress': return '#3b82f6';
      case 'assigned': return '#f59e0b';
      case 'pending': return '#6b7280';
      default: return '#6b7280';
    }
  }};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  margin: 0 auto 1rem;
`;

const StatusTitle = styled.div`
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.3rem;
`;

const StatusTime = styled.div`
  font-size: 0.85rem;
  color: #6b7280;
`;

const StatusDescription = styled.div`
  font-size: 0.9rem;
  color: #6b7280;
  margin-top: 0.5rem;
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
  background: linear-gradient(to bottom, #667eea, #764ba2);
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
      case 'in-progress': return '#3b82f6';
      case 'assigned': return '#f59e0b';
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
      case 'in-progress': return '#3b82f6';
      case 'assigned': return '#f59e0b';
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const ProfessionalHeader = styled.h4`
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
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
  background: white;
  color: #667eea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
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

const ProfessionalContact = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.9rem;
  opacity: 0.9;
`;

const ETASection = styled.div`
  background: #fef3c7;
  border: 2px solid #f59e0b;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  margin-bottom: 2rem;
`;

const ETATitle = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: #92400e;
  margin-bottom: 0.5rem;
`;

const ETATime = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: #92400e;
  margin-bottom: 0.3rem;
`;

const ETADescription = styled.div`
  color: #92400e;
  font-size: 0.9rem;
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
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
    }
  }
  
  &.secondary {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #e083ea 0%, #e5475c 100%);
    }
  }
  
  &.success {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #3f9cfe 0%, #00e2fe 100%);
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

// Enhanced demo data for e-commerce style tracking
const demoTrackingData = {
  bookingId: 'SH-2024-0215-789',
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
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      icon: <FaBox />
    },
    {
      id: 2,
      status: 'completed',
      title: 'Professional Assigned',
      description: 'Rajesh Kumar has been assigned to your service',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      icon: <FaUser />
    },
    {
      id: 3,
      status: 'in-progress',
      title: 'On The Way',
      description: 'Professional is traveling to your location',
      timestamp: new Date(Date.now() - 600000).toISOString(),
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
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      estimatedTime: '0 min'
    },
    {
      id: 2,
      status: 'completed',
      title: 'Professional Assigned',
      description: 'Rajesh Kumar has been assigned to your service',
      location: 'Professional Location: Main Road, Ranchi',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      estimatedTime: '15 min away'
    },
    {
      id: 3,
      status: 'in-progress',
      title: 'On The Way',
      description: 'Professional is traveling to your location',
      location: 'Current Location: 5.2 km away - Arriving soon',
      timestamp: new Date(Date.now() - 600000).toISOString(),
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
  ]
};

function TrackingModal() {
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
    if (isOpen && booking?.status === 'in-progress') {
      const interval = setInterval(() => {
        setCurrentETA(prev => Math.max(0, prev - 1));
        // Simulate real-time updates
        if (Math.random() > 0.8) {
          updateTrackingStatus();
        }
      }, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [isOpen, booking]);

  const loadTrackingData = async (bookingId) => {
    try {
      // Initialize with demo data immediately to prevent undefined errors
      setBooking(demoTrackingData);
      setTrackingLogs(demoTrackingData.timeline || []);
      setIsOpen(true);
      
      // Simulate API call with enhanced demo data
      setTimeout(() => {
        setBooking(demoTrackingData);
        setTrackingLogs(demoTrackingData.timeline || []);
      }, 500);
    } catch (error) {
      console.error('Tracking error:', error);
      toast.error('Failed to load tracking information');
      // Set demo data even on error
      setBooking(demoTrackingData);
      setTrackingLogs(demoTrackingData.timeline || []);
      setIsOpen(true);
    }
  };

  const updateTrackingStatus = () => {
    // Simulate real-time status updates
    setTrackingLogs(prev => (prev || []).map(log => {
      if (log.status === 'pending' && Math.random() > 0.5) {
        return {
          ...log,
          status: 'completed',
          timestamp: new Date().toISOString()
        };
      }
      return log;
    }));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <FaClock />;
      case 'assigned': return <FaUser />;
      case 'in-progress': return <FaTruck />;
      case 'completed': return <FaCheckCircle />;
      default: return <FaClock />;
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'Pending';
    return new Date(timestamp).toLocaleString();
  };

  const contactProfessional = () => {
    toast.info(`Calling ${booking?.professional?.name || 'Professional'} at ${booking?.professional?.phone || 'Phone'}`);
  };

  const trackOnMap = () => {
    toast.info('Opening live map tracking...');
  };

  const shareLocation = () => {
    toast.info('Sharing live location...');
  };

  const emergencyContact = () => {
    toast.info('Emergency contact activated!');
  };

  const refreshTracking = () => {
    toast.info('Refreshing tracking data...');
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
            <StatusCard active={true}>
              <StatusIcon status="completed">
                <FaBox />
              </StatusIcon>
              <StatusTitle>Booking Confirmed</StatusTitle>
              <StatusTime>10:30 AM</StatusTime>
              <StatusDescription>Booking confirmed</StatusDescription>
            </StatusCard>
            
            <StatusCard active={true}>
              <StatusIcon status="completed">
                <FaUser />
              </StatusIcon>
              <StatusTitle>Professional Assigned</StatusTitle>
              <StatusTime>10:45 AM</StatusTime>
              <StatusDescription>Rajesh Kumar assigned</StatusDescription>
            </StatusCard>
            
            <StatusCard active={true}>
              <StatusIcon status="in-progress">
                <FaTruck />
              </StatusIcon>
              <StatusTitle>On The Way</StatusTitle>
              <StatusTime>11:00 AM</StatusTime>
              <StatusDescription>5.2 km away</StatusDescription>
            </StatusCard>
            
            <StatusCard active={false}>
              <StatusIcon status="pending">
                <FaCheckCircle />
              </StatusIcon>
              <StatusTitle>Work Complete</StatusTitle>
              <StatusTime>--:--</StatusTime>
              <StatusDescription>Service finished</StatusDescription>
            </StatusCard>
          </StatusCards>

          <ETASection>
            <ETATitle>Estimated Time of Arrival</ETATitle>
            <ETATime>{currentETA} minutes</ETATime>
            <ETADescription>Professional is arriving at your location</ETADescription>
          </ETASection>

          <ProfessionalInfo>
            <ProfessionalHeader>
              <FaUser />
              Assigned Professional
            </ProfessionalHeader>
            <ProfessionalDetails>
              <ProfessionalAvatar>{booking?.professional?.avatar || 'P'}</ProfessionalAvatar>
              <ProfessionalInfoContent>
                <ProfessionalName>{booking?.professional?.name || 'Professional'}</ProfessionalName>
                <ProfessionalRating>
                  <FaStar />
                  {booking?.professional?.rating || '5.0'} ({booking?.professional?.totalJobs || '0'} jobs)
                </ProfessionalRating>
                <ProfessionalContact>
                  <FaPhone />
                  {booking?.professional?.phone || 'Phone not available'}
                </ProfessionalContact>
              </ProfessionalInfoContent>
            </ProfessionalDetails>
          </ProfessionalInfo>

          <TimelineSection>
            <TimelineTitle>
              <FaClock />
              Tracking Details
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
            📍 Live Location - Professional: 5.2 km away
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
            <ActionButton className="secondary" onClick={() => toast.info('Invoice download started')}>
              <FaFileInvoice />
              Invoice
            </ActionButton>
          </ActionButtons>
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default TrackingModal;
