import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    api.getProducts({ search: query, limit: 48 })
      .then(data => { setProducts(data.products); setTotal(data.total); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Search Results for "{query}"</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>Search</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <>
            <p style={{ marginBottom: '2rem', color: 'var(--gray)' }}>
              Found <strong>{total}</strong> results for "<strong>{query}</strong>"
            </p>
            {products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <h3>No products found</h3>
                <p style={{ color: 'var(--gray)', margin: '1rem 0 2rem' }}>Try a different search term</p>
                <Link to="/shop" className="btn btn-primary">Browse All Products</Link>
              </div>
            ) : (
              <div className="products-grid">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
