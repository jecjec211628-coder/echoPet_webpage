import React from 'react';
import './navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-header">
      <nav className="navbar-container">
        <div className="navbar-logo">
          <span className="paw-icon">🐾</span>
          <span className="logo-text">PetEcho</span>
        </div>
        
        <ul className="navbar-links">
          <li><a href="/">HOME</a></li>
          <li><a href="/shop">SHOP</a></li>
          <li><a href="/blog">BLOG</a></li>
          <li><a href="/pages">PAGES</a></li>
          <li><a href="/about">ABOUT</a></li>
          <li><a href="/contact">CONTACT</a></li>
        </ul>

        <div className="navbar-icons">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn">👤</button>
          <button className="icon-btn">♡ <span className="badge">0</span></button>
          <button className="icon-btn">🛒 <span className="badge">0</span></button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;