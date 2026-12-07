import React from 'react';
import { motion } from 'framer-motion';
import ExpertiseMatrix from '../components/ExpertiseMatrix';
import CTA from '../components/CTA';
import SeoHead from '../components/SeoHead';

const Services = () => {
  return (
    <div className="page-services-editorial">
      <SeoHead
        title="18 Digital, AI & Software Services — Fernace Labs"
        description="Explore all 18 services from Fernace Labs: e-commerce, luxury websites, booking platforms, AI voice agents, CRM/ERP, stock audit, trade bots, and AI SEO/GEO."
        path="/services"
      />
      <section className="services-hero-editorial">
        <div className="container">
          <motion.div
            className="services-hero-inner"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="section-eyebrow">Capabilities &amp; Architecture</span>
            <h1 className="contact-editorial-title">
              Every discipline to <span className="italic-accent">build, automate,</span> and scale.
            </h1>
            <p className="contact-editorial-subtitle">
              From luxury brand flagships and e-commerce stores to custom CRM/ERP software, AI voice
              agents, trade bots, and AI SEO/GEO—explore our 18 core capabilities below.
            </p>
          </motion.div>
        </div>
      </section>

      <ExpertiseMatrix />
      <CTA />
    </div>
  );
};

export default Services;
