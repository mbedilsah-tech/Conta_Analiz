// Mühendislik Tasarım Yardımcısı – service worker
// İnternet varsa her zaman güncel sürümü getirir (network-first), yoksa son kaydedilen kopyayı açar.
const CACHE = 'mty-v2.6.0';
const ONBELLEK = ['./', './index.html', './css/style.css', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', "./js/app.js","./js/as568.js","./js/calc.js","./js/cizim.js","./js/data.js","./js/dinamik.js","./js/egitim.js","./js/malzeme.js","./js/mform.js","./js/maile.js","./js/kodlar.js","./js/maile2.js","./js/standartlar.js","./js/desikant.js","./js/uretim.js","./js/araclar.js","./js/taslak.js","./js/kabuk.js","./js/moduller.js","./js/resim.js","./js/sizdirmazlik.js","./js/spec.js","./js/tolerans.js","./js/topluluk.js"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ONBELLEK)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(yan => {
      const kopya = yan.clone();
      caches.open(CACHE).then(c => c.put(r, kopya));
      return yan;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match('./index.html')))
  );
});
