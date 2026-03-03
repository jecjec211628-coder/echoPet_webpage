import React from 'react';
import Button from '../../../../Components/ui/button';
import './herosection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-subtitle">NEW TREND</span>
        <h1>Quality Care for Your <br/> Favorite Furry Friends</h1>
        <p>Premium food, durable toys, and cozy beds delivered to your door.</p>
        <Button variant="accent">Shop Now</Button>
      </div>
      <div className="hero-visual">
        {/* Replaced placeholder with the live image */}
        <img 
          src="https://images.unsplash.com/photo-1551730459-92db2a308d6a?q=80&w=1200&auto=format" 
          alt="Happy Pet Owner" 
          className="hero-img"
        />
      </div>
    </section>
  );
};

export default HeroSection;