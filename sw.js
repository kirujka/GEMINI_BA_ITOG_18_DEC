const CACHE_NAME = "ba-v82-offline-1";
const ASSETS = [
  "./",
  "./index.html",
  "./beschwerde_data.js",
  "./beschwerde_data.js?v=8.2",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const cp = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, cp));
        }
        return res;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(net);
        return cached;
      }
      return net.then((res) => res || (req.mode === "navigate" ? caches.match("./index.html") : new Response("Offline", { status: 503 })));
    })
  );
});
