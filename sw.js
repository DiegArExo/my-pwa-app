/* Dune Deck service worker: makes the app work offline.
   Change CACHE (v1 -> v2) whenever you update the site so phones fetch the new files. */
const CACHE = 'dune-deck-v1';
const FILES = [
  "./",
  "./apple-touch-icon.png",
  "./css/budget.css",
  "./css/dashboard.css",
  "./css/disclaimer.css",
  "./css/games.css",
  "./css/home-loan.css",
  "./css/import-tax.css",
  "./css/theme.css",
  "./games/alphabet-spiderweb.html",
  "./games/number-spiderweb-100.html",
  "./games/number-spiderweb-range.html",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./index.html",
  "./js/app.js",
  "./js/budget.js",
  "./js/disclaimer.js",
  "./js/games.js",
  "./js/home-loan.js",
  "./js/import-tax.js",
  "./manifest.json"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
/* Show the saved copy straight away, and refresh it from the network in the background. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => {
    const net = fetch(r).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => hit || (r.mode === 'navigate' ? caches.match('./index.html') : undefined));
    return hit || net;
  }));
});
