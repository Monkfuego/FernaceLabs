import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../mockData';

function ParallaxProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const hasLink = project.link && project.link !== '#';
  const content = (
    <>
      <div className="fg-media" style={{ aspectRatio: index === 0 ? '21 / 10' : '16 / 10' }}>
        <motion.img
          src={project.image}
          alt={`${project.title} preview`}
          className="noir-work-img"
          style={{ y: imageY }}
        />
        <div className="fg-glass-sheen" aria-hidden="true" />
        <div className="noir-work-overlay">
          <span>{hasLink ? 'Visit Live Site' : 'Case Study'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      <div className="noir-work-meta">
        <div>
          <h3 className="noir-work-title">{project.title}</h3>
          <p className="noir-work-desc">{project.description}</p>
        </div>
      </div>
    </>
  );

  return (
    <motion.article
      ref={cardRef}
      className={`noir-work-card ${index === 0 ? 'featured' : ''}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {hasLink ? (
        <a href={project.link} target="_blank" rel="noreferrer" className="noir-work-link">
          {content}
        </a>
      ) : (
        <div className="noir-work-link">{content}</div>
      )}
    </motion.article>
  );
}

const WebsitePreviews = () => {
  const previews = projects.slice(0, 3);

  return (
    <section className="noir-work-section">
      <div className="container">
        <div className="noir-section-head">
          <div>
            <span className="noir-eyebrow">Selected Work</span>
            <h2 className="noir-section-title">
              Digital spaces in <span className="noir-serif-accent">production.</span>
            </h2>
          </div>
          <Link to="/work" className="noir-btn-ghost">
            <span>View Full Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="noir-work-grid">
          {previews.map((project, index) => (
            <ParallaxProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebsitePreviews;
