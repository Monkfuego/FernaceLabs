import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../mockData';
import { Search, ArrowUpRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';

const Work = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Business Website & E-commerce',
    'Brand Page',
    'AI Agents',
    'Marketing',
    'Crypto',
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === 'All' || project.category === filter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="page-work-noir">
      <SeoHead
        title="Selected Work & Case Studies — Fernace Labs"
        description="Production websites, e-commerce stores, brand flagships, and AI systems built by Fernace Labs."
        path="/work"
      />
      <section className="work-hero-noir">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="noir-eyebrow">Selected Archive</span>
            <h1 className="contact-editorial-title">
              Work in <span className="italic-accent">production.</span>
            </h1>
            <p className="contact-editorial-subtitle">
              Real flagships, commerce platforms, AI systems, and brand identities shipped for clients
              worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="work-archive-noir">
        <div className="container">
          <div className="work-controls-noir">
            <div className="work-search-noir">
              <Search className="w-4 h-4" aria-hidden="true" />
              <label htmlFor="work-search-input" className="sr-only">
                Search projects
              </label>
              <input
                id="work-search-input"
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="work-search-input-noir"
              />
            </div>

            <div className="noir-filter-strip" style={{ marginBottom: 0 }}>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`noir-filter-btn ${filter === category ? 'active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="fg-staggered-grid" style={{ marginTop: '3rem' }}>
            {filteredProjects.map((project, idx) => {
              const hasLink = project.link && project.link !== '#';
              const inner = (
                <div className="fg-item">
                  <div className="fg-media" style={{ aspectRatio: '16 / 10' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="fg-img"
                      loading="lazy"
                    />
                    <div className="fg-glass-sheen" aria-hidden="true" />
                    <span className="fg-pill">{project.year}</span>
                  </div>
                  <div className="fg-caption">
                    <div className="fg-title-line">
                      <h2 className="fg-title">{project.title}</h2>
                      {hasLink && <ArrowUpRight className="fg-arrow w-4 h-4" />}
                    </div>
                    <p className="fg-sub">{project.description}</p>
                    <div className="noir-work-tags" style={{ marginTop: '0.5rem' }}>
                      {project.tags.map((tag) => (
                        <span key={tag} className="noir-work-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );

              return (
                <div key={project.id} className={idx % 2 === 1 ? 'fg-stagger-offset' : ''}>
                  {hasLink ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </div>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="work-empty-noir">
              <p>No projects found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Work;
