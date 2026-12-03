import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PEEK_KEYS = ['web', 'ai', 'erp'];

const PEEK_TABS = {
  web: {
    label: 'Web & Commerce',
    headline: '20+ Trusting Clients & Brands',
    sub: '35–68% average conversion lift across custom storefronts & brand flagships (Baymard & Web Vitals benchmarks).',
    points: [22, 30, 28, 44, 58, 72, 92],
    tag: '+68% Conversion Lift',
  },
  ai: {
    label: 'AI & Voice',
    headline: 'Up to 80% Inquiries Automated',
    sub: '24/7 AI voice receptionists & WhatsApp assistants resolving bookings in <1s (IBM & Gartner CX benchmarks).',
    points: [25, 38, 48, 60, 74, 83, 94],
    tag: '24/7 · <1s Response',
  },
  erp: {
    label: 'ERP & Ops',
    headline: '10–15 hrs Saved Weekly',
    sub: 'Custom CRM, GST billing ERP, and barcode stock audits eliminating manual spreadsheets (McKinsey Ops studies).',
    points: [20, 34, 42, 56, 68, 82, 90],
    tag: 'Zero Manual Entry',
  },
};

function buildSplinePath(points, width, height) {
  const stepX = width / (points.length - 1);
  const coords = points.map((p, i) => ({
    x: i * stepX,
    y: height - (p / 100) * (height - 16) - 8,
  }));

  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const cx = (coords[i].x + coords[i + 1].x) / 2;
    d += ` C ${cx} ${coords[i].y}, ${cx} ${coords[i + 1].y}, ${coords[i + 1].x} ${coords[i + 1].y}`;
  }
  const area = `${d} L ${coords[coords.length - 1].x} ${height} L 0 ${height} Z`;
  return { line: d, area, last: coords[coords.length - 1] };
}

const Hero = () => {
  const [activeTab, setActiveTab] = useState('web');
  const [paused, setPaused] = useState(false);
  const outerRef = useRef(null);
  const dotCanvasRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end start'],
  });

  const peekRotateX = useTransform(scrollYProgress, [0, 0.6], [4, 0]);
  const current = PEEK_TABS[activeTab];
  const spline = buildSplinePath(current.points, 560, 120);

  // Continuous auto-switching animation on the peeking dashboard pane
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const nextIdx = (PEEK_KEYS.indexOf(prev) + 1) % PEEK_KEYS.length;
        return PEEK_KEYS[nextIdx];
      });
    }, 2400);
    return () => clearInterval(timer);
  }, [paused]);

  // Luminous halftone dot-matrix canvas
  useEffect(() => {
    const canvas = dotCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animId;

    const draw = (t) => {
      const w = (canvas.width = canvas.offsetWidth);
      const h = (canvas.height = canvas.offsetHeight);
      ctx.clearRect(0, 0, w, h);

      const spacing = 18;
      const cols = Math.ceil(w / spacing);
      const rows = Math.ceil(h / spacing);
      const time = t * 0.0014;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing + spacing / 2;
          const y = r * spacing + spacing / 2;

          const normX = Math.abs(x - w / 2) / (w / 2);
          const normY = 1 - Math.abs(y - h * 0.55) / (h * 0.65);
          const edgeIntensity = Math.max(0, (normX - 0.28) / 0.72) * Math.max(0, normY);
          if (edgeIntensity <= 0.02) continue;

          const wave = 0.85 + 0.15 * Math.sin(time + c * 0.35 + r * 0.25);
          const radius = 0.8 + edgeIntensity * 4.2 * wave;
          const alpha = Math.min(0.85, edgeIntensity * 0.75 * wave);

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
          ctx.fill();
        }
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="kelder-v2-hero kelder-v2-hero-up" ref={outerRef}>
      <div className="kelder-v2-bg" aria-hidden="true">
        <canvas ref={dotCanvasRef} className="kelder-v2-dot-canvas" />
        <div className="kelder-v2-horizon" />
      </div>

      <div className="container kelder-v2-inner">
        <motion.div
          className="kelder-v2-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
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

        {/* Continuously Animating Peeking Dashboard Card */}
        <motion.div
          className="kelder-v2-peek-wrap"
          style={{ rotateX: peekRotateX }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hyper-monitor-bezel">
            <div className="hyper-monitor-cam" aria-hidden="true" />
            <div className="kelder-v2-peek-card hyper-peek-glass">
              <div className="kelder-v2-peek-top">
                <div style={{ minHeight: '92px' }}>
                  <div className="hyper-client-row">
                    <div className="hyper-avatar-stack" aria-hidden="true">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=70"
                        alt=""
                      />
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=70"
                        alt=""
                      />
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=70"
                        alt=""
                      />
                      <span>+17</span>
                    </div>
                    <span className="kelder-v2-peek-kicker">Verified Studio Impact</span>
                  </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="kelder-v2-peek-metric">{current.headline}</div>
                    <p className="kelder-v2-peek-sub">{current.sub}</p>
                  </motion.div>
                </AnimatePresence>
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

            <div className="hyper-spline-wrap">
              <svg viewBox="0 0 560 120" className="hyper-spline-svg" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="emeraldArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(34, 211, 238, 0.35)" />
                    <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="30" x2="560" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <line x1="0" y1="75" x2="560" y2="75" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <motion.path
                  d={spline.area}
                  fill="url(#emeraldArea)"
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45 }}
                />
                <motion.path
                  d={spline.line}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.6 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <circle cx={spline.last.x} cy={spline.last.y} r="6" fill="#22d3ee" />
                <circle cx={spline.last.x} cy={spline.last.y} r="12" fill="rgba(34,211,238,0.28)" />
              </svg>
              <div className="hyper-spline-axis">
                <span>Launch</span>
                <span>Month 1</span>
                <span>Month 3</span>
                <span className="kelder-v2-peek-badge">{current.tag}</span>
              </div>
            </div>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
