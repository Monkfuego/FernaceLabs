import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="noir-cta-section">
      <div className="container">
        <motion.div
          className="noir-cta-band"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="noir-cta-left">
            <span className="noir-eyebrow">Ready When You Are</span>
            <h2 className="noir-cta-title">
              Have a product, platform, or <span className="noir-serif-accent">automation</span> in
              mind?
            </h2>
            <p className="noir-cta-desc">
              Share your brief in 2 minutes. We respond within 24 hours with a concrete technical
              approach, timeline, and transparent quote.
            </p>
          </div>
          <div className="noir-cta-actions">
            <Link to="/contact" className="noir-btn-primary">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="noir-btn-ghost">
              <span>View Pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
