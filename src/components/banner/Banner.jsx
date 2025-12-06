import React from 'react';
import './Banner.css';

const Banner = () => {
  return (
    <div className="banner-container">
      <div className="banner-content">
        <div className="banner-text">
          <p className="banner-subtitle">Pro.Beyond.</p>
          <h1 className="banner-title">IPhone 14 <span className="banner-highlight">Pro</span></h1>
          <p className="banner-description">
            Created to change everything for the better. For everyone
          </p>
          <button className="banner-btn">Shop Now</button>
        </div>
        <div className="banner-image">
          <img 
            src="https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=600&h=600&fit=crop" 
            alt="iPhone 14 Pro"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;