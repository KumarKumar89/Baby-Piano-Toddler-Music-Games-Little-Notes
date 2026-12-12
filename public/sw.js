/* Offline app shell. No third-party requests or tracking. */
const CACHE_NAME = 'little-notes-shell-v3';
const SCOPE_URL = self.registration.scope;
const APP_SHELL = [
  new URL('./', SCOPE_URL).href,
  new URL('./index.html', SCOPE_URL).href,
  new URL('./manifest.webmanifest', SCOPE_URL).href,
  new URL('./icons/app-icon.svg', SCOPE_URL).href,
  new URL('./.vite/manifest.json', SCOPE_URL).href
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_SHELL).then(function () {
        // Vite's build manifest lets us cache hashed JS and CSS on this first install.
        return fetch(new URL('./.vite/manifest.json', SCOPE_URL).href)
          .then(function (response) {
            if (!response.ok) return {};
            return response.json();
          })
          .then(function (manifest) {
            const assets = [];
            Object.keys(manifest).forEach(function (key) {
              const item = manifest[key];
              if (item.file) assets.push(new URL(item.file, SCOPE_URL).href);
              (item.css || []).forEach(function (file) {
                assets.push(new URL(file, SCOPE_URL).href);
              });
              (item.assets || []).forEach(function (file) {
                assets.push(new URL(file, SCOPE_URL).href);
              });
            });
            return assets.length ? cache.addAll(assets) : Promise.resolve();
          })
          .catch(function () {
            // Keep the HTML shell available even when a host omits the build manifest.
          });
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (names) {
        return Promise.all(names.map(function (name) {
          if (name !== CACHE_NAME) return caches.delete(name);
          return Promise.resolve(false);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
          }
          return response;
        })
        .catch(function () {
          return caches.match(request).then(function (cached) {
            return cached || caches.match(new URL('./index.html', SCOPE_URL).href);
          });
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
    })
  );
});