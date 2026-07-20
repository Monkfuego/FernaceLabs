import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { clientLogos } from '../mockData';

const ClientLogos = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="clients-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Trusted By</h2>
        </motion.div>

        <div className="clients-marquee-wrapper">
          <motion.div
            className="clients-marquee"
            animate={{
              x: [0, -1000],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 20,
                ease: 'linear',
              },
            }}
          >
            {[...clientLogos, ...clientLogos, ...clientLogos].map((client, index) => (
              <div key={index} className="client-logo-item">
                <div className="client-logo">{client.logo}</div>
                <span className="client-name">{client.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
