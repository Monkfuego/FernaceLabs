import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <div className="page-legal">
      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Terms of Service</h1>
            <p className="page-description">Last updated: March 2024</p>
          </motion.div>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <motion.div
            className="legal-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use this website.
            </p>

            <h2>2. Services</h2>
            <p>
              Fernace Labs Private Ltd provides digital services including but not limited to AI/ML solutions, web development, branding, and digital marketing. The specific scope of services will be defined in individual project agreements.
            </p>

            <h2>3. Project Agreements</h2>
            <p>
              All projects require a separate written agreement outlining:
            </p>
            <ul>
              <li>Scope of work and deliverables</li>
              <li>Timeline and milestones</li>
              <li>Payment terms and schedule</li>
              <li>Intellectual property rights</li>
              <li>Confidentiality provisions</li>
            </ul>

            <h2>4. Payment Terms</h2>
            <p>
              Payment terms vary by project and will be specified in the project agreement. Typically, projects require:
            </p>
            <ul>
              <li>An initial deposit (usually 30-50% of project cost)</li>
              <li>Milestone payments throughout the project</li>
              <li>Final payment upon project completion</li>
            </ul>

            <h2>5. Intellectual Property</h2>
            <p>
              Upon full payment, clients receive ownership of the final deliverables. However, Fernace Labs Private Ltd retains the right to:
            </p>
            <ul>
              <li>Use the work in portfolio and marketing materials</li>
              <li>Retain ownership of proprietary tools and methodologies</li>
              <li>Reuse generic code and components</li>
            </ul>

            <h2>6. Confidentiality</h2>
            <p>
              Both parties agree to maintain confidentiality of sensitive information shared during the course of the project, unless otherwise specified in writing.
            </p>

            <h2>7. Warranties and Limitations</h2>
            <p>
              Services are provided "as is" without warranties of any kind. Fernace Labs Private Ltd is not liable for indirect, incidental, or consequential damages arising from the use of our services.
            </p>

            <h2>8. Termination</h2>
            <p>
              Either party may terminate a project agreement with written notice. Termination terms, including payment for work completed, will be outlined in the project agreement.
            </p>

            <h2>9. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website.
            </p>

            <h2>10. Contact</h2>
            <p>
              For questions about these Terms of Service, contact us at:
              <br />
              Email: legal@fernacelabs.com
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
