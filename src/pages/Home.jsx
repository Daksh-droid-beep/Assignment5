import React, { useState, useMemo } from 'react';
import useFetch from '../hooks/useFetch';
import SearchBar from '../components/SearchBar';
import ProductGrid from '../components/ProductGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/App.css';

/**
 * Main Page view representing the home page.
 * Manages states for searching, handles the product listing fetch,
 * and coordinates error, loading, skeletons, and counter headers.
 */
export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom hook usage with default products API
  const { data: products, loading, error, refetch } = useFetch(
    'https://api.escuelajs.co/api/v1/products'
  );

  // Instantly filter products by title as the search query changes
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  return (
    <div className="home-wrapper">
      {/* Premium Header Dashboard Bar */}
      <header className="dashboard-header animate-fade-in">
        <div className="header-meta-row">
          <div className="header-title-box">
            <span className="badge-pill">Assignment Task 5</span>
            <h1 className="header-title">React Custom Hook - API Data Fetcher</h1>
          </div>
          <div className="header-action-box">
            <button 
              className="refresh-btn" 
              onClick={refetch} 
              disabled={loading}
              title="Refetch products from API"
            >
              <svg
                className={`refresh-svg ${loading ? 'refresh-spin' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 15H18"
                />
              </svg>
              Refresh Data
            </button>
          </div>
        </div>

        <div className="header-search-row">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          
          {!loading && !error && products && (
            <div className="count-indicator">
              Total Loaded: <strong className="count-num">{products.length}</strong>
              <span className="divider">|</span>
              Filtered: <strong className="count-num">{filteredProducts.length}</strong>
            </div>
          )}
        </div>
      </header>

      {/* Loading Overlay spinner when loading */}
      {loading && <LoadingSpinner />}

      {/* Main Grid display area */}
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
