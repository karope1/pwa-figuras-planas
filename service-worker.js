/* -------------------------------------------
   SERVICE WORKER PWA – UTP0153037 LO HIZO
   Funciona con el index.html proporcionado
------------------------------------------- */

const CACHE_NAME = "pwa-figuras-v1";
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// ---------------------
// Install
// ---------------------
self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// ---------------------
// Activate
// ---------------------
self.addEventListener("activate", (evt) => {
  evt.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

// ---------------------
// Fetch - Offline ready
// ---------------------
self.addEventListener("fetch", (evt) => {
  evt.respondWith(
    caches.match(evt.request).then((resp) => {
      return (
        resp ||
        fetch(evt.request).catch(() => {
          // fallback general si no hay internet
          return new Response(
            "<h1>Sin conexión</h1><p>No se pudo cargar el contenido.</p>",
            { headers: { "Content-Type": "text/html" } }
          );
        })
      );
    })
  );
});

// ---------------------
// Show Notification
// ---------------------
self.addEventListener("notificationclick", (evt) => {
  evt.notification.close();
  evt.waitUntil(
    clients.openWindow("/")
  );
});
