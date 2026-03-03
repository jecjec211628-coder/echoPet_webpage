import React from 'react';
import Button from '../../../../Components/ui/button';
import './categorygrid.css';

const CategoryGrid = () => {
  return (
    <section className="category-grid">
      <div 
        className="grid-item dog-collection" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800)' }}
      >
        <div className="content">
          <h3>Dog Collection</h3>
          <Button variant="primary">Explore</Button>
        </div>
      </div>

      <div 
        className="grid-item cat-supplies" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800)' }}
      >
        <div className="content">
          <h3>Cat Supplies</h3>
          <Button variant="primary">Shop</Button>
        </div>
      </div>

      <div 
        className="grid-item small-pets" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600)' }}
      >
        <div className="content">
          <h3>Small Pets</h3>
        </div>
      </div>

      <div 
        className="grid-item gift-cards" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=600)' }}
      >
        <div className="content">
          <h3>Gift Cards</h3>
          <p>Treat a fellow pet lover</p>
          <Button variant="accent">Buy Now</Button>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;