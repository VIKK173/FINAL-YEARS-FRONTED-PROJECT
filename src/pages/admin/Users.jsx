import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaSearch, FaFilter, FaUserEdit, FaTrash, FaCheckCircle, FaTimesCircle, FaEnvelope, FaPhone } from 'react-icons/fa';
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

const Controls = styled.div`
  display: flex;
  gap: 1rem;
`;

const SearchInput = styled.div`
  display: flex;
  align-items: center;
  background: #f1f5f9;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  width: 300px;
  
  input {
    border: none;
    background: transparent;
    margin-left: 0.5rem;
    width: 100%;
    outline: none;
  }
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
  vertical-align: middle;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  background: #3b82f6;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
`;

const RoleBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  
  background: ${props => props.role === 'admin' ? '#fee2e2' : '#dbeafe'};
  color: ${props => props.role === 'admin' ? '#991b1b' : '#1e40af'};
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background 0.2s;
  
  &:hover {
    background: #f1f5f9;
  }
  
  &.edit { color: #3b82f6; }
  &.delete { color: #ef4444; }
`;

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('authToken');
            // In a real scenario, use the API. For now, we might fall back to mock data if API fails or backend isn't ready.
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

            try {
                const response = await axios.get(`${API_URL}/admin/users`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data.users) {
                    setUsers(response.data.users);
                } else {
                    // Fallback if structure is different
                    setUsers([]);
                }
            } catch (err) {
                console.warn("API/Auth failed, using mock data for demo", err);
                // Mock data
                setUsers([
                    { id: 1, name: 'Admin User', email: 'admin@servicehub.com', role: 'admin', memberSince: '2024-01-01' },
                    { id: 2, name: 'John Doe', email: 'john@example.com', role: 'user', phone: '+1234567890', memberSince: '2024-02-15' },
                    { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'user', phone: '+0987654321', memberSince: '2024-03-10' },
                ]);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching users:', error);
            setLoading(false);
        }
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(user => user.id !== id));
            toast.success('User deleted successfully');
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Container>
            <Header>
                <Title>User Management</Title>
                <Controls>
                    <SearchInput>
                        <FaSearch color="#94a3b8" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </SearchInput>
                    <button style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600 }}>
                        <FaCheckCircle style={{ marginRight: '0.5rem' }} /> Add User
                    </button>
                </Controls>
            </Header>

            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <thead>
                        <tr>
                            <Th>User</Th>
                            <Th>Contact</Th>
                            <Th>Role</Th>
                            <Th>Joined Date</Th>
                            <Th>Actions</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map((user) => (
                            <tr key={user.id}>
                                <Td>
                                    <UserInfo>
                                        <Avatar>{user.name.charAt(0)}</Avatar>
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{user.name}</div>
                                            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>ID: {user.id}</div>
                                        </div>
                                    </UserInfo>
                                </Td>
                                <Td>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                            <FaEnvelope color="#94a3b8" /> {user.email}
                                        </div>
                                        {user.phone && (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                                <FaPhone color="#94a3b8" /> {user.phone}
                                            </div>
                                        )}
                                    </div>
                                </Td>
                                <Td>
                                    <RoleBadge role={user.role}>{user.role}</RoleBadge>
                                </Td>
                                <Td>{new Date(user.memberSince).toLocaleDateString()}</Td>
                                <Td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <ActionButton className="edit" onClick={() => toast.info(`Editing user ${user.id}`)}>
                                            <FaUserEdit />
                                        </ActionButton>
                                        <ActionButton className="delete" onClick={() => handleDelete(user.id)}>
                                            <FaTrash />
                                        </ActionButton>
                                    </div>
                                </Td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </Container>
    );
};

export default Users;
