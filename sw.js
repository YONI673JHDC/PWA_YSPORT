const CACHE_NAME = 'v1.5_cache_Johnny_PWA';

const urlsToCache = [
  //'/PWA/',
  '/PWA/index.html',
  '/PWA/manifest.json',
  '/PWA/Johnny.png',
  '/PWA/main.js',
  '/PWA/sw.js'
];

// Instalar Service Worker y cachear archivos
self.addEventListener('install', event => {
  console.log('🔹 Instalando Service Worker...');

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Archivos cacheados correctamente.');
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.error('Error al cachear:', err))
  );
});

// Activar y limpiar caches antiguos
self.addEventListener('activate', event => {
  console.log('🔹 Activando nuevo Service Worker...');
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      );
    })
  );
});

// Interceptar peticiones y responder desde cache si es posible
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
