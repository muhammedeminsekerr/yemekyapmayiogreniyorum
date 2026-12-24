/* =========================================================
   sw.js – Service worker: siteyi telefona yüklenebilir ve
   internet yokken de açılabilir yapar.

   Neden kök klasörde? Service worker yalnızca kendi klasöründeki
   ve alt klasörlerdeki sayfaları yönetebilir. js/ klasöründe olsaydı
   sayfaları (index.html, tarif.html…) yönetemezdi.

   Önbellek stratejisi:
   - Sayfalar, CSS, JavaScript ve JSON verisi: ÖNCE AĞ. İnternet varken
     her zaman en güncel dosya gelir (ve kopyası saklanır); internet
     yoksa saklanan kopya açılır. Böylece site güncellenince kimse
     eski sürümü görmez.
   - Görseller: ÖNCE ÖNBELLEK. Bir kez indirilen fotoğraf tekrar
     indirilmez; hem hızlı hem internetsiz açılır.
   - Başka sitelere giden istekler (TheMealDB, Google Fonts) service
     worker'a hiç uğramaz, tarayıcı normal şekilde yapar.
   ========================================================= */
'use strict';

// Önbelleğin adı. Önbelleğe alınan dosya listesi değişince sürüm artırılır;
// yeni service worker etkinleşince eski sürümün önbelleği silinir.
const ONBELLEK_ADI = 'mutfak-ciragi-v6';

// Kurulumda hemen indirilen dosyalar: bunlar sayesinde site ilk ziyaretten
// sonra internetsiz de açılır (Dünya Mutfağı hariç; o canlı API'ye bağlı).
const TEMEL_DOSYALAR = [
  './',
  'index.html', 'tarifler.html', 'tarif.html', 'menu.html',
  'kesfet.html', 'rehber.html', 'iletisim.html', 'tarif-ekle.html', 'harita.html', 'yarisma.html', '404.html',
  'css/style.css',
  'js/tema.js', 'js/ortak.js', 'js/anasayfa.js', 'js/tarifler.js', 'js/tarif.js',
  'js/menu.js', 'js/kesfet.js', 'js/rehber.js', 'js/iletisim.js', 'js/tarif-ekle.js',
  'js/harita-sahneleri.js', 'js/iller-ziyaret.js', 'js/harita.js', 'js/yarisma.js',
  'data/tarifler.json', 'data/sozluk.json', 'data/harita.json', 'data/iller.json', 'data/yarisma.json',
  'img/logo.svg', 'img/favicon.svg', 'img/yer-tutucu.svg', 'img/harita.svg',
  // Kullanıcının eklediği fotoğrafsız tariflerin kapakları (eklenen tarifler internetsiz de kapağıyla görünsün)
  'img/tarifler/kendi-corba.svg', 'img/tarifler/kendi-kahvalti.svg', 'img/tarifler/kendi-pilav-makarna.svg',
  'img/tarifler/kendi-ana-yemek.svg', 'img/tarifler/kendi-salata-meze.svg', 'img/tarifler/kendi-garnitur.svg',
  'img/tarifler/kendi-tatli.svg',
  'manifest.webmanifest', 'img/simge/simge-192.png'
];

self.addEventListener('install', (olay) => {
  olay.waitUntil(
    caches.open(ONBELLEK_ADI)
      .then((onbellek) => onbellek.addAll(TEMEL_DOSYALAR))
      .then(() => self.skipWaiting()) // yeni sürüm beklemeden etkinleşsin
  );
});

self.addEventListener('activate', (olay) => {
  olay.waitUntil(
    caches.keys()
      .then((adlar) => Promise.all(adlar.filter((ad) => ad !== ONBELLEK_ADI).map((ad) => caches.delete(ad))))
      .then(() => self.clients.claim()) // açık sayfaları hemen yönetmeye başla
  );
});

self.addEventListener('fetch', (olay) => {
  const istek = olay.request;
  if (istek.method !== 'GET') return;
  const adres = new URL(istek.url);
  if (adres.origin !== self.location.origin) return;

  if (adres.pathname.includes('/img/')) {
    olay.respondWith(onceOnbellek(istek));
  } else {
    olay.respondWith(onceAg(istek, adres));
  }
});

/** Ağdan dener; olmazsa önbellekteki kopyayı verir */
async function onceAg(istek, adres) {
  const onbellek = await caches.open(ONBELLEK_ADI);
  // tarif.html?id=menemen ile tarif.html?id=pilav aynı dosyadır; kopya, "?" kısmı atılarak tek kez saklanır
  const anahtar = adres.origin + adres.pathname;
  try {
    const yanit = await fetch(istek);
    if (yanit.ok) onbellek.put(anahtar, yanit.clone());
    return yanit;
  } catch (hata) {
    const kopya = await onbellek.match(anahtar);
    if (kopya) return kopya;
    // İnternet yok ve sayfa hiç kaydedilmemiş: sitenin kendi 404 sayfası gösterilir
    if (istek.mode === 'navigate') {
      const yedek = await onbellek.match(new URL('404.html', self.registration.scope).href);
      if (yedek) return yedek;
    }
    throw hata;
  }
}

/** Önbellekte varsa oradan verir; yoksa indirir ve saklar */
async function onceOnbellek(istek) {
  const onbellek = await caches.open(ONBELLEK_ADI);
  const kopya = await onbellek.match(istek);
  if (kopya) return kopya;
  const yanit = await fetch(istek); // internet yoksa hata verir; sayfa yer tutucu görsel gösterir
  if (yanit.ok) onbellek.put(istek, yanit.clone());
  return yanit;
}
