import React, { useState } from 'react';
import './ProductsPage.css';

const ProductsPage = () => {
  const [selectedBrand, setSelectedBrand] = useState('Apple');
  const [sortBy, setSortBy] = useState('rating');

  const products = [
    {
      id: 1,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 2,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 3,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 4,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 5,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 6,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 7,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 8,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 9,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 10,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 11,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
    {
      id: 12,
      name: "Apple iPhone 14 Pro 512GB Gold",
      model: "MQ233",
      price: 1437,
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400",
      rating: 4.9
    },
  ];

  const brands = [
    { name: 'Apple', count: 110 },
    { name: 'Samsung', count: 125 },
    { name: 'Xiaomi', count: 68 },
    { name: 'Poco', count: 34 },
    { name: 'OPPO', count: 36 },
    { name: 'Honor', count: 10 },
    { name: 'Motorola', count: 34 },
    { name: 'Nokia', count: 22 },
    { name: 'Realme', count: 35 }
  ];

  const filteredProducts = products.filter(p => p.brand === selectedBrand);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="products-page">
      <header className="header">
        <div className="logo">cyber</div>
        <div className="search-bar">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input type="text" placeholder="Search" />
        </div>
        <nav className="nav">
          <a href="/" className="active">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact Us</a>
          <a href="/blog">Blog</a>
        </nav>
        <div className="icons">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#000" strokeWidth="2"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 2L9 6M20 6H4L5 20H19L20 6ZM10 11V17M14 11V17" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="#000" strokeWidth="2"/>
            <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </header>

      <div className="breadcrumb">
        <span>Home</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 12L10 8L6 4" stroke="#999" strokeWidth="1.5"/>
        </svg>
        <span>Catalog</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 12L10 8L6 4" stroke="#999" strokeWidth="1.5"/>
        </svg>
        <span className="current">Smartphones</span>
      </div>

      <div className="main-content">
        <aside className="sidebar">
          <div className="filter-section">
            <div className="filter-header">
              <h3>Brand</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="search-input-wrapper">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="#999" strokeWidth="1.5"/>
                <path d="M14 14L11 11" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input type="text" placeholder="Search" className="filter-search" />
            </div>
            {brands.map(brand => (
              <label key={brand.name} className="filter-option">
                <input 
                  type="checkbox" 
                  checked={selectedBrand === brand.name}
                  onChange={() => setSelectedBrand(brand.name)}
                />
                <span>{brand.name} <span className="count">{brand.count}</span></span>
              </label>
            ))}
          </div>

          <div className="filter-section">
            <div className="filter-header">
              <h3>Battery capacity</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-header">
              <h3>Screen type</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-header">
              <h3>Screen diagonal</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-header">
              <h3>Protection class</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-header">
              <h3>Built-in memory</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>
        </aside>

        <div className="products-section">
          <div className="products-header">
            <h2>Selected Products: <strong>{sortedProducts.length}</strong></h2>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="rating">By rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="products-grid">
            {sortedProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="favorite-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#000" strokeWidth="2"/>
                  </svg>
                </div>
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p className="model">({product.model})</p>
                <p className="price">${product.price}</p>
                <button className="buy-btn">Buy Now</button>
              </div>
            ))}
          </div>

          <div className="pagination">
            <button className="page-arrow">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 16L6 10L12 4" stroke="#000" strokeWidth="2"/>
              </svg>
            </button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <span className="dots">...</span>
            <button>12</button>
            <button className="page-arrow">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 4L14 10L8 16" stroke="#000" strokeWidth="2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">cyber</h3>
            <p>We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Bonus program</li>
              <li>Gift cards</li>
              <li>Credit and payment</li>
              <li>Service contracts</li>
              <li>Non-cash account</li>
              <li>Payment</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Assistance to the buyer</h4>
            <ul>
              <li>Find an order</li>
              <li>Terms of delivery</li>
              <li>Exchange and return of goods</li>
              <li>Guarantee</li>
              <li>Frequently asked questions</li>
              <li>Terms of use of the site</li>
            </ul>
          </div>
        </div>
        <div className="social-icons">
          <a href="#" aria-label="Twitter">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
            </svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
            </svg>
          </a>
          <a href="#" aria-label="TikTok">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
            </svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1"/>
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ProductsPage;