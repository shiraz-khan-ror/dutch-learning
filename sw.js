// Darwaza Dutch service worker: makes the app work offline once it has been opened.
// Network first (so new versions show up straight away), cache as the offline fallback.
// Bump VERSION when the PRECACHE list changes; test/pwa.test.js checks the list against index.html.
const VERSION = "dd-v7";
const PRECACHE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/styles.css",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "js/data-a0.js",
  "js/data-a1.js",
  "js/data-a2.js",
  "js/data-b1.js",
  "js/i18n.js",
  "js/speech.js",
  "js/store.js",
  "js/questions.js",
  "js/session.js",
  "js/exam-knm.js",
  "js/exam-vocab.js",
  "js/exam-skills-data.js",
  "js/recorder.js",
  "js/exam-skills.js",
  "js/exam-day.js",
  "js/phrases.js",
  "js/writing-kit.js",
  "js/exam.js",
  "js/word-hacks-data.js",
  "js/word-hacks.js",
  "js/guide-data.js",
  "js/grammar-data.js",
  "js/grammar.js",
  "js/guide.js",
  "js/study-plan.js",
  "js/pwa.js",
  "js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("dd-") && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isFont(url) {
  return url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin && !isFont(url)) return;

  // Fonts rarely change: serve from cache, fetch once.
  if (isFont(url)) {
    event.respondWith(
      caches.open(VERSION).then((cache) => cache.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
        return res;
      })))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
