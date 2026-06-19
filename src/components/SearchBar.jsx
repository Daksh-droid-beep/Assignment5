import React from 'react';
import '../styles/SearchBar.css';

/**
 * Controlled Input search bar for filtering products instantly by title.
 * 
 * @param {object} props
 * @param {string} props.value - Current search query.
 * @param {function} props.onChange - Handler that triggers on query changes.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <span className="search-icon-span">
          <svg
            className="search-svg-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Search products by title..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            className="clear-search-button"
            onClick={() => onChange('')}
            aria-label="Clear Search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
