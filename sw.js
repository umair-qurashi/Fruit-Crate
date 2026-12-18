/* Fruit Crate PWA service worker — GitHub Pages subpath-safe. */
const CACHE_NAME = 'fruit-crate-shell-v2';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./assets/audio/background-loop.mp3",
  "./assets/audio/bin-close.mp3",
  "./assets/audio/bin-drop.mp3",
  "./assets/audio/bin-open.mp3",
  "./assets/audio/fruit-pickup.mp3",
  "./assets/audio/fruit-place.mp3",
  "./assets/audio/fruit-slice.mp3",
  "./assets/audio/invalid-bump.mp3",
  "./assets/audio/juice-drip.mp3",
  "./assets/audio/juice-splash.mp3",
  "./assets/audio/level-complete.mp3",
  "./assets/audio/scissors-snip.mp3",
  "./assets/audio/ui-click.mp3",
  "./assets/character-apple-celebrate.png",
  "./assets/character-apple-happy.png",
  "./assets/character-apple-scared.png",
  "./assets/character-grapes-celebrate.png",
  "./assets/character-grapes-happy.png",
  "./assets/character-grapes-scared.png",
  "./assets/character-mango-celebrate.png",
  "./assets/character-mango-happy.png",
  "./assets/character-mango-scared.png",
  "./assets/character-orange-celebrate.png",
  "./assets/character-orange-happy.png",
  "./assets/character-orange-scared.png",
  "./assets/character-strawberry-celebrate.png",
  "./assets/character-strawberry-happy.png",
  "./assets/character-strawberry-scared.png"
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('fruit-crate-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put('./index.html', fresh.clone());
        }
        return fresh;
      } catch (error) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
