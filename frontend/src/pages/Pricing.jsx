import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, IndianRupee, Clock } from 'lucide-react';
import { loadPricingKnowledgeBase } from '../utils/pricingRag';
import { PILLARS } from '../data/servicesCatalog';
import RagScopeAssistant from '../components/RagScopeAssistant';
import BookingModal from '../components/BookingModal';
import SeoHead from '../components/SeoHead';

const Pricing = () => {
  const [market, setMarket] = useState('IN');
  const [activePillar, setActivePillar] = useState(PILLARS[0].id);
  const [guidelines, setGuidelines] = useState([]);
  const [bookingService, setBookingService] = useState(null);

  useEffect(() => {
    loadPricingKnowledgeBase().then(setGuidelines);
  }, []);

  const currentPillarObj = PILLARS.find((p) => p.id === activePillar);
  const currentPillarTitle = currentPillarObj
    ? `${currentPillarObj.titleLead} ${currentPillarObj.titleMuted}`
    : '';

  const visibleItems =
    activePillar === 'all'
      ? guidelines
      : guidelines.filter((g) => g.pillar.toLowerCase() === currentPillarTitle.toLowerCase());

  return (
    <div className="page-pricing-noir">
      <SeoHead
        title="Pricing & AI Scope Guide — Fernace Labs"
        description="Transparent India (INR) and Global (USD) pricing for websites, AI voice agents, CRM/ERP, stock audit, trade bots, and AI SEO/GEO."
        path="/pricing"
      />
      <section className="pricing-hero-noir">
        <div className="container">
          <div className="pricing-hero-top">
            <div>
              <span className="noir-eyebrow">Transparent &amp; Flexible Pricing</span>
              <h1 className="contact-editorial-title cortex-display">
                Built for Indian &amp; Global teams.
              </h1>
              <p className="contact-editorial-subtitle">
                Switch between India (INR ₹) and Global (USD $) pricing anytime. Pay in clear
                milestones (40% Kickoff · 30% Staging · 30% Launch) with zero hidden retainers.
              </p>
            </div>

            <div
              className="market-switcher"
              role="radiogroup"
              aria-label="Select pricing region and currency"
            >
              <button
                type="button"
                role="radio"
                aria-checked={market === 'IN'}
                className={`market-btn ${market === 'IN' ? 'active' : ''}`}
                onClick={() => setMarket('IN')}
              >
                <IndianRupee className="w-4 h-4" aria-hidden="true" />
                <span>India (INR ₹)</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={market === 'GLOBAL'}
                className={`market-btn ${market === 'GLOBAL' ? 'active' : ''}`}
                onClick={() => setMarket('GLOBAL')}
              >
                <Globe2 className="w-4 h-4" aria-hidden="true" />
                <span>Global (USD $)</span>
              </button>
            </div>
          </div>

          <RagScopeAssistant market={market} />
        </div>
      </section>

      <section className="pricing-matrix-noir" aria-label="Service pricing ranges">
        <div className="container">
          <div className="pricing-tabs-bar" role="tablist" aria-label="Filter pricing by category">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={activePillar === pillar.id}
                className={`noir-filter-btn ${activePillar === pillar.id ? 'active' : ''}`}
                onClick={() => setActivePillar(pillar.id)}
              >
                {pillar.titleLead} {pillar.titleMuted}
              </button>
            ))}
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === 'all'}
              className={`noir-filter-btn ${activePillar === 'all' ? 'active' : ''}`}
              onClick={() => setActivePillar('all')}
            >
              View All 18
            </button>
          </div>

          <div className="pricing-cards-grid">
            {visibleItems.map((item) => (
              <div key={item.slug} className="pricing-glass-card">
                <div className="pricing-card-head">
                  <Link to={`/services/${item.slug}`} className="pricing-row-title-link">
                    <h2 className="pricing-row-title">{item.title}</h2>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <span className="pricing-card-time">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.timeline}
                  </span>
                </div>

                <div className="pricing-card-amount">
                  {market === 'IN' ? item.inrRange : item.usdRange}
                </div>

                <p className="pricing-row-plain">{item.plainEnglish}</p>

                <div className="pricing-card-actions">
                  <Link
                    to={`/contact?service=${encodeURIComponent(item.title)}`}
                    className="aistudio-btn-white pricing-card-cta"
                  >
                    Scope This
                  </Link>
                  <button
                    type="button"
                    onClick={() => setBookingService(item.title)}
                    className="noir-btn-ghost pricing-card-cta"
                  >
                    Book Discovery Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={!!bookingService}
        onClose={() => setBookingService(null)}
        service={bookingService}
      />
    </div>
  );
};

export default Pricing;
