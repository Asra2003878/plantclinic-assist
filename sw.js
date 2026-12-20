/* Service worker: keeps a copy of the app files on the phone so the prototype
   opens without internet after the first visit.
   Strategy: cache first, then network. To ship a change, raise CACHE_VERSION
   so phones fetch the new files and delete the old copy. */
const CACHE_VERSION = "pca-v2";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/style.css",
  "data/translations.js",
  "data/crops.js",
  "data/diagnoses.js",
  "data/safety.js",
  "js/storage.js",
  "js/triage.js",
  "js/app.js",
  "assets/favicon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE_VERSION).then(function (cache) { return cache.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(event.request);
    })
  );
});
