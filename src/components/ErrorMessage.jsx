import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <h2>Could not load products</h2>
      <p>{message || 'Something went wrong. Please check your connection.'}</p>
      {onRetry && (
        <button className="retry-btn" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
