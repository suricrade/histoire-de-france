// Hors ligne : l'appli est gardée sur le téléphone, et se met à jour dès qu'il y a du réseau.
const VERSION = 'histoire-v4', TUILES = 'histoire-tuiles', FICHIERS = ["./", "app.js", "assets/icone-180.png", "assets/icone-192.png", "assets/icone-512.png", "assets/police-0.ttf", "assets/police-1.ttf", "assets/police-2.ttf", "assets/police-3.ttf", "assets/police-4.ttf", "assets/police-5.ttf", "assets/police-6.ttf", "assets/police-7.ttf", "assets/police-8.ttf", "assets/polices.css", "carte.js", "carte/monde-0001.json", "carte/monde-0100.json", "carte/relief-monde.jpg", "carte/terre.json", "carte/tuiles.json", "data/chapitres.json", "data/dirigeants.json", "data/drapeaux.json", "data/fiches.json", "data/figures.json", "data/frise.json", "data/lieux.json", "data/recit-01.json", "dessins.js", "facade.jpg", "index.html", "manifest.webmanifest", "style.css", "data/credits.json", "drapeaux/1848.png", "drapeaux/auvergne.webp", "drapeaux/bbr.svg", "drapeaux/blanc.svg", "drapeaux/clair.svg", "drapeaux/cogniet.webp", "drapeaux/grenadiers.png", "drapeaux/lamartine.webp", "drapeaux/libre.svg", "drapeaux/lis.svg", "drapeaux/lis3.webp", "drapeaux/marchand.webp", "drapeaux/oriflamme.webp", "drapeaux/petain.svg", "drapeaux/poitiers.webp", "drapeaux/rbb.svg", "drapeaux/royal.webp", "drapeaux/vexillum.webp"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('histoire-') && k !== VERSION && k !== TUILES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const tuile = u.pathname.includes('/carte/t/'), nom = tuile ? TUILES : VERSION;
  const cache = () => caches.open(nom).then(c => c.match(e.request, {ignoreSearch: true}));
  const garde = r => { if (r.ok) { const k = r.clone(); caches.open(nom).then(c => c.put(e.request, k)); } return r; };
  const reseau = () => { const a = new AbortController(), t = setTimeout(() => a.abort(), 3000); return fetch(e.request, {signal: a.signal, cache: 'no-cache'}).then(r => { clearTimeout(t); return garde(r); }); };
  const lourd = /\/(carte|assets|drapeaux)\/|\.jpg$/.test(u.pathname);
  e.respondWith(lourd ? cache().then(r => r || fetch(e.request).then(garde)) : reseau().catch(() => cache().then(r => r || Response.error())));
});
