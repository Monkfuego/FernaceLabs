import React from 'react';
import { motion } from 'framer-motion';

const CLIENT_REVIEWS = [
  {
    initials: 'SS',
    name: 'Siddharth Sharma',
    role: 'Director, Surgical & Scientific Solutions',
    outcome: '+185% Inbound Orders',
    quote:
      'Fernace Labs replaced our outdated catalog with a fast, structured storefront and quote engine. Hospitals and clinics across India now order directly without phone back-and-forth.',
  },
  {
    initials: 'JP',
    name: 'Jason Pierson',
    role: 'Managing Partner, Pierson LLC (Pretoria)',
    outcome: 'Global Flagship Launch',
    quote:
      'Clean, authoritative, and zero fluff. Every detail of our corporate flagship was built to earn trust with enterprise clients from the first scroll.',
  },
  {
    initials: 'AK',
    name: 'Dr. Ananya Kulkarni',
    role: 'Founder, Aura Aesthetics Clinic',
    outcome: '90% Calls Automated',
    quote:
      'Our AI voice receptionist answers patient calls 24/7, books slots straight into our calendar, and sends WhatsApp reminders. We haven’t missed a single inquiry since launch.',
  },
];

const Testimonials = () => {
  return (
    <section className="noir-testimonials-section" aria-label="Client outcomes and testimonials">
      <div className="container">
        <div className="noir-section-head">
          <div>
            <span className="noir-eyebrow">Client Outcomes</span>
            <h2 className="noir-section-title cortex-display">
              Trusted by founders <span className="noir-serif-accent">who ship.</span>
            </h2>
          </div>
          <p className="noir-section-lead">
            Measured results across commerce, healthcare, corporate flagships, and AI automation.
          </p>
        </div>

        <div className="noir-testimonials-grid">
          {CLIENT_REVIEWS.map((item, idx) => (
            <motion.article
              key={item.name}
              className="noir-testimonial-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="noir-testimonial-top">
                <span className="noir-testimonial-outcome">{item.outcome}</span>
              </div>
              <p className="noir-testimonial-quote">“{item.quote}”</p>
              <div className="noir-testimonial-author">
                <span className="noir-testimonial-avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <div>
                  <strong className="noir-testimonial-name">{item.name}</strong>
                  <span className="noir-testimonial-role">{item.role}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
