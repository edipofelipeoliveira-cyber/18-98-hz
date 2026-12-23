const CACHE_NAME = 'hz1898-v25-cache';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './game.js',
  './manifest.json',
  './assets/title_horizontal_1898hz.jpg',
  './assets/ui_ps1/ui_sh1_backdrop.png',
  './assets/ui_ps1/ui_sh1_divider.png',
  './assets/ui_ps1/ui_sh1_frame_9slice.png',
  './assets/ui_ps1/ui_sh1_panel_bar.png',
  './assets/ui_ps1/ui_sh1_select_glow.png',
  './assets/ui_ps1/ico_crouch.png',
  './assets/ui_ps1/ico_hide.png',
  './assets/ui_ps1/ico_rotate.png',
  './assets/ui_ps1/ico_radio.png',
  './assets/ui_ps1/icon_192.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
