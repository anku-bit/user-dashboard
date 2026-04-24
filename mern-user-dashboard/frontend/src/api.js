import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const getUsers = (params) => API.get('/users', { params });
export const getUser = (id) => API.get(`/users/${id}`);
export const createUser = (data) => API.post('/users', data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const updateStatus = (id, status) => API.patch(`/users/${id}/status`, { status });
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const exportCSV = () => `${API.defaults.baseURL}/users/export-csv`;
