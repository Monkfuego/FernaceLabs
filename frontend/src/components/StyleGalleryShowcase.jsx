import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const PURPOSE_CARDS = [
  {
    slug: 'dedicated-brand-websites',
    title: 'Business & services',
    subtitle: 'Clear offers, booking, trust',
    accent: 'emerald',
    ui: 'business',
  },
  {
    slug: 'ecommerce-websites',
    title: 'Online stores',
    subtitle: 'Catalogues, carts, checkout',
    accent: 'mint',
    ui: 'store',
  },
  {
    slug: 'custom-made-websites',
    title: 'SaaS & dashboards',
    subtitle: 'Data-heavy product UI',
    accent: 'teal',
    ui: 'saas',
  },
  {
    slug: 'booking-websites',
    title: 'Booking & scheduling',
    subtitle: 'Calendars, slots, payments',
    accent: 'emerald',
    ui: 'booking',
  },
  {
    slug: 'artist-models-portfolio',
    title: 'Portfolios & creative',
    subtitle: 'Image-led personal sites',
    accent: 'mint',
    ui: 'portfolio',
  },
  {
    slug: 'billing-erp-softwares',
    title: 'ERP & billing suites',
    subtitle: 'Invoices, ledgers, GST',
    accent: 'teal',
    ui: 'erp',
  },
  {
    slug: 'voice-agents',
    title: 'AI & voice agents',
    subtitle: '24/7 calls, chat, sync',
    accent: 'emerald',
    ui: 'ai',
  },
  {
    slug: 'trade-bots-market-analysis',
    title: 'Trade & market bots',
    subtitle: 'Signals, execution, risk',
    accent: 'mint',
    ui: 'trade',
  },
];

const STYLE_CARDS = [
  {
    slug: 'dedicated-brand-websites',
    title: 'Minimal monochrome',
    subtitle: 'Quiet, spacious, precise',
    accent: 'mint',
    ui: 'minimal',
  },
  {
    slug: 'custom-made-websites',
    title: 'Glassmorphism',
    subtitle: 'Frosted layers, soft light',
    accent: 'emerald',
    ui: 'glass',
  },
  {
    slug: 'luxury-websites',
    title: 'Cinematic dark',
    subtitle: 'High contrast, full-bleed',
    accent: 'teal',
    ui: 'cinematic',
  },
  {
    slug: 'luxury-websites',
    title: 'Editorial luxury',
    subtitle: 'Magazine-grade type',
    accent: 'mint',
    ui: 'editorial',
  },
  {
    slug: 'crm-softwares',
    title: 'Bento grids',
    subtitle: 'Modular, scannable tiles',
    accent: 'emerald',
    ui: 'bento',
  },
  {
    slug: 'artist-models-portfolio',
    title: 'Brutalist',
    subtitle: 'Raw, loud, unapologetic',
    accent: 'teal',
    ui: 'brutalist',
  },
  {
    slug: 'ecommerce-websites',
    title: 'Soft commerce',
    subtitle: 'Warm, friendly, rounded',
    accent: 'mint',
    ui: 'pastel',
  },
  {
    slug: 'trade-bots-market-analysis',
    title: 'Terminal & developer',
    subtitle: 'Mono type, data-first',
    accent: 'emerald',
    ui: 'terminal',
  },
];

