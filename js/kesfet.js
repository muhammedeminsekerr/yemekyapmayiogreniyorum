/* =========================================================
   kesfet.js – Dünya Mutfağı: TheMealDB herkese açık API'si
   fetch + async/await, yükleniyor/hata durumları,
   AbortController ile eski isteği iptal etme ve önbellek.
   API İngilizce olduğu için içerik data/ceviri.json'daki
   sözlükle Türkçe + İngilizce gösterilir.
   ========================================================= */
'use strict';

// Adresteki "1", TheMealDB'nin geliştirme ve eğitim amaçlı herkese açık
// yayımladığı test anahtarıdır. Gizli bir anahtar değildir; depoya konması sorun oluşturmaz.
const API_KOKU = 'https://www.themealdb.com/api/json/v1/1/';
const API_GORSEL_ALANI = 'www.themealdb.com';

const yanitOnbellegi = new Map();         // aynı isteği tekrar tekrar göndermemek için
const aktifIstekler = new Map();          // kanal → AbortController

// Türkçe sözlük (kategori, mutfak, malzeme ve yemek adları). Yüklenemezse sayfa İngilizce çalışır.
let ceviri = null;
let ceviriHazir = Promise.resolve();

document.addEventListener('DOMContentLoaded', kesfetSayfasiniBaslat);

async function ceviriyiYukle() {
  try {
    const yanit = await fetch('data/ceviri.json');
    if (!yanit.ok) throw new Error(`Çeviri dosyası okunamadı (HTTP ${yanit.status}).`);
    ceviri = await yanit.json();
  } catch (hata) {
    ceviri = null;
    console.warn('Türkçe çeviri verisi yüklenemedi; içerik İngilizce gösterilecek.', hata);
  }
}

/** Yemeğin Türkçe adı; sözlükte yoksa null */
const turkceAd = (id) => (ceviri && ceviri.yemekler[id] ? ceviri.yemekler[id][0] : null);
const kategoriAdi = (ingilizce) => (ceviri && ceviri.kategoriler[ingilizce]) || ingilizce;
const mutfakAdi = (ingilizce) => (ceviri && ceviri.mutfaklar[ingilizce] ? `${ceviri.mutfaklar[ingilizce]} mutfağı` : ingilizce);

/**
 * API'den JSON çeker. Aynı "kanal"da yeni bir istek başlarsa eskisi iptal edilir;
 * böylece hızlıca arka arkaya arama yapınca eski sonuç yenisinin üstüne yazılmaz.
 */
async function apiGetir(yol, kanal) {
  if (yanitOnbellegi.has(yol)) return yanitOnbellegi.get(yol);

  aktifIstekler.get(kanal)?.abort();
  const denetleyici = new AbortController();
  aktifIstekler.set(kanal, denetleyici);

  const yanit = await fetch(API_KOKU + yol, { signal: denetleyici.signal });
  if (!yanit.ok) throw new Error(`Tarif servisi ${yanit.status} hatası döndürdü.`);
  const veri = await yanit.json();
  yanitOnbellegi.set(yol, veri);
  return veri;
}

/** Yalnızca TheMealDB'nin kendi https adreslerindeki görseller kabul edilir */
function guvenliGorselAdresi(adres, boyut = '') {
  try {
    const url = new URL(adres);
    if (url.protocol === 'https:' && url.hostname === API_GORSEL_ALANI) return adres + boyut;
  } catch (hata) {
    /* geçersiz adres */
  }
  return 'img/yer-tutucu.svg';
}

