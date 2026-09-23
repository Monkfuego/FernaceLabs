import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { pricingPlans } from '../mockData';
import BookingModal from '../components/BookingModal';
import Blueprint from './Blueprint';

const Pricing = () => {
  const [selectedService, setSelectedService] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div className="page-pricing">
      <Blueprint embedded />

      <section className="pricing-content" ref={ref} aria-labelledby="starting-points-title">
        <div className="container">
          <div className="pricing-section-intro">
            <span className="result-label">Indicative starting points</span>
            <h2 id="starting-points-title">Choose a useful first direction.</h2>
            <p>These ranges are intentionally simple. Final scope depends on your answers, integrations, and the level of support you need.</p>
          </div>
          <div className="pricing-grid">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                data-testid={`pricing-card-${plan.id}`}
              >
                {plan.popular && (
                  <div className="pricing-badge">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular
                  </div>
                )}
                <h3 className="pricing-service">{plan.service}</h3>
                <p className="pricing-tagline">{plan.tagline}</p>

                <div className="pricing-price">
                  <span className="pricing-from">from</span>
                  <span className="pricing-amount">₹{plan.priceINR.toLocaleString('en-IN')}</span>
                </div>

                <p className="pricing-description">{plan.description}</p>

                <ul className="pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <Check className="w-4 h-4" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className="pricing-cta"
                  onClick={() => setSelectedService(plan.service)}
                  data-testid={`pricing-book-${plan.id}`}
                >
                  Discuss this scope — ₹299
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="pricing-note"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p>
              The ₹299 consultation reserves a focused 30-minute conversation and is credited toward your project if you proceed.
            </p>
          </motion.div>
        </div>
      </section>

      <BookingModal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        service={selectedService}
      />
    </div>
  );
};

export default Pricing;
