// Android-də "Tətbiqi quraşdır" və "Paylaş" menyusu üçün minimal service worker.
// Heç nə keşləmir: hər sorğu birbaşa şəbəkəyə gedir.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
