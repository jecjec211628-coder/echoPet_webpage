import React from 'react';
import Navbar from '../../../../Components/ui/navbar';
import Footer from '../../../../Components/ui/footer';
import HeroSection from './herosection';
import CategoryGrid from './categorygrid';
import ProductTabs from './producttabs';
import PromoBanner from './promobanner';
import './homepage.css';

const HomePage = () => {
  return (
    <div className="homepage-master">
      {/* Headings / Top Nav */}
      <Navbar />
      
      <main className="homepage-container">
        <HeroSection />
        <CategoryGrid />
        <ProductTabs />
        <PromoBanner />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;