import { imgUrl } from '../utils/imageUrl';
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import Stars from './Stars';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const { user } = useAuth();
  const wishlisted = isWishlisted(product.id);

  function handleAddToCart(e) {
    e.preventDefault();
    if (!user) { window.location.href = '/login'; return; }
    addToCart(product.id, 1);
  }

  function handleWishlist(e) {
    e.preventDefault();
    if (!user) { window.location.href = '/login'; return; }
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id);
  }

  const imgSrc = product.image.startsWith('/photos/')
    ? imgUrl(product.image)
    : product.image;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-card__img-wrap">
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onError={e => { e.target.src = `https://via.placeholder.com/300x300/f0ebe0/c9a84c?text=${encodeURIComponent(product.name)}`; }}
          />
          {product.isNew && <span className="product-card__badge">New</span>}
          <div className="product-card__actions">
            <button
              onClick={handleWishlist}
              className={wishlisted ? 'active' : ''}
              title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <button onClick={handleAddToCart} title="Add to cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="product-card__info">
          <p className="product-card__category">{product.category}</p>
          <h3 className="product-card__name">{product.name}</h3>
          <div className="product-card__stars">
            <Stars rating={product.rating} />
            <span>({product.reviews})</span>
          </div>
          <div className="product-card__price">
            <span className="current">{product.price.toLocaleString()} Birr</span>
            {product.originalPrice > product.price && (
              <span className="original">{product.originalPrice.toLocaleString()} Birr</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
