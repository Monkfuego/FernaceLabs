import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send } from 'lucide-react';
import { toast } from 'sonner';
import { subscribeNewsletter } from '../utils/api';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await subscribeNewsletter(email);
      toast.success("Subscribed!", {
        description: "You've been added to our newsletter.",
      });
      setEmail('');
    } catch (err) {
      toast.error("Subscription failed", {
        description: "Please try again in a moment.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="newsletter-section" ref={ref}>
      <div className="container">
        <motion.div
          className="newsletter-card"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <div className="newsletter-content">
            <h2 className="newsletter-title">Stay Updated</h2>
            <p className="newsletter-description">
              Get insights on AI, web development, and digital strategy delivered to your inbox.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="newsletter-button"
            >
              {isLoading ? 'Subscribing...' : 'Subscribe'}
              <Send className="w-4 h-4 ml-2" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
