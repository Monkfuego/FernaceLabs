import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_CATALOG } from '../data/servicesCatalog';

const THEMES = ['emerald', 'mint', 'obsidian', 'alabaster'];

const MARQUEE_PHRASES = [
  'Design that sells',
  'Speed without compromise',
  'AI that operates 24/7',
  'Enterprise precision',
];

const RotatingPrismShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const total = SERVICES_CATALOG.length;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 1900);
    return () => clearInterval(timer);
  }, [paused, total]);

  const getRelativeOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      className="aistudio-white-prism-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Services showcase"
    >
      <div className="aistudio-white-marquee" aria-hidden="true">
        <div className="aistudio-white-track">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={idx} className="aistudio-white-phrase">
              {phrase}
              <span className="aistudio-white-sep">◦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container aistudio-white-stage">
        <div className="aistudio-poster-perspective">
          <div className="aistudio-poster-carousel">
            {SERVICES_CATALOG.map((service, idx) => {
              const rel = getRelativeOffset(idx);
              const maxRange = isMobile ? 1 : 2;
              if (Math.abs(rel) > maxRange) return null;

              const slotMap = isMobile
                ? {
                    0: { x: 0, z: 0, rotateY: 0, scale: 1, zIndex: 5 },
                    1: { x: 118, z: -150, rotateY: -28, scale: 0.84, zIndex: 3 },
                    '-1': { x: -118, z: -150, rotateY: 28, scale: 0.84, zIndex: 3 },
                  }
                : {
                    0: { x: 0, z: 0, rotateY: 0, scale: 1, zIndex: 5 },
                    1: { x: 245, z: -130, rotateY: -24, scale: 0.88, zIndex: 4 },
                    '-1': { x: -245, z: -130, rotateY: 24, scale: 0.88, zIndex: 4 },
                    2: { x: 455, z: -260, rotateY: -38, scale: 0.76, zIndex: 2 },
                    '-2': { x: -455, z: -260, rotateY: 38, scale: 0.76, zIndex: 2 },
                  };
              const target = slotMap[String(rel)];
              const theme = THEMES[idx % THEMES.length];

              return (
                <motion.div
                  key={service.slug}
                  className={`aistudio-poster-card theme-${theme} ${rel === 0 ? 'is-front' : ''}`}
                  initial={{ x: target.x, z: target.z, rotateY: target.rotateY, scale: target.scale }}
                  animate={{
                    x: target.x,
                    z: target.z,
                    rotateY: target.rotateY,
                    scale: target.scale,
                    opacity: 1,
                  }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ zIndex: target.zIndex }}
                  onClick={() => rel !== 0 && setActiveIndex(idx)}
                >
                  <div className="aistudio-poster-visual">
                    <img
                      src={service.coverImage}
                      alt={service.title}
                      className="aistudio-poster-img"
                    />
                  </div>

                  <div className="aistudio-poster-bottom">
                    <h3 className="aistudio-poster-title">{service.title}</h3>
                    <p className="aistudio-poster-sub">{service.tagline}</p>
                    {rel === 0 && (
                      <Link to={`/services/${service.slug}`} className="aistudio-poster-cta">
                        <span>Explore</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="aistudio-white-cta-wrap">
          <a href="#expertise" className="aistudio-black-pill-btn">
            <span>Explore all services</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default RotatingPrismShowcase;
