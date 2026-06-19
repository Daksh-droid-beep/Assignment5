import React from 'react';
import '../styles/ProductCard.css';

/**
 * Component to display a single product details inside a card.
 * 
 * @param {object} props
 * @param {object} props.product - The product object retrieved from the API.
 */
export default function ProductCard({ product }) {
  // Truncate descriptions to look neat in cards
  const truncate = (text, limit) => {
    if (!text) return '';
    return text.length > limit ? text.substring(0, limit) + '...' : text;
  };

  // Safe image getter with fallback support
  const getProductImage = () => {
    if (product.images && product.images.length > 0) {
      // The API returns image urls containing string representation of arrays sometimes like ["url"], let's clean it up
      let url = product.images[0];
      if (url.startsWith('[') && url.endsWith(']')) {
        try {
          const parsed = JSON.parse(url);
          url = parsed[0];
        } catch (e) {
          url = url.replace(/[\[\]"]/g, '');
        }
      }
      return url;
    }
    return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60';
  };

  return (
    <div className="product-card">
      <div className="product-card-img-container">
        <img
          src={getProductImage()}
          alt={product.title}
          className="product-card-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60';
          }}
        />
        {product.category && (
          <span className="product-card-badge">{product.category.name}</span>
        )}
      </div>
      <div className="product-card-info">
        <h3 className="product-card-name" title={product.title}>
          {product.title}
        </h3>
        <p className="product-card-desc">
          {truncate(product.description, 75)}
        </p>
        <div className="product-card-price-row">
          <span className="product-card-price">${product.price}</span>
        </div>
      </div>
    </div>
  );
}
