import React from 'react';
import Button from './button';
import './card.css';

const Card = ({ product }) => {
  // Defensive check: if product is undefined, return null to prevent crash
  if (!product) return null;

  return (
    <div className="ui-card">
      <div className="card-media">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-img" 
        />
        <button className="wishlist-btn">♡</button>
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h4 className="card-title">{product.name}</h4>
        <div className="card-rating">
          <span className="stars">★★★★★</span>
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="card-footer">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <Button variant="primary">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
};

export default Card;