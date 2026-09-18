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
