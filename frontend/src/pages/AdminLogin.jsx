import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../utils/adminApi';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await adminLogin(username, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg">
        <div className="gradient-blob gradient-blob-1"></div>
        <div className="gradient-blob gradient-blob-2"></div>
      </div>
      <motion.div
        className="admin-login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        data-testid="admin-login-card"
      >
        <div className="admin-login-logo">FERNACE</div>
        <h1 className="admin-login-title">Admin Access</h1>
        <p className="admin-login-subtitle">Sign in to manage your leads &amp; bookings.</p>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="admin-input-group">
            <User className="admin-input-icon" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="admin-input"
              data-testid="admin-username-input"
            />
          </div>
          <div className="admin-input-group">
            <Lock className="admin-input-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="admin-input"
              data-testid="admin-password-input"
            />
          </div>

          {error && <div className="admin-login-error" data-testid="admin-login-error">{error}</div>}

          <button type="submit" disabled={isLoading} className="admin-login-button" data-testid="admin-login-button">
            {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Signing in...</> : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
