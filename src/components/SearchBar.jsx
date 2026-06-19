import React from 'react';
import '../styles/SearchBar.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-container">
      <span className="search-emoji">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          className="clear-button"
          onClick={() => onChange('')}
        >
          ✕
        </button>
      )}
    </div>
  );
}
