import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Loader2 } from 'lucide-react';
import { createCheckout } from '../utils/api';
import { toast } from 'sonner';

const BookingModal = ({ isOpen, onClose, service }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { checkout_url } = await createCheckout({
        service,
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });
      window.location.href = checkout_url;
    } catch (err) {
      toast.error('Something went wrong', {
        description: 'Could not start checkout. Please try again.',
      });
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="booking-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="booking-modal-overlay"
        >
          <motion.div
            className="booking-modal"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-testid="booking-modal"
          >
            <button className="booking-modal-close" onClick={onClose} data-testid="booking-modal-close">
              <X className="w-5 h-5" />
            </button>

            <div className="booking-modal-header">
              <div className="booking-modal-icon">
                <Calendar className="w-6 h-6" />
              </div>
              <h2 className="booking-modal-title">Book a Call</h2>
              <p className="booking-modal-subtitle">
                For <strong>{service}</strong> — secure your 30-min consultation for just <strong>$5</strong>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="booking-modal-form">
              <div className="booking-form-group">
                <label className="booking-form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="booking-form-input"
                  data-testid="booking-name-input"
                />
              </div>
              <div className="booking-form-group">
                <label className="booking-form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="booking-form-input"
                  data-testid="booking-email-input"
                />
              </div>
              <div className="booking-form-group">
                <label className="booking-form-label">What do you need? (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell me briefly about your project..."
                  className="booking-form-input"
                  data-testid="booking-message-input"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="booking-form-submit"
                data-testid="booking-submit-button"
              >
                {isLoading ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Redirecting to payment...</>
                ) : (
                  <>Pay $5 &amp; Book Call</>
                )}
              </button>
              <p className="booking-modal-note">
                Secure payment via Stripe. You'll be redirected to complete your booking.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
