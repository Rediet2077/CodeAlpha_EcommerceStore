import { imgUrl } from '../utils/imageUrl';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import * as api from '../api';
import './Orders.css';

const STATUS = {
  Pending:   { color: '#d4a843', bg: 'rgba(212,168,67,0.1)',  label: 'Pending' },
  Shipped:   { color: '#3b82f6', bg: 'rgba(59,130,246,0.1)',  label: 'Shipped' },
  Delivered: { color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   label: 'Delivered' },
  Cancelled: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   label: 'Cancelled' },
};

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (user) {
      api.getOrders().then(setOrders).catch(console.error).finally(() => setLoading(false));
    } else { setLoading(false); }
  }, [user]);

  if (!user) return (
    <div className="orders-page">
      <div className="page-header"><div className="container"><h1>My Orders</h1></div></div>
      <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
        <h2>Please sign in to view your orders</h2>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Sign In</Link>
      </div>
    </div>
  );

  return (
    <div className="orders-page">
      <div className="page-header">
        <div className="container">
          <h1>My Orders</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>My Orders</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">
            <div className="orders-empty-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </div>
            <h2>No orders yet</h2>
            <p>Your order history will appear here after you make a purchase</p>
            <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-wrap">
            <div className="orders-header-row">
              <span>Order ID</span><span>Date</span><span>Items</span><span>Total</span><span>Status</span><span></span>
            </div>
            {orders.map(order => {
              const st = STATUS[order.status] || STATUS.Pending;
              return (
                <div key={order.id} className="order-card">
                  <div className="order-row">
                    <span className="order-id">{order.id}</span>
                    <span>{new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <span>{order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}</span>
                    <span className="order-total">{order.total?.toLocaleString()} Birr</span>
                    <span>
                      <span className="order-badge" style={{ background: st.bg, color: st.color }}>{st.label}</span>
                    </span>
                    <button className="order-toggle" onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points={expanded === order.id ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                      </svg>
                    </button>
                  </div>

                  {expanded === order.id && (
                    <div className="order-detail">
                      <div className="order-items-list">
                        {order.items?.map((item, i) => {
                          const p = item.product;
                          return (
                            <div key={i} className="order-item">
                              <img src={imgUrl(p?.image)} alt={p?.name}
                                onError={e => { e.target.src = 'https://placehold.co/50x50/f0ece8/c9a843?text=J'; }} />
                              <div>
                                <p>{p?.name || 'Item'}</p>
                                <span>Qty {item.quantity} × {p?.price?.toLocaleString()} Birr</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="order-meta">
                        <div className="order-meta-row"><span>Shipping to</span><span>{order.billing?.address}, {order.billing?.city}</span></div>
                        <div className="order-meta-row"><span>Payment</span><span>{order.payment}</span></div>
                        <div className="order-meta-row"><span>Subtotal</span><span>{order.subtotal?.toLocaleString()} Birr</span></div>
                        <div className="order-meta-row"><span>Shipping</span><span>{order.shipping === 0 ? 'Free' : `${order.shipping} Birr`}</span></div>
                        <div className="order-meta-row order-meta-total"><span>Total</span><span>{order.total?.toLocaleString()} Birr</span></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
