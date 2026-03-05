import React, { useState } from 'react';
import Login from './components/login/login';
import Dashboard from './components/dashboard/dashboard';
import Users from './components/users/users';
import Settings from './components/Settings/Settings';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'users': return <Users />;
      case 'settings': return <Settings />;
    }
  };

 return (
    <>
      {currentPage === 'login' ? (
        <Login onLogin={() => setCurrentPage('dashboard')} />
      ) : (
        <div className="app-container">
          <nav className="sidebar">
            <h2>StudyHub</h2>
            <ul>
              <li onClick={() => setCurrentPage('dashboard')}>Dashboard</li>
              <li onClick={() => setCurrentPage('users')}>Study Groups</li>
              <li onClick={() => setCurrentPage('settings')}>Settings</li>
            </ul>
            <button className="logout-btn" onClick={() => setCurrentPage('login')}>Logout</button>
          </nav>
          <main className="content">
            {renderPage()}
          </main>
        </div>
      )}
    </>
  );
}

export default App;