import React from 'react';

/**
 * Component to display error messages and trigger a data refetch.
 * 
 * @param {object} props
 * @param {string} props.message - The raw error message to display.
 * @param {function} props.onRetry - The callback function to retry fetching data.
 */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-card-container">
      <div className="error-card">
        <div className="error-icon" role="img" aria-label="warning">
          ⚠️
        </div>
        <h3 className="error-heading">Unable to fetch products</h3>
        <p className="error-description">{message || 'An unknown network error occurred.'}</p>
        {onRetry && (
          <button className="retry-button" onClick={onRetry}>
            Retry Fetching
          </button>
        )}
      </div>
    </div>
  );
}