function MiniWebsitePreview({ ui }) {
  switch (ui) {
    case 'business':
      return (
        <div className="mu-site mu-light">
          <div className="mu-nav">
            <strong>MERIDIAN</strong>
            <span>Services · Work · Pricing</span>
            <span className="mu-nav-btn">Get Quote</span>
          </div>
          <div className="mu-hero-split">
            <div className="mu-hero-txt">
              <span className="mu-tag">Advisory &amp; Ops</span>
              <strong>Work that earns client trust.</strong>
              <p>Custom platforms &amp; brand systems built to convert.</p>
              <div className="mu-btn-row">
                <span className="mu-btn-dark">Book Discovery</span>
                <span className="mu-btn-line">Cases</span>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=70"
              alt=""
              className="mu-hero-photo"
              loading="lazy"
            />
          </div>
          <div className="mu-trust-bar">
            <span>50+ Launches</span><span>·</span><span>98% Retention</span><span>·</span><span>Global</span>
          </div>
        </div>
      );

    case 'store':
      return (
        <div className="mu-site mu-light">
          <div className="mu-anno">FREE EXPRESS SHIPPING · NEW SEASON</div>
          <div className="mu-nav">
            <strong>ATELIER</strong>
            <span>New · Apparel · Objects</span>
            <span>Bag (2)</span>
          </div>
          <div className="mu-prod-grid">
            <div className="mu-prod-card">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=70" alt="" loading="lazy" />
              <span>Linen Coat</span>
              <strong>₹4,900</strong>
            </div>
            <div className="mu-prod-card">
              <img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=300&q=70" alt="" loading="lazy" />
              <span>Chrono Watch</span>
              <strong>₹12,400</strong>
            </div>
            <div className="mu-prod-card">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&q=70" alt="" loading="lazy" />
              <span>Leather Tote</span>
              <strong>₹3,200</strong>
            </div>
          </div>
        </div>
      );

    case 'saas':
      return (
        <div className="mu-site mu-dark">
          <div className="mu-saas-shell">
            <div className="mu-sidebar">
              <strong>PULSE</strong>
              <span className="active">Overview</span>
              <span>Revenue</span>
              <span>Customers</span>
              <span>Workflows</span>
            </div>
            <div className="mu-saas-main">
              <div className="mu-nav"><span>Analytics</span><span className="mu-badge-em">Live</span></div>
              <div className="mu-kpi-3">
                <div><small>MRR</small><strong>$48.2k</strong></div>
                <div><small>Users</small><strong>2,410</strong></div>
                <div><small>Conv.</small><strong>6.4%</strong></div>
              </div>
              <div className="mini-bars" style={{ height: '42px' }}>
                <span style={{ height: '40%' }} /><span style={{ height: '65%' }} />
                <span style={{ height: '52%' }} /><span style={{ height: '88%' }} />
                <span style={{ height: '74%' }} /><span style={{ height: '95%' }} />
              </div>
            </div>
          </div>
        </div>
      );

    case 'booking':
      return (
        <div className="mu-site mu-light">
          <div className="mu-nav">
            <strong>AURA CLINIC</strong>
            <span>Dr. Ananya Rao</span>
            <span className="mu-nav-btn">My Visits</span>
          </div>
          <div className="mu-booking-split">
            <div className="mu-cal-box">
              <small>December</small>
              <div className="mu-cal-grid">
                <span>11</span><span>12</span><span>13</span>
                <span className="sel">14</span><span>15</span><span>16</span>
                <span>17</span><span>18</span><span>19</span>
              </div>
            </div>
            <div className="mu-slots-col">
              <div className="mini-slot-row"><span>09:30 AM</span><span className="mini-btn-sm">Reserve</span></div>
              <div className="mini-slot-row"><span>11:00 AM</span><span className="mini-btn-sm">Reserve</span></div>
              <div className="mini-slot-row"><span>02:30 PM</span><span className="mini-btn-sm">Reserve</span></div>
            </div>
          </div>
        </div>
      );

    case 'portfolio':
      return (
        <div className="mu-site mu-dark">
          <div className="mu-nav">
            <strong>ELENA ROSTOVA</strong>
            <span>Lookbook · Press</span>
            <span className="mu-badge-em">Book</span>
          </div>
          <div className="mu-photo-4">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=70" alt="" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&q=70" alt="" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=70" alt="" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300&q=70" alt="" loading="lazy" />
          </div>
        </div>
      );

    case 'erp':
      return (
        <div className="mu-site mu-light">
          <div className="mu-nav">
            <strong>LEDGER ERP</strong>
            <span>GST · Stock · Vendors</span>
            <span className="mu-nav-btn">+ Invoice</span>
          </div>
          <div className="mu-kpi-3 mu-kpi-light">
            <div><small>Receivables</small><strong>₹4.8L</strong></div>
            <div><small>GST Status</small><strong>Filed</strong></div>
            <div><small>SKUs</small><strong>1,240</strong></div>
          </div>
          <div className="mini-erp-rows">
            <div><span>#INV-2041 · Apex Med</span><strong>₹84,500 · Paid</strong></div>
            <div><span>#AUD-089 · Warehouse B</span><strong>100% Verified</strong></div>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="mu-site mu-dark">
          <div className="mu-nav">
            <strong>VOICE CONCIERGE</strong>
            <span className="mu-badge-em">24/7 Active</span>
          </div>
          <div className="mu-chat-stack">
            <div className="mu-bubble-user">“Can I book a dental checkup tomorrow at 4 PM?”</div>
            <div className="mu-bubble-ai">“Booked for 4:00 PM with Dr. Rao. WhatsApp invite sent.”</div>
          </div>
          <div className="mu-trust-bar mu-trust-dark">
            <span>0.4s Latency</span><span>·</span><span>Calendar &amp; CRM Synced</span>
          </div>
        </div>
      );

    case 'trade':
    case 'terminal':
      return (
        <div className="mu-site mu-dark mini-mono">
          <div className="mu-nav">
            <strong>QUANT TERMINAL</strong>
            <span className="mu-badge-em">ALGO LIVE</span>
          </div>
          <div className="mu-kpi-3">
            <div><small>NIFTY 50</small><strong>24,810</strong></div>
            <div><small>BTC/USDT</small><strong>$98,420</strong></div>
            <div><small>Session</small><strong>+4.8%</strong></div>
          </div>
          <div className="mini-bars" style={{ height: '38px' }}>
            <span style={{ height: '48%' }} /><span style={{ height: '65%' }} />
            <span style={{ height: '54%' }} /><span style={{ height: '82%' }} />
            <span style={{ height: '70%' }} /><span style={{ height: '94%' }} />
          </div>
        </div>
      );

    case 'minimal':
      return (
        <div className="mu-site mu-light">
          <div className="mu-nav"><strong>VERVE</strong><span>Index · Info · Contact</span></div>
          <div className="mu-minimal-center">
            <strong>Less, but better.</strong>
            <p>Architectural clarity for modern product teams.</p>
            <span className="mu-btn-dark">Explore Index</span>
          </div>
          <div className="mu-trust-bar"><span>Zurich</span><span>·</span><span>Mumbai</span><span>·</span><span>London</span></div>
        </div>
      );

    case 'glass':
      return (
        <div className="mu-site mu-glass-bg">
          <div className="mu-nav"><strong>PRISM</strong><span>Layers · Docs</span></div>
          <div className="mu-glass-card">
            <strong>Layers of light</strong>
            <p>Frosted surfaces with depth &amp; tactile motion.</p>
            <div className="mu-kpi-3" style={{ marginTop: '0.35rem' }}>
              <div><small>Speed</small><strong>99</strong></div>
              <div><small>UX</small><strong>100</strong></div>
              <div><small>SEO</small><strong>100</strong></div>
            </div>
          </div>
        </div>
      );

    case 'cinematic':
      return (
        <div className="mu-site mu-dark">
          <div className="mu-nav"><strong>MAISON NOIR</strong><span>Collection · Private</span></div>
          <div className="mu-cine-banner">
            <img src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&q=70" alt="" loading="lazy" />
            <div className="mu-cine-overlay">
              <strong>Built for the big screen</strong>
              <span>Private Aviation &amp; Concierge</span>
            </div>
          </div>
        </div>
      );

    case 'editorial':
      return (
        <div className="mu-site mu-light">
          <div className="mu-nav"><strong>VALMONT</strong><span>Issue 04 · Boutiques</span></div>
          <div className="mu-hero-split">
            <div className="mu-hero-txt">
              <span className="mu-tag">Horology</span>
              <strong>A quiet kind of luxury.</strong>
              <p>Hand-assembled timepieces &amp; private viewings.</p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=300&q=70"
              alt=""
              className="mu-hero-photo"
              loading="lazy"
            />
          </div>
        </div>
      );

    case 'bento':
      return (
        <div className="mu-site mu-light">
          <div className="mu-nav"><strong>NEXUS CRM</strong><span>Pipeline · Deals</span></div>
          <div className="mini-bento">
            <div className="mini-bento-big">
              <strong>Everything at a glance</strong>
              <small>+240% pipeline velocity</small>
            </div>
            <div className="mini-bento-col">
              <div className="mu-bento-tile"><span>42</span><small>Active Deals</small></div>
              <div className="mu-bento-tile"><span>94%</span><small>Follow-ups</small></div>
            </div>
          </div>
        </div>
      );

    case 'brutalist':
      return (
        <div className="mu-site mini-brutal">
          <div className="mu-nav"><strong>001 / RAW</strong><span>ARCHIVE · MANIFESTO</span></div>
          <strong className="mu-brutal-h">NO RULES. ONLY GRID.</strong>
          <div className="mu-brutal-foot">
            <span>HIGH-CONTRAST TYPE</span>
            <span className="mini-brutal-btn">ENTER →</span>
          </div>
        </div>
      );

    case 'pastel':
    default:
      return (
        <div className="mu-site mu-light">
          <div className="mu-anno">CURATED OBJECTS · FREE DELIVERY</div>
          <div className="mu-nav"><strong>BLOOM</strong><span>Shop · Journal · Bag</span></div>
          <div className="mu-prod-grid">
            <div className="mu-prod-card">
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&q=70" alt="" loading="lazy" />
              <span>Ceramic Vase</span>
              <strong>₹1,800</strong>
            </div>
            <div className="mu-prod-card">
              <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=70" alt="" loading="lazy" />
              <span>Art Print</span>
              <strong>₹2,200</strong>
            </div>
            <div className="mu-prod-card">
              <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&q=70" alt="" loading="lazy" />
              <span>Linen Throw</span>
              <strong>₹3,400</strong>
            </div>
          </div>
        </div>
      );
  }
}

