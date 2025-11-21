// src/components/UserCard.jsx
import React, { useState, useEffect } from 'react';

const UserCard = ({ user, onSelect, isSelected }) => {
  // State: Track hover state
  const [isHovered, setIsHovered] = useState(false);
  
  // useEffect: Mounting lifecycle - Log when component mounts
  useEffect(() => {
    console.log(`UserCard ${user.id} mounted`);
    
    // Cleanup function - Unmounting lifecycle
    return () => {
      console.log(`UserCard ${user.id} will unmount`);
    };
  }, []); // Empty dependency array - runs once on mount
  
  // useEffect: Updating lifecycle - Log when selection changes
  useEffect(() => {
    if (isSelected) {
      console.log(`User ${user.name} is now selected`);
    }
  }, [isSelected, user.name]); // Runs when isSelected changes
  
  const handleClick = () => {
    onSelect(user.id);
  };
  
  return (
    <div 
      className={`user-card ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="user-avatar">
        <img src={user.avatar} alt={user.name} />
        <span className={`status-badge ${user.status}`}>{user.status}</span>
      </div>
      <div className="user-info">
        <h3>{user.name}</h3>
        <p className="user-email">{user.email}</p>
        <p className="user-profession">{user.profession}</p>
        <p className="user-location">📍 {user.city}</p>
        <p className="user-age">Age: {user.age}</p>
        <p className="user-joined">Joined: {user.joinedDate}</p>
      </div>
    </div>
  );
};

export default UserCard;
