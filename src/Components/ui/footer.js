import React from 'react';
import Input from './input';
import Button from './button';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Column */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="paw-icon">🐾</span>
            <span className="logo-text">PetEcho</span>
          </div>
          <p className="brand-description">
            Your one-stop shop for happy, healthy pets. Quality supplies 
            delivered with love and care to your doorstep.
          </p>
          <div className="social-icons">
            <span className="social-btn facebook" title="Facebook">f</span> 
            <span className="social-btn twitter" title="Twitter">𝕏</span> 
            <span className="social-btn instagram" title="Instagram">ig</span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-links">
          <h4>QUICK LINKS</h4>
          <ul>
            <li>Store Location</li>
            <li>Orders Tracking</li>
            <li>Guide</li>
            <li>My Account</li>
          </ul>
        </div>

        {/* Categories Column */}
        <div className="footer-links">
          <h4>CATEGORIES</h4>
          <ul>
            <li>Dog Food</li>
            <li>Cat Toys</li>
            <li>Grooming</li>
            <li>Accessories</li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-newsletter">
          <h4>NEWSLETTER</h4>
          <p>Subscribe to get updates on new arrivals and special offers.</p>
          <div className="newsletter-form">
            <Input placeholder="Enter your email" />
            <Button variant="accent">GO</Button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 PetEcho. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;