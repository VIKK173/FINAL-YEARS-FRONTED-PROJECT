import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaUsers, FaBox, FaMoneyBillWave, FaCalendar, FaCheckCircle, FaClock } from 'react-icons/fa';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import axios from 'axios';
import { mockStats } from '../../data/mockData';
import { toast } from 'react-toastify';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const PageHeader = styled.div`
  margin-bottom: 1rem;
  
  h2 {
    font-size: 1.875rem;
    font-weight: 800;
    color: #1e293b;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #64748b;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 20px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${props => props.color || '#3b82f6'};
  }
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => `${props.color}15`};
  color: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  margin-bottom: 1rem;
`;

const StatValue = styled.div`
  font-size: 2.25rem;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.025em;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);

  h3 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
`;

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const mockStats = {
                totalUsers: 1250,
                totalProviders: 45,
                totalServices: 12,
                totalBookings: 342,
                totalRevenue: 450000,
                activeBookings: 12,
                pendingBookings: 5,
                completedBookings: 325
            };

            const token = localStorage.getItem('authToken');
            try {
                const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
                const response = await axios.get(`${API_URL}/admin/stats`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(response.data);
            } catch (err) {
                console.warn('API fetch failed, using mock data', err);
                setStats(mockStats);
                toast.info('Demo Mode: Showing dashboard sample data');
            }

            setLoading(false);
        } catch (error) {
            console.error('Error loading stats:', error);
            setLoading(false);
        }
    };

    if (loading) return <div>Loading dashboard...</div>;
    if (!stats) return <div>Error loading data</div>;

    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Revenue (₹)',
                data: [12000, 19000, 15000, 25000, 22000, 30000],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderRadius: 8,
            },
        ],
    };

    const pieData = {
        labels: ['Completed', 'Active', 'Pending'],
        datasets: [
            {
                data: [stats.completedBookings, stats.activeBookings, stats.pendingBookings],
                backgroundColor: ['#10b981', '#3b82f6', '#f59e0b'],
                borderWidth: 0,
                hoverOffset: 4
            },
        ],
    };

    return (
        <DashboardContainer>
            <PageHeader>
                <h2>Good Morning, Admin</h2>
                <p>Here's what's happening with ServiceHub today.</p>
            </PageHeader>

            <StatsGrid>
                <StatCard color="#3b82f6">
                    <StatIcon color="#3b82f6"><FaMoneyBillWave /></StatIcon>
                    <StatLabel>Total Revenue</StatLabel>
                    <StatValue>₹{(stats.totalRevenue / 1000).toFixed(1)}K</StatValue>
                </StatCard>
                <StatCard color="#10b981">
                    <StatIcon color="#10b981"><FaUsers /></StatIcon>
                    <StatLabel>Active Users</StatLabel>
                    <StatValue>{stats.totalUsers}</StatValue>
                </StatCard>
                <StatCard color="#f59e0b">
                    <StatIcon color="#f59e0b"><FaCalendar /></StatIcon>
                    <StatLabel>Total Bookings</StatLabel>
                    <StatValue>{stats.totalBookings}</StatValue>
                </StatCard>
                <StatCard color="#8b5cf6">
                    <StatIcon color="#8b5cf6"><FaBox /></StatIcon>
                    <StatLabel>Service Providers</StatLabel>
                    <StatValue>{stats.totalProviders}</StatValue>
                </StatCard>
            </StatsGrid>

            <ChartsGrid>
                <Card>
                    <h3>Revenue Growth</h3>
                    <div style={{ height: '300px' }}>
                        <Bar
                            data={barData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { display: false }
                                },
                                scales: {
                                    y: {
                                        beginAtZero: true,
                                        grid: { color: 'rgba(0,0,0,0.05)' }
                                    },
                                    x: { grid: { display: false } }
                                }
                            }}
                        />
                    </div>
                </Card>
                <Card>
                    <h3>Booking Status</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        <Pie
                            data={pieData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { position: 'bottom' }
                                }
                            }}
                        />
                    </div>
                </Card>
            </ChartsGrid>
        </DashboardContainer>
    );
};

export default Dashboard;
