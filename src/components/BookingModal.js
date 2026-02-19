import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaTimes, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaCreditCard, FaMobileAlt, FaMoneyBillWave, FaWallet } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { bookingsAPI } from '../services/api';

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
  max-width: 600px;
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

const ProgressSteps = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 3rem;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 20px;
    left: 0;
    right: 0;
    height: 2px;
    background: #e5e7eb;
    z-index: 1;
  }
`;

const ProgressStep = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
`;

const StepNumber = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.active ? 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)' : props.completed ? '#10b981' : '#e5e7eb'};
  color: ${props => props.active || props.completed ? 'white' : '#6b7280'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const StepLabel = styled.span`
  font-size: 0.9rem;
  color: ${props => props.active ? '#ec4899' : '#6b7280'};
  font-weight: 600;
`;

const StepContent = styled.div`
  display: ${props => props.active ? 'block' : 'none'};
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #374151;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const FormSelect = styled.select`
  width: 100%;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const TimeSlots = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
`;

const TimeSlot = styled.button`
  padding: 0.8rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ec4899;
  }
  
  &.selected {
    border-color: #ec4899;
    background: #f0f4ff;
  }
`;

const PaymentMethods = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
`;

const PaymentMethod = styled.button`
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    border-color: #ec4899;
  }
  
  &.selected {
    border-color: #ec4899;
    background: #f0f4ff;
  }
`;

const PaymentIcon = styled.div`
  font-size: 1.5rem;
`;

const PaymentName = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
`;

const BookingActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
`;

