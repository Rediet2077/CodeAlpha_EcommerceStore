import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const FAQS = [
  { q: "How can I track my order?",           a: "Once your order is shipped, you'll receive an email with a tracking number. You can also view your order status in the My Orders section of your account." },
  { q: "What is your return policy?",         a: "We offer a 30-day return policy. Items must be in their original condition. Contact us at support@mercy.com to initiate a return." },
  { q: "Do you offer free shipping?",         a: "Yes! We offer free shipping on all orders over 1,000 Birr. Standard shipping is 100 Birr for orders below that threshold." },
  { q: "Are your diamonds certified?",        a: "All our gemstones are ethically sourced and certified. We work only with trusted suppliers who adhere to responsible sourcing standards." },
  { q: "How can I clean my jewellery?",       a: "Use a soft cloth and mild soap with warm water. Avoid harsh chemicals. For stainless steel, a microfiber cloth works great to restore shine." },
  { q: "Do you ship internationally?",        a: "Currently we ship within Ethiopia. We're working on expanding to international shipping — stay tuned!" },
  { q: "Can I change or cancel my order?",    a: "You can cancel or modify your order within 2 hours of placing it by contacting our support team at support@mercy.com." },
  { q: "Are your products hypoallergenic?",   a: "Yes! All our stainless steel jewellery is hypoallergenic and safe for sensitive skin. It won't cause irritation or tarnish." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>FAQs</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 800, paddingBottom: '5rem' }}>
        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
              <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                <span>{faq.q}</span>
                <span className="faq-icon">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className="faq-answer">{faq.a}</div>}
            </div>
          ))}
        </div>

        <div className="faq-cta">
          <h3>Still have questions?</h3>
          <p>Our team is ready to help you.</p>
          <Link to="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
