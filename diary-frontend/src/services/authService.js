// src/services/authService.js
import API from '../api/axiosConfig';

// Register a new user
export const register = async (data) => {
  return API.post('/users/register', data);
};

// Login existing user
export const login = async (data) => {
  return API.post('/users/login', data);
};

// Logout (clear local storage)
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userEmail');
};

// Get current user token info
export const getToken = () => {
  return localStorage.getItem('token');
};
