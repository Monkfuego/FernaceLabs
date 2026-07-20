import axios from 'axios';
import { API } from './api';

const TOKEN_KEY = 'rexx_admin_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

const authHeaders = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });

export const adminLogin = async (username, password) => {
  const res = await axios.post(`${API}/auth/login`, { username, password });
  setToken(res.data.token);
  return res.data;
};

export const fetchMe = async () => {
  const res = await axios.get(`${API}/auth/me`, authHeaders());
  return res.data;
};

export const fetchStats = async () => {
  const res = await axios.get(`${API}/admin/stats`, authHeaders());
  return res.data;
};

export const fetchInquiries = async () => {
  const res = await axios.get(`${API}/admin/inquiries`, authHeaders());
  return res.data;
};

export const fetchBookings = async () => {
  const res = await axios.get(`${API}/admin/bookings`, authHeaders());
  return res.data;
};

export const fetchNewsletter = async () => {
  const res = await axios.get(`${API}/admin/newsletter`, authHeaders());
  return res.data;
};
