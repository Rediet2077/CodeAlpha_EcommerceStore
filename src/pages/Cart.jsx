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

  return (
    <div className="cart-page">
      <div className="page-header">
        <div className="container">
          <h1>Your Cart</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>Cart</span>
          </div>
        </div>
      </div>

      <div className="container cart-layout">
        <div className="cart-table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => {
                const p = item.product;
                if (!p) return null;
                return (
                  <tr key={item.productId}>
                    <td className="cart-product">
                      <img
                        src={imgUrl(p.image)}
                        alt={p.name}
                        onError={e => { e.target.src = 'https://via.placeholder.com/80x80/f0ebe0/c9a84c?text=J'; }}
                      />
                      <div>
                        <Link to={`/product/${p.id}`}>{p.name}</Link>
                        <span>{p.category}</span>
                      </div>
                    </td>
                    <td>{p.price.toLocaleString()} Birr</td>
                    <td>
                      <div className="cart-qty">
                        <button onClick={() => updateItem(item.productId, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateItem(item.productId, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td><strong>{(p.price * item.quantity).toLocaleString()} Birr</strong></td>
                    <td>
                      <button className="cart-remove" onClick={() => removeItem(item.productId)} aria-label="Remove">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="cart-actions">
            <Link to="/shop" className="btn btn-outline">← Continue Shopping</Link>
          </div>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="cart-summary__row"><span>Subtotal</span><span>{subtotal.toLocaleString()} Birr</span></div>
          <div className="cart-summary__row"><span>Shipping</span><span>{shipping === 0 ? <span className="free">Free</span> : `${shipping} Birr`}</span></div>
          <hr className="divider" />
          <div className="cart-summary__row total"><span>Total</span><span>{total.toLocaleString()} Birr</span></div>
          {subtotal < 1000 && (
            <p className="cart-free-ship">Add {(1000 - subtotal).toLocaleString()} Birr more for free shipping</p>
          )}
          <button className="btn btn-primary btn-full" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
