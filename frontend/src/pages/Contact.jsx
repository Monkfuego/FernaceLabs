import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';
import { submitInquiry } from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    budget: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitInquiry({
        name: formData.name,
        email: formData.email,
        service: formData.company ? `General (${formData.company})` : 'General Inquiry',
        message: formData.message,
        company: formData.company,
        budget: formData.budget,
      });
      toast.success("Message Sent!", {
        description: "Thanks for reaching out. I'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', company: '', message: '', budget: '' });
    } catch (err) {
      toast.error("Could not send message", {
        description: "Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-contact">
      <section className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Let's Talk</h1>
            <p className="page-description">
              Have a project in mind? Let's discuss how we can work together to bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contact-content" ref={ref}>
        <div className="container">
          <div className="contact-grid">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="contact-info-title">Get in Touch</h2>
              <p className="contact-info-text">
                Whether you need an AI solution, a new website, or complete digital transformation, I'm here to help.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <Mail className="w-5 h-5" />
                  <div>
                    <div className="contact-detail-label">Email</div>
                    <a href="mailto:contact@fernacelabs.com" className="contact-detail-value">
                      contact@fernacelabs.com
                    </a>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <MapPin className="w-5 h-5" />
                  <div>
                    <div className="contact-detail-label">Location</div>
                    <div className="contact-detail-value">Available Worldwide</div>
                  </div>
                </div>
              </div>

              <div className="contact-response-time">
                <p className="font-medium">Response Time</p>
                <p className="text-sm opacity-70">Typically within 24 hours</p>
              </div>
            </motion.div>

            <motion.div
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form-group">
                  <label htmlFor="name" className="contact-form-label">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="contact-form-input"
                    placeholder="Your name"
                    data-testid="contact-name-input"
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="email" className="contact-form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="contact-form-input"
                    placeholder="your@email.com"
                    data-testid="contact-email-input"
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="company" className="contact-form-label">Company (Optional)</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="contact-form-input"
                    placeholder="Your company name"
                    data-testid="contact-company-input"
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="budget" className="contact-form-label">Project Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="contact-form-input"
                    data-testid="contact-budget-select"
                  >
                    <option value="">Select a range</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                  </select>
                </div>

                <div className="contact-form-group">
                  <label htmlFor="message" className="contact-form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="contact-form-input"
                    placeholder="Tell me about your project..."
                    data-testid="contact-message-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="contact-form-submit"
                  data-testid="contact-submit-button"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4 ml-2" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
