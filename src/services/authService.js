// src/services/authService.js
import api from '@/api/client';

export const login = async ({ email, password }) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const register = async ({ email, password, name }) => {
  const { data } = await api.post('/auth/register', { email, password, name });
  return data;
};

export const me = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

export const logout = async () => {
  const { data } = await api.post('/auth/logout');
  return data;
};
