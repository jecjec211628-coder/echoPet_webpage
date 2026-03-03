import React, { useState } from 'react';
import Card from '../../../../Components/ui/card';
import Button from '../../../../Components/ui/button';
import './producttab.css';

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'New Arrivals', 'Best Seller', 'Top Rated'];

  // High-quality Unsplash images for PetEcho
  const products = [
    { id: 1, name: 'Puppy Kibble', price: 45.00, category: 'Food', reviews: 124, image: 'https://images.pexels.com/photos/8434641/pexels-photo-8434641.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 2, name: 'Feather Teaser', price: 12.50, category: 'Toys', reviews: 89, image: 'https://images.unsplash.com/photo-1548546738-8509cb246ed3?w=500&auto=format' },
    { id: 3, name: 'Orthopedic Bed', price: 85.00, category: 'Beds', reviews: 56, image: 'https://images.pexels.com/photos/4587995/pexels-photo-4587995.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 4, name: 'Pet Shampoo', price: 18.00, category: 'Grooming', reviews: 42, image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&auto=format' },
    { id: 5, name: 'Leather Leash', price: 25.00, category: 'Leashes', reviews: 77, image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500' },
    { id: 6, name: 'Cat Treats', price: 9.99, category: 'Treats', reviews: 210, image: 'https://images.pexels.com/photos/1084425/pexels-photo-1084425.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 7, name: 'Puzzle Box', price: 34.00, category: 'Toys', reviews: 31, image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500' },
    { id: 8, name: 'Mesh Harness', price: 22.00, category: 'Collars', reviews: 15, image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=500' }
  ];

  return (
    <section className="product-tabs">
      <h2 className="section-title">OUR TRENDY PRODUCTS</h2>
      <nav className="tabs-navigation">
        {tabs.map(tab => (
          <button 
            key={tab} 
            className={`tab-link ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>
      <div className="products-container">
        {products.map((prod) => (
          <Card key={prod.id} product={prod} />
        ))}
      </div>
      <div className="pagination-cta">
        <Button variant="primary">Load More</Button>
      </div>
    </section>
  );
};

export default ProductTabs;