// The site's service worker — deliberately minimal (no next-pwa/workbox, no
// copies of the app's pages, so nothing can go stale): it receives push
// events and handles clicks on the resulting notification, and when a page
// cannot load without a connection it shows the small offline page
// (public/offline.html), the one page it keeps. Registered from
// src/lib/push/client.ts when a learner turns notifications on, and from
// src/lib/install-app/install-window.ts for the install invite (permission
// installApp).

const OFFLINE_CACHE = "ss-offline-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(OFFLINE_CACHE)
      .then((cache) => cache.addAll([OFFLINE_URL, "/icon-192.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key.startsWith("ss-offline-") && key !== OFFLINE_CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Only page loads are touched, and only when the network fails: every other
// request (scripts, data, audio) goes to the network as if there were no
// service worker.
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(OFFLINE_URL).then((page) => page || Response.error()),
    ),
  );
});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    // Not JSON (shouldn't happen — every sender in this app JSON.stringifies
    // the payload, see src/lib/push/send.ts) — fall back to the defaults
    // below rather than dropping the notification entirely.
  }

  const title = data.title || "SentenceStep";
  const options = {
    body: data.body || "",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    data: { url: data.url || "/learn" },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data && event.notification.data.url ? event.notification.data.url : "/learn";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(url) && "focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
      return undefined;
    }),
  );
});
