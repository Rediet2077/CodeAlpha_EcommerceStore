import { imgUrl } from '../utils/imageUrl';
import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import Stars from '../components/Stars';
import './Wishlist.css';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { user } = useAuth();

  if (!user) return (
    <div className="wishlist-page">
      <div className="page-header"><div className="container"><h1>My Wishlist</h1></div></div>
      <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
        <h2>Please sign in to view your wishlist</h2>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Sign In</Link>
      </div>
    </div>
  );

  return (
    <div className="wishlist-page">
      <div className="page-header">
        <div className="container">
          <h1>My Wishlist</h1>
          <p>{items.length} saved {items.length === 1 ? 'item' : 'items'}</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Wishlist</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        {items.length === 0 ? (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love and come back to them anytime</p>
            <Link to="/shop" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {items.map(product => (
              <div key={product.id} className="wishlist-item">
                <div className="wishlist-item__img">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={imgUrl(product.image)}
                      alt={product.name}
                      onError={e => { e.target.src = 'https://placehold.co/100x100/f0ece8/c9a843?text=J'; }}
                    />
                  </Link>
                </div>
                <div className="wishlist-item__info">
                  <Link to={`/product/${product.id}`}><h4>{product.name}</h4></Link>
                  <Stars rating={product.rating} />
                  <p className="wishlist-item__price">{product.price.toLocaleString()} Birr</p>
                </div>
                <div className="wishlist-item__actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => addToCart(product.id, 1)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="wishlist-remove"
                    onClick={() => removeFromWishlist(product.id)}
                    title="Remove from wishlist"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
