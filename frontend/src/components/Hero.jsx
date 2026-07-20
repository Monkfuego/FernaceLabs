import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const textLines = [
    "Meaningful",
    "Technical Solutions",
    "For Your Business"
  ];

  return (
    <section className="hero" ref={ref}>
      <div className="hero-bg-gradient" />
      
      <div className="hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="hero-label"
          >
            <span className="hero-label-text">Rexx / Digital Solutions</span>
          </motion.div>

          <div className="hero-title-wrapper">
            {textLines.map((line, index) => (
              <div key={index} className="hero-title-line-wrapper">
                <motion.h1
                  className="hero-title"
                  initial={{ y: 100, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1 + 0.2,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                >
                  {line}
                </motion.h1>
              </div>
            ))}
          </div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            AI-powered agents, custom web applications, and digital strategies
            that transform how businesses operate online.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link to="/contact" className="hero-button-primary">
              Start a Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/work" className="hero-button-secondary">
              View Work
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div
            className="hero-scroll-line"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span>Scroll</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
