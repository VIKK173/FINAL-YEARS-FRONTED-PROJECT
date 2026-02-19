import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaSearch, FaFilter, FaEye, FaEdit } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';

const Container = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const Title = styled.h2`
  margin: 0;
  color: #1e293b;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 1rem;
  background: #f8fafc;
  color: #64748b;
  font-weight: 600;
  border-bottom: 2px solid #e2e8f0;
`;

const Td = styled.td`
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  color: #334155;
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 500;
  
  background: ${props => {
        switch (props.status) {
            case 'completed': return '#dcfce7';
            case 'pending': return '#fef3c7';
            case 'in-progress': return '#dbeafe';
            case 'cancelled': return '#fee2e2';
            default: return '#f1f5f9';
        }
    }};
  
  color: ${props => {
        switch (props.status) {
            case 'completed': return '#166534';
            case 'pending': return '#92400e';
            case 'in-progress': return '#1e40af';
            case 'cancelled': return '#991b1b';
            default: return '#64748b';
        }
    }};
`;

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem('authToken');
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
            const response = await axios.get(`${API_URL}/admin/bookings`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBookings(response.data.bookings || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            // toast.error('Failed to fetch bookings');
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('authToken');
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
            await axios.put(`${API_URL}/admin/bookings/${id}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success('Booking status updated');
            fetchBookings();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    return (
        <Container>
            <Header>
                <Title>Booking Management</Title>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button style={{ padding: '0.5rem 1rem', background: '#f1f5f9', border: 'none', borderRadius: '6px' }}>
                        <FaFilter /> Filter
                    </button>
                    <button style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px' }}>
                        Export CSV
                    </button>
                </div>
            </Header>

            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <thead>
                        <tr>
                            <Th>Booking ID</Th>
                            <Th>User</Th>
                            <Th>Service</Th>
                            <Th>Date</Th>
                            <Th>Amount</Th>
                            <Th>Status</Th>
                            <Th>Actions</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <Td>{booking.id}</Td>
                                <Td>{booking.userId}</Td>
                                <Td>{booking.serviceName}</Td>
                                <Td>{new Date(booking.date).toLocaleDateString()}</Td>
                                <Td>₹{booking.price}</Td>
                                <Td>
                                    <StatusBadge status={booking.status}>{booking.status}</StatusBadge>
                                </Td>
                                <Td>
                                    <select
                                        value={booking.status}
                                        onChange={(e) => handleStatusUpdate(booking.id, e.target.value)}
                                        style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid #e2e8f0' }}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </Td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </Container>
    );
};

export default Bookings;
