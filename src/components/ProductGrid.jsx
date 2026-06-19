import React from 'react';
import ProductCard from './ProductCard';
import '../styles/ProductGrid.css';

/**
 * Grid component that renders either loading skeleton blocks, 
 * an empty results illustration, or the filtered list of products.
 * 
 * @param {object} props
 * @param {Array} props.products - Array of products.
 * @param {boolean} props.loading - Fetch loading state.
 */
export default function ProductGrid({ products, loading }) {
  // If loading, display premium Skeleton Loader cards
  if (loading) {
    return (
      <div className="products-grid-container">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div className="skeleton-card" key={idx}>
            <div className="skeleton-img skeleton-shimmer"></div>
            <div className="skeleton-info">
              <div className="skeleton-badge skeleton-shimmer"></div>
              <div className="skeleton-title skeleton-shimmer"></div>
              <div className="skeleton-desc skeleton-shimmer"></div>
              <div className="skeleton-price skeleton-shimmer"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // If no products match the search query, display an empty state UI
  if (!products || products.length === 0) {
    return (
      <div className="empty-state-container">
        <div className="empty-state-illustration">
          <svg
            className="empty-state-svg"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="empty-state-heading">No products found</h3>
        <p className="empty-state-text">
          We couldn't find any products matching your search term. Try searching for something else!
        </p>
      </div>
    );
  }

  // Render the responsive grid of product cards
  return (
    <div className="products-grid-container">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
