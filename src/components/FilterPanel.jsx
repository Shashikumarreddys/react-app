// src/components/FilterPanel.jsx
import React, { useState, useEffect } from 'react';

const FilterPanel = ({ users, onFilter }) => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [ageRange, setAgeRange] = useState({ min: 20, max: 40 });
  
  // Extract unique cities from users
  const [cities, setCities] = useState([]);
  
  // useEffect: Initialize lifecycle - extract unique cities
  useEffect(() => {
    const uniqueCities = [...new Set(users.map(user => user.city))].sort();
    setCities(uniqueCities);
  }, [users]);
  
  // useEffect: Updating lifecycle - apply filters when any filter changes
  useEffect(() => {
    const filtered = users.filter(user => {
      const statusMatch = selectedStatus === 'all' || user.status === selectedStatus;
      const cityMatch = selectedCity === 'all' || user.city === selectedCity;
      const ageMatch = user.age >= ageRange.min && user.age <= ageRange.max;
      
      return statusMatch && cityMatch && ageMatch;
    });
    
    onFilter(filtered);
  }, [selectedStatus, selectedCity, ageRange, users, onFilter]);
  
  const handleReset = () => {
    setSelectedStatus('all');
    setSelectedCity('all');
    setAgeRange({ min: 20, max: 40 });
  };
  
  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      
      <div className="filter-group">
        <label>Status:</label>
        <select 
          value={selectedStatus} 
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label>City:</label>
        <select 
          value={selectedCity} 
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          <option value="all">All Cities</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>
      
      <div className="filter-group">
        <label>Age Range: {ageRange.min} - {ageRange.max}</label>
        <input
          type="range"
          min="20"
          max="40"
          value={ageRange.max}
          onChange={(e) => setAgeRange({ ...ageRange, max: parseInt(e.target.value) })}
        />
      </div>
      
      <button onClick={handleReset} className="reset-button">
        Reset Filters
      </button>
    </div>
  );
};

export default FilterPanel;
