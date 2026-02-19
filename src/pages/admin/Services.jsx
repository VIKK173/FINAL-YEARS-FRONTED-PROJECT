import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaSearch, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import { mockServices } from '../../data/mockData';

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

const ServiceImage = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  background: #f1f5f9;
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

const StatusToggle = styled.button`
  background: ${props => props.active ? '#dcfce7' : '#fee2e2'};
  color: ${props => props.active ? '#166534' : '#991b1b'};
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #475569;
  }
  
  input, textarea, select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 1rem;
    
    &:focus {
      outline: none;
      border-color: #3b82f6;
    }
  }
`;

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        description: '',
        imageUrl: '',
        isActive: true
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const token = localStorage.getItem('authToken');
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

            const response = await axios.get(`${API_URL}/admin/services`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setServices(response.data.services || []);
            setLoading(false);
        } catch (error) {
            console.warn('Error fetching services, using mock data:', error);
            setServices(mockServices);
            toast.info('Demo Mode: Showing sample services');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('authToken');
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

            if (editingService) {
                await axios.put(`${API_URL}/admin/services/${editingService.id}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Service updated successfully');
            } else {
                await axios.post(`${API_URL}/admin/services`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Service created successfully');
            }

            setIsModalOpen(false);
            fetchServices();
            resetForm();
        } catch (error) {
            console.error('Error saving service:', error);
            toast.error('Failed to save service');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
            try {
                const token = localStorage.getItem('authToken');
                const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

                await axios.delete(`${API_URL}/admin/services/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                toast.success('Service deleted successfully');
                fetchServices();
            } catch (error) {
                toast.error('Failed to delete service');
            }
        }
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData({
            name: service.name,
            category: service.category,
            price: service.price,
            description: service.description,
            imageUrl: service.imageUrl,
            isActive: service.isActive
        });
        setIsModalOpen(true);
    };

    const resetForm = () => {
        setEditingService(null);
        setFormData({
            name: '',
            category: '',
            price: '',
            description: '',
            imageUrl: '',
            isActive: true
        });
    };

    const filteredServices = services.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Container>
            <Header>
                <Title>Service Management</Title>
                <Controls>
                    <SearchInput>
                        <FaSearch color="#94a3b8" />
                        <input
                            type="text"
                            placeholder="Search services..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </SearchInput>
                    <button
                        onClick={() => { resetForm(); setIsModalOpen(true); }}
                        style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <FaPlus /> Add Service
                    </button>
                </Controls>
            </Header>

            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <thead>
                        <tr>
                            <Th>Image</Th>
                            <Th>Name</Th>
                            <Th>Category</Th>
                            <Th>Price</Th>
                            <Th>Status</Th>
                            <Th>Actions</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredServices.map((service) => (
                            <tr key={service.id}>
                                <Td>
                                    <ServiceImage src={service.imageUrl || 'https://via.placeholder.com/60'} alt={service.name} />
                                </Td>
                                <Td>
                                    <div style={{ fontWeight: 600 }}>{service.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: '#64748b' }}>{service.description.substring(0, 50)}...</div>
                                </Td>
                                <Td style={{ textTransform: 'capitalize' }}>{service.category}</Td>
                                <Td>₹{service.price}</Td>
                                <Td>
                                    <StatusToggle active={service.isActive} onClick={() => handleEdit({ ...service, isActive: !service.isActive })}>
                                        {service.isActive ? 'Active' : 'Inactive'}
                                    </StatusToggle>
                                </Td>
                                <Td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <ActionButton className="edit" onClick={() => handleEdit(service)}>
                                            <FaEdit />
                                        </ActionButton>
                                        <ActionButton className="delete" onClick={() => handleDelete(service.id)}>
                                            <FaTrash />
                                        </ActionButton>
                                    </div>
                                </Td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            {isModalOpen && (
                <ModalOverlay onClick={() => setIsModalOpen(false)}>
                    <ModalContent onClick={e => e.stopPropagation()}>
                        <h3 style={{ marginBottom: '1.5rem' }}>{editingService ? 'Edit Service' : 'Add New Service'}</h3>
                        <form onSubmit={handleSubmit}>
                            <FormGroup>
                                <label>Service Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </FormGroup>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <FormGroup>
                                    <label>Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        <option value="plumbing">Plumbing</option>
                                        <option value="electrical">Electrical</option>
                                        <option value="cleaning">Cleaning</option>
                                        <option value="carpentry">Carpentry</option>
                                        <option value="painting">Painting</option>
                                    </select>
                                </FormGroup>
                                <FormGroup>
                                    <label>Price (₹)</label>
                                    <input
                                        type="number"
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        required
                                    />
                                </FormGroup>
                            </div>
                            <FormGroup>
                                <label>Description</label>
                                <textarea
                                    rows="3"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </FormGroup>
                            <FormGroup>
                                <label>Image URL</label>
                                <input
                                    type="text"
                                    value={formData.imageUrl}
                                    onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                                    placeholder="https://..."
                                />
                            </FormGroup>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={{ flex: 1, padding: '0.75rem', border: '1px solid #e2e8f0', background: 'white', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    style={{ flex: 1, padding: '0.75rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                                >
                                    {editingService ? 'Update Service' : 'Create Service'}
                                </button>
                            </div>
                        </form>
                    </ModalContent>
                </ModalOverlay>
            )}
        </Container>
    );
};

export default Services;
