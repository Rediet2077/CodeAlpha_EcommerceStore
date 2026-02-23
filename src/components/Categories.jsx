import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProduct } from '../contexts/ProductContext';
import Header from './Header';
import Footer from './Footer';
import './Categories.css';

function Categories() {
  const { setSelectedCategory } = useProduct();
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate('/');
  };

  const categories = [
    { name: 'Rings', icon: '💍', desc: 'Elegant rings for every occasion' },
    { name: 'Necklaces', icon: '📿', desc: 'Stunning chains and pendants' },
    { name: 'Bracelets', icon: '💫', desc: 'Beautiful wrist accessories' },
    { name: 'Earrings', icon: '✨', desc: 'Sparkling ear adornments' },
    { name: 'Pendants', icon: '💎', desc: 'Eye-catching pendant designs' },
  ];

  return (
    <>
      <Header />
      <div className="categories-page">
        <div className="categories-container">
          <div className="categories-header">
            <Link to="/" className="categories-back">← Back to Home</Link>
            <h2 className="categories-title">Browse by Category</h2>
            <p className="categories-subtitle">
              Explore our exquisite collection curated just for you.
            </p>
          </div>
          <ul className="categories-list">
            {categories.map((cat) => (
              <li
                key={cat.name}
                onClick={() => handleCategoryClick(cat.name)}
                className="category-card"
              >
                <div className="category-icon">{cat.icon}</div>
                <h3 className="category-name">{cat.name}</h3>
                <p className="category-desc">{cat.desc}</p>
              </li>
            ))}
          </ul>
          <div className="view-all-container">
            <button
              onClick={() => handleCategoryClick('All')}
              className="view-all-btn"
            >
              View All Products
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Categories;
