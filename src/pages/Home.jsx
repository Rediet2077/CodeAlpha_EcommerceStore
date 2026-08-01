import { imgUrl } from '../utils/imageUrl';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';
import './Home.css';

const CATEGORIES = [
  { id: 'rings',     name: 'Rings',     desc: 'Solitaire & Wedding Bands' },
  { id: 'necklaces', name: 'Necklaces', desc: 'Pendants & Chains' },
  { id: 'earrings',  name: 'Earrings',  desc: 'Studs & Drop Earrings' },
  { id: 'bracelets', name: 'Bracelets', desc: 'Bangles & Cuffs' },
  { id: 'pendants',  name: 'Pendants',  desc: 'Charms & Lockets' },
  { id: 'sets',      name: 'Sets',      desc: 'Bridal & Fine Collections' },
];

const HERO_IMAGE = 'photo_4@06-12-2023_14-49-04.jpg';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    api.getFeaturedProducts()
      .then(setFeatured)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">

      {/* ── Hero ── */}
      <section className="hero-home">
        <img
          className="hero-home__img"
          src={`http://localhost:5000/photos/${HERO_IMAGE}`}
          alt="Mercy Fine Jewellery"
          onError={e => { e.target.src = 'https://via.placeholder.com/1600x700/f0ebe0/c9a84c?text=Mercy+Jewellery'; }}
        />
        <div className="hero-home__overlay" />
        <div className="hero-home__content">
          <h1 className="hero-home__title">
            Elegance<br />
            <em>That Speaks</em><br />
            Forever
          </h1>
          <Link to="/shop" className="hero-home__btn">Shop Now</Link>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <div className="trust-bar">
        <div className="container trust-bar__grid">
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <div><strong>Free Shipping</strong><p>On orders over 1000 Birr</p></div>
          </div>
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
            </svg>
            <div><strong>Certified Products</strong><p>100% authentic quality</p></div>
          </div>
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <div><strong>Easy Returns</strong><p>30-day return policy</p></div>
          </div>
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <div><strong>Secure Payment</strong><p>100% protected</p></div>
          </div>
        </div>
      </div>

      {/* ── Shop by Category ── */}
      <section className="home-section bg-cream">
        <div className="container">
          <div className="home-section__header">
            <h2>Shop by Category</h2>
            <div className="gold-line" />
            <p>Browse our wide range of jewellery collections</p>
          </div>
          <div className="home-cats-grid">
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/shop/${cat.id}`} className="home-cat-card">
                <h3>{cat.name}</h3>
                <p>{cat.desc}</p>
                <span className="home-cat-card__link">Shop Now →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="home-section bg-white">
        <div className="container">
          <div className="home-section__header">
            <h2>Featured Collection</h2>
            <div className="gold-line" />
            <p>Curated pieces that define elegance</p>
          </div>
          {loading ? (
            <div className="loading-wrap"><div className="spinner" /></div>
          ) : (
            <div className="products-grid">
              {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          <div className="home-view-all">
            <Link to="/shop" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
