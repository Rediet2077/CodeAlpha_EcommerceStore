import { imgUrl } from '../utils/imageUrl';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../api';
import './Categories.css';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCategories().then(setCategories).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="categories-page">
      <div className="page-header">
        <div className="container">
          <h1>Categories</h1>
          <p>Explore our wide range of jewellery collections</p>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>Categories</span>
          </div>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.name} to={`/shop/${cat.name.toLowerCase()}`} className="category-card">
                <div className="category-card__img">
                  {cat.image ? (
                    <img
                      src={imgUrl(cat.image)}
                      alt={cat.name}
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <span className="cat-initials">{cat.name.substring(0, 2).toUpperCase()}</span>
                  )}
                </div>
                <div className="category-card__info">
                  <h3>{cat.name}</h3>
                  <p>{cat.count} products</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
