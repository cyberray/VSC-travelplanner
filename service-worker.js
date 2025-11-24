const CACHE_NAME = 'windsurf-travel-v20';
const OFFLINE_CACHE = 'windsurf-offline-v20';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/script.js',
  '/manifest.json'
];

// Install service worker and cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate and clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME && name !== OFFLINE_CACHE)
          .map(name => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch strategy: Network first, fallback to cache
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;
  
  // Skip chrome extension requests
  if (event.request.url.startsWith('chrome-extension://')) return;
  
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Clone the response
        const responseClone = response.clone();
        
        // Cache successful responses
        if (response.status === 200) {
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
        }
        
        return response;
      })
      .catch(() => {
        // Network failed, try cache
        return caches.match(event.request).then(cached => {
          if (cached) {
            return cached;
          }
          
          // If map tiles, cache them in offline cache
          if (event.request.url.includes('openstreetmap.org')) {
            return caches.open(OFFLINE_CACHE).then(cache => {
              return fetch(event.request).then(response => {
                cache.put(event.request, response.clone());
                return response;
              });
            });
          }
          
          // Return offline page
          return new Response('Offline - Please check your connection', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
              'Content-Type': 'text/plain'
            })
          });
        });
      })
  );
});

// Background sync for saving itineraries
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-itineraries') {
    event.waitUntil(syncItineraries());
  }
});

async function syncItineraries() {
  // Sync saved itineraries when back online
  const itineraries = await getStoredItineraries();
  // Implementation would sync with backend if available
  console.log('Syncing itineraries:', itineraries);
}

async function getStoredItineraries() {
  // This would integrate with IndexedDB or localStorage
  return [];
}

// Push notifications
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Windsurf Travel';
  const options = {
    body: data.body || 'New notification',
    icon: data.icon || '/icon-192.png',
    badge: '/icon-96.png',
    vibrate: [200, 100, 200],
    data: data.url || '/',
    actions: [
      { action: 'open', title: 'View' },
      { action: 'close', title: 'Dismiss' }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.openWindow(event.notification.data)
    );
  }
});

// Cache map tiles for offline use
self.addEventListener('message', (event) => {
  if (event.data.action === 'cache-map-tiles') {
    event.waitUntil(
      cacheMapTiles(event.data.tiles)
    );
  }
});

async function cacheMapTiles(tiles) {
  const cache = await caches.open(OFFLINE_CACHE);
  const promises = tiles.map(url => {
    return fetch(url).then(response => {
      if (response.ok) {
        return cache.put(url, response);
      }
    }).catch(() => {
      // Ignore failed tile requests
    });
  });
  return Promise.all(promises);
}
