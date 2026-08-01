import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you!</p>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>Contact</span>
          </div>
        </div>
      </div>

      <div className="container contact-layout">
        {/* Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have a question about our jewellery, an order, or just want to say hello? Reach out — we're happy to help.</p>

          <div className="contact-items">
            <div className="contact-item">
              <span className="contact-item__icon">📍</span>
              <div>
                <strong>Address</strong>
                <p>22, Addis Ababa, Ethiopia</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon">✉️</span>
              <div>
                <strong>Email</strong>
                <p>support@mercy.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon">📞</span>
              <div>
                <strong>Phone</strong>
                <p>+251 11 234 5678</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon">🕐</span>
              <div>
                <strong>Working Hours</strong>
                <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form-wrap">
          {sent ? (
            <div className="alert alert-success" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" placeholder="Full Name" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Email" required />
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="6" placeholder="Write your message here…" required />
              </div>
              <button type="submit" className="btn btn-primary btn-full">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
