import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../mockData';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="noir-faq-section">
      <div className="container">
        <div className="noir-faq-split">
          <div className="noir-faq-left">
            <span className="noir-eyebrow">Questions</span>
            <h2 className="noir-section-title">
              Clarity before <span className="noir-serif-accent">kickoff.</span>
            </h2>
            <p className="noir-section-lead">
              Direct answers on timelines, custom architecture, startup setup, and ongoing support.
            </p>
          </div>

          <div className="noir-faq-list">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className={`noir-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="noir-faq-trigger"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="noir-faq-q">{faq.question}</span>
                    <span className="noir-faq-icon">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="noir-faq-a">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
