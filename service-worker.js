// -------------------- NOTIFICACIONES PUSH --------------------

// Recibir notificación push (desde un servidor en el futuro)
self.addEventListener('push', event => {

  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = {};
  }

  const opciones = {
    body: data.body || 'Tienes un nuevo mensaje.',
    icon: 'img/icon-192x192.png',
    badge: 'img/icon-192x192.png',
    image: data.image || 'img/yuku.jpeg',
    vibrate: [200, 100, 200],
    actions: [
      { action: 'responder', title: 'Responder' },
      { action: 'ver', title: 'Ver Chat' }
    ],
    tag: 'yukulink-msg',
    renotify: true
  };

  event.waitUntil(
    self.registration.showNotification(
      data.title || 'YukuLink',
      opciones
    )
  );
});


// -------------------- CLIC EN NOTIFICACIÓN --------------------
self.addEventListener('notificationclick', event => {
  event.notification.close();

  // Acción: Responder → Abrir WhatsApp
  if (event.action === 'responder') {
    event.waitUntil(
      clients.openWindow('https://wa.me/7571357308')
    );
    return;
  }

  // Acción: Ver → Abrir WhatsApp Web
  if (event.action === 'ver') {
    event.waitUntil(
      clients.openWindow('https://web.whatsapp.com/')
    );
    return;
  }

  // Clic normal → Abrir sitio
  event.waitUntil(
    clients.openWindow('https://')
  );
});
