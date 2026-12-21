const CACHE_NAME = 'gh900-prep-v2.7.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/logo.jpg',
  './css/style.css?v=2.7.0',
  './js/app.js?v=2.7.0',
  './js/questions.js?v=2.7.0',
  './js/theoryData.js?v=2.7.0',
  './js/studyData.js?v=2.7.0',
  './js/terminalEngine.js?v=2.7.0',
  './js/labLessons.js?v=2.7.0'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first strategy: always fetches latest when online, falls back to cache offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
