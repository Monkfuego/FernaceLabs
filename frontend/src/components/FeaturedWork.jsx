import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../mockData';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedWork = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const featuredProjects = projects.slice(0, 3);

  return (
    <section className="featured-work-section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured Work</h2>
          <p className="section-description">
            A selection of recent projects showcasing innovation and excellence
          </p>
        </motion.div>

        <div className="featured-work-grid">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="featured-work-item"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="featured-work-image-wrapper">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="featured-work-image"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="featured-work-overlay">
                  <span className="featured-work-category">{project.category}</span>
                </div>
              </div>
              <div className="featured-work-content">
                <h3 className="featured-work-title">{project.title}</h3>
                <p className="featured-work-description">{project.description}</p>
                <div className="featured-work-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="featured-work-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="featured-work-cta"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/work" className="featured-work-link">
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedWork;
