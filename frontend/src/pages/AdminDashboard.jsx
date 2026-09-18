import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Inbox, CreditCard, Mail, IndianRupee, Loader2, RefreshCw,
} from 'lucide-react';
import {
  getToken, clearToken, fetchStats, fetchInquiries, fetchBookings, fetchNewsletter,
} from '../utils/adminApi';

const TABS = [
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'bookings', label: 'Bookings', icon: CreditCard },
  { id: 'newsletter', label: 'Newsletter', icon: Mail },
];

const fmtDate = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  } catch { return iso; }
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('inquiries');
  const [stats, setStats] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [newsletter, setNewsletter] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [s, i, b, n] = await Promise.all([
        fetchStats(), fetchInquiries(), fetchBookings(), fetchNewsletter(),
      ]);
      setStats(s); setInquiries(i); setBookings(b); setNewsletter(n);
    } catch (err) {
      if (err.response?.status === 401) {
        clearToken();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!getToken()) {
      navigate('/admin/login');
      return;
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    clearToken();
    navigate('/admin/login');
  };

  const statCards = stats ? [
    { label: 'Total Inquiries', value: stats.total_inquiries, icon: Inbox },
    { label: 'Paid Bookings', value: stats.paid_bookings, icon: CreditCard },
    { label: 'Newsletter Subs', value: stats.newsletter_subscribers, icon: Mail },
    { label: 'Revenue', value: `₹${stats.revenue_inr.toLocaleString('en-IN')}`, icon: IndianRupee },
  ] : [];

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="admin-header-inner">
          <div className="admin-brand">
            <span className="admin-brand-logo">FERNACE</span>
            <span className="admin-brand-tag">Admin</span>
          </div>
          <div className="admin-header-actions">
            <button className="admin-refresh-btn" onClick={loadAll} data-testid="admin-refresh-button">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button className="admin-logout-btn" onClick={handleLogout} data-testid="admin-logout-button">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <h1 className="admin-page-title">Dashboard</h1>

        <div className="admin-stats-grid">
          {statCards.map((c, idx) => (
            <motion.div
              key={c.label}
              className="admin-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              data-testid={`admin-stat-${idx}`}
            >
              <div className="admin-stat-icon"><c.icon className="w-5 h-5" /></div>
              <div className="admin-stat-value">{c.value ?? '—'}</div>
              <div className="admin-stat-label">{c.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="admin-tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`admin-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
              data-testid={`admin-tab-${t.id}`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="admin-table-wrap">
          {loading ? (
            <div className="admin-loading"><Loader2 className="w-6 h-6 animate-spin" /> Loading...</div>
          ) : (
            <>
              {tab === 'inquiries' && (
                <table className="admin-table" data-testid="admin-inquiries-table">
                  <thead>
                    <tr><th>Date</th><th>Name</th><th>Email</th><th>Service</th><th>Budget</th><th>Message</th></tr>
                  </thead>
                  <tbody>
                    {inquiries.length === 0 ? (
                      <tr><td colSpan={6} className="admin-empty">No inquiries yet.</td></tr>
                    ) : inquiries.map((row, i) => (
                      <tr key={i}>
                        <td>{fmtDate(row.created_at)}</td>
                        <td>{row.name}</td>
                        <td>{row.email}</td>
                        <td>{row.service}</td>
                        <td>{row.budget || '—'}</td>
                        <td className="admin-message-cell">{row.message || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {tab === 'bookings' && (
                <table className="admin-table" data-testid="admin-bookings-table">
                  <thead>
                    <tr><th>Date</th><th>Name</th><th>Email</th><th>Service</th><th>Amount</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {bookings.length === 0 ? (
                      <tr><td colSpan={6} className="admin-empty">No bookings yet.</td></tr>
                    ) : bookings.map((row, i) => (
                      <tr key={i}>
                        <td>{fmtDate(row.created_at)}</td>
                        <td>{row.name}</td>
                        <td>{row.email}</td>
                        <td>{row.service}</td>
                        <td>₹{row.amount}</td>
                        <td>
                          <span className={`admin-badge admin-badge-${row.payment_status === 'paid' ? 'paid' : row.payment_status === 'failed' ? 'failed' : 'pending'}`}>
                            {row.payment_status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {tab === 'newsletter' && (
                <table className="admin-table" data-testid="admin-newsletter-table">
                  <thead>
                    <tr><th>Date</th><th>Email</th></tr>
                  </thead>
                  <tbody>
                    {newsletter.length === 0 ? (
                      <tr><td colSpan={2} className="admin-empty">No subscribers yet.</td></tr>
                    ) : newsletter.map((row, i) => (
                      <tr key={i}>
                        <td>{fmtDate(row.created_at)}</td>
                        <td>{row.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
