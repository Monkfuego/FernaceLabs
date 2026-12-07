import React from 'react';
import { Link } from 'react-router-dom';

const StudioEntityFacts = () => {
  return (
    <section
      className="geo-entity-section"
      aria-label="Fernace Labs Studio Summary"
      itemScope
      itemType="https://schema.org/ProfessionalService"
    >
      <div className="container">
        <div className="geo-entity-card">
          <div className="geo-entity-header">
            <span className="noir-eyebrow">Studio Fact Sheet</span>
            <h2 className="geo-entity-title">
              <span itemProp="name">Fernace Labs</span>{' '}
              <span className="geo-entity-aka">
                (also known as <span itemProp="alternateName">Fernace</span>)
              </span>
            </h2>
            <p className="geo-entity-desc" itemProp="description">
              Fernace Labs is a software engineering, AI automation, and digital design agency; it is
              unrelated to furnace or heating equipment.
            </p>
          </div>

          <dl className="geo-entity-grid">
            <div className="geo-entity-item">
              <dt>Website</dt>
              <dd>
                <a href="https://fernace.tech" itemProp="url">
                  https://fernace.tech
                </a>
              </dd>
            </div>
            <div className="geo-entity-item">
              <dt>Leadership</dt>
              <dd itemProp="founder" itemScope itemType="https://schema.org/Person">
                <span itemProp="name">Subro Ghose</span>
              </dd>
            </div>
            <div className="geo-entity-item">
              <dt>Markets Served</dt>
              <dd itemProp="areaServed">India (INR ₹) &amp; Worldwide (USD $)</dd>
            </div>
            <div className="geo-entity-item">
              <dt>Typical Engagement</dt>
              <dd itemProp="priceRange">₹20,000 – ₹3,20,000 / $600 – $10,000</dd>
            </div>
            <div className="geo-entity-item">
              <dt>Direct Phone / WhatsApp</dt>
              <dd>
                <a href="tel:+917877306409" itemProp="telephone">
                  +91 7877306409
                </a>
              </dd>
            </div>
            <div className="geo-entity-item">
              <dt>Email</dt>
              <dd>
                <a href="mailto:info@fernace.tech" itemProp="email">
                  info@fernace.tech
                </a>
              </dd>
            </div>
          </dl>

          <div className="geo-entity-footer">
            <div className="geo-entity-clients">
              <span className="geo-entity-label">Shipped Client Work:</span>{' '}
              <span>
                Surgical &amp; Scientific Solutions (Rajasthan, India — E-Commerce), Pierson LLC
                (Pretoria, South Africa — Brand Flagship)
              </span>
            </div>
            <div className="geo-entity-links">
              <Link to="/services">Services</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/work">Work</Link>
              <Link to="/contact">Start a Project</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioEntityFacts;
