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
            <h3 className="footer-logo">FERNACE</h3>
            <p className="footer-tagline">
              Meaningful technical solutions for forward-thinking businesses.
            </p>
            <div className="footer-social">
              <a href="mailto:contact@fernacelabs.com" className="footer-social-link">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li><Link to="/services">AI & ML Solutions</Link></li>
              <li><Link to="/services">Web Development</Link></li>
              <li><Link to="/services">Brand Strategy</Link></li>
              <li><Link to="/services">Digital Marketing</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/work">Work</Link></li>
              <li><Link to="/blog">Blog</Link></li>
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
          <p>&copy; {currentYear} Fernace Labs Private Ltd. All rights reserved.</p>
          <p className="footer-credit">Designed & Developed by Subro Ghose</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
