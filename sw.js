// 서비스 워커: 안드로이드 PWA 설치 요건을 충족하고 오프라인 기본 기능을 제공합니다.
const CACHE_NAME = 'sgp-fire-cache-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // 실시간 Firestore 통신에 간섭하지 않고 네트워크 우선으로 작동합니다.
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});