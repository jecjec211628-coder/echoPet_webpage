import React from 'react';
import Button from '../../../../Components/ui/button';
import './promobanner.css';

const PromoBanner = () => {
  return (
    <section className="promo-container">
      <div className="promo-wrapper">
        <div className="promo-text">
          <span className="promo-label">DEAL OF THE WEEK</span>
          <h2>Flash Sale: 30% Off All Treats!</h2>
          <p>Healthy snacks for healthy pets. Hurry, while stocks last.</p>
          <Button variant="accent">Claim Offer</Button>
        </div>
        <div className="promo-image-box">
          {/* Replaced placeholder with a working image of pet treats */}
          <img 
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&auto=format" 
            alt="Delicious Pet Treats" 
            className="promo-img"
          />
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;