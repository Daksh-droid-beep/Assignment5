import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="loading-spinner-wrapper">
      <div className="spinner"></div>
      <p className="loading-text">Loading...</p>
    </div>
  );
}
