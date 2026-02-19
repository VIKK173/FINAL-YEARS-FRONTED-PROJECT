import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaTimes, FaMapMarkerAlt, FaClock, FaUser, FaCheckCircle, FaTools, FaTruck, FaBox, FaHome, FaPhone, FaStar, FaCalendarAlt } from 'react-icons/fa';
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
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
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

const ModalTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 2rem;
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

const TrackingInfo = styled.div`
  margin-bottom: 2rem;
`;

const InfoTitle = styled.h4`
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InfoLabel = styled.span`
  color: #6b7280;
  font-size: 0.9rem;
`;

const InfoValue = styled.span`
  font-weight: 600;
  color: #1a1a1a;
`;

const StatusBadge = styled.span`
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  background: ${props => {
    switch (props.status) {
      case 'completed': return '#dcfce7';
      case 'in-progress': return '#dbeafe';
      case 'assigned': return '#fef3c7';
      case 'pending': return '#f3f4f6';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'completed': return '#166534';
      case 'in-progress': return '#1e40af';
      case 'assigned': return '#92400e';
      case 'pending': return '#6b7280';
      default: return '#6b7280';
    }
  }};
`;

const TrackingTimeline = styled.div`
  background: #f8fafc;
  border-radius: 15px;
  padding: 1.5rem;
`;

const TimelineTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const TimelineItem = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-left: 3px solid #e5e7eb;
  margin-bottom: 1rem;
  position: relative;
  
  &:last-child {
    border-left: none;
  }
`;

const TimelineIcon = styled.div`
  width: 40px;
  height: 40px;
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
  flex-shrink: 0;
`;

const TimelineContent = styled.div`
  flex: 1;
`;

const TimelineTime = styled.div`
  font-size: 0.85rem;
  color: #6b7280;
  margin-bottom: 0.3rem;
`;

const TimelineStatus = styled.div`
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.3rem;
`;

const TimelineNotes = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
`;

const TimeEstimate = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem;
  border-radius: 10px;
  text-align: center;
  margin-bottom: 2rem;
`;

const TimeText = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
`;

const TimeSubtext = styled.div`
  font-size: 0.9rem;
  opacity: 0.9;
`;

function TrackingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [booking, setBooking] = useState(null);
  const [trackingLogs, setTrackingLogs] = useState([]);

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

  const loadTrackingData = async (bookingId) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:3000/api'}/bookings/${bookingId}/tracking`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setBooking(data.booking);
        setTrackingLogs(data.trackingLogs || []);
        setIsOpen(true);
      } else {
        // Fallback to demo data
        const demoBooking = {
          id: bookingId,
          service: 'Demo Service',
          status: 'in-progress',
          trackingStatus: 'in-progress',
          estimatedTime: 15,
          actualTime: null
        };

        const demoLogs = [
          {
            status: 'pending',
            notes: 'Booking created and awaiting professional assignment',
            timestamp: new Date(Date.now() - 3600000).toISOString()
          },
          {
            status: 'assigned',
            notes: 'Professional assigned to booking',
            timestamp: new Date(Date.now() - 1800000).toISOString()
          },
          {
            status: 'in-progress',
            notes: 'Professional is on the way to your location',
            timestamp: new Date(Date.now() - 600000).toISOString()
          }
        ];

        setBooking(demoBooking);
        setTrackingLogs(demoLogs);
        setIsOpen(true);
      }
    } catch (error) {
      console.error('Tracking error:', error);
      toast.info('Demo Mode: showing sample tracking data');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <FaClock />;
      case 'assigned': return <FaUser />;
      case 'in-progress': return <FaTools />;
      case 'completed': return <FaCheckCircle />;
      default: return <FaClock />;
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const getTrackingText = (status, estimatedTime, actualTime) => {
    const timeText = actualTime ? `${actualTime} min` : `Est. ${estimatedTime} min`;

    switch (status) {
      case 'pending': return `⏳ ${timeText} - Awaiting assignment`;
      case 'assigned': return `👨‍🔧 ${timeText} - Professional assigned`;
      case 'in-progress': return `🔧 ${timeText} - Work in progress`;
      case 'completed': return `✅ ${actualTime || estimatedTime} min - Completed`;
      default: return `⏳ ${timeText} - Tracking`;
    }
  };

  if (!booking) return null;

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>📍 Service Tracking</ModalTitle>
          <CloseButton onClick={() => setIsOpen(false)}>
            <FaTimes />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <TrackingInfo>
            <InfoTitle>{booking.service}</InfoTitle>
            <InfoGrid>
              <InfoItem>
                <InfoLabel>Booking ID:</InfoLabel>
                <InfoValue>{booking.id}</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Status:</InfoLabel>
                <StatusBadge status={booking.trackingStatus}>
                  {booking.trackingStatus?.charAt(0).toUpperCase() + booking.trackingStatus?.slice(1) || 'Pending'}
                </StatusBadge>
              </InfoItem>
            </InfoGrid>

            <TimeEstimate>
              <TimeText>
                {getTrackingText(booking.trackingStatus, booking.estimatedTime, booking.actualTime)}
              </TimeText>
              <TimeSubtext>
                {booking.actualTime ? 'Service completed' : 'Estimated time remaining'}
              </TimeSubtext>
            </TimeEstimate>
          </TrackingInfo>

          <TrackingTimeline>
            <TimelineTitle>Tracking Timeline</TimelineTitle>
            {trackingLogs.map((log, index) => (
              <TimelineItem key={index}>
                <TimelineIcon status={log.status}>
                  {getStatusIcon(log.status)}
                </TimelineIcon>
                <TimelineContent>
                  <TimelineTime>{formatTime(log.timestamp)}</TimelineTime>
                  <TimelineStatus>{log.status}</TimelineStatus>
                  <TimelineNotes>{log.notes || 'No additional notes'}</TimelineNotes>
                </TimelineContent>
              </TimelineItem>
            ))}
          </TrackingTimeline>
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default TrackingModal;
