// src/components/UserGrid.jsx
import React, { useState, useEffect } from 'react';
import UserCard from './UserCard';

const UserGrid = ({ users }) => {
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // useEffect: Simulate loading state - demonstrates mounting
  useEffect(() => {
    console.log('UserGrid component mounted');
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => {
      console.log('UserGrid component will unmount');
      clearTimeout(timer);
    };
  }, []);
  
  // useEffect: Log when users list changes
  useEffect(() => {
    console.log(`UserGrid updated with ${users.length} users`);
  }, [users]);
  
  const handleSelectUser = (userId) => {
    setSelectedUsers(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId);
      } else {
        return [...prev, userId];
      }
    });
  };
  
  if (loading) {
    return <div className="loading">Loading users...</div>;
  }
  
  if (users.length === 0) {
    return <div className="no-users">No users found matching your criteria</div>;
  }
  
  return (
    <div className="user-grid">
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onSelect={handleSelectUser}
          isSelected={selectedUsers.includes(user.id)}
        />
      ))}
    </div>
  );
};

export default UserGrid;
