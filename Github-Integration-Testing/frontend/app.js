import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/status')
      .then(res => res.json())
      .then(data => setStatus(data.message))
      .catch(() => setStatus('Backend not reachable'));
  }, []);

  return (
    <div style={{ fontFamily: 'Arial', margin: 40 }}>
      <h1>React Frontend</h1>
      <p>Backend status: {status}</p>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
