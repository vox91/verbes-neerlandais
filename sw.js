// Réseau d'abord, cache sinon : les mises à jour arrivent seules et l'appli marche hors ligne.
const CACHE = "ketch-v7";
const FILES = ["./", "manifest.webmanifest", "ketch-192.png", "ketch-512.png", "ketch-maskable-512.png",
  "style.css?v=6", "app.js?v=6", "themes/irreguliers.js?v=6", "themes/reguliers.js?v=6", "themes/prepositions.js?v=6"];
const FONTS = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  // Seuls les anciens caches de cette appli : d'autres pages peuvent partager la même adresse github.io.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^(ketch-v|verbes-nl-v)/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keep = async (req, res) => {
  if (res.ok) await (await caches.open(CACHE)).put(req, res.clone());
  return res;
};

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (FONTS.includes(url.origin)) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => keep(e.request, r))));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => keep(e.request, r)).catch(async () =>
      (await caches.match(e.request, { ignoreSearch: true })) ||
      (e.request.mode === "navigate" && (await caches.match("./"))) || Response.error()));
  }
});
