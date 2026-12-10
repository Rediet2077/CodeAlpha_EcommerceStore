import { imgUrl } from '../utils/imageUrl';
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#ece4d6"/>' +
    '<text x="200" y="275" font-family="Georgia,serif" font-size="72" text-anchor="middle" fill="#0f4d40">M</text></svg>'
  );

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

  const discount = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-card__img-wrap">
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onError={e => { e.target.onerror = null; e.target.src = PLACEHOLDER; }}
          />
          {discount > 0 && <span className="product-card__badge">−{discount}%</span>}
          <div className="product-card__actions">
            <button
              onClick={handleWishlist}
              className={wishlisted ? 'active' : ''}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <button onClick={handleAddToCart} aria-label="Add to bag">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Add to bag
            </button>
          </div>
        </div>
        <div className="product-card__info">
          <p className="product-card__category">{product.category}</p>
          <h3 className="product-card__name">{product.name}</h3>
          <div className="product-card__price">
            <span className="current">{product.price.toLocaleString()} Birr</span>
            {discount > 0 && (
              <span className="original">{product.originalPrice.toLocaleString()} Birr</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
