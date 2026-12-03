import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ParticlePortal = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Apple-style MacBook lid-up animation as user scrolls into view
  const lidRotateX = useTransform(scrollYProgress, [0.05, 0.36], [56, 0]);
  const deviceScale = useTransform(scrollYProgress, [0.05, 0.36], [0.92, 1]);
  // Sequenced screen scroll: Laptop scrolls first, then iPhone
  const laptopScrollY = useTransform(scrollYProgress, [0.22, 0.62], ['0%', '-34%']);
  const phoneScrollY = useTransform(scrollYProgress, [0.46, 0.86], ['0%', '-34%']);
  const phoneFloatY = useTransform(scrollYProgress, [0.2, 0.85], [14, -10]);

  return (
    <section
      ref={sectionRef}
      className="aistudio-portal-section"
      aria-label="Responsive desktop and mobile product showcase"
    >
      {/* Architectural Emerald Halo & Concentric Hairline Rings */}
      <div className="portal-ambient-halo" aria-hidden="true" />
      <div className="portal-ring portal-ring-1" aria-hidden="true" />
      <div className="portal-ring portal-ring-2" aria-hidden="true" />

      <div className="container aistudio-portal-content">
        <div className="aistudio-portal-top">
          <h2 className="aistudio-portal-word cortex-display">Beyond</h2>
        </div>

        {/* Space Black MacBook Pro + Overlapping Titanium iPhone 16 Pro with Detailed Coded UI */}
        <motion.div className="devices-stage" style={{ scale: deviceScale }}>
          <div className="macbook-perspective">
            <motion.div className="macbook-lid" style={{ rotateX: lidRotateX }}>
              <div className="macbook-bezel">
                <div className="macbook-notch" aria-hidden="true">
                  <span className="macbook-cam" />
                </div>
                <div className="macbook-menubar" aria-hidden="true">
                  <span>Safari · studio.fernacelabs.com</span>
                  <span>100%</span>
                </div>
                <div className="macbook-viewport">
                  <motion.div className="coded-laptop-ui" style={{ y: laptopScrollY }}>
                    {/* Top Nav */}
                    <div className="cl-nav">
                      <span className="cl-brand">FERNACE OS</span>
                      <div className="cl-links">
                        <span>Storefront</span>
                        <span>Bookings</span>
                        <span>Voice AI</span>
                        <span>ERP</span>
                      </div>
                      <span className="cl-btn">Live Sync</span>
                    </div>

                    {/* Hero + Live Sparkline */}
                    <div className="cl-hero-grid">
                      <div>
                        <span className="cl-pill">Unified Business Suite</span>
                        <h4 className="cl-h1">
                          Orders, appointments &amp; AI operations in one quiet workspace.
                        </h4>
                        <div className="cl-cta-row">
                          <span className="cl-cta-primary">Open Storefront</span>
                          <span className="cl-cta-ghost">View Audit Logs</span>
                        </div>
                      </div>
                      <div className="cl-chart-card">
                        <div className="cl-chart-head">
                          <span>Weekly Revenue</span>
                          <strong className="cl-chart-delta">+38.4%</strong>
                        </div>
                        <div className="cl-spark-bars">
                          <span style={{ height: '38%' }} />
                          <span style={{ height: '54%' }} />
                          <span style={{ height: '46%' }} />
                          <span style={{ height: '72%' }} />
                          <span style={{ height: '66%' }} />
                          <span style={{ height: '92%' }} />
                        </div>
                      </div>
                    </div>

                    {/* 3 KPI Tiles */}
                    <div className="cl-metrics-row">
                      <div className="cl-metric-box">
                        <span className="cl-m-label">Monthly Volume</span>
                        <strong className="cl-m-val">₹48.2L</strong>
                      </div>
                      <div className="cl-metric-box">
                        <span className="cl-m-label">AI Call Resolution</span>
                        <strong className="cl-m-val">94.6%</strong>
                      </div>
                      <div className="cl-metric-box">
                        <span className="cl-m-label">Page Speed</span>
                        <strong className="cl-m-val">0.6s LCP</strong>
                      </div>
                    </div>

                    {/* Recent Activity Table (fills screen cleanly on scroll) */}
                    <div className="cl-table-card">
                      <div className="cl-table-head">
                        <span>Live Operations Feed</span>
                        <span>Status</span>
                      </div>
                      <div className="cl-table-row">
                        <span>#INV-4092 · GST Tax Invoice Synced</span>
                        <span className="cl-status-ok">Paid · ₹18,400</span>
                      </div>
                      <div className="cl-table-row">
                        <span>AI Voice Receptionist · Consultation Booked</span>
                        <span className="cl-status-ok">Calendar Synced</span>
                      </div>
                      <div className="cl-table-row">
                        <span>Warehouse B · Barcode Stock Audit</span>
                        <span className="cl-status-ok">100% Verified</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
            <div className="macbook-base" aria-hidden="true">
              <div className="macbook-thumb-slot" />
            </div>
          </div>

          {/* Titanium iPhone positioned cleanly in front-right of MacBook */}
          <motion.div className="iphone-chassis" style={{ y: phoneFloatY }}>
            <div className="iphone-bezel">
              <div className="iphone-statusbar" aria-hidden="true">
                <span>9:41</span>
                <span className="iphone-dynamic-island" />
                <span>5G</span>
              </div>
              <div className="iphone-viewport">
                <motion.div className="coded-phone-ui" style={{ y: phoneScrollY }}>
                  <div className="cp-head">
                    <span className="cp-sub">Concierge App</span>
                    <h4 className="cp-title">Pick a time</h4>
                  </div>

                  <div className="cp-slots">
                    <div className="cp-slot active">
                      <span>10:30 AM</span>
                      <span className="cp-reserve">Selected</span>
                    </div>
                    <div className="cp-slot">
                      <span>01:15 PM</span>
                      <span className="cp-reserve">Reserve</span>
                    </div>
                    <div className="cp-slot">
                      <span>04:45 PM</span>
                      <span className="cp-reserve">Reserve</span>
                    </div>
                  </div>

                  <div className="cp-ai-card">
                    <span className="cp-ai-title">AI Voice Receptionist</span>
                    <p className="cp-ai-copy">
                      42 calls answered today · 18 appointments synced automatically.
                    </p>
                  </div>

                  <div className="cp-checkout-card">
                    <span>Deposit Confirmed</span>
                    <strong>₹2,500 · UPI</strong>
                  </div>

                  <div className="cp-notify-card">
                    <span className="cp-notify-label">WhatsApp Confirmation</span>
                    <p className="cp-ai-copy">Sent calendar invite &amp; directions to client.</p>
                  </div>
                </motion.div>
              </div>
              <div className="iphone-home-bar" aria-hidden="true" />
            </div>
          </motion.div>
        </motion.div>

        <div className="aistudio-portal-bottom">
          <div className="aistudio-portal-copy-wrap">
            <p className="aistudio-portal-copy">
              Built for founders and enterprises who refuse generic templates. Seamless across
              desktop and mobile—engineered from scratch to compound your edge.
            </p>
            <Link to="/contact" className="aistudio-btn-white" style={{ marginTop: '1.25rem' }}>
              <span>Build With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <h2 className="aistudio-portal-word aistudio-portal-word-right cortex-display">
            all limits
          </h2>
        </div>
      </div>
    </section>
  );
};

export default ParticlePortal;
