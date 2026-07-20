import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../mockData';
import { Search } from 'lucide-react';

const Work = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const categories = ['All', 'AI Agents', 'Web Development', 'Branding', 'Marketing', 'Crypto'];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'All' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="page-work">
      <section className="work-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Selected Work</h1>
            <p className="page-description">
              A showcase of projects spanning AI solutions, web development, branding, and digital innovation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="work-filters" ref={ref}>
        <div className="container">
          <div className="work-controls">
            <div className="work-search">
              <Search className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="work-search-input"
              />
            </div>
            <div className="work-filter-buttons">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`work-filter-button ${filter === category ? 'active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="work-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="work-item"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="work-item-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="work-item-image"
                  />
                  <div className="work-item-overlay">
                    <span className="work-item-year">{project.year}</span>
                  </div>
                </div>
                <div className="work-item-content">
                  <span className="work-item-category">{project.category}</span>
                  <h3 className="work-item-title">{project.title}</h3>
                  <p className="work-item-description">{project.description}</p>
                  <div className="work-item-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="work-item-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="work-empty">
              <p>No projects found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Work;
