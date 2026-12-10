import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';
import './Shop.css';

const CATEGORIES = ['Earrings', 'Necklaces', 'Sets', 'Bracelets', 'Pendants', 'Rings'];
const SORT_OPTIONS = [
  { value: '',           label: 'Featured' },
  { value: 'newest',     label: 'Newest' },
  { value: 'price_asc',  label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'rating',     label: 'Top rated' },
];
const PRICES = [
  { label: 'Any price',       min: '',    max: '' },
  { label: 'Under 300 Birr',  min: '',    max: 299 },
  { label: '300 – 700 Birr',  min: 300,   max: 700 },
  { label: '700 – 1,500 Birr', min: 701,  max: 1500 },
  { label: 'Over 1,500 Birr', min: 1501,  max: '' },
];
const LIMIT = 24;

export default function Shop() {
  const { category: catParam } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [total, setTotal]       = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading]   = useState(true);
  const [counts, setCounts]     = useState({});

  const [sort, setSort]   = useState(searchParams.get('sort') || '');
  const [price, setPrice] = useState(0);
  const [page, setPage]   = useState(1);

  const rawCat = catParam || searchParams.get('category') || 'All';
  const activeCategory = CATEGORIES.find(c => c.toLowerCase() === rawCat.toLowerCase()) || 'All';

  useEffect(() => {
    api.getCategories().then(c => setCounts(Object.fromEntries(c.map(x => [x.name, x.count])))).catch(() => {});
  }, []);

  useEffect(() => { setPage(1); }, [activeCategory]);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    const params = { page, limit: LIMIT, sort };
    if (activeCategory !== 'All') params.category = activeCategory;
    const pr = PRICES[price];
    if (pr.min !== '') params.minPrice = pr.min;
    if (pr.max !== '') params.maxPrice = pr.max;
    api.getProducts(params)
      .then(data => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeCategory, sort, page, price]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  function goCategory(cat) {
    navigate(cat === 'All' ? '/shop' : `/shop/${cat.toLowerCase()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function goPage(p) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const allCount = Object.values(counts).reduce((a, b) => a + b, 0);
  const title = activeCategory === 'All' ? 'All jewellery' : activeCategory;

  return (
    <div className="shop">
      <div className="container">
        <div className="shop__head">
          <nav className="shop__crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span>
            {activeCategory === 'All'
              ? <b>Shop</b>
              : <><Link to="/shop">Shop</Link><span>/</span><b>{activeCategory}</b></>}
          </nav>
          <h1>{title}</h1>
        </div>

        {/* Mobile category chips */}
        <div className="shop__chips" role="tablist" aria-label="Categories">
          {['All', ...CATEGORIES].map(c => (
            <button
              key={c} role="tab" aria-selected={activeCategory === c}
              className={activeCategory === c ? 'is-active' : ''}
              onClick={() => goCategory(c)}
            >{c}</button>
          ))}
        </div>

        <div className="shop__layout">
          {/* Sidebar */}
          <aside className="shop__side">
            <h2>Category</h2>
            <ul>
              {['All', ...CATEGORIES].map(c => (
                <li key={c}>
                  <button className={activeCategory === c ? 'is-active' : ''} onClick={() => goCategory(c)}>
                    <span>{c === 'All' ? 'All jewellery' : c}</span>
                    <em>{c === 'All' ? allCount || '' : counts[c] ?? ''}</em>
                  </button>
                </li>
              ))}
            </ul>

            <h2>Price</h2>
            <ul>
              {PRICES.map((p, i) => (
                <li key={p.label}>
                  <label className={`shop__radio${price === i ? ' is-active' : ''}`}>
                    <input type="radio" name="price" checked={price === i} onChange={() => { setPrice(i); setPage(1); }} />
                    <span>{p.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </aside>

          {/* Results */}
          <section className="shop__main">
            <div className="shop__bar">
              <p>{loading ? 'Loading…' : <><b>{total}</b> {total === 1 ? 'piece' : 'pieces'}</>}</p>
              <label className="shop__sort">
                <span>Sort by</span>
                <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </label>
            </div>

            {loading ? (
              <div className="loading-wrap"><div className="spinner" /></div>
            ) : products.length === 0 ? (
              <div className="shop__empty">
                <h3>Nothing here yet</h3>
                <p>No pieces match these filters.</p>
                <button className="btn btn-outline" onClick={() => { setPrice(0); goCategory('All'); }}>Clear filters</button>
              </div>
            ) : (
              <div className="shop__grid">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {totalPages > 1 && (
              <div className="pager">
                <button disabled={page === 1} onClick={() => goPage(page - 1)}>← Prev</button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                  .map((p, i, arr) => (
                    <React.Fragment key={p}>
                      {i > 0 && p - arr[i - 1] > 1 && <span className="pager__gap">…</span>}
                      <button className={page === p ? 'is-active' : ''} onClick={() => goPage(p)}>{p}</button>
                    </React.Fragment>
                  ))}
                <button disabled={page === totalPages} onClick={() => goPage(page + 1)}>Next →</button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
