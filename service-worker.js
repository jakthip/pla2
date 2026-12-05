const CACHE_VERSION = "pla2-notification-v4";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("push", event => {
  let payload = {
    title: "ชายเล็กปลาทูนึ่ง",
    body: "มีการแจ้งเตือนใหม่",
    url: "./",
    tag: "chalek-notification"
  };

  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch (error) {
    console.error("Invalid push payload", error);
  }

  const shopTitle = "ชายเล็กปลาทูนึ่ง";
  const eventText = String(payload.body || "มีการแจ้งเตือนใหม่").trim();

  event.waitUntil(
    self.registration.showNotification(shopTitle, {
      body: eventText,
      icon: "apple-touch-icon.png",
      badge: "favicon-48.png",
      tag: String(payload.tag || "chalek-notification"),
      renotify: true,
      data: { url: String(payload.url || "./") }
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = new URL(event.notification.data?.url || "./", self.location.href).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clientsList => {
      for (const client of clientsList) {
        if ("focus" in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      return self.clients.openWindow(targetUrl);
    })
  );
});
