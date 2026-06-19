import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="loading-spinner-wrapper">
      <div className="spinner-circle">
        <svg viewBox="0 0 50 50" className="spinner-svg">
          <circle
            className="spinner-path"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth="5"
          />
        </svg>
      </div>
      <p className="loading-text">Fetching Products...</p>
    </div>
  );
}
