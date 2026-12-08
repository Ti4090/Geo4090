const CACHE_NAME = "4090-v17";
const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css?v=13",
  "./app.js?v=13",
  "./manifest.webmanifest",
  "./assets/4090-profile.jpeg",
  "./assets/slideshow/slide-01.mp4",
  ...Array.from({ length: 20 }, (_, index) =>
    `./assets/slideshow/slide-${String(index + 2).padStart(2, "0")}.jpeg`
  ),
  ...Array.from({ length: 87 }, (_, index) =>
    `./assets/gallery/photo-${String(index + 21).padStart(3, "0")}.jpeg`
  ),
  ...Array.from({ length: 107 }, (_, index) =>
    `./assets/gallery/thumb-${String(index + 1).padStart(3, "0")}.jpeg`
  ),
  ...Array.from({ length: 3 }, (_, index) =>
    `./assets/gallery/video-${String(index + 1).padStart(2, "0")}.mp4`
  )
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
