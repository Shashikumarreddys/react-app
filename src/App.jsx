// src/App.jsx
import React, { useState, useEffect } from 'react';
import { usersData } from './data/usersData';
import UserGrid from './components/UserGrid';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import Statistics from './components/Statistics';
import './App.css';

function App() {
  // State management
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [displayedUsers, setDisplayedUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  // useEffect: Initialization lifecycle - Load data on mount
  useEffect(() => {
    console.log('App component mounted - Initialization phase');
    
    // Simulate API call
    setTimeout(() => {
      setAllUsers(usersData);
      setFilteredUsers(usersData);
      setDisplayedUsers(usersData);
      setIsLoading(false);
      console.log('Data loaded successfully');
    }, 500);
    
    // Cleanup function - Unmounting phase
    return () => {
      console.log('App component will unmount - Cleanup phase');
    };
  }, []); // Empty array = componentDidMount equivalent
  
  // useEffect: Update lifecycle - Handle search
  useEffect(() => {
    if (searchTerm === '') {
      setDisplayedUsers(filteredUsers);
    } else {
      const searched = filteredUsers.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.city.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setDisplayedUsers(searched);
    }
  }, [searchTerm, filteredUsers]);
  
  // Callback functions passed as props
  const handleSearch = (term) => {
    setSearchTerm(term);
  };
  
  const handleFilter = (filtered) => {
    setFilteredUsers(filtered);
  };
  
  if (isLoading) {
    return (
      <div className="app-loading">
        <h1>Loading Application...</h1>
      </div>
    );
  }
  
  return (
    <div className="App">
      <header className="app-header">
        <h1>🎯 User Management Dashboard</h1>
        <p>Total Users: {allUsers.length} | Displaying: {displayedUsers.length}</p>
      </header>
      
      <main className="app-main">
        <aside className="sidebar">
          <FilterPanel 
            users={allUsers} 
            onFilter={handleFilter}
          />
        </aside>
        
        <section className="content">
          <SearchBar onSearch={handleSearch} />
          
          <Statistics 
            users={allUsers}
            filteredUsers={displayedUsers}
          />
          
          <UserGrid users={displayedUsers} />
        </section>
      </main>
      
      <footer className="app-footer">
        <p>React User Dashboard © 2025 | Built with React Hooks & CSS Grid</p>
      </footer>
    </div>
  );
}

export default App;
