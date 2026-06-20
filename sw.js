// Service Worker cho ứng dụng Global Success 4 Companion
// Giúp ứng dụng hoạt động ngoại tuyến (Offline) sau lần tải đầu tiên.

const CACHE_NAME = 'gs4-companion-v19';
const ASSETS_TO_CACHE = [
  'index.html',
  'style.css',
  'data.js',
  'vocab_pools.js',
  'progress.js',
  'app.js',
  'mini_game_new.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png'
];

// Cài đặt Service Worker và lưu trữ tài nguyên vào bộ nhớ đệm (Cache)
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching all app assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Kích hoạt Service Worker và dọn dẹp cache cũ nếu có nâng cấp
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Clearing old cache', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Đọc tài nguyên từ Cache trước (Cache-First), nếu không có mới tải từ mạng
self.addEventListener('fetch', event => {
  // Chỉ lưu trữ các yêu cầu HTTP/HTTPS
  if (!(event.request.url.indexOf('http') === 0)) return;

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse; // Trả về file từ cache
        }
        
        return fetch(event.request).then(response => {
          // Kiểm tra xem phản hồi có hợp lệ không trước khi lưu đệm
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Nhân bản phản hồi để lưu vào cache
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });

          return response;
        });
      })
  );
});
