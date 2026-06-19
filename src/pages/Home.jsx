import React, { useState } from 'react';
import useFetch from '../hooks/useFetch';
import SearchBar from '../components/SearchBar';
import ProductGrid from '../components/ProductGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/App.css';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Fetching product list from API using our custom hook
  const { data: products, loading, error, refetch } = useFetch(
    'https://api.escuelajs.co/api/v1/products'
  );

  // Filter products by searching titles (done on every render - simple style)
  const filteredProducts = products
    ? products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="home-wrapper">
      <header className="dashboard-header">
        <div className="header-meta-row">
          <div className="header-title-box">
            <span className="badge-pill">Assignment 5</span>
            <h1 className="header-title">Product List</h1>
          </div>
          <div className="header-action-box">
            <button 
              className="refresh-btn" 
              onClick={refetch} 
              disabled={loading}
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        <div className="header-search-row">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          
          {!loading && !error && products && (
            <div className="count-indicator">
              Products found: {filteredProducts.length}
            </div>
          )}
        </div>
      </header>

      {loading && <LoadingSpinner />}

      <main className="dashboard-main">
        {error ? (
          <ErrorMessage message={error} onRetry={refetch} />
        ) : (
          <ProductGrid products={filteredProducts} loading={loading} />
        )}
      </main>
    </div>
  );
}
