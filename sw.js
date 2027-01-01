/* ============================================================================
   ASPAR Chamber (AREL Edition) — Service Worker (GitHub Pages Subpath Safe)
   Uses strictly relative ./ paths so offline caching works under any subpath.
   ============================================================================ */

const CACHE_NAME = 'aspar-chamber-v9';
const KOKORO_CACHE = 'aspar-kokoro-v1'; // Separate persistent cache so app updates never wipe the ~86 MB voice model
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== KOKORO_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Never intercept non-GET requests (keeps Gemini REST POST calls untouched)
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  // Never cache or intercept Gemini API endpoints
  if (url.hostname === 'generativelanguage.googleapis.com') return;

  // Only handle http/https requests
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Navigation requests: network-first with cache update & offline fallback to ./index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          }
          return resp;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }).then((cached) => cached || caches.match('./')))
    );
    return;
  }

  // Same-origin static assets: cache-first, falling back to network + caching
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((resp) => {
            if (resp && resp.ok) {
              const copy = resp.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            }
            return resp;
          })
          .catch(() => {
            if (req.headers.get('accept')?.includes('text/html')) {
              return caches.match('./index.html');
            }
            return new Response('', { status: 504, statusText: 'Offline' });
          });
      })
    );
    return;
  }

  // Kokoro local neural TTS (script + WASM + ONNX model weights): cache persistently for 100% offline use
  const isKokoroAsset = url.hostname === 'cdn.jsdelivr.net'
    || url.hostname === 'huggingface.co'
    || url.hostname.endsWith('.hf.co')
    || url.hostname.endsWith('.huggingface.co');
  if (isKokoroAsset && !req.headers.has('range')) {
    event.respondWith(
      caches.open(KOKORO_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((resp) => {
            if (resp && resp.status === 200) {
              cache.put(req, resp.clone()).catch(() => {});
            }
            return resp;
          }).catch(() => new Response('', { status: 504, statusText: 'Voice asset unavailable offline' }));
        })
      )
    );
    return;
  }

  // Cross-origin Google Fonts: cache-first with silent network fill & graceful offline fallback
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((resp) => {
            if (resp && resp.status === 200) {
              const copy = resp.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            }
            return resp;
          })
          .catch(() => new Response('', { status: 504, statusText: 'Font unavailable offline' }));
      })
    );
  }
});
