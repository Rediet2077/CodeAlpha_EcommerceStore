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
    <div className="cat-page">
      <div className="page-header">
        <div className="container">
          <h1>Categories</h1>
          <p>Explore our wide range of jewellery</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Categories</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '5rem 2rem' }}>
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <div className="cat-page-grid">
            {categories.map(cat => (
              <Link key={cat.name} to={`/shop/${cat.name.toLowerCase()}`} className="cat-page-card">
                <div className="cat-page-img">
                  {cat.image ? (
                    <img
                      src={imgUrl(cat.image)}
                      alt={cat.name}
                      onError={e => { e.target.src = `https://placehold.co/400x500/0a0a0f/d4a843?text=${cat.name}`; }}
                    />
                  ) : (
                    <div className="cat-page-placeholder">{cat.name.substring(0, 1)}</div>
                  )}
                </div>
                <div className="cat-page-body">
                  <h3>{cat.name}</h3>
                  <p>{cat.count} products</p>
                  <span className="cat-page-link">Shop Now →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