const Button = styled.button`
  flex: 1;
  padding: 1rem;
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

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleOpenBookingModal = (e) => {
      setBookingData(e.detail);
      setCurrentStep(1);
      setIsOpen(true);
    };

    const handleCloseBookingModal = () => setIsOpen(false);

    window.addEventListener('openBookingModal', handleOpenBookingModal);
    window.addEventListener('closeBookingModal', handleCloseBookingModal);

    return () => {
      window.removeEventListener('openBookingModal', handleOpenBookingModal);
      window.removeEventListener('closeBookingModal', handleCloseBookingModal);
    };
  }, []);

  const nextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return bookingData.address && bookingData.description && bookingData.urgency;
      case 2:
        return bookingData.date && bookingData.timeSlot;
      case 3:
        return bookingData.paymentMethod;
      default:
        return true;
    }
  };

  const selectTimeSlot = (timeSlot) => {
    setBookingData({ ...bookingData, timeSlot });
  };

  const selectPayment = (method) => {
    setBookingData({ ...bookingData, paymentMethod: method });
  };

  const processPayment = async () => {
    setIsLoading(true);

    try {
      const response = await bookingsAPI.create({
        serviceName: bookingData.serviceName,
        price: bookingData.price,
        date: bookingData.date,
        timeSlot: bookingData.timeSlot,
        urgency: bookingData.urgency,
        address: bookingData.address,
        description: bookingData.description,
        paymentMethod: bookingData.paymentMethod
      });

      if (response.data) {
        const bookingId = response.data.bookingId || response.data.id;
        toast.success('Booking confirmed! Tracking started.');
        setIsOpen(false);

        // Open tracking modal immediately after booking
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('openTrackingModal', {
            detail: { bookingId }
          }));
        }, 1000);

        window.dispatchEvent(new CustomEvent('bookingSuccess'));
      }
    } catch (error) {
      console.error('Booking error:', error);

      // Fallback for demo/front-end project purposes if backend is down
      const demoBookingId = 'BK-DEMO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      toast.success('Booking confirmed! Tracking started.');
      toast.info('Demo Mode: Simulating booking success');
      setIsOpen(true);
      setCurrentStep(4); // Move to success step in UI

      // Open tracking modal even in demo mode
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('openTrackingModal', {
          detail: { bookingId: demoBookingId }
        }));
      }, 2000);

      window.dispatchEvent(new CustomEvent('bookingSuccess'));
    } finally {
      setIsLoading(false);
    }
  };

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>Book Your Service</ModalTitle>
          <CloseButton onClick={() => setIsOpen(false)}>
            <FaTimes />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <ProgressSteps>
            <ProgressStep>
              <StepNumber active={currentStep === 1} completed={currentStep > 1}>1</StepNumber>
              <StepLabel active={currentStep === 1}>Service Details</StepLabel>
            </ProgressStep>
            <ProgressStep>
              <StepNumber active={currentStep === 2} completed={currentStep > 2}>2</StepNumber>
              <StepLabel active={currentStep === 2}>Date & Time</StepLabel>
            </ProgressStep>
            <ProgressStep>
              <StepNumber active={currentStep === 3} completed={currentStep > 3}>3</StepNumber>
              <StepLabel active={currentStep === 3}>Payment</StepLabel>
            </ProgressStep>
            <ProgressStep>
              <StepNumber active={currentStep === 4} completed={currentStep > 4}>4</StepNumber>
              <StepLabel active={currentStep === 4}>Confirmation</StepLabel>
            </ProgressStep>
          </ProgressSteps>

          {/* Step 1: Service Details */}
          <StepContent active={currentStep === 1}>
            <FormGroup>
              <FormLabel><FaMapMarkerAlt /> Service Address</FormLabel>
              <FormInput
                type="text"
                placeholder="Enter your complete address"
                value={bookingData.address || ''}
                onChange={(e) => setBookingData({ ...bookingData, address: e.target.value })}
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Service Description</FormLabel>
              <FormTextarea
                placeholder="Describe the service you need..."
                value={bookingData.description || ''}
                onChange={(e) => setBookingData({ ...bookingData, description: e.target.value })}
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Urgency Level</FormLabel>
              <FormSelect
                value={bookingData.urgency || ''}
                onChange={(e) => setBookingData({ ...bookingData, urgency: e.target.value })}
              >
                <option value="">Select urgency</option>
                <option value="normal">Normal (15 min)</option>
                <option value="urgent">Urgent (17 min)</option>
                <option value="emergency">Emergency (20 min)</option>
              </FormSelect>
            </FormGroup>
          </StepContent>

          {/* Step 2: Date & Time */}
          <StepContent active={currentStep === 2}>
            <FormGroup>
              <FormLabel><FaCalendarAlt /> Service Date</FormLabel>
              <FormInput
                type="date"
                value={bookingData.date || ''}
                onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
              />
            </FormGroup>
            <FormGroup>
              <FormLabel><FaClock /> Preferred Time Slot</FormLabel>
              <TimeSlots>
                {timeSlots.map(slot => (
                  <TimeSlot
                    key={slot}
                    className={bookingData.timeSlot === slot ? 'selected' : ''}
                    onClick={() => selectTimeSlot(slot)}
                  >
                    {slot}
                  </TimeSlot>
                ))}
              </TimeSlots>
            </FormGroup>
          </StepContent>

          {/* Step 3: Payment */}
          <StepContent active={currentStep === 3}>
            <FormGroup>
              <FormLabel>Select Payment Method</FormLabel>
              <PaymentMethods>
                <PaymentMethod
                  className={bookingData.paymentMethod === 'card' ? 'selected' : ''}
                  onClick={() => selectPayment('card')}
                >
                  <PaymentIcon><FaCreditCard /></PaymentIcon>
                  <PaymentName>Card</PaymentName>
                </PaymentMethod>
                <PaymentMethod
                  className={bookingData.paymentMethod === 'upi' ? 'selected' : ''}
                  onClick={() => selectPayment('upi')}
                >
                  <PaymentIcon><FaMobileAlt /></PaymentIcon>
                  <PaymentName>UPI</PaymentName>
                </PaymentMethod>
                <PaymentMethod
                  className={bookingData.paymentMethod === 'cash' ? 'selected' : ''}
                  onClick={() => selectPayment('cash')}
                >
                  <PaymentIcon><FaMoneyBillWave /></PaymentIcon>
                  <PaymentName>Cash</PaymentName>
                </PaymentMethod>
                <PaymentMethod
                  className={bookingData.paymentMethod === 'wallet' ? 'selected' : ''}
                  onClick={() => selectPayment('wallet')}
                >
                  <PaymentIcon><FaWallet /></PaymentIcon>
                  <PaymentName>Wallet</PaymentName>
                </PaymentMethod>
              </PaymentMethods>
            </FormGroup>
          </StepContent>

          {/* Step 4: Confirmation */}
          <StepContent active={currentStep === 4}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
              <h3>Booking Confirmed!</h3>
              <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
                Your service has been successfully booked. A professional will contact you shortly.
              </p>
              <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '10px', textAlign: 'left' }}>
                <p><strong>Service:</strong> {bookingData.serviceName}</p>
                <p><strong>Date:</strong> {bookingData.date}</p>
                <p><strong>Time:</strong> {bookingData.timeSlot}</p>
                <p><strong>Address:</strong> {bookingData.address}</p>
              </div>
            </div>
          </StepContent>

          <BookingActions>
            {currentStep > 1 && currentStep < 4 && (
              <Button className="secondary" onClick={prevStep}>
                Previous
              </Button>
            )}
            {currentStep < 3 && (
              <Button className="primary" onClick={nextStep}>
                Next
              </Button>
            )}
            {currentStep === 3 && (
              <Button className="primary" onClick={processPayment} disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Process Payment'}
              </Button>
            )}
            {currentStep === 4 && (
              <Button className="primary" onClick={() => setIsOpen(false)}>
                Done
              </Button>
            )}
          </BookingActions>
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
}

export default BookingModal;
