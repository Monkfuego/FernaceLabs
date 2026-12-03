import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PEEK_TABS = {
  web: {
    label: 'Web & Commerce',
    headline: '20+ Trusting Clients & Brands',
    sub: '35–68% average conversion lift across custom storefronts & brand flagships (Baymard & Web Vitals benchmarks).',
    bars: [28, 36, 44, 58, 72, 84, 96],
    tag: '+68% Lift',
  },
  ai: {
    label: 'AI & Voice',
    headline: 'Up to 80% Inquiries Automated',
    sub: '24/7 AI voice receptionists & WhatsApp assistants resolving bookings in <1s (IBM & Gartner CX benchmarks).',
    bars: [34, 48, 56, 68, 79, 88, 95],
    tag: '24/7 Active',
  },
  erp: {
    label: 'ERP & Ops',
    headline: '10–15 hrs Saved Weekly',
    sub: 'Custom CRM, GST billing ERP, and barcode stock audits eliminating manual spreadsheets (McKinsey Ops studies).',
    bars: [30, 42, 55, 66, 74, 86, 92],
    tag: 'Zero Manual Entry',
  },
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState('web');
  const outerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end start'],
  });

  const peekRotateX = useTransform(scrollYProgress, [0, 0.6], [6, 0]);
  const peekY = useTransform(scrollYProgress, [0, 0.6], [0, -24]);
  const current = PEEK_TABS[activeTab];

  return (
    <section className="kelder-v2-hero" ref={outerRef}>
      {/* Luminous Emerald Halftone Dot-Matrix Edges + Atmospheric Horizon */}
      <div className="kelder-v2-bg" aria-hidden="true">
        <div className="kelder-v2-dots-left" />
        <div className="kelder-v2-dots-right" />
        <div className="kelder-v2-horizon" />
      </div>

      <div className="container kelder-v2-inner">
        <motion.div
          className="kelder-v2-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="kelder-v2-pill">Software, AI &amp; Digital Studio</span>

          <h1 className="kelder-v2-h1">
            Digital systems built
            <br />
            for measurable growth
          </h1>

          <p className="kelder-v2-sub">
            Custom websites, e-commerce, booking platforms, CRM/ERP, AI voice agents, trade bots,
            and AI SEO—engineered for Indian &amp; global businesses.
          </p>

          <div className="kelder-v2-actions">
            <Link to="/contact" className="kelder-v2-btn-primary">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="kelder-v2-btn-ghost">
              <span>See pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Peeking Interactive Dashboard Card (half-visible in the first viewport) */}
        <motion.div
          className="kelder-v2-peek-wrap"
          style={{ rotateX: peekRotateX, y: peekY }}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="kelder-v2-peek-card">
            <div className="kelder-v2-peek-top">
              <div>
                <span className="kelder-v2-peek-kicker">Verified Studio Impact</span>
                <div className="kelder-v2-peek-metric">{current.headline}</div>
                <p className="kelder-v2-peek-sub">{current.sub}</p>
              </div>

              <div className="kelder-v2-peek-tabs" role="tablist" aria-label="Select impact area">
                {Object.entries(PEEK_TABS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === key}
                    onClick={() => setActiveTab(key)}
                    className={`kelder-v2-peek-tab ${activeTab === key ? 'active' : ''}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="kelder-v2-peek-chart">
              <div className="kelder-v2-bars">
                {current.bars.map((h, i) => (
                  <motion.span
                    key={`${activeTab}-${i}`}
                    initial={{ height: '15%' }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.45, delay: i * 0.04 }}
                  />
                ))}
              </div>
              <div className="kelder-v2-peek-badge">{current.tag}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
