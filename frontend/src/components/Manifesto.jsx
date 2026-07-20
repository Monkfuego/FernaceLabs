import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { manifestoChapters } from '../mockData';

const Manifesto = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="manifesto-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Principles</h2>
          <p className="section-description">
            The core beliefs that guide every project I undertake
          </p>
        </motion.div>

        <div className="manifesto-chapters">
          {manifestoChapters.map((chapter, index) => (
            <motion.div
              key={chapter.number}
              className="manifesto-chapter"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="manifesto-number">{chapter.number}</div>
              <div className="manifesto-content">
                <h3 className="manifesto-title">{chapter.title}</h3>
                <p className="manifesto-text">{chapter.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
