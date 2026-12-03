import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PILLARS, getServicesByPillar } from '../data/servicesCatalog';
import StyleGalleryShowcase from './StyleGalleryShowcase';

function FramelessFigure({ service, aspect = '16 / 10' }) {
  return (
    <Link to={`/services/${service.slug}`} className="fg-item">
      <div className="fg-media" style={{ aspectRatio: aspect }}>
        <img src={service.coverImage} alt={service.title} className="fg-img" loading="lazy" />
        <div className="fg-glass-sheen" aria-hidden="true" />
      </div>
      <div className="fg-caption">
        <div className="fg-title-line">
          <h3 className="fg-title">{service.title}</h3>
          <ArrowUpRight className="fg-arrow w-4 h-4" />
        </div>
        <p className="fg-sub">{service.tagline}</p>
      </div>
    </Link>
  );
}

const ExpertiseMatrix = () => {
  const [activePillar, setActivePillar] = useState('all');
  const aiItems = getServicesByPillar('ai-automation');
  const [selectedAi, setSelectedAi] = useState(aiItems[0]);

  const showPillar = (id) => activePillar === 'all' || activePillar === id;

  const webItems = getServicesByPillar('web-flagships');
  const railItems = [webItems[1], webItems[2], webItems[4], webItems[5]];
  const autoRailItems = [...railItems, ...railItems];

  const enterpriseItems = getServicesByPillar('enterprise-systems');
  const growthItems = getServicesByPillar('growth-launch');

  return (
    <section id="expertise" className="fg-section">
      <div className="container">
        <div className="noir-filter-strip" role="tablist" aria-label="Filter capabilities">
          <button
            type="button"
            role="tab"
            aria-selected={activePillar === 'all'}
            className={`noir-filter-btn ${activePillar === 'all' ? 'active' : ''}`}
            onClick={() => setActivePillar('all')}
          >
            All Services
          </button>
          {PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={activePillar === pillar.id}
              className={`noir-filter-btn ${activePillar === pillar.id ? 'active' : ''}`}
              onClick={() => setActivePillar(pillar.id)}
            >
              <span>
                {pillar.titleLead} {pillar.titleMuted}
              </span>
            </button>
          ))}
        </div>

        {/* WEB & DIGITAL FLAGSHIPS — Asymmetric Pair + Smooth Auto-Scrolling Rail (No Scrollbar) */}
        {showPillar('web-flagships') && (
          <div className="fg-pillar-block">
            <div className="gl-pillar-head">
              <div>
                <h2 className="gl-split-h2 cortex-display">
                  <span className="gl-h2-bright">Web &amp; Digital </span>
                  <span className="gl-h2-muted">Flagships</span>
                </h2>
                <p className="gl-pillar-sub">{PILLARS[0].subtitle}</p>
              </div>
              <Link to={`/services/${webItems[0].slug}`} className="gl-all-link">
                <span>Explore Web Flagships</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="fg-asymmetric-pair">
              <div className="fg-pair-wide">
                <FramelessFigure service={webItems[0]} aspect="16 / 9" />
              </div>
              <div className="fg-pair-tall">
                <FramelessFigure service={webItems[3]} aspect="4 / 3" />
              </div>
            </div>

            <div className="fg-auto-rail-viewport" aria-label="Web flagship services">
              <div className="fg-auto-rail-track">
                {autoRailItems.map((service, idx) => (
                  <div key={`${service.slug}-${idx}`} className="fg-rail-slide">
                    <FramelessFigure service={service} aspect="16 / 10" />
                  </div>
                ))}
              </div>
            </div>

            <StyleGalleryShowcase embedded />
          </div>
        )}

        {/* AI, VOICE & AUTOMATION — Interactive Glass Stage + Borderless Index */}
        {showPillar('ai-automation') && (
          <div className="fg-pillar-block">
            <div className="gl-pillar-head">
              <div>
                <h2 className="gl-split-h2 cortex-display">
                  <span className="gl-h2-bright">AI, Voice &amp; </span>
                  <span className="gl-h2-muted">Automation</span>
                </h2>
                <p className="gl-pillar-sub">{PILLARS[1].subtitle}</p>
              </div>
            </div>

            <div className="fg-ai-split">
              <div className="fg-ai-stage">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedAi.slug}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link to={`/services/${selectedAi.slug}`} className="fg-item">
                      <div className="fg-media" style={{ aspectRatio: '16 / 10' }}>
                        <img
                          src={selectedAi.coverImage}
                          alt={selectedAi.title}
                          className="fg-img"
                        />
                        <div className="fg-glass-sheen" aria-hidden="true" />
                      </div>
                      <div className="fg-caption">
                        <div className="fg-title-line">
                          <h3 className="fg-title">{selectedAi.title}</h3>
                          <ArrowUpRight className="fg-arrow w-4 h-4" />
                        </div>
                        <p className="fg-sub">{selectedAi.overview}</p>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="fg-ai-list">
                {aiItems.map((item) => {
                  const active = selectedAi.slug === item.slug;
                  return (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className={`fg-ai-row ${active ? 'active' : ''}`}
                      onMouseEnter={() => setSelectedAi(item)}
                      onFocus={() => setSelectedAi(item)}
                    >
                      <div>
                        <h3 className="fg-ai-title">{item.title}</h3>
                        <p className="fg-ai-desc">{item.tagline}</p>
                      </div>
                      <ArrowUpRight className="fg-arrow w-4 h-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ENTERPRISE, ERP & TRADING SYSTEMS — Staggered Editorial Spreads */}
        {showPillar('enterprise-systems') && (
          <div className="fg-pillar-block">
            <div className="gl-pillar-head">
              <div>
                <h2 className="gl-split-h2 cortex-display">
                  <span className="gl-h2-bright">Enterprise, ERP &amp; </span>
                  <span className="gl-h2-muted">Trading Systems</span>
                </h2>
                <p className="gl-pillar-sub">{PILLARS[2].subtitle}</p>
              </div>
            </div>

            <div className="fg-staggered-grid">
              {enterpriseItems.map((service, idx) => (
                <div
                  key={service.slug}
                  className={idx % 2 === 1 ? 'fg-stagger-offset' : ''}
                >
                  <FramelessFigure service={service} aspect="16 / 10" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GROWTH, AI SEO & VENTURE SETUP — Panoramic Horizontal Strips */}
        {showPillar('growth-launch') && (
          <div className="fg-pillar-block">
            <div className="gl-pillar-head">
              <div>
                <h2 className="gl-split-h2 cortex-display">
                  <span className="gl-h2-bright">Growth, AI SEO &amp; </span>
                  <span className="gl-h2-muted">Venture Setup</span>
                </h2>
                <p className="gl-pillar-sub">{PILLARS[3].subtitle}</p>
              </div>
            </div>

            <div className="fg-panoramic-list">
              {growthItems.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="fg-panoramic-row"
                >
                  <div className="fg-panoramic-thumb">
                    <img
                      src={service.coverImage}
                      alt={service.title}
                      className="fg-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="fg-panoramic-info">
                    <h3 className="fg-panoramic-title">{service.title}</h3>
                    <p className="fg-sub">{service.tagline}</p>
                  </div>
                  <div className="fg-panoramic-right">
                    <ArrowUpRight className="fg-arrow w-5 h-5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExpertiseMatrix;
