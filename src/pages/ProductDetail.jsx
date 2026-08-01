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
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.getProduct(id)
      .then(data => {
        setProduct(data);
        setRelated(data.related || []);
      })
      // eslint-disable-next-line react-hooks/exhaustive-deps
      .catch(() => navigate('/404'))
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;
  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const imgSrc = imgUrl(product.image);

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
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/shop">Shop</Link><span>/</span>
          <Link to={`/shop/${product.category.toLowerCase()}`}>{product.category}</Link><span>/</span>
          <span>{product.name}</span>
        </div>

        {/* Main section */}
        <div className="pd-main">
          {/* Image */}
          <div className="pd-image">
            <img
              src={imgSrc}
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
              <div><strong>Availability:</strong> <span className="in-stock">✓ In Stock</span></div>
            </div>

            {/* Qty + actions */}
            <div className="pd-actions">
              <div className="pd-qty">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <button
                className={`btn btn-primary${added ? ' added' : ''}`}
                onClick={handleAddToCart}
              >
                {added ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button className="btn btn-dark" onClick={() => { handleAddToCart(); navigate('/checkout'); }}>
                Buy Now
              </button>
            </div>

            <button
              className={`pd-wishlist-btn${wishlisted ? ' active' : ''}`}
              onClick={handleWishlist}
            >
              {wishlisted ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
            </button>

            {/* Trust */}
            <div className="pd-trust">
              <span>🚚 Free Shipping</span>
              <span>🔒 Secure Checkout</span>
              <span>↩️ Easy Returns</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs">
          {['description', 'info', 'reviews'].map(tab => (
            <button
              key={tab}
              className={`pd-tab${activeTab === tab ? ' active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'description' ? 'Description' : tab === 'info' ? 'Additional Info' : `Reviews (${product.reviews})`}
            </button>
          ))}
        </div>
        <div className="pd-tab-content">
          {activeTab === 'description' && (
            <div>
              <p>{product.description}</p>
              <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem' }}>
                <li>No Code</li>
                <li>Free Gift Wrapped</li>
                <li>Weight: 8-12g</li>
                <li>Fine Shipping &amp; Returns</li>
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
                { name: 'Selam', rating: 5, text: 'Beautiful quality! Exactly as pictured.' },
                { name: 'Meron', rating: 4, text: 'Lovely piece, arrived quickly and well-packaged.' },
                { name: 'Hiwot', rating: 5, text: 'Perfect gift for my friend. She loved it!' },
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

        {/* Related */}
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
