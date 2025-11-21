// src/components/Statistics.jsx
import React, { useState, useEffect } from 'react';

const Statistics = ({ users, filteredUsers }) => {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    avgAge: 0,
    cities: 0
  });
  
  // useEffect: Calculate statistics when users change
  useEffect(() => {
    const active = filteredUsers.filter(u => u.status === 'active').length;
    const inactive = filteredUsers.filter(u => u.status === 'inactive').length;
    const avgAge = filteredUsers.length > 0 
      ? (filteredUsers.reduce((sum, u) => sum + u.age, 0) / filteredUsers.length).toFixed(1)
      : 0;
    const uniqueCities = new Set(filteredUsers.map(u => u.city)).size;
    
    setStats({
      total: filteredUsers.length,
      active,
      inactive,
      avgAge,
      cities: uniqueCities
    });
  }, [filteredUsers]);
  
  return (
    <div className="statistics">
      <div className="stat-card">
        <h4>Total Users</h4>
        <p className="stat-value">{stats.total}</p>
      </div>
      <div className="stat-card">
        <h4>Active</h4>
        <p className="stat-value active">{stats.active}</p>
      </div>
      <div className="stat-card">
        <h4>Inactive</h4>
        <p className="stat-value inactive">{stats.inactive}</p>
      </div>
      <div className="stat-card">
        <h4>Avg Age</h4>
        <p className="stat-value">{stats.avgAge}</p>
      </div>
      <div className="stat-card">
        <h4>Cities</h4>
        <p className="stat-value">{stats.cities}</p>
      </div>
    </div>
  );
};

export default Statistics;
