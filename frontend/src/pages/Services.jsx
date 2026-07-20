import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { services } from '../mockData';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="page-services">
      <section className="services-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Services</h1>
            <p className="page-description">
              Comprehensive digital solutions designed to transform your business and drive measurable growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="services-detail" ref={ref}>
        <div className="container">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              className="service-detail-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="service-detail-header">
                <span className="service-detail-number">{service.number}</span>
                <h2 className="service-detail-title">{service.title}</h2>
              </div>
              <p className="service-detail-description">{service.description}</p>
              <div className="service-detail-features">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="service-detail-feature">
                    <CheckCircle className="w-5 h-5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="services-cta">
        <div className="container">
          <motion.div
            className="services-cta-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="services-cta-title">Let's Build Something Amazing</h2>
            <p className="services-cta-description">
              Ready to discuss your project? Get in touch and let's turn your vision into reality.
            </p>
            <Link to="/contact" className="services-cta-button">
              Start a Conversation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
