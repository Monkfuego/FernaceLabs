import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const MAILER_URL =
  process.env.REACT_APP_MAILER_URL || (isLocalhost ? 'http://localhost:5001' : '');
export const API = `${BACKEND_URL || ''}/api`;

export const submitInquiry = async (data) => {
  const tasks = [axios.post(`${MAILER_URL}/api/send-inquiry`, data)];
  if (BACKEND_URL) {
    tasks.push(axios.post(`${API}/inquiries`, data).catch(() => null));
  }
  const results = await Promise.all(tasks);
  return results[0].data;
};

export const subscribeNewsletter = async (email) => {
  const res = await axios.post(`${API}/newsletter`, { email });
  return res.data;
};

export const createOrder = async (data) => {
  const res = await axios.post(`${API}/payments/create-order`, data);
  return res.data;
};

export const verifyPayment = async (data) => {
  const res = await axios.post(`${API}/payments/verify`, data);
  return res.data;
};

export const getPaymentStatus = async (orderId) => {
  const res = await axios.get(`${API}/payments/status/${orderId}`);
  return res.data;
};

export const requestBlueprintInsight = async (project) => {
  const res = await axios.post(`${API}/blueprint`, { project });
  return res.data;
};

// Dynamically load the Razorpay checkout script
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
