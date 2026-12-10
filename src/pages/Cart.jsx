import { imgUrl } from '../utils/imageUrl';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import './Cart.css';

export default function Cart() {
  const { items, updateItem, removeItem, subtotal, loading } = useCart();
  const { user } = useAuth();
  const navigate  = useNavigate();

  if (!user) return (
    <div className="cart-page container">
      <div className="cart-empty">
        <div className="cart-empty__icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </div>
        <h2>Please sign in to view your cart</h2>
        <Link to="/login" className="btn btn-primary">Sign In</Link>
      </div>
    </div>
  );

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;

  const shipping = subtotal > 1000 ? 0 : 100;
  const total    = subtotal + shipping;

  if (items.length === 0) return (
    <div className="cart-page container">
      <div className="cart-empty">
        <div className="cart-empty__icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </div>
        <h2>Your cart is empty</h2>
        <p>Add some beautiful jewellery to your cart</p>
        <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );

  const count = items.reduce((n, i) => n + i.quantity, 0);
  const left = Math.max(0, 1000 - subtotal);
  const pct = Math.min(100, Math.round((subtotal / 1000) * 100));

  return (
    <div className="cart-page">
      <div className="cart-hero">
        <div className="container">
          <span className="eyebrow">Shopping bag</span>
          <h1>Your <em>Bag</em></h1>
          <p>{count} {count === 1 ? 'piece' : 'pieces'} waiting for you</p>
        </div>
      </div>

      <div className="container cart-layout">
        <div className="cart-list">
          {items.map(item => {
            const p = item.product;
            if (!p) return null;
            return (
              <article className="cart-item" key={item.productId}>
                <Link to={`/product/${p.id}`} className="cart-item__img">
                  <img src={imgUrl(p.image)} alt={p.name}
                    onError={e => { e.target.onerror = null; e.target.style.visibility = 'hidden'; }} />
                </Link>
                <div className="cart-item__body">
                  <span className="cart-item__cat">{p.category}</span>
                  <Link to={`/product/${p.id}`} className="cart-item__name">{p.name}</Link>
                  <span className="cart-item__unit">{p.price.toLocaleString()} Birr each</span>
                  <div className="cart-item__row">
                    <div className="cart-qty">
                      <button onClick={() => updateItem(item.productId, item.quantity - 1)} aria-label="Decrease">−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateItem(item.productId, item.quantity + 1)} aria-label="Increase">+</button>
                    </div>
                    <button className="cart-remove" onClick={() => removeItem(item.productId)}>Remove</button>
                  </div>
                </div>
                <div className="cart-item__total">{(p.price * item.quantity).toLocaleString()}<small>Birr</small></div>
              </article>
            );
          })}
          <Link to="/shop" className="link-arrow cart-continue">← Continue shopping</Link>
        </div>

        <aside className="cart-summary">
          <h3>Order <em>Summary</em></h3>
          <div className="cart-ship">
            <p>{left === 0 ? 'You have unlocked free delivery' : <>Add <b>{left.toLocaleString()} Birr</b> for free delivery</>}</p>
            <div className="cart-ship__bar"><i style={{ width: pct + '%' }} /></div>
          </div>
          <div className="cart-summary__row"><span>Subtotal</span><span>{subtotal.toLocaleString()} Birr</span></div>
          <div className="cart-summary__row"><span>Delivery</span><span>{shipping === 0 ? <span className="free">Free</span> : `${shipping} Birr`}</span></div>
          <div className="cart-summary__row total"><span>Total</span><span>{total.toLocaleString()} Birr</span></div>
          <button className="btn btn-primary btn-full" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
          <ul className="cart-perks">
            <li>Tarnish-resistant stainless steel</li>
            <li>Gift-ready packaging</li>
            <li>Secure checkout</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
