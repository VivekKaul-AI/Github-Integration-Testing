import React, { useState } from 'react';
import StatusPage from './components/StatusPage';
import PrivateRoomBookingForm from './components/PrivateRoomBookingForm';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('status'); // 'status' or 'booking'

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-container">
          <h1 className="nav-title">Code Generation Portal</h1>
          <div className="nav-links">
            <button 
              className={`nav-link ${currentPage === 'status' ? 'active' : ''}`}
              onClick={() => setCurrentPage('status')}
            >
              Status
            </button>
            <button 
              className={`nav-link ${currentPage === 'booking' ? 'active' : ''}`}
              onClick={() => setCurrentPage('booking')}
            >
              Book Room
            </button>
          </div>
        </div>
      </nav>
      
      <main className="app-main">
        {currentPage === 'status' && <StatusPage />}
        {currentPage === 'booking' && <PrivateRoomBookingForm />}
      </main>
    </div>
  );
}

export default App;
