import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ReelsPage from './pages/ReelsPage';
import swDebug from './utils/swDebug';
import './styles/index.css';

function App() {
  // Register service worker for PWA
  useEffect(() => {
    const registerServiceWorker = async () => {
      try {
        // Log debug info
        await swDebug.logInfo();
        
        if (swDebug.isSupported()) {
          // Unregister any existing service workers first
          await swDebug.unregisterAll();
          
          // Register new service worker
          const registration = await navigator.serviceWorker.register('/sw.js');
          console.log('SW registered successfully: ', registration);
          
          // Log updated status
          await swDebug.logInfo();
        }
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    };

    registerServiceWorker();
  }, []);

  // Force cache refresh on development
  useEffect(() => {
    if (import.meta.env.DEV) {
      // Clear any cached data
      if ('caches' in window) {
        caches.keys().then(names => {
          names.forEach(name => {
            caches.delete(name);
          });
        });
      }
      
      // Force reload if this is a cached version
      const currentVersion = 'v2.0';
      const storedVersion = localStorage.getItem('app-version');
      
      if (storedVersion !== currentVersion) {
        localStorage.setItem('app-version', currentVersion);
        // Force a hard refresh to clear all caches
        window.location.reload(true);
      }
    }
  }, []);

  return (
    <Router>
      <div className="App h-full">
        <Routes>
          <Route path="/" element={<ReelsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
