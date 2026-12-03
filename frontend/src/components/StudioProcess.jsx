import React from 'react';
import { motion } from 'framer-motion';

const PILLARS = [
  {
    number: '01',
    title: 'Architecture Before Aesthetics',
    body: 'Every engagement begins with data models, user flows, and business logic—so the finished interface feels effortless because the foundation is sound.',
  },
  {
    number: '02',
    title: 'Zero Template Bloat',
    body: 'Whether it is a luxury brand house or an internal ERP, we write clean, modular React, Node, and Python systems built specifically around your workflow.',
  },
  {
    number: '03',
    title: 'AI With Measurable ROI',
    body: 'Our voice agents, chatbots, and trade or market systems integrate directly into your CRM, calendars, and APIs—never disconnected gimmicks.',
  },
  {
    number: '04',
    title: 'Long-Term Ownership',
    body: 'You own 100% of your code, brand assets, and infrastructure. We ship in transparent 2-week sprints with documentation and post-launch support.',
  },
];

const StudioProcess = () => {
  return (
    <section className="noir-process-section">
      <div className="container">
        <div className="noir-section-head">
          <div>
            <span className="noir-eyebrow">Engineering Standard</span>
            <h2 className="noir-section-title">
              Built with <span className="noir-serif-accent">precision,</span> not shortcuts.
            </h2>
          </div>
          <p className="noir-section-lead">
            A dedicated engineering and design partner—combining editorial restraint with
            production-hardened software.
          </p>
        </div>

        <div className="noir-process-grid">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.number}
              className="noir-process-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="noir-process-rule"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              />
              <h3 className="noir-process-title">{item.title}</h3>
              <p className="noir-process-body">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioProcess;
