/* 제주도착 서비스워커 — 오프라인에서도 뜨게 */
const CACHE = 'jeju-dochak-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './img_thumb/aewol-geumneung.webp',
  './img_thumb/aewol-geumo.webp',
  './img_thumb/aewol-gwakji.webp',
  './img_thumb/aewol-hallimpark.webp',
  './img_thumb/aewol-handam.webp',
  './img_thumb/aewol-hyeopjae.webp',
  './img_thumb/aewol-hyeopjaegul.webp',
  './img_thumb/aewol-saebyeol.webp',
  './img_thumb/daejeong-altteure.webp',
  './img_thumb/daejeong-chusa.webp',
  './img_thumb/daejeong-moseulpo.webp',
  './img_thumb/daejeong-sanbang.webp',
  './img_thumb/daejeong-sinchang.webp',
  './img_thumb/daejeong-songak.webp',
  './img_thumb/daejeong-suwolbong.webp',
  './img_thumb/daejeong-yongmeori.webp',
  './img_thumb/gujwa-bijarim.webp',
  './img_thumb/gujwa-darangshi.webp',
  './img_thumb/gujwa-geomun.webp',
  './img_thumb/gujwa-gimnyeong.webp',
  './img_thumb/gujwa-hamdeok.webp',
  './img_thumb/gujwa-manjanggul.webp',
  './img_thumb/gujwa-saryeoni.webp',
  './img_thumb/gujwa-woljeong.webp',
  './img_thumb/hallasan-1100.webp',
  './img_thumb/hallasan-dolpark.webp',
  './img_thumb/hallasan-ecoland.webp',
  './img_thumb/hallasan-eorimok.webp',
  './img_thumb/hallasan-gwaneumsa.webp',
  './img_thumb/hallasan-jeolmul.webp',
  './img_thumb/hallasan-seongpanak.webp',
  './img_thumb/hallasan-yeongsil.webp',
  './img_thumb/jeju-dongmun.webp',
  './img_thumb/jeju-iho.webp',
  './img_thumb/jeju-mokgwana.webp',
  './img_thumb/jeju-natural.webp',
  './img_thumb/jeju-samseonghyeol.webp',
  './img_thumb/jeju-sarabong.webp',
  './img_thumb/jeju-tapdong.webp',
  './img_thumb/jeju-yongduam.webp',
  './img_thumb/jungmun-beach.webp',
  './img_thumb/jungmun-camellia.webp',
  './img_thumb/jungmun-cheonjiyeon.webp',
  './img_thumb/jungmun-daepo.webp',
  './img_thumb/jungmun-gunsan.webp',
  './img_thumb/jungmun-jusang.webp',
  './img_thumb/jungmun-osulloc.webp',
  './img_thumb/jungmun-yakcheonsa.webp',
  './img_thumb/pyoseon-beach.webp',
  './img_thumb/pyoseon-gallery.webp',
  './img_thumb/pyoseon-hyuae.webp',
  './img_thumb/pyoseon-minnsokchon.webp',
  './img_thumb/pyoseon-namwon.webp',
  './img_thumb/pyoseon-soesokkak.webp',
  './img_thumb/pyoseon-wimi.webp',
  './img_thumb/seogwipo-cheonjiyeon.webp',
  './img_thumb/seogwipo-chilsipri.webp',
  './img_thumb/seogwipo-geolmae.webp',
  './img_thumb/seogwipo-jeongbang.webp',
  './img_thumb/seogwipo-joongseop.webp',
  './img_thumb/seogwipo-oedolgae.webp',
  './img_thumb/seogwipo-olle.webp',
  './img_thumb/seogwipo-saeyeon.webp',
  './img_thumb/seongsan-geommelle.webp',
  './img_thumb/seongsan-gwangchigi.webp',
  './img_thumb/seongsan-honjinji.webp',
  './img_thumb/seongsan-ilchulbong.webp',
  './img_thumb/seongsan-seobin.webp',
  './img_thumb/seongsan-seopjikoji.webp',
  './img_thumb/seongsan-sinyang.webp',
  './img_thumb/seongsan-udobong.webp'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).catch(function () {}));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin !== location.origin) return;            // 날씨·지도 API는 그대로 네트워크
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) {
        fetch(e.request).then(function (r) {
          if (r && r.ok) caches.open(CACHE).then(function (c) { c.put(e.request, r.clone()); });
        }).catch(function () {});
        return hit;
      }
      return fetch(e.request).then(function (r) {
        if (r && r.ok && r.type === 'basic') {
          const copy = r.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return r;
      }).catch(function () { return caches.match('./index.html'); });
    })
  );
});
