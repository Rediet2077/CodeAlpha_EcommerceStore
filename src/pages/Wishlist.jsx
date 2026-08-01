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
    <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <h2>Please sign in to view your wishlist</h2>
      <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem' }}>Sign In</Link>
    </div>
  );

  return (
    <div className="wishlist-page">
      <div className="page-header">
        <div className="container">
          <h1>My Wishlist</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>Wishlist</span>
          </div>
        </div>
      </div>

      <div className="container">
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🤍</div>
            <h2>Your wishlist is empty</h2>
            <p style={{ color: 'var(--gray)', margin: '1rem 0 2rem' }}>Save items you love to your wishlist</p>
            <Link to="/shop" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {items.map(product => {
              const imgSrc = imgUrl(product.image);
              return (
                <div key={product.id} className="wishlist-item">
                  <div className="wishlist-item__img">
                    <img
                      src={imgSrc}
                      alt={product.name}
                      onError={e => { e.target.src = `https://via.placeholder.com/100x100/f0ebe0/c9a84c?text=J`; }}
                    />
                  </div>
                  <div className="wishlist-item__info">
                    <Link to={`/product/${product.id}`}>
                      <h4>{product.name}</h4>
                    </Link>
                    <Stars rating={product.rating} />
                    <p className="wishlist-item__price">{product.price.toLocaleString()} Birr</p>
                  </div>
                  <div className="wishlist-item__actions">
                    <span className="chip chip-gold">In Stock</span>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => { addToCart(product.id, 1); }}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="wishlist-remove"
                      onClick={() => removeFromWishlist(product.id)}
                      title="Remove"
                    >✕</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
