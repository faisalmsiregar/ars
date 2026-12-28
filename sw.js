/* ARS service worker: keeps the app itself available offline and loads it instantly.
   Only the app's own files are cached. Requests to AI services and scientific databases always go to the network
   (never cached), so results are always current and API keys never end up in a cache. */
const VERSION = 'ars-v10.3.1'; // bump on every release: the open app detects it and reloads itself safely
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return; // AI and database calls: network only
  // network first for the page (so updates arrive), cache as fallback when offline
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request).then((m) => m || caches.match('./index.html'))));
});
