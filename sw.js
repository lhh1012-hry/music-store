// 홈 화면 앱 설치 조건용 최소 서비스 워커. 아무것도 저장하지 않고 그대로 통과시킨다(항상 최신 앱).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
