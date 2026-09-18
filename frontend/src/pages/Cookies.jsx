import React from 'react';
import { motion } from 'framer-motion';

const Cookies = () => {
  return (
    <div className="page-legal">
      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Cookie Policy</h1>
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
            <h2>1. What Are Cookies</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
            </p>

            <h2>2. Types of Cookies We Use</h2>
            
            <h3>Essential Cookies</h3>
            <p>
              These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website.
            </p>

            <h3>Analytics Cookies</h3>
            <p>
              We use analytics cookies to understand how visitors interact with our website. This helps us improve our content and user experience.
            </p>

            <h3>Preference Cookies</h3>
            <p>
              These cookies remember your preferences and settings, such as language preferences or region selection.
            </p>

            <h2>3. Third-Party Cookies</h2>
            <p>
              We may use third-party services that set cookies on your device. These services include:
            </p>
            <ul>
              <li>Google Analytics for website analytics</li>
              <li>Social media platforms for sharing functionality</li>
            </ul>

            <h2>4. Managing Cookies</h2>
            <p>
              You can control and manage cookies through your browser settings. Most browsers allow you to:
            </p>
            <ul>
              <li>View what cookies are stored and delete them individually</li>
              <li>Block third-party cookies</li>
              <li>Block all cookies from specific websites</li>
              <li>Block all cookies from being set</li>
              <li>Delete all cookies when you close your browser</li>
            </ul>

            <h2>5. Impact of Disabling Cookies</h2>
            <p>
              Please note that disabling cookies may affect the functionality of our website. Some features may not work properly if cookies are disabled.
            </p>

            <h2>6. Changes to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>

            <h2>7. Contact Us</h2>
            <p>
              If you have questions about our use of cookies, please contact us at:
              <br />
              Email: privacy@fernacelabs.com
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Cookies;
