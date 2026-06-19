import React from 'react';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  // Clean up any brackets/quotes in URL (e-commerce API format handling)
  const imageUrl = product.images && product.images.length > 0
    ? product.images[0].replace(/[\[\]"]/g, '')
    : 'https://via.placeholder.com/150';

  // Limit description length simply
  const description = product.description && product.description.length > 60
    ? product.description.substring(0, 60) + '...'
    : product.description;

  return (
    <div className="product-card">
      <div className="product-img-container">
        <img
          src={imageUrl}
          alt={product.title}
          className="product-img"
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{description}</p>
        <div className="product-details">
          <span className="product-price">${product.price}</span>
          {product.category && (
            <span className="product-category">{product.category.name}</span>
          )}
        </div>
      </div>
    </div>
  );
}
