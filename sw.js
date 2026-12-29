/* Nusuki offline support.
   First visit (online): every file below is saved on the device, all or nothing.
   After that the page always opens from the device, with or without a connection.
   When there is a connection, a newer index.html is fetched quietly and used at the next opening.
   If you add, remove or replace a file in FILES, change the number in CACHE. */
const CACHE = 'nusuki-1';
const at = path => new URL(path, self.registration.scope).href;
const INDEX = at('index.html');
const FILES = [
  'index.html',
  'manifest.webmanifest',
  'fonts/amiri-400.woff2',
  'fonts/amiri-700.woff2',
  'fonts/readex-400.woff2',
  'fonts/readex-600.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(f => new Request(at(f), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('nusuki-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

// Replace the saved page only with a complete copy of this same page,
// never with an error page or a Wi-Fi login page.
async function refreshIndex() {
  try {
    const res = await fetch(new Request(INDEX, { cache: 'no-cache' }));
    if (!res.ok || res.redirected) return;
    const text = await res.clone().text();
    if (!text.includes('name="nusuki-page"') || !text.trimEnd().endsWith('</html>')) return;
    await (await caches.open(CACHE)).put(INDEX, res);
  } catch { /* offline: keep the saved copy */ }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const saved = await caches.match(INDEX);
      if (!saved) return fetch(request);
      event.waitUntil(refreshIndex());
      return saved;
    })());
    return;
  }

  event.respondWith((async () => (await caches.match(request, { ignoreSearch: true })) || fetch(request))());
});

// The page asks whether everything is really saved before it says so.
self.addEventListener('message', event => {
  if (event.data !== 'saved?') return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const hits = await Promise.all(FILES.map(f => cache.match(at(f))));
    event.ports[0].postMessage(hits.every(Boolean));
  })());
});
