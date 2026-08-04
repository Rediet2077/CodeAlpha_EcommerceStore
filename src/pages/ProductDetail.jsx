import { imgUrl } from '../utils/imageUrl';
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Stars from '../components/Stars';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import * as api from '../api';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { user }     = useAuth();
  const { addToCart }= useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty]         = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded]     = useState(false);

  useEffect(() => {
    setLoading(true);
    api.getProduct(id)
      .then(data => { setProduct(data); setRelated(data.related || []); })
      .catch(() => navigate('/404'))
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;
  if (!product) return null;

  const wishlisted = isWishlisted(product.id);

  function handleAddToCart() {
    if (!user) { navigate('/login'); return; }
    addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleWishlist() {
    if (!user) { navigate('/login'); return; }
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id);
  }

  return (
    <div className="product-detail">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/shop">Shop</Link><span>/</span>
          <Link to={`/shop/${product.category.toLowerCase()}`}>{product.category}</Link><span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="pd-main">
          {/* Image */}
          <div className="pd-image">
            <img
              src={imgUrl(product.image)}
              alt={product.name}
              onError={e => { e.target.src = `https://via.placeholder.com/600x600/f0ebe0/c9a84c?text=${encodeURIComponent(product.name)}`; }}
            />
            {product.isNew && <span className="pd-badge">New Arrival</span>}
          </div>

          {/* Info */}
          <div className="pd-info">
            <p className="pd-category">{product.category}</p>
            <h1 className="pd-name">{product.name}</h1>

            <div className="pd-rating">
              <Stars rating={product.rating} size="1.1rem" />
              <span>{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="pd-price">
              <span className="pd-price__current">{product.price.toLocaleString()} Birr</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="pd-price__original">{product.originalPrice.toLocaleString()} Birr</span>
                  <span className="pd-price__discount">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            <p className="pd-desc">{product.description}</p>

            <div className="pd-meta">
              <div><strong>Material:</strong> Stainless Steel</div>
              <div><strong>Weight:</strong> 8–12g</div>
              <div><strong>Availability:</strong> <span className="in-stock">In Stock</span></div>
            </div>

            <div className="pd-actions">
              <div className="pd-qty">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <button className={`btn btn-primary${added ? ' added' : ''}`} onClick={handleAddToCart}>
                {added ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button className="btn btn-dark" onClick={() => { handleAddToCart(); navigate('/checkout'); }}>
                Buy Now
              </button>
            </div>

            <button className={`pd-wishlist-btn${wishlisted ? ' active' : ''}`} onClick={handleWishlist}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>

            <div className="pd-trust">
              <div className="pd-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                <span>Free Shipping</span>
              </div>
              <div className="pd-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>Secure Checkout</span>
              </div>
              <div className="pd-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs">
          {['description', 'info', 'reviews'].map(tab => (
            <button key={tab} className={`pd-tab${activeTab === tab ? ' active' : ''}`} onClick={() => setActiveTab(tab)}>
              {tab === 'description' ? 'Description' : tab === 'info' ? 'Additional Info' : `Reviews (${product.reviews})`}
            </button>
          ))}
        </div>

        <div className="pd-tab-content">
          {activeTab === 'description' && (
            <div>
              <p>{product.description}</p>
              <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem', color: 'var(--gray)' }}>
                <li>Free gift wrapping available</li>
                <li>Weight: 8–12g</li>
                <li>Tarnish-resistant stainless steel</li>
                <li>Free shipping on orders over 1000 Birr</li>
              </ul>
            </div>
          )}
          {activeTab === 'info' && (
            <table className="pd-info-table">
              <tbody>
                <tr><td>Material</td><td>Stainless Steel</td></tr>
                <tr><td>Finish</td><td>Gold-tone / Silver-tone</td></tr>
                <tr><td>Weight</td><td>8–12g</td></tr>
                <tr><td>Hypoallergenic</td><td>Yes</td></tr>
                <tr><td>Water-resistant</td><td>Yes</td></tr>
                <tr><td>Category</td><td>{product.category}</td></tr>
              </tbody>
            </table>
          )}
          {activeTab === 'reviews' && (
            <div className="pd-reviews">
              {[
                { name: 'Selam T.',  rating: 5, text: 'Beautiful quality! Exactly as pictured. Very happy with my purchase.' },
                { name: 'Meron A.', rating: 4, text: 'Lovely piece, arrived quickly and well-packaged.' },
                { name: 'Hiwot B.', rating: 5, text: 'Perfect gift for my friend. She absolutely loved it!' },
              ].map((r, i) => (
                <div key={i} className="pd-review-item">
                  <div className="pd-review-header">
                    <strong>{r.name}</strong>
                    <Stars rating={r.rating} />
                  </div>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {related.length > 0 && (
          <div className="pd-related">
            <div className="section-title" style={{ textAlign: 'left' }}>
              <h2>You May Also Like</h2>
              <div className="gold-line" style={{ margin: '.75rem 0 0' }} />
            </div>
            <div className="products-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
