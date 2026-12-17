const CACHE = "luma2-prototipo-v3-regiao-viva-escalada";
const ASSETS = [
  ".", "index.html", "manifest.webmanifest",
  "bg-1.webp", "bg-6.webp", "bg-9.webp", "finale-3.webp",
  "luma25-0.webp", "luma25-1.webp", "luma25-2.webp", "luma25-3.webp",
  "luma-run-0.webp", "luma-run-1.webp", "luma-run-2.webp", "luma-run-3.webp",
  "luma-punch-0.webp", "luma-punch-1.webp",
  "boss-shark.webp", "enemy-crab.webp", "enemy-turtle.webp", "enemy-seagull.webp",
  "enemy-snake.webp", "enemy-spider.webp", "enemy-bee.webp",
  "friend-turtle.webp", "friend-frog.webp", "friend-firefly.webp",
  "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("index.html"))
    )
  );
});
