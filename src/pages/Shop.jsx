import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';
import './Shop.css';

const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Pendants', 'Sets'];
const SORT_OPTIONS = [
  { value: '',           label: 'Default' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'newest',     label: 'Newest' },
];

export default function Shop() {
  const { category: catParam } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [total, setTotal]       = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading]   = useState(true);

  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort]         = useState(searchParams.get('sort') || '');
  const [page, setPage]         = useState(parseInt(searchParams.get('page') || '1'));

  // Keep active category in sync with URL parameter or search query
  useEffect(() => {
    const rawCat = catParam || searchParams.get('category') || 'All';
    const match = CATEGORIES.find(c => c.toLowerCase() === rawCat.toLowerCase());
    setActiveCategory(match || 'All');
    setPage(1);
  }, [catParam, searchParams]);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    const params = { page, limit: 24, sort };
    if (activeCategory && activeCategory !== 'All') params.category = activeCategory;
    api.getProducts(params)
      .then(data => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeCategory, sort, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  function handleCategory(cat) {
    setActiveCategory(cat);
    setPage(1);
    if (cat === 'All') {
      navigate('/shop');
    } else {
      navigate(`/shop/${cat.toLowerCase()}`);
    }
  }

  return (
    <div className="shop-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Our Collections</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link> <span>/</span> <span>Shop</span>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Category tabs */}
        <div className="shop-tabs">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`shop-tab${activeCategory === cat ? ' active' : ''}`}
              onClick={() => handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="shop-toolbar">
          <p className="shop-toolbar__count">
            Showing <strong>{products.length}</strong> of <strong>{total}</strong> results
          </p>
          <div className="shop-toolbar__right">
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }} className="shop-sort">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="shop-empty">
            <p>No products found.</p>
            <button className="btn btn-outline" onClick={() => handleCategory('All')}>Clear Filters</button>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="pagination__btn"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
            >← Prev</button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const pg = i + 1;
              return (
                <button
                  key={pg}
                  className={`pagination__btn${page === pg ? ' active' : ''}`}
                  onClick={() => setPage(pg)}
                >{pg}</button>
              );
            })}
            <button
              className="pagination__btn"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
            >Next →</button>
          </div>
        )}
      </div>
    </div>
  );
}
