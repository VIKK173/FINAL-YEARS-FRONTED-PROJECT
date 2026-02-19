import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaStar, FaPhone, FaCheckCircle, FaTimesCircle, FaClock } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import { mockProviders } from '../../data/mockData';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const ProviderCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const Avatar = styled.div`
  width: 60px;
  height: 60px;
  background: #f1f5f9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #64748b;
  font-weight: 700;
`;

const Info = styled.div`
  flex: 1;
  margin-left: 1rem;
`;

const Name = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  color: #1e293b;
`;

const Category = styled.span`
  font-size: 0.875rem;
  color: #64748b;
  background: #f1f5f9;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #f59e0b;
  font-weight: 600;
  margin-top: 0.5rem;
`;

const Stats = styled.div`
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #e2e8f0;
  padding-top: 1rem;
  margin-top: auto;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-weight: 700;
  color: #1e293b;
`;

const StatLabel = styled.div`
  font-size: 0.75rem;
  color: #64748b;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const Button = styled.button`
  flex: 1;
  padding: 0.5rem;
  border-radius: 6px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  
  &.approve {
    background: #dcfce7;
    color: #166534;
  }
  
  &.reject {
    background: #fee2e2;
    color: #991b1b;
  }
`;

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
      const response = await axios.get(`${API_URL}/admin/providers`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProviders(response.data.providers || []);
      setLoading(false);
    } catch (error) {
      console.warn('Error fetching providers, using mock data:', error);
      setProviders(mockProviders);
      toast.info('Demo Mode: Showing sample providers');
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const token = localStorage.getItem('authToken');
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
      await axios.put(`${API_URL}/admin/providers/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Provider ${status === 'active' ? 'approved' : 'rejected'}`);
      fetchProviders();
    } catch (error) {
      toast.error('Failed to update provider status');
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Service Providers</h2>
      <Grid>
        {providers.map((provider) => (
          <ProviderCard key={provider.id}>
            <Header>
              <Avatar>{provider.name.charAt(0)}</Avatar>
              <Info>
                <Name>{provider.name}</Name>
                <div style={{ marginTop: '0.25rem' }}>
                  <Category>{provider.category}</Category>
                </div>
                <Rating>
                  <FaStar /> {provider.rating}
                </Rating>
              </Info>
              {provider.status === 'active' ? (
                <FaCheckCircle style={{ color: '#10b981' }} />
              ) : (
                <FaClock style={{ color: '#f59e0b' }} />
              )}
            </Header>

            <Stats>
              <StatItem>
                <StatValue>{provider.totalJobs || 0}</StatValue>
                <StatLabel>Jobs</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>₹0</StatValue>
                <StatLabel>Earnings</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{provider.status}</StatValue>
                <StatLabel>Status</StatLabel>
              </StatItem>
            </Stats>

            {provider.status === 'pending' && (
              <Actions>
                <Button className="approve" onClick={() => handleStatusUpdate(provider.id, 'active')}>Approve</Button>
                <Button className="reject" onClick={() => handleStatusUpdate(provider.id, 'rejected')}>Reject</Button>
              </Actions>
            )}
          </ProviderCard>
        ))}
      </Grid>
    </div>
  );
};

export default Providers;
