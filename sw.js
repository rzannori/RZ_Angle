/* RZ Angle — service worker V1.5: funzionamento offline (al campo senza internet).
   Storico:
     V1.5  pagina (index.html) presa PRIMA DALLA RETE, senza la cache del browser: con internet si vede sempre
           l'ultima versione; la copia salvata serve solo se la rete manca o non risponde entro 4 s.
           Icone e manifest: dalla copia salvata, aggiornata in sottofondo.
     V1.0  copia salvata con aggiornamento in sottofondo ("stale-while-revalidate").
   Cambiare CACHE a ogni versione per eliminare i file vecchi. */
const CACHE = "rz-angle-v1.7";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// rete con un tempo massimo: senza risposta entro ms si usa la copia salvata
function reteEntro(req, ms) {
  return new Promise((ok, no) => {
    const t = setTimeout(() => no(new Error("timeout")), ms);
    fetch(req).then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); no(err); });
  });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // Google Drive: sempre dalla rete
  const pagina = req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname);
  if (url.searchParams.has("ver")) return;                  // controllo della versione: sempre dalla rete

  if (pagina) {                                              // la pagina: prima la rete
    e.respondWith(
      caches.open(CACHE).then(async cache => {
        try {
          const res = await reteEntro(new Request("./index.html", { cache: "no-store" }), 4000);
          if (res && res.ok) cache.put("./index.html", res.clone());
          return res;
        } catch (err) {
          return (await cache.match("./index.html")) || Response.error();
        }
      })
    );
    return;
  }

  e.respondWith(                                             // il resto: copia salvata, aggiornata in sottofondo
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(req);
      const network = fetch(req)
        .then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; })
        .catch(() => cached);
      return cached || network;
    })
  );
});
