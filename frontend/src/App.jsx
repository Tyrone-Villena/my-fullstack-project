import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  // 1. New state variable to hold the API's message
  const [apiMessage, setApiMessage] = useState('Attempting to connect to backend...');

  // 2. useEffect hook to fetch data after the component mounts
  useEffect(() => {
    // When running with the 'npm' method, the backend is on localhost:5000
    // When running with 'docker-compose', the backend is proxied via /api/status
    
    // Use the full URL for the local npm run, or adjust based on your original fetch call
    const fetchApiStatus = async () => {
      try {
        // Since you are running locally now, use the direct URL:
        const response = await fetch('http://localhost:5000/api/status'); 
        
        if (!response.ok) {
          throw new Error('API server returned a non-200 status');
        }

        const data = await response.json();
        // Set the state with the message from the backend
        setApiMessage(data.message); 
      } catch (error) {
        console.error("Error fetching API status:", error);
        setApiMessage(`Failed to connect to backend. Error: ${error.message}`);
      }
    };

    fetchApiStatus();
  }, []); // Empty dependency array means this runs only once on mount

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Express</h1>
      
      {/* 3. Display the API status message */}
      <div className="card">
        <p style={{ fontWeight: 'bold' }}>
          Backend Status: 
        </p>
        <p style={{ color: apiMessage.includes('running') ? 'green' : 'red' }}>
          {apiMessage}
        </p>
      </div>

      {/* Existing count button */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
    </>
  );
}

export default App;