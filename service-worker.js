const CACHE = "pla2-notify-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", event => {
  let data = { body: "มีการแจ้งเตือนใหม่", url: "./", tag: "chalek" };
  try { if (event.data) data = { ...data, ...event.data.json() }; } catch (_) {}
  const eventText = String(data.body || data.title || "มีการแจ้งเตือนใหม่");
  event.waitUntil(self.registration.showNotification(eventText, {
    icon: "apple-touch-icon.png", badge: "favicon-48.png",
    tag: data.tag || "chalek", renotify: true,
    data: { url: data.url || "./" }
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || "./", self.location.href).href;
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const client of list) { if ("focus" in client) { client.navigate(url); return client.focus(); } }
    return clients.openWindow(url);
  }));
});
