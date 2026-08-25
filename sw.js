const CACHE = "bui-ngoc-son-v1";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(["./", "./index.html", "./manifest.webmanifest", "./icon-180.png"])
  ));
});
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
