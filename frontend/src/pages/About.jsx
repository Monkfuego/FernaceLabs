import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import CTA from '../components/CTA';
import SeoHead from '../components/SeoHead';

const STUDIO_PILLARS = [
  {
    icon: Brain,
    title: 'AI & Practical Automation',
    description:
      'Voice receptionists, WhatsApp/web chatbots, and private knowledge tools built to save real hours every day.',
  },
  {
    icon: Layers,
    title: 'Web Flagships & Commerce',
    description:
      'Luxury brand houses, e-commerce stores, booking platforms, and portfolios crafted for speed and trust.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise & Market Systems',
    description:
      'Custom CRM, GST-ready billing ERP, warehouse stock audit software, and automated trading terminals.',
  },
  {
    icon: Sparkles,
    title: 'Growth & Non-Tech Launchpad',
    description:
      'AI SEO / GEO, performance ad funnels, and complete zero-to-one brand & tech setup for new founders.',
  },
];

const About = () => {
  return (
    <div className="page-about-noir">
      <SeoHead
        title="About Fernace Labs — Software & AI Studio"
        description="Fernace Labs (fernace.tech) is a software, AI automation, and digital design studio led by Subro Ghose."
        path="/about"
      />
      <section className="about-hero-noir">
        <div className="container">
          <motion.div
            className="about-hero-inner-noir"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="noir-eyebrow">About Fernace Labs</span>
            <h1 className="contact-editorial-title">
              Engineering clarity for <span className="italic-accent">ambitious teams.</span>
            </h1>
            <p className="contact-editorial-subtitle">
              Fernace Labs is a software, AI, and digital design studio led by Subro
              Ghose—partnering with founders and established enterprises across India and globally.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="about-story-noir">
        <div className="container">
          <div className="about-story-grid">
            <div>
              <span className="noir-eyebrow">Why We Exist</span>
              <h2 className="sd-section-title">
                No jargon. No templates. <span className="noir-serif-accent">Just systems that work.</span>
              </h2>
            </div>
            <div className="about-story-copy">
              <p>
                Most agencies either hand you a slow cookie-cutter website or drown you in technical
                complexity. We built Fernace Labs to bridge the gap: studio-grade visual craft
                paired with reliable, custom-engineered software.
              </p>
              <p>
                Whether you are a non-technical founder launching your first brand or an established
                company needing custom ERP, stock audit, AI voice agents, or trading automation, we
                own the entire journey from concept to launch and handover.
              </p>
              <div className="about-story-actions">
                <Link to="/services" className="noir-btn-primary">
                  <span>Explore 18 Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="noir-btn-ghost">
                  <span>View India &amp; Global Pricing</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-pillars-noir">
        <div className="container">
          <div className="sd-section-head">
            <span className="noir-eyebrow">Core Expertise</span>
            <h2 className="sd-section-title">
              Four pillars under <span className="noir-serif-accent">one roof.</span>
            </h2>
          </div>

          <div className="about-pillars-grid">
            {STUDIO_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="about-pillar-glass"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="about-pillar-icon">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="about-pillar-title">{item.title}</h3>
                  <p className="about-pillar-desc">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default About;
