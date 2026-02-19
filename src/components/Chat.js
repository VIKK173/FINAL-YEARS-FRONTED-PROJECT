import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { FaComments, FaTimes, FaPaperPlane, FaUser, FaRobot } from 'react-icons/fa';

const ChatContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: #f8fafc;
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  padding: 2rem;
  border-radius: 20px 20px 0 0;
  text-align: center;
`;

const ChatTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
`;

const ChatSubtitle = styled.p`
  opacity: 0.9;
`;

const ChatWindow = styled.div`
  background: white;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.08);
  max-width: 800px;
  margin: 0 auto;
  height: 600px;
  display: flex;
  flex-direction: column;
`;

const MessagesContainer = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Message = styled.div`
  display: flex;
  gap: 1rem;
  max-width: 70%;
  ${props => props.isUser ? 'align-self: flex-end;' : 'align-self: flex-start;'}
`;

const MessageAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.isUser ? 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)' : '#e5e7eb'};
  color: ${props => props.isUser ? 'white' : '#6b7280'};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const MessageContent = styled.div`
  flex: 1;
`;

const MessageBubble = styled.div`
  background: ${props => props.isUser ? 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)' : '#f3f4f6'};
  color: ${props => props.isUser ? 'white' : '#1a1a1a'};
  padding: 1rem 1.5rem;
  border-radius: 20px;
  margin-bottom: 0.3rem;
`;

const MessageTime = styled.div`
  font-size: 0.8rem;
  color: #6b7280;
  text-align: ${props => props.isUser ? 'right' : 'left'};
`;

const InputContainer = styled.div`
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
  display: flex;
  gap: 1rem;
`;

const MessageInput = styled.input`
  flex: 1;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 25px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #ec4899;
  }
`;

const SendButton = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const WelcomeMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #6b7280;
`;

const QuickActions = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 1rem;
  flex-wrap: wrap;
`;

const QuickAction = styled.button`
  padding: 0.5rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 20px;
  background: white;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ec4899;
    color: #ec4899;
  }
`;

function Chat() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Add welcome message
    const welcomeMessage = {
      id: Date.now(),
      text: 'Hello! Welcome to Service Hub Live Chat. How can I help you today?',
      isUser: false,
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = (messageText) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('booking') || lowerMessage.includes('book')) {
      return {
        id: Date.now(),
        text: 'I can help you book a service! Please visit our Services page to browse available services and click "Book Now" on any service you need. You can also tell me what service you\'re looking for.',
        isUser: false,
        timestamp: new Date()
      };
    }

    if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      return {
        id: Date.now(),
        text: 'Our service prices start from ₹299 for basic services and go up to ₹2499 for specialized services. Each service has its pricing listed on the Services page. Would you like me to help you find a specific service?',
        isUser: false,
        timestamp: new Date()
      };
    }

    if (lowerMessage.includes('time') || lowerMessage.includes('when')) {
      return {
        id: Date.now(),
        text: 'Our service times are very efficient! Normal services take about 15 minutes, urgent services 17 minutes, and emergency services 20 minutes. We offer same-day service and flexible time slots from 9 AM to 6 PM.',
        isUser: false,
        timestamp: new Date()
      };
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('phone')) {
      return {
        id: Date.now(),
        text: 'You can reach us at +91 9153167088 (Mon-Sat: 9AM-6PM) or email us at support@servicehub.com. You can also use the contact form on our website.',
        isUser: false,
        timestamp: new Date()
      };
    }

    return {
      id: Date.now(),
      text: 'Thank you for your message! Our team is here to help. For booking services, please visit our Services page. For urgent assistance, call us at +91 9153167088. Is there anything specific I can help you with?',
      isUser: false,
      timestamp: new Date()
    };
  };

  const handleQuickAction = (action) => {
    sendMessage(action);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <ChatContainer>
      <ChatHeader>
        <ChatTitle>Live Chat Support</ChatTitle>
        <ChatSubtitle>We're here to help you 24/7</ChatSubtitle>
      </ChatHeader>

      <ChatWindow>
        <MessagesContainer>
          {messages.length === 1 && (
            <WelcomeMessage>
              <h3>How can we help you today?</h3>
              <QuickActions>
                <QuickAction onClick={() => handleQuickAction('I want to book a service')}>
                  Book a Service
                </QuickAction>
                <QuickAction onClick={() => handleQuickAction('What are your service prices?')}>
                  Service Prices
                </QuickAction>
                <QuickAction onClick={() => handleQuickAction('How long does service take?')}>
                  Service Time
                </QuickAction>
                <QuickAction onClick={() => handleQuickAction('I need to contact support')}>
                  Contact Support
                </QuickAction>
              </QuickActions>
            </WelcomeMessage>
          )}

          {messages.map(message => (
            <Message key={message.id} isUser={message.isUser}>
              <MessageAvatar isUser={message.isUser}>
                {message.isUser ? <FaUser /> : <FaRobot />}
              </MessageAvatar>
              <MessageContent>
                <MessageBubble isUser={message.isUser}>
                  {message.text}
                </MessageBubble>
                <MessageTime isUser={message.isUser}>
                  {formatTime(message.timestamp)}
                </MessageTime>
              </MessageContent>
            </Message>
          ))}

          {isTyping && (
            <Message isUser={false}>
              <MessageAvatar isUser={false}>
                <FaRobot />
              </MessageAvatar>
              <MessageContent>
                <MessageBubble isUser={false}>
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </MessageBubble>
              </MessageContent>
            </Message>
          )}

          <div ref={messagesEndRef} />
        </MessagesContainer>

        <InputContainer>
          <MessageInput
            type="text"
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputMessage)}
          />
          <SendButton onClick={() => sendMessage(inputMessage)}>
            <FaPaperPlane />
          </SendButton>
        </InputContainer>
      </ChatWindow>

      <style jsx>{`
        .typing-indicator {
          display: flex;
          gap: 4px;
        }
        
        .typing-indicator span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: currentColor;
          animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-indicator span:nth-child(1) {
          animation-delay: -0.32s;
        }
        
        .typing-indicator span:nth-child(2) {
          animation-delay: -0.16s;
        }
        
        @keyframes typing {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </ChatContainer>
  );
}

export default Chat;
