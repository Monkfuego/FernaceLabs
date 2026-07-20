import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const submitInquiry = async (data) => {
  const res = await axios.post(`${API}/inquiries`, data);
  return res.data;
};

export const subscribeNewsletter = async (email) => {
  const res = await axios.post(`${API}/newsletter`, { email });
  return res.data;
};

export const createCheckout = async (data) => {
  const res = await axios.post(`${API}/payments/checkout`, {
    ...data,
    origin_url: window.location.origin,
  });
  return res.data;
};

export const getPaymentStatus = async (sessionId) => {
  const res = await axios.get(`${API}/payments/status/${sessionId}`);
  return res.data;
};
