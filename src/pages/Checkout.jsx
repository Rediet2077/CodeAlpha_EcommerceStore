import { imgUrl } from '../utils/imageUrl';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import * as api from '../api';
import './Checkout.css';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [billing, setBilling] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [payment, setPayment] = useState('credit-card');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!user) return (
    <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <h2>Please sign in to checkout</h2>
      <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem' }}>Sign In</Link>
    </div>
  );

  if (items.length === 0) return (
    <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <h2>Your cart is empty</h2>
      <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1rem' }}>Shop Now</Link>
    </div>
  );

  const shipping = subtotal > 1000 ? 0 : 100;
  const total    = subtotal + shipping;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const orderItems = items.map(i => ({ productId: i.productId, quantity: i.quantity }));
      await api.createOrder({ billing, payment, items: orderItems });
      await clearCart();
      navigate(`/orders`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="checkout-page">
      <div className="page-header">
        <div className="container">
          <h1>Checkout</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span>
            <Link to="/cart">Cart</Link><span>/</span>
            <span>Checkout</span>
          </div>
        </div>
      </div>

      <div className="container checkout-layout">
        {/* Billing form */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-section">
            <h3>Billing Details</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input required value={billing.fullName} onChange={e => setBilling(b => ({ ...b, fullName: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input required type="email" value={billing.email} onChange={e => setBilling(b => ({ ...b, email: e.target.value }))} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input required value={billing.phone} onChange={e => setBilling(b => ({ ...b, phone: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input required value={billing.city} onChange={e => setBilling(b => ({ ...b, city: e.target.value }))} />
              </div>
            </div>
            <div className="form-group">
              <label>Street Address *</label>
              <input required value={billing.address} onChange={e => setBilling(b => ({ ...b, address: e.target.value }))} />
            </div>
            <div className="form-group">
              <label>Postal Code</label>
              <input value={billing.postalCode} onChange={e => setBilling(b => ({ ...b, postalCode: e.target.value }))} />
            </div>
          </div>

          {/* Payment */}
          <div className="checkout-section">
            <h3>Payment Method</h3>
            <div className="payment-options">
              {[
                { value: 'credit-card', label: 'Credit / Debit Card' },
                { value: 'paypal',      label: 'PayPal' },
                { value: 'cod',         label: 'Cash on Delivery' },
              ].map(opt => (
                <label key={opt.value} className={`payment-option${payment === opt.value ? ' selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={payment === opt.value}
                    onChange={() => setPayment(opt.value)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
            {loading ? 'Placing Order…' : 'Place Order'}
          </button>
        </form>

        {/* Order summary */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {items.map(item => {
              const p = item.product;
              if (!p) return null;
              return (
                <div key={item.productId} className="checkout-item">
                  <img
                    src={imgUrl(p.image)}
                    alt={p.name}
                    onError={e => { e.target.src = `https://via.placeholder.com/60x60/f0ebe0/c9a84c?text=J`; }}
                  />
                  <div className="checkout-item__info">
                    <p>{p.name}</p>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <strong>{(p.price * item.quantity).toLocaleString()} Birr</strong>
                </div>
              );
            })}
          </div>
          <hr className="divider" />
          <div className="checkout-totals">
            <div className="checkout-total-row"><span>Subtotal</span><span>{subtotal.toLocaleString()} Birr</span></div>
            <div className="checkout-total-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `${shipping} Birr`}</span></div>
            <div className="checkout-total-row total"><span>Total</span><span>{total.toLocaleString()} Birr</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
