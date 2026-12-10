import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import './Header.css';

const NAV = [
  { label: 'Home',         to: '/',           end: true },
  { label: 'New Arrivals', to: '/shop?sort=newest', match: false },
  { label: 'Collections',  to: '/categories' },
  { label: 'Our Story',    to: '/about' },
  { label: 'Contact',      to: '/contact' },
];

const Svg = ({ children, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function Header() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen]         = useState(false);
  const [searchOpen, setSearchOpen]     = useState(false);
  const [searchQuery, setSearchQuery]   = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled]         = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false); setUserMenuOpen(false); setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    function onDown(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
    }
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setSearchQuery('');
  }

  return (
    <>
      <header className={`hdr${scrolled ? ' hdr--scrolled' : ''}`}>
        <div className="hdr__bar container">
          <Link to="/" className="hdr__logo" aria-label="Mercy home">
            <span className="hdr__logo-main">MERCY</span>
            <span className="hdr__logo-sub">JEWELLERY</span>
          </Link>

          <nav className="hdr__nav" aria-label="Primary">
            {NAV.map(l => l.match === false
              ? <Link key={l.label} to={l.to} className="hdr__link">{l.label}</Link>
              : <NavLink key={l.label} to={l.to} end={l.end} className={({ isActive }) => `hdr__link${isActive ? ' is-active' : ''}`}>{l.label}</NavLink>)}
          </nav>

          <div className="hdr__actions">
            <button className="hdr__round" onClick={() => setSearchOpen(s => !s)} aria-label="Search">
              <Svg><circle cx="11" cy="11" r="7.5" /><line x1="21" y1="21" x2="16.7" y2="16.7" /></Svg>
            </button>

            <Link to="/wishlist" className="hdr__round hdr__hide-sm" aria-label="Wishlist">
              <Svg><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></Svg>
              {wishlistItems.length > 0 && <span className="hdr__badge">{wishlistItems.length}</span>}
            </Link>

            <Link to="/cart" className="hdr__round" aria-label="Bag">
              <Svg><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></Svg>
              {totalItems > 0 && <span className="hdr__badge">{totalItems}</span>}
            </Link>

            <Link to="/shop" className="hdr__pill hdr__hide-md">Shop</Link>

            <div className="hdr__user" ref={userMenuRef}>
              {user ? (
                <>
                  <button className="hdr__pill hdr__pill--gold" onClick={() => setUserMenuOpen(s => !s)} aria-expanded={userMenuOpen}>
                    <Svg size={17}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Svg>
                    <span>{user.name.split(' ')[0]}</span>
                  </button>
                  {userMenuOpen && (
                    <div className="hdr__menu">
                      <Link to="/orders">My orders</Link>
                      <Link to="/wishlist">Wishlist</Link>
                      <button onClick={logout}>Log out</button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/login" className="hdr__pill hdr__pill--gold">
                  <Svg size={17}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Svg>
                  <span>Login</span>
                </Link>
              )}
            </div>

            <button
              className={`hdr__burger${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen(s => !s)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}
            ><span /><span /></button>
          </div>
        </div>

        {searchOpen && (
          <form className="hdr__search container" onSubmit={handleSearch} role="search">
            <input autoFocus type="search" placeholder="Search earrings, necklaces, sets…"
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)} aria-label="Search products" />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
          </form>
        )}
      </header>

      <div className={`drawer${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="drawer__nav" aria-label="Mobile">
          {NAV.map(l => <Link key={l.label} to={l.to}>{l.label}</Link>)}
          <Link to="/shop">Shop</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/faq">FAQ</Link>
          {user ? <button onClick={logout}>Log out</button> : <Link to="/login" className="drawer__cta">Login</Link>}
        </nav>
      </div>
    </>
  );
}
