import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, ExternalLink, MessageSquare, Mic, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoItems } from '../mockData';

const mediaIcon = (type) => {
  switch (type) {
    case 'audio': return <Mic className="w-5 h-5" />;
    case 'embed': return <MessageSquare className="w-5 h-5" />;
    case 'gallery': return <ImageIcon className="w-5 h-5" />;
    default: return <ExternalLink className="w-5 h-5" />;
  }
};

const Demo = () => {
  const [filter, setFilter] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const categories = ['All', 'Voice AI', 'AI Agents', 'Web Development', 'Branding', 'Crypto'];
  const filtered = filter === 'All' ? demoItems : demoItems.filter((d) => d.category === filter);

  return (
    <div className="page-demo">
      <section className="demo-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Live <span className="italic-accent">Demos</span></h1>
            <p className="page-description">
              Experience real samples of my work — from AI receptionists answering calls to live websites and brand systems.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="demo-content" ref={ref}>
        <div className="container">
          <div className="demo-filter-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`demo-filter-button ${filter === cat ? 'active' : ''}`}
                data-testid={`demo-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="demo-grid">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                className="demo-card"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                data-testid={`demo-card-${item.id}`}
              >
                <div className="demo-card-top">
                  <span className="demo-card-type">
                    {mediaIcon(item.mediaType)}
                    {item.type}
                  </span>
                  <span className="demo-card-status">{item.status}</span>
                </div>

                <h3 className="demo-card-title">{item.title}</h3>
                <p className="demo-card-description">{item.description}</p>

                {/* Media placeholder slot — ready for content */}
                <div className={`demo-media demo-media-${item.mediaType}`}>
                  {item.mediaType === 'audio' && (
                    <div className="demo-audio-placeholder">
                      <button className="demo-play-button" data-testid={`demo-play-${item.id}`}>
                        <Play className="w-5 h-5" />
                      </button>
                      <div className="demo-waveform">
                        {[...Array(28)].map((_, i) => (
                          <span key={i} style={{ height: `${20 + Math.abs(Math.sin(i)) * 60}%` }} />
                        ))}
                      </div>
                      <span className="demo-media-label">{item.placeholder}</span>
                    </div>
                  )}
                  {item.mediaType === 'embed' && (
                    <div className="demo-embed-placeholder">
                      <MessageSquare className="w-8 h-8" />
                      <span className="demo-media-label">{item.placeholder}</span>
                    </div>
                  )}
                  {item.mediaType === 'gallery' && (
                    <div className="demo-gallery-placeholder">
                      <ImageIcon className="w-8 h-8" />
                      <span className="demo-media-label">{item.placeholder}</span>
                    </div>
                  )}
                  {item.mediaType === 'link' && (
                    <a href={item.link} className="demo-link-button" data-testid={`demo-link-${item.id}`}>
                      Visit Live Site <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="demo-cta"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="demo-cta-title">Want a demo tailored to your business?</h2>
            <p className="demo-cta-description">Let's build something you can see and touch before you commit.</p>
            <Link to="/pricing" className="demo-cta-button">
              View Pricing & Book a Call
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Demo;
