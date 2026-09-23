import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../mockData';

const WebsitePreviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const previews = projects.slice(0, 3);

  return (
    <section className="website-previews-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header website-previews-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="website-previews-kicker">Selected digital spaces</span>
          <h2 className="section-title">A closer look at what we make.</h2>
          <p className="section-description">Explore a few website experiences and digital systems created by Fernace.</p>
        </motion.div>

        <div className="website-previews-grid">
          {previews.map((project, index) => {
            const hasLink = project.link && project.link !== '#';
            const preview = (
              <>
                <div className="website-preview-window">
                  <div className="website-preview-toolbar"><span /><span /><span /><small>{hasLink ? 'Open preview' : 'Preview'}</small></div>
                  <img src={project.image} alt={`${project.title} website preview`} className="website-preview-image" />
                  <div className="website-preview-shade"><ArrowUpRight size={20} /></div>
                </div>
                <div className="website-preview-meta">
                  <div><span>{project.category}</span><h3>{project.title}</h3></div>
                  {hasLink && <ArrowUpRight size={18} />}
                </div>
              </>
            );

            return (
              <motion.article
                key={project.id}
                className="website-preview-card"
                initial={{ opacity: 0, y: 26 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
              >
                {hasLink ? <a href={project.link} target="_blank" rel="noreferrer">{preview}</a> : preview}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WebsitePreviews;
