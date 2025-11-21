// src/components/SearchBar.jsx
import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  
  // useEffect: Debounce search - demonstrates updating lifecycle
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);
    
    // Cleanup - clear timeout on every update
    return () => clearTimeout(timer);
  }, [searchTerm]);
  
  // useEffect: Call parent callback when debounced term changes
  useEffect(() => {
    onSearch(debouncedTerm);
  }, [debouncedTerm, onSearch]);
  
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };
  
  const handleClear = () => {
    setSearchTerm('');
  };
  
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search users by name, email, or profession..."
        value={searchTerm}
        onChange={handleChange}
        className="search-input"
      />
      {searchTerm && (
        <button onClick={handleClear} className="clear-button">
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
