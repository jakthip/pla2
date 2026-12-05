const CACHE_VERSION = "pla2-notification-v3";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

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

  // iOS แสดงชื่อ PWA "ชายเล็กปลาทูนึ่ง" เป็นชื่อแอปให้อยู่แล้ว
  // ใช้ข้อความเหตุการณ์เป็น notification title และไม่ส่ง body ซ้ำ
  // ผลที่ต้องการ: ชื่อแอป 1 บรรทัด + ข้อความเหตุการณ์ 1 บรรทัด
  const eventText = String(payload.body || payload.title || "มีการแจ้งเตือนใหม่").trim();

  event.waitUntil(
    self.registration.showNotification(eventText, {
      icon: "apple-touch-icon.png",
      badge: "favicon-48.png",
      tag: String(payload.tag || "chalek-notification"),
      renotify: true,
      data: {
        url: String(payload.url || "./")
      }
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = new URL(
    event.notification.data?.url || "./",
    self.location.href
  ).href;

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(clientsList => {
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
