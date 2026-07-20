import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { blogPosts, projects } from '../mockData';

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredResults = [
    ...blogPosts.filter(post => 
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase())
    ).map(post => ({ ...post, type: 'blog' })),
    ...projects.filter(project => 
      project.title.toLowerCase().includes(query.toLowerCase()) ||
      project.description.toLowerCase().includes(query.toLowerCase())
    ).map(project => ({ ...project, type: 'project' }))
  ].slice(0, 5);

  const handleSelect = (item) => {
    if (item.type === 'blog') {
      navigate('/blog');
    } else {
      navigate('/work');
    }
    setIsOpen(false);
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="command-palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            className="command-palette"
            initial={{ scale: 0.9, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="command-palette-header">
              <Search className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects, blog posts..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="command-palette-input"
              />
              <button onClick={() => setIsOpen(false)} className="command-palette-close">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="command-palette-results">
              {query === '' ? (
                <div className="command-palette-hint">
                  <p>Type to search projects and blog posts</p>
                  <p className="text-sm">Use ⌘K or Ctrl+K to open anytime</p>
                </div>
              ) : filteredResults.length > 0 ? (
                filteredResults.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="command-palette-item"
                    onClick={() => handleSelect(item)}
                  >
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm opacity-60">
                        {item.type === 'blog' ? item.excerpt : item.description}
                      </div>
                    </div>
                    <span className="command-palette-badge">{item.type}</span>
                  </div>
                ))
              ) : (
                <div className="command-palette-hint">
                  <p>No results found</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
