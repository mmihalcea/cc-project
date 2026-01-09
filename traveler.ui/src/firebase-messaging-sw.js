self.addEventListener('push', function (event) {
  if (!(self.Notification && self.Notification.permission === "granted")) {
    return;
  }
  if (event.data) {
    const data = event.data?.json() ?? {};

    const notificationTitle = data.notification.title;
    const notificationOptions = {
      body: data.notification.body,
      // icon: data.icon || '/icon.png',
      data: data.data, // This ensures your data (like URL) is passed to the click handler
      // You can add more notification options as needed
      actions: [
        {
          action: 'view',
          title: 'Detalii',
        }

      ]
    };

    event.waitUntil(self.registration.showNotification(notificationTitle, notificationOptions));
  }
});

// Keep your existing notificationclick handler
self.addEventListener('notificationclick', function (event) {
  event.notification.close();

  const urlToOpen = 'http://localhost:8100/attractions/' + event.notification.data?.attractionId;

  event.waitUntil(
    clients.matchAll({type: 'window', includeUncontrolled: true}).then(function (clientList) {
      for (const client of clientList) {
        if (client.url.includes(urlToOpen) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen);
      }
    })
  );
});

