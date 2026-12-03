import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-logo">FERNACE LABS</h3>
            <p className="footer-tagline">
              Full-spectrum software, AI automation, luxury web flagships, and growth systems for
              ambitious businesses.
            </p>
            <div className="footer-social">
              <a
                href="mailto:contact@fernacelabs.com"
                className="footer-social-link"
                aria-label="Email Fernace Labs"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Expertise</h4>
            <ul className="footer-links">
              <li><Link to="/services">Web &amp; Luxury Flagships</Link></li>
              <li><Link to="/services">AI Agents &amp; Automation</Link></li>
              <li><Link to="/services">CRM, ERP &amp; Audit</Link></li>
              <li><Link to="/services">Trade Bots &amp; AI SEO</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Studio</h4>
            <ul className="footer-links">
              <li><Link to="/work">Selected Work</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/cookies">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Fernace Labs. All rights reserved.</p>
          <p className="footer-credit">Engineered by Subro Ghose</p>
        </div>

        <div className="noir-footer-watermark" aria-hidden="true">
          FERNACE LABS
        </div>
      </div>
    </footer>
  );
};

export default Footer;