const StyleGalleryShowcase = ({ embedded = false }) => {
  const [tab, setTab] = useState('purpose');
  const cards = tab === 'purpose' ? PURPOSE_CARDS : STYLE_CARDS;

  return (
    <div className={`egs-dark-wrap ${embedded ? 'embedded' : ''}`}>
      <div className="egs-faint-glow" aria-hidden="true" />
      <div className="egs-header">
        <h3 className="egs-title cortex-display">Every kind of style.</h3>
        <p className="egs-sub">
          What can be built, by purpose and by interface style. Hover any preview to see its
          character come alive.
        </p>

        <div className="egs-tabs" role="tablist" aria-label="View by purpose or style">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'purpose'}
            className={`egs-tab ${tab === 'purpose' ? 'active' : ''}`}
            onClick={() => setTab('purpose')}
          >
            By purpose
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'style'}
            className={`egs-tab ${tab === 'style' ? 'active' : ''}`}
            onClick={() => setTab('style')}
          >
            By style
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="egs-grid"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
        >
          {cards.map((card) => (
            <Link
              key={card.title}
              to={`/services/${card.slug}`}
              className={`egs-card accent-${card.accent}`}
            >
              <div className="egs-preview-frame">
                <div className="egs-color-slide" aria-hidden="true" />
                <MiniWebsitePreview ui={card.ui} />
              </div>
              <div className="egs-meta">
                <h4 className="egs-card-title">{card.title}</h4>
                <p className="egs-card-sub">{card.subtitle}</p>
              </div>
            </Link>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default StyleGalleryShowcase;
