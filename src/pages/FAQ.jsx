import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const FAQS = [
  { q: 'How can I track my order?', a: "Once your order is shipped you'll receive an email with a tracking number. You can also check your order status in My Orders after signing in." },
  { q: 'What is your return policy?', a: 'We offer a 30-day return policy. Items must be in their original unworn condition. Contact support@mercy.com to start a return.' },
  { q: 'Do you offer free shipping?', a: 'Yes — free shipping on all orders over 1,000 Birr. Orders below that threshold are charged a flat 100 Birr shipping fee.' },
  { q: 'Are your products hypoallergenic?', a: 'Yes. All our stainless steel jewellery is hypoallergenic, tarnish-resistant, and safe for sensitive skin.' },
  { q: 'How do I clean my jewellery?', a: 'Use a soft microfibre cloth and mild soap with warm water. Avoid harsh chemicals and remove jewellery before swimming or bathing.' },
  { q: 'Do you ship internationally?', a: 'We currently ship within Ethiopia. International shipping is coming soon — follow us for updates.' },
  { q: 'Can I change or cancel my order?', a: 'You can cancel or modify your order within 2 hours of placing it. Contact us immediately at support@mercy.com.' },
  { q: 'Are the products certified?', a: 'All our stainless steel is sourced from certified, ethically-responsible suppliers. We test every batch for quality and safety.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-page">
      <div className="page-header">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about Mercy</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>FAQs</span>
          </div>
        </div>
      </div>

      <div className="faq-body">
        <div className="container faq-layout">
          {/* Sidebar */}
          <div className="faq-sidebar">
            <h3>Topics</h3>
            {['Shipping & Delivery', 'Returns & Refunds', 'Product Care', 'Orders', 'Payments'].map((t, i) => (
              <button key={i} className="faq-topic">{t}</button>
            ))}
            <div className="faq-help-card">
              <h4>Still need help?</h4>
              <p>Our team responds within 24 hours.</p>
              <Link to="/contact" className="btn btn-primary btn-sm btn-full">Contact Us</Link>
            </div>
          </div>

          {/* Accordion */}
          <div className="faq-list">
            {FAQS.map((faq, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className="faq-chevron">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points={open === i ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                    </svg>
                  </span>
                </button>
                {open === i && <div className="faq-a">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
