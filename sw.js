const CACHE = 'solara-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './src/engine/core.js',
  './src/engine/input.js',
  './src/engine/gfx.js',
  './src/engine/menu.js',
  './src/engine/dialogue.js',
  './src/engine/tilemap.js',
  './src/engine/battle.js',
  './src/engine/save.js',
  './src/game/tiles.js',
  './src/game/sprites.js',
  './src/game/data.js',
  './src/game/title.js',
  './src/game/world.js',
  './src/game/main.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Network first, cache fallback: always fresh online, still playable offline.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
