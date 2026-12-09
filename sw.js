// Service worker: hanya menyimpan "bingkai" portal (ikon, halaman pembuka).
// Isi portal & data selalu diambil langsung dari Apps Script, tidak disimpan di sini.
const CACHE = "eportal-bingkai-pkm-panjatan1-v11";
const FILES = ["./", "./index.html", "./app.html", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/logo.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE && x.indexOf("eportal-bingkai-pkm-panjatan1-") === 0).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request)));
});
