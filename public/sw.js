// Global error handling for the service worker
self.addEventListener('error', (event) => {
  console.log('Service Worker error:', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
  console.log('Service Worker unhandled rejection:', event.reason);
  event.preventDefault();
});

const CACHE_NAME = 'educational-reels-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.svg',
  '/offline.html',
  '/test-offline.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.log('Cache installation failed:', error);
      })
  );
});

self.addEventListener('fetch', (event) => {
  // Skip non-GET requests and chrome-extension requests
  if (event.request.method !== 'GET' || event.request.url.startsWith('chrome-extension://')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version if available
        if (response) {
          return response;
        }
        
        // Try to fetch from network, with proper error handling
        return fetch(event.request)
          .then((response) => {
            // Check if we received a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              throw new Error('Invalid response');
            }
            
            // Clone the response for caching
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              })
              .catch((error) => {
                console.log('Failed to cache response:', error);
              });
            
            return response;
          })
          .catch((error) => {
            console.log('Fetch failed for:', event.request.url, error);
            
            // Return fallback for navigation requests
            if (event.request.mode === 'navigate') {
              return caches.match('/offline.html') || caches.match('/index.html');
            }
            
            // Return a simple fallback response for other requests
            return new Response('Network error', { status: 503 });
          });
      })
      .catch((error) => {
        console.log('Cache match failed:', error);
        // Return fallback for navigation requests
        if (event.request.mode === 'navigate') {
          return caches.match('/offline.html') || caches.match('/index.html');
        }
        return new Response('Cache error', { status: 503 });
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
