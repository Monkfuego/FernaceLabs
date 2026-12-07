import React, { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getServiceBySlug, getServicesByPillar } from '../data/servicesCatalog';
import SeoHead from '../components/SeoHead';
import CTA from '../components/CTA';

const BRAND_BENCHMARKS = {
  'ecommerce-websites': [
    { name: 'Gymshark', note: 'Fast mobile product browsing & frictionless express checkout' },
    { name: 'Aesop', note: 'Editorial storytelling paired with clean product discovery' },
    { name: 'Allbirds', note: 'Clear variant selection, size guidance, and high-trust product pages' },
  ],
  'dedicated-brand-websites': [
    { name: 'Stripe', note: 'Crystal-clear value proposition and authoritative product clarity' },
    { name: 'Linear', note: 'Crisp darkroom visual restraint with effortless navigation' },
    { name: 'Coteries', note: 'Swiss-editorial agency positioning and frictionless contact flow' },
  ],
  'booking-websites': [
    { name: 'Practo', note: 'Instant slot selection by specialist, location, and time' },
    { name: 'Fresha', note: 'Automated reminders, deposits, and effortless rescheduling' },
    { name: 'Airbnb Experiences', note: 'Visual date picking and transparent upfront availability' },
  ],
  'luxury-websites': [
    { name: 'Rimowa', note: 'Cinema-grade product framing and tactile scroll pacing' },
    { name: 'Bottega Veneta', note: 'Minimalist art direction that lets craftsmanship lead' },
    { name: 'Patek Philippe', note: 'Heritage storytelling and private boutique appointment flow' },
  ],
  'artist-models-portfolio': [
    { name: 'IMG Models', note: 'Clean lookbooks, measurements, and instant agency booking' },
    { name: 'Behance Pro', note: 'Gallery-first visual storytelling with zero interface clutter' },
    { name: 'Vogue Runway', note: 'Editorial fullscreen photography and press-ready archives' },
  ],
  'custom-made-websites': [
    { name: 'Notion', note: 'Clean, intuitive workspace tailored to how your team works' },
    { name: 'Figma Community', note: 'Interactive tools, calculators, and custom user portals' },
    { name: 'Loom', note: 'Fast, browser-native experiences built around a unique workflow' },
  ],
  'ai-ml-solutions': [
    { name: 'Perplexity', note: 'Instant, cited answers drawn directly from your private documents' },
    { name: 'Glean', note: 'Unified company search across PDFs, policies, and spreadsheets' },
    { name: 'Harvey', note: 'Domain-specific AI workflows with strict accuracy guardrails' },
  ],
  automation: [
    { name: 'Zapier Enterprise', note: 'Connects leads, billing, and alerts without manual copy-paste' },
    { name: 'Make', note: 'Multi-step background operations running reliably 24/7' },
    { name: 'Deel', note: 'Zero-touch onboarding from payment to workspace setup' },
  ],
  'voice-agents': [
    { name: 'Apple Concierge', note: 'Polite, natural-sounding call handling without robotic pauses' },
    { name: 'OpenTable Phone', note: 'Books appointments directly into your live calendar during the call' },
    { name: 'Twilio Flex', note: 'Instant call summaries, recordings, and warm human handoff' },
  ],
  chatbots: [
    { name: 'Intercom Fin', note: 'Resolves customer questions accurately using your real catalog' },
    { name: 'WhatsApp Business', note: 'Product discovery and payment links inside everyday chat' },
    { name: 'Shopify Inbox', note: 'Turns casual browsers into qualified buyers 24/7' },
  ],
  'multi-app-integrations': [
    { name: 'Plaid', note: 'Reliable two-way data bridges running invisibly in the background' },
    { name: 'Segment', note: 'Keeps customer, payment, and order records synced everywhere' },
    { name: 'Tally + Shopify', note: 'Bridges desktop accounting with modern online storefronts' },
  ],
  'crm-softwares': [
    { name: 'HubSpot', note: 'Clear visual deal pipelines and automated follow-up reminders' },
    { name: 'Pipedrive', note: 'Sales-first simplicity built for reps to close faster' },
    { name: 'Attio', note: 'Flexible customer timelines tailored to your exact sales cycle' },
  ],
  'billing-erp-softwares': [
    { name: 'Zoho Books', note: 'GST/tax-ready invoicing and clean financial ledgers' },
    { name: 'NetSuite', note: 'Multi-branch approvals, vendor bills, and live P&L visibility' },
    { name: 'RazorpayX', note: 'Effortless payouts, recurring billing, and reconciliation' },
  ],
  'stock-management-audit': [
    { name: 'Unicommerce', note: 'Multi-warehouse SKU accuracy and barcode dispatch control' },
    { name: 'TradeGecko', note: 'Low-stock reorder alerts and vendor purchase tracking' },
    { name: 'Zoho Inventory', note: 'Batch, expiry, and physical stock audit trails' },
  ],
  'trade-bots-market-analysis': [
    { name: 'TradingView', note: 'Real-time multi-asset charting and instant strategy alerts' },
    { name: 'Zerodha Streak', note: 'Automated rule-based execution with strict stop-loss guards' },
    { name: 'Bloomberg Terminal', note: 'High-clarity market scanners and live portfolio risk telemetry' },
  ],
  'seo-ai-seo-geo': [
    { name: 'Webflow SEO', note: 'Clean page structure that search engines index effortlessly' },
    { name: 'Perplexity Citations', note: 'Structured brand authority so AI assistants recommend you' },
    { name: 'NerdWallet', note: 'High-intent comparison & solution hubs that compound traffic' },
  ],
  'ad-campaigns': [
    { name: 'Meta Advantage+', note: 'High-converting visual funnels with accurate purchase tracking' },
    { name: 'Google Search', note: 'Captures high-intent buyers actively searching for your service' },
    { name: 'Unbounce', note: 'Dedicated fast-loading landing pages built to maximize ROAS' },
  ],
  'brand-non-tech-startup-setup': [
    { name: 'Squarespace + Stripe', note: 'Everything working out-of-the-box for non-technical founders' },
    { name: 'Pentagram Identity', note: 'Cohesive logo, typography, and brand voice from day one' },
    { name: 'Y Combinator Launch', note: 'Clean MVP website, domain, payments, and CRM ready to sell' },
  ],
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const coverRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ['start end', 'end start'],
  });
  const coverY = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  if (!service) {
    return (
      <section className="sd-not-found">
        <div className="container">
          <span className="noir-eyebrow">Service Not Found</span>
          <h1 className="noir-section-title">We couldn’t locate that service.</h1>
          <Link to="/services" className="noir-btn-primary" style={{ marginTop: '1.5rem' }}>
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedServices = getServicesByPillar(service.pillarId)
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  const benchmarks = BRAND_BENCHMARKS[service.slug] || [];

  const paramEntries = [
    { label: 'Estimated Timeline', value: service.parameters.timeline },
    { label: 'Usability & Experience', value: service.parameters.performance },
    { label: 'Connected Tools', value: service.parameters.integrations },
    { label: 'What You Receive', value: service.parameters.deliverables },
    { label: 'Ownership & Control', value: service.parameters.ownership },
    { label: 'Support & Training', value: 'Dedicated founder handover & post-launch support' },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.overview,
    provider: {
      '@type': 'Organization',
      name: 'Fernace Labs',
      alternateName: 'Fernace',
      url: 'https://fernace.tech',
    },
    areaServed: ['India', 'Worldwide'],
    url: `https://fernace.tech/services/${service.slug}`,
  };

  return (
    <div className="page-service-detail">
      <SeoHead
        title={`${service.title} — Fernace Labs`}
        description={`${service.tagline} ${service.overview}`}
        path={`/services/${service.slug}`}
        jsonLd={serviceSchema}
      />
      <section className="sd-hero">
        <div className="container">
          <div className="sd-breadcrumb">
            <Link to="/services">Services</Link>
            <span>/</span>
            <span>{service.pillarTitle}</span>
            <span>/</span>
            <span className="sd-breadcrumb-current">{service.title}</span>
          </div>

          <div className="sd-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="sd-tag-pill">{service.tag}</span>
              <h1 className="sd-title">{service.title}</h1>
              <p className="sd-tagline">{service.tagline}</p>
            </motion.div>

            <motion.div
              className="sd-hero-side"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="sd-overview">{service.overview}</p>
              <div className="sd-hero-actions">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="gl-halo-btn"
                >
                  <span>Scope {service.title}</span>
                  <span className="gl-halo-circle">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
                <Link to="/services" className="noir-btn-ghost">
                  <ArrowLeft className="w-4 h-4" />
                  <span>All 18 Services</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sd-cover-section" ref={coverRef}>
        <div className="container">
          <div className="sd-cover-frame">
            <motion.img
              src={service.coverImage}
              alt={`${service.title} showcase`}
              className="sd-cover-img"
              style={{ y: coverY }}
            />
          </div>
        </div>
      </section>

      {/* Usability & Practical Parameters (Zero tech-stack jargon) */}
      <section className="sd-params-section">
        <div className="container">
          <div className="sd-section-head">
            <span className="noir-eyebrow">Usability &amp; Scope</span>
            <h2 className="sd-section-title">
              Designed for <span className="noir-serif-accent">everyday ease.</span>
            </h2>
          </div>

          <div className="sd-params-grid">
            {paramEntries.map((param) => (
              <div key={param.label} className="sd-param-cell">
                <span className="sd-param-label">{param.label}</span>
                <p className="sd-param-value">{param.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-World Brand Benchmarks Similar to This */}
      {benchmarks.length > 0 && (
        <section className="sd-benchmarks-section">
          <div className="container">
            <div className="sd-section-head">
              <span className="noir-eyebrow">Existing Brand Benchmarks</span>
              <h2 className="sd-section-title">
                Standards &amp; brands <span className="noir-serif-accent">similar to this.</span>
              </h2>
            </div>

            <div className="sd-benchmarks-grid">
              {benchmarks.map((b) => (
                <div key={b.name} className="sd-benchmark-item">
                  <h3 className="sd-benchmark-name">{b.name}</h3>
                  <p className="sd-benchmark-note">{b.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Visual Examples Showcase */}
      <section className="sd-examples-section">
        <div className="container">
          <div className="sd-section-head">
            <span className="noir-eyebrow">Visual Examples &amp; Directions</span>
            <h2 className="sd-section-title">
              Reference <span className="noir-serif-accent">experiences</span> we build.
            </h2>
          </div>

          <div className="gl-gallery-grid">
            {service.examples.map((ex, idx) => (
              <motion.div
                key={ex.title}
                className="fg-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="fg-media" style={{ aspectRatio: '16 / 10' }}>
                  <img src={ex.image} alt={ex.title} className="fg-img" loading="lazy" />
                  <div className="fg-glass-sheen" aria-hidden="true" />
                  <span className="fg-pill">{ex.style}</span>
                </div>
                <div className="fg-caption">
                  <h3 className="fg-title">{ex.title}</h3>
                  <p className="fg-sub">{ex.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Is Included */}
      <section className="sd-capabilities-section">
        <div className="container">
          <div className="sd-cap-split">
            <div>
              <span className="noir-eyebrow">What Is Included</span>
              <h2 className="sd-section-title">
                Ready for <span className="noir-serif-accent">your team.</span>
              </h2>
              <p className="sd-cap-lead">
                Every {service.title.toLowerCase()} engagement is delivered with clear milestones,
                simple controls, and full training so you never feel stuck.
              </p>
            </div>

            <div className="sd-cap-list">
              {service.capabilities.map((cap, idx) => (
                <div key={idx} className="sd-cap-row">
                  <span className="sd-cap-check">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="sd-cap-text">{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="sd-related-section">
          <div className="container">
            <div className="sd-section-head">
              <span className="noir-eyebrow">More in {service.pillarTitle}</span>
              <h2 className="sd-section-title">
                Related <span className="noir-serif-accent">capabilities.</span>
              </h2>
            </div>

            <div className="gl-gallery-grid">
              {relatedServices.map((rel) => (
                <Link key={rel.slug} to={`/services/${rel.slug}`} className="fg-item">
                  <div className="fg-media" style={{ aspectRatio: '16 / 10' }}>
                    <img
                      src={rel.coverImage}
                      alt={rel.title}
                      className="fg-img"
                      loading="lazy"
                    />
                    <div className="fg-glass-sheen" aria-hidden="true" />
                    <span className="fg-pill">{rel.tag}</span>
                  </div>
                  <div className="fg-caption">
                    <div className="fg-title-line">
                      <h3 className="fg-title">{rel.title}</h3>
                      <ArrowUpRight className="fg-arrow w-4 h-4" />
                    </div>
                    <p className="fg-sub">{rel.tagline}</p>
                    <span className="fg-meta">{rel.parameters.timeline}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </div>
  );
};

export default ServiceDetail;
