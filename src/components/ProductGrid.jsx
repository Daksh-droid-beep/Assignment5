import React from 'react';
import ProductCard from './ProductCard';
import '../styles/ProductGrid.css';

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return null;
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>We couldn't find any products matching your search term.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
