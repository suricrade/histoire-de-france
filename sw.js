// Hors ligne : tout est gardé sur le téléphone. Le texte se met à jour dès qu'il y a du réseau.
const VERSION = 'histoire-v1', FICHIERS = ["./", "app.js", "assets/icone-180.png", "assets/icone-192.png", "assets/icone-512.png", "assets/police-0.ttf", "assets/police-1.ttf", "assets/police-2.ttf", "assets/police-3.ttf", "assets/police-4.ttf", "assets/police-5.ttf", "assets/police-6.ttf", "assets/police-7.ttf", "assets/police-8.ttf", "assets/polices.css", "carte.js", "carte/monde-0001.json", "carte/monde-0100.json", "carte/relief-europe.jpg", "carte/relief-france.jpg", "carte/relief-monde.jpg", "carte/terre.json", "data/chapitre-01.json", "data/chapitres.json", "data/dirigeants.json", "data/drapeaux.json", "data/evenements.json", "data/figures.json", "data/lieux.json", "data/membres.json", "facade.jpg", "index.html", "manifest.webmanifest", "style.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('histoire-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const cache = () => caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true}));
  const reseau = () => { const a = new AbortController(), t = setTimeout(() => a.abort(), 3000); return fetch(e.request, {signal: a.signal}).then(r => { clearTimeout(t); if (r.ok) { const k = r.clone(); caches.open(VERSION).then(c => c.put(e.request, k)); } return r; }); };
  const lourd = /\/(carte|assets)\/|\.jpg$/.test(u.pathname);
  e.respondWith(lourd ? cache().then(r => r || fetch(e.request)) : reseau().catch(() => cache().then(r => r || Response.error())));
});
