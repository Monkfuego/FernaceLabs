import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { pricingPlans } from '../mockData';
import BookingModal from '../components/BookingModal';

const Pricing = () => {
  const [selectedService, setSelectedService] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div className="page-pricing">
      <section className="pricing-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Simple, Transparent <span className="italic-accent">Pricing</span></h1>
            <p className="page-description">
              Clear starting prices for every service. Book a 30-minute consultation call for just ₹299 to discuss your project in detail.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pricing-content" ref={ref}>
        <div className="container">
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
                  <span className="pricing-amount">${plan.priceUSD}</span>
                  <span className="pricing-inr">/ ₹{plan.priceINR.toLocaleString('en-IN')}</span>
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
                  Book a Call — ₹299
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
              All prices are starting points and scale with project scope. The ₹299 booking fee secures a dedicated
              consultation call and is credited toward your project if you proceed.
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