/** Dış bağlantılarda yalnızca http/https kabul edilir ("javascript:" gibi adresler engellenir) */
function guvenliBaglanti(adres) {
  try {
    const url = new URL(adres);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch (hata) {
    return null;
  }
}

async function kesfetSayfasiniBaslat() {
  olaylariBagla();
  ceviriHazir = ceviriyiYukle();          // API isteğiyle aynı anda yüklenir
  secenekleriYukle();
  sonuclariGetir('filter.php?a=Turkish', 'Türk mutfağı');
}

/** Seçenek metni: "Tavuk (Chicken)" — çevirisi yoksa yalnızca İngilizcesi */
function ikiDilliSecenek(deger, turkce) {
  return ogeOlustur('option', { value: deger, metin: turkce && turkce !== deger ? `${turkce} (${deger})` : deger });
}

/** Kategori ve mutfak listelerini açılır listelere ekler */
async function secenekleriYukle() {
  try {
    const [kategoriler] = await Promise.all([apiGetir('list.php?c=list', 'kategori'), ceviriHazir]);
    const kategoriSecimi = document.getElementById('api-kategori');
    (kategoriler.meals || [])
      .map((k) => k.strCategory)
      .sort((a, b) => kategoriAdi(a).localeCompare(kategoriAdi(b), 'tr'))
      .forEach((k) => kategoriSecimi.append(ikiDilliSecenek(k, kategoriAdi(k))));

    // API'nin mutfak listesinde (list.php?a=list) 195 ülke var ama çoğunda hiç tarif yok.
    // Bu yüzden sözlükteki, gerçekten tarifi olan 37 mutfak gösterilir.
    let mutfaklar = ceviri ? Object.keys(ceviri.mutfaklar) : null;
    if (!mutfaklar) {
      const veri = await apiGetir('list.php?a=list', 'mutfak');
      mutfaklar = (veri.meals || []).map((m) => m.strArea);
    }
    const mutfakSecimi = document.getElementById('api-mutfak');
    mutfaklar
      .sort((a, b) => mutfakAdi(a).localeCompare(mutfakAdi(b), 'tr'))
      .forEach((m) => mutfakSecimi.append(ikiDilliSecenek(m, ceviri ? ceviri.mutfaklar[m] : null)));
  } catch (hata) {
    // Listeler gelmese de arama çalışmaya devam eder
    console.warn('Seçenekler yüklenemedi:', hata);
  }
}

async function sonuclariGetir(yol, aciklama) {
  const kap = document.getElementById('api-sonuclar');
  const durumMetni = document.getElementById('api-durum-metni');
  durumMetni.textContent = '';
  durumGoster(kap, 'yukleniyor', `${aciklama} yükleniyor…`);

  try {
    const [veri] = await Promise.all([apiGetir(yol, 'liste'), ceviriHazir]);
    const yemekler = veri.meals || [];
    if (!yemekler.length) {
      durumGoster(kap, 'bos', 'Sonuç bulunamadı. Başka bir İngilizce kelime dene (ör. "chicken", "soup", "cake").');
      return;
    }
    const gosterilen = yemekler.slice(0, 48);
    durumMetni.textContent = `${aciklama}: ${yemekler.length} tarif${yemekler.length > gosterilen.length ? ` (ilk ${gosterilen.length} tanesi gösteriliyor)` : ''}`;
    kap.replaceChildren(...gosterilen.map(apiKartiOlustur));
  } catch (hata) {
    if (hata.name === 'AbortError') return; // yerine yeni bir istek başladı
    durumGoster(kap, 'hata', `Tarifler alınamadı. ${hataMesajiUret(hata)}`, () => sonuclariGetir(yol, aciklama));
  }
}

/** Kartta Türkçe ad büyük, İngilizce asıl adı altında küçük yazılır */
function apiKartiOlustur(yemek) {
  const turkce = turkceAd(yemek.idMeal);
  // "Cacık" / "Cacik" gibi neredeyse aynı adlarda İngilizce satır tekrar edilmez
  const ingilizceGoster = turkce && aramaIcinSadelestir(turkce) !== aramaIcinSadelestir(yemek.strMeal);
  const gorsel = ogeOlustur('img', {
    src: guvenliGorselAdresi(yemek.strMealThumb, '/medium'),
    alt: `${turkce || yemek.strMeal} fotoğrafı`,
    width: 350,
    height: 350,
    loading: 'lazy'
  });
  gorselHatasiniYakala(gorsel);
  const adlar = ogeOlustur('span', { sinif: 'api-karti__adlar' },
    ogeOlustur('span', { sinif: 'api-karti__ad', lang: turkce ? 'tr' : 'en', metin: turkce || yemek.strMeal }),
    ingilizceGoster ? ogeOlustur('span', { sinif: 'api-karti__ingilizce', lang: 'en', metin: yemek.strMeal }) : null);
  const dugme = ogeOlustur('button', {
    type: 'button',
    sinif: 'api-karti',
    veri: { id: yemek.idMeal },
    'aria-haspopup': 'dialog'
  }, gorsel, adlar);
  return ogeOlustur('li', {}, dugme);
}

/* ---------- Detay penceresi (<dialog>) ---------- */

async function detayiAc(id) {
  const pencere = document.getElementById('api-detay');
  const icerik = document.getElementById('api-detay-icerik');
  document.getElementById('api-detay-baslik').textContent = 'Tarif yükleniyor…';
  durumGoster(icerik, 'yukleniyor', 'Tarif ayrıntıları getiriliyor…');
  if (!pencere.open) pencere.showModal();

  // Kimlik yalnızca rakamlardan oluşmalı
  if (!/^\d+$/.test(id)) {
    durumGoster(icerik, 'hata', 'Geçersiz tarif kimliği.');
    return;
  }
  try {
    const veri = await apiGetir(`lookup.php?i=${encodeURIComponent(id)}`, 'detay');
    const yemek = veri.meals && veri.meals[0];
    if (!yemek) throw new Error('Tarif bulunamadı.');
    detayiCiz(yemek);
  } catch (hata) {
    if (hata.name === 'AbortError') return;
    document.getElementById('api-detay-baslik').textContent = 'Hata';
    durumGoster(icerik, 'hata', hataMesajiUret(hata), () => detayiAc(id));
  }
}

async function rastgeleTarifAc() {
  const pencere = document.getElementById('api-detay');
  const icerik = document.getElementById('api-detay-icerik');
  document.getElementById('api-detay-baslik').textContent = 'Rastgele tarif…';
  durumGoster(icerik, 'yukleniyor', 'Şansına ne çıkacak bakalım…');
  if (!pencere.open) pencere.showModal();
  try {
    // Rastgele istek önbelleğe alınmamalı; bu yüzden doğrudan fetch kullanılır
    const yanit = await fetch(`${API_KOKU}random.php`);
    if (!yanit.ok) throw new Error(`Tarif servisi ${yanit.status} hatası döndürdü.`);
    const veri = await yanit.json();
    detayiCiz(veri.meals[0]);
  } catch (hata) {
    document.getElementById('api-detay-baslik').textContent = 'Hata';
    durumGoster(icerik, 'hata', hataMesajiUret(hata), rastgeleTarifAc);
  }
}

/** API'den gelen tarif verisini güvenli şekilde (textContent) ekrana yazar */
function detayiCiz(yemek) {
  document.getElementById('api-detay-baslik').textContent = yemek.strMeal;

  const gorsel = ogeOlustur('img', {
    src: guvenliGorselAdresi(yemek.strMealThumb, '/large'),
    alt: `${yemek.strMeal} fotoğrafı`,
    width: 500,
    height: 500
  });
  gorselHatasiniYakala(gorsel);

  const rozetler = ogeOlustur('p', { sinif: 'dugme-grubu' },
    yemek.strCategory ? ogeOlustur('span', { sinif: 'rozet', metin: yemek.strCategory }) : null,
    yemek.strArea ? ogeOlustur('span', { sinif: 'rozet rozet--yesil', metin: yemek.strArea }) : null);

  // API malzemeleri strIngredient1…strIngredient20 alanlarında ayrı ayrı verir
  const malzemeler = ogeOlustur('ul');
  for (let i = 1; i <= 20; i++) {
    const malzeme = (yemek[`strIngredient${i}`] || '').trim();
    const olcu = (yemek[`strMeasure${i}`] || '').trim();
    if (malzeme) malzemeler.append(ogeOlustur('li', { metin: olcu ? `${olcu} ${malzeme}` : malzeme }));
  }

  const talimat = ogeOlustur('div', { sinif: 'api-detay__talimat' });
  (yemek.strInstructions || '')
    .split(/\r?\n/)
    .map((satir) => satir.trim())
    .filter((satir) => satir && !/^step\s*\d+$/i.test(satir))
    .forEach((satir) => talimat.append(ogeOlustur('p', { metin: satir })));

  const baglantilar = ogeOlustur('p', { sinif: 'dugme-grubu' });
  const video = guvenliBaglanti(yemek.strYoutube);
  const kaynak = guvenliBaglanti(yemek.strSource);
  if (video) baglantilar.append(ogeOlustur('a', { sinif: 'dugme dugme--kucuk', href: video, target: '_blank', rel: 'noopener noreferrer', metin: '▶ Videosunu izle' }));
  if (kaynak) baglantilar.append(ogeOlustur('a', { sinif: 'dugme dugme--sade dugme--kucuk', href: kaynak, target: '_blank', rel: 'noopener noreferrer', metin: 'Orijinal kaynak' }));

  document.getElementById('api-detay-icerik').replaceChildren(
    gorsel,
    rozetler,
    ogeOlustur('h3', { metin: 'Malzemeler (Ingredients)' }),
    malzemeler,
    ogeOlustur('h3', { metin: 'Yapılışı (Instructions)' }),
    talimat,
    baglantilar
  );
}

/* ---------- Olaylar ---------- */

function olaylariBagla() {
  const form = document.getElementById('api-arama-formu');
  const aramaKutusu = document.getElementById('api-arama');
  const kategoriSecimi = document.getElementById('api-kategori');
  const mutfakSecimi = document.getElementById('api-mutfak');

  form.addEventListener('submit', (olay) => {
    olay.preventDefault();
    const aranan = aramaKutusu.value.trim();
    if (aranan.length < 2) {
      document.getElementById('api-durum-metni').textContent = 'Aramak için en az 2 harf yaz.';
      aramaKutusu.focus();
      return;
    }
    kategoriSecimi.value = '';
    mutfakSecimi.value = '';
    sonuclariGetir(`search.php?s=${encodeURIComponent(aranan)}`, `"${aranan}" araması`);
  });

  kategoriSecimi.addEventListener('change', () => {
    if (!kategoriSecimi.value) return;
    mutfakSecimi.value = '';
    sonuclariGetir(`filter.php?c=${encodeURIComponent(kategoriSecimi.value)}`, `${kategoriAdi(kategoriSecimi.value)} kategorisi`);
  });

  mutfakSecimi.addEventListener('change', () => {
    if (!mutfakSecimi.value) return;
    kategoriSecimi.value = '';
    sonuclariGetir(`filter.php?a=${encodeURIComponent(mutfakSecimi.value)}`, mutfakAdi(mutfakSecimi.value));
  });

  document.getElementById('api-rastgele').addEventListener('click', rastgeleTarifAc);

  document.getElementById('api-sonuclar').addEventListener('click', (olay) => {
    const kart = olay.target.closest('[data-id]');
    if (kart) detayiAc(kart.dataset.id);
  });

  const pencere = document.getElementById('api-detay');
  document.getElementById('api-detay-kapat').addEventListener('click', () => pencere.close());
  // Pencerenin dışındaki karanlık alana tıklanınca kapanır
  pencere.addEventListener('click', (olay) => {
    if (olay.target === pencere) pencere.close();
  });
}
