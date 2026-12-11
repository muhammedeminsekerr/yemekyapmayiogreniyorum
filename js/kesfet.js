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
// Detay penceresinde hangi dil sekmesinin açık olduğu (son seçim hatırlanır)
let detayDili = depodanOku(DEPO.KESFET_DILI, 'tr') === 'en' ? 'en' : 'tr';
let acikYemek = null;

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

const BOS_SONUC_MESAJI = 'Sonuç bulunamadı. Başka bir kelime dene (ör. "tavuk", "çorba", "kek" ya da "chicken").';

/** Sonuç kartlarını çizer; en fazla 48 kart gösterilir */
function sonuclariGoster(yemekler, aciklama, ekNot = '') {
  const kap = document.getElementById('api-sonuclar');
  if (!yemekler.length) {
    durumGoster(kap, 'bos', BOS_SONUC_MESAJI);
    return;
  }
  const gosterilen = yemekler.slice(0, 48);
  document.getElementById('api-durum-metni').textContent =
    `${aciklama}: ${yemekler.length} tarif${yemekler.length > gosterilen.length ? ` (ilk ${gosterilen.length} tanesi gösteriliyor)` : ''}${ekNot}`;
  kap.replaceChildren(...gosterilen.map(apiKartiOlustur));
}

async function sonuclariGetir(yol, aciklama) {
  const kap = document.getElementById('api-sonuclar');
  document.getElementById('api-durum-metni').textContent = '';
  durumGoster(kap, 'yukleniyor', `${aciklama} yükleniyor…`);

  try {
    const [veri] = await Promise.all([apiGetir(yol, 'liste'), ceviriHazir]);
    sonuclariGoster(veri.meals || [], aciklama);
  } catch (hata) {
    if (hata.name === 'AbortError') return; // yerine yeni bir istek başladı
    durumGoster(kap, 'hata', `Tarifler alınamadı. ${hataMesajiUret(hata)}`, () => sonuclariGetir(yol, aciklama));
  }
}

/* ---------- Türkçe arama ---------- */

/**
 * Türkçe kelimeyi API'de aranabilecek İngilizce karşılığına çevirir.
 * Ekli kelimeler için en uzun eşleşen kök kullanılır: "tavuklu" → tavuk → chicken, "balıklı" → balık → fish.
 */
function ingilizceKarsiligi(kelime) {
  if (!ceviri) return kelime;
  let enIyi = null;
  for (const [turkce, ingilizce] of Object.entries(ceviri.aramaSozlugu)) {
    const kok = aramaIcinSadelestir(turkce);
    if (kelime.startsWith(kok) && (!enIyi || kok.length > enIyi.kok.length)) enIyi = { kok, ingilizce };
  }
  return enIyi ? enIyi.ingilizce : kelime;
}

/** Sözlükteki 790 yemeğin Türkçe ve İngilizce adlarında arar; bütün kelimeler geçmeli */
function yereldeAra(kelimeler) {
  if (!ceviri) return [];
  const ilkKelime = kelimeler[0];
  return Object.entries(ceviri.yemekler)
    .map(([id, [turkce, ingilizce, dosya]]) => {
      const tr = aramaIcinSadelestir(turkce);
      const metin = `${tr} ${aramaIcinSadelestir(ingilizce)}`;
      if (!kelimeler.every((k) => metin.includes(k))) return null;
      // Türkçe adı aranan kelimeyle başlayanlar öne alınır
      const puan = tr.startsWith(ilkKelime) ? 3 : (` ${tr}`).includes(` ${ilkKelime}`) ? 2 : 1;
      return { puan, yemek: { idMeal: id, strMeal: ingilizce, strMealThumb: `https://${API_GORSEL_ALANI}/images/media/meals/${dosya}` } };
    })
    .filter(Boolean)
    .sort((a, b) => b.puan - a.puan || turkceAd(a.yemek.idMeal).localeCompare(turkceAd(b.yemek.idMeal), 'tr'))
    .map((sonuc) => sonuc.yemek);
}

/** Türkçe ya da İngilizce arama: önce yerel sözlük, aynı anda API'de İngilizce karşılığı */
async function aramaYap(aranan) {
  const kap = document.getElementById('api-sonuclar');
  document.getElementById('api-durum-metni').textContent = '';
  durumGoster(kap, 'yukleniyor', `"${aranan}" aranıyor…`);
  await ceviriHazir;

  const kelimeler = aramaIcinSadelestir(aranan).split(/\s+/).filter(Boolean);
  const ingilizce = kelimeler.map(ingilizceKarsiligi).join(' ');
  const yerel = yereldeAra(kelimeler);

  let apiSonuclari = [];
  let apiHatasi = null;
  try {
    const veri = await apiGetir(`search.php?s=${encodeURIComponent(ingilizce)}`, 'liste');
    apiSonuclari = veri.meals || [];
  } catch (hata) {
    if (hata.name === 'AbortError') return;
    apiHatasi = hata;
  }

  // API hata verdiyse ve yerelde de sonuç yoksa hata gösterilir
  if (apiHatasi && !yerel.length) {
    durumGoster(kap, 'hata', `Tarifler alınamadı. ${hataMesajiUret(apiHatasi)}`, () => aramaYap(aranan));
    return;
  }

  // Yerel sonuçlar önce; API'den gelen ve sözlükte olmayan yeni tarifler sona eklenir
  const gorulen = new Set(yerel.map((y) => y.idMeal));
  const birlesik = [...yerel, ...apiSonuclari.filter((y) => !gorulen.has(y.idMeal))];
  const ekNot = apiHatasi
    ? ' · Tarif servisine ulaşılamadı; yalnızca sözlükteki sonuçlar gösteriliyor.'
    : (ingilizce !== kelimeler.join(' ') ? ` · API'de "${ingilizce}" olarak da arandı` : '');
  sonuclariGoster(birlesik, `"${aranan}" araması`, ekNot);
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
    const [veri] = await Promise.all([apiGetir(`lookup.php?i=${encodeURIComponent(id)}`, 'detay'), ceviriHazir]);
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
    await ceviriHazir;
    detayiCiz(veri.meals[0]);
  } catch (hata) {
    document.getElementById('api-detay-baslik').textContent = 'Hata';
    durumGoster(icerik, 'hata', hataMesajiUret(hata), rastgeleTarifAc);
  }
}

/* ---------- İki dilli detay ---------- */

// İngilizce ölçü kelimelerinin Türkçeleri. Sıra önemli: uzun ifadeler önce gelir.
const OLCU_SOZLUGU = [
  [/\bto taste\b/gi, 'göz kararı'],
  [/\bto serve\b/gi, 'servis için'],
  [/\bfor frying\b/gi, 'kızartmak için'],
  [/\b(tablespoons?|tblsp|tbsp?s?)\b\.?/gi, 'yemek kaşığı'],
  [/\b(teaspoons?|tsp)\b\.?/gi, 'çay kaşığı'],
  [/\bcups?\b/gi, 'su bardağı'],
  [/\bpinch(es)?\b/gi, 'tutam'],
  [/\bcloves?\b/gi, 'diş'],
  [/\bhandfuls?\b/gi, 'avuç'],
  [/\bslices?\b/gi, 'dilim'],
  [/\b(tins?|cans?)\b/gi, 'kutu'],
  [/\bsprigs?\b/gi, 'dal'],
  [/\bbunch(es)?\b/gi, 'demet'],
  [/\bleaves\b/gi, 'yaprak'],
  [/\b(packets?|packs?)\b/gi, 'paket'],
  [/\bsticks?\b/gi, 'çubuk'],
  [/\bpieces?\b/gi, 'parça'],
  [/\bdash(es)?\b/gi, 'birkaç damla'],
  [/\bheaped\b/gi, 'tepeleme'],
  [/\blevel\b/gi, 'silme'],
  [/\blarge\b/gi, 'büyük'],
  [/\bmedium\b/gi, 'orta boy'],
  [/\bsmall\b/gi, 'küçük'],
  [/\bwhole\b/gi, 'bütün'],
  [/\bfinely\b/gi, 'ince'],
  [/\bthinly\b/gi, 'ince'],
  [/\broughly\b/gi, 'kabaca'],
  [/\bchopped\b/gi, 'doğranmış'],
  [/\bsliced\b/gi, 'dilimlenmiş'],
  [/\b(diced|cubed)\b/gi, 'küp doğranmış'],
  [/\bgrated\b/gi, 'rendelenmiş'],
  [/\bminced\b/gi, 'kıyılmış'],
  [/\bcrushed\b/gi, 'ezilmiş'],
  [/\bbeaten\b/gi, 'çırpılmış'],
  [/\bmelted\b/gi, 'eritilmiş'],
  [/\bpeeled\b/gi, 'soyulmuş'],
  [/\bhalved\b/gi, 'ikiye bölünmüş'],
  [/\bfresh\b/gi, 'taze'],
  [/\bdried\b/gi, 'kuru'],
  [/\band\b/gi, 've'],
  [/\bor\b/gi, 'veya']
];

const KESIRLER = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 };

/** "1 1/2", "1/2", "½", "2.5" gibi miktarları sayıya çevirir */
function miktariOku(metin) {
  const parcalar = metin.trim().split(/\s+/);
  let toplam = 0;
  for (const parca of parcalar) {
    if (KESIRLER[parca] !== undefined) toplam += KESIRLER[parca];
    else if (/^\d+\/\d+$/.test(parca)) {
      const [pay, payda] = parca.split('/').map(Number);
      toplam += payda ? pay / payda : 0;
    } else toplam += Number(parca.replace(',', '.')) || 0;
  }
  return toplam;
}

const MIKTAR_DESENI = String.raw`(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?\s*[½¼¾⅓⅔]?|[½¼¾⅓⅔])`;

/** "2 cups" → "2 su bardağı (480 ml)", "1 lb" → "1 libre (~450 g)" */
function olcuyuCevir(olcu) {
  let sonuc = olcu
    .replace(new RegExp(`${MIKTAR_DESENI}\\s*cups?\\b`, 'gi'), (_, m) => `${m.trim()} cup (${Math.round(miktariOku(m) * 240)} ml)`)
    .replace(new RegExp(`${MIKTAR_DESENI}\\s*(lbs?|pounds?)\\b`, 'gi'), (_, m) => `${m.trim()} libre (~${Math.round(miktariOku(m) * 454 / 10) * 10} g)`)
    .replace(new RegExp(`${MIKTAR_DESENI}\\s*(oz|ounces?)\\b`, 'gi'), (_, m) => `${m.trim()} ons (~${Math.round(miktariOku(m) * 28.35)} g)`);
  for (const [desen, turkce] of OLCU_SOZLUGU) sonuc = sonuc.replace(desen, turkce);
  return sonuc;
}

/** Malzeme adı sözlükte varsa Türkçesi, yoksa İngilizcesi */
function malzemeyiCevir(malzeme) {
  return (ceviri && ceviri.malzemeler[malzeme.trim().toLowerCase()]) || malzeme;
}

/** API malzemeleri strIngredient1…20 ve strMeasure1…20 alanlarında ayrı ayrı verir */
function malzemeleriAyikla(yemek) {
  const liste = [];
  for (let i = 1; i <= 20; i++) {
    const malzeme = (yemek[`strIngredient${i}`] || '').trim();
    const olcu = (yemek[`strMeasure${i}`] || '').trim();
    if (malzeme) liste.push({ malzeme, olcu });
  }
  return liste;
}

/** Yapılış metnini paragraflara böler; "step 1" gibi başlık satırlarını atlar */
function talimatParagraflari(yemek) {
  return (yemek.strInstructions || '')
    .split(/\r?\n/)
    .map((satir) => satir.trim())
    .filter((satir) => satir && !/^step\s*\d+$/i.test(satir));
}

/* ---------- Otomatik çeviri (hazır çevirisi olmayan tarifler) ---------- */
// 1) Chrome'un yerleşik çevirmeni (Translator API, Chrome 138+): cihazda çalışır, sınırsızdır.
// 2) MyMemory: anahtarsız, ücretsiz çeviri API'si (IP başına günlük ~5000 karakter).
// 3) İkisi de olmazsa İngilizce aslı gösterilir. Yapılan çeviriler localStorage'da saklanır.

const MYMEMORY_ADRESI = 'https://api.mymemory.translated.net/get';
const SAKLANAN_CEVIRI_SINIRI = 40;
let ceviriDenetleyicisi = null;

function kayitliCeviri(id) {
  return depodanOku(DEPO.KESFET_CEVIRILERI, {})[id] || null;
}

function ceviriyiKaydet(id, sonuc) {
  const kayitlar = depodanOku(DEPO.KESFET_CEVIRILERI, {});
  kayitlar[id] = { ...sonuc, zaman: Date.now() };
  // En eski kayıtlar silinerek depo küçük tutulur
  const fazlalar = Object.entries(kayitlar)
    .sort((a, b) => b[1].zaman - a[1].zaman)
    .slice(SAKLANAN_CEVIRI_SINIRI);
  fazlalar.forEach(([eskiId]) => delete kayitlar[eskiId]);
  depoyaYaz(DEPO.KESFET_CEVIRILERI, kayitlar);
}

/** Bir işlem belirtilen sürede bitmezse hata verir (çeviri servisleri takılı kalmasın) */
function zamanAsimi(soz, ms, mesaj) {
  let zamanlayici;
  const sure = new Promise((_, reddet) => {
    zamanlayici = setTimeout(() => reddet(new Error(mesaj)), ms);
  });
  return Promise.race([soz, sure]).finally(() => clearTimeout(zamanlayici));
}

let chromeDurumSozu = null;

/**
 * Chrome'un yerleşik çevirmeninin durumu: 'available', 'downloadable', 'downloading', 'unavailable' ya da 'yok'.
 * Bazı tarayıcılarda bu sorgu hiç yanıt vermeyebildiği için 3 saniye sınırı vardır; sonuç sayfa boyunca hatırlanır.
 */
function chromeCevirmeniDurumu() {
  if (!chromeDurumSozu) {
    chromeDurumSozu = !('Translator' in self)
      ? Promise.resolve('yok')
      : zamanAsimi(self.Translator.availability({ sourceLanguage: 'en', targetLanguage: 'tr' }), 3000, 'yanıt yok')
        .catch(() => 'yok');
  }
  return chromeDurumSozu;
}

/** Chrome çevirmenini oluşturur; model iniyorsa ilerleme gösterilir, 15 sn ilerleme olmazsa vazgeçilir */
function chromeCevirmeniOlustur(ilerlemeGoster) {
  return new Promise((coz, reddet) => {
    let zamanlayici;
    const sureyiYenile = () => {
      clearTimeout(zamanlayici);
      zamanlayici = setTimeout(() => reddet(new Error('Çeviri modeli yüklenemedi.')), 15000);
    };
    sureyiYenile();
    self.Translator.create({
      sourceLanguage: 'en',
      targetLanguage: 'tr',
      monitor(izleyici) {
        izleyici.addEventListener('downloadprogress', (olay) => {
          sureyiYenile();
          ilerlemeGoster(`Chrome çeviri modeli indiriliyor… %${Math.round(olay.loaded * 100)}`);
        });
      }
    }).then(coz, reddet).finally(() => clearTimeout(zamanlayici));
  });
}

/** MyMemory'nin döndürdüğü &#39; gibi HTML varlıklarını düz metne çevirir (innerHTML kullanmadan) */
function varliklariCoz(metin) {
  return metin
    .replace(/&#(\d+);/g, (_, kod) => String.fromCharCode(Number(kod)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** MyMemory istek başına en fazla 500 bayt kabul eder; metin cümle sınırlarından bölünür */
function parcalaraBol(metin, sinir = 450) {
  const parcalar = [];
  let parca = '';
  const ekle = (eklenecek) => {
    if (parca && (parca + eklenecek).length > sinir) {
      parcalar.push(parca.trim());
      parca = '';
    }
    parca += eklenecek;
  };
  for (const cumle of metin.match(/[^.!?]+[.!?]*\s*/g) || [metin]) {
    if (cumle.length <= sinir) ekle(cumle);
    else cumle.split(/(?<=\s)/).forEach(ekle); // çok uzun cümle kelimelerden bölünür
  }
  if (parca.trim()) parcalar.push(parca.trim());
  return parcalar;
}

async function mymemoryIleCevir(metin, sinyal) {
  const adres = `${MYMEMORY_ADRESI}?q=${encodeURIComponent(metin)}&langpair=en|tr`;
  const yanit = await zamanAsimi(fetch(adres, { signal: sinyal }), 15000, 'Çeviri servisi zamanında yanıt vermedi.');
  if (yanit.status === 429) throw new Error('Ücretsiz çeviri servisinin günlük sınırı doldu, biraz sonra tekrar dene.');
  if (!yanit.ok) throw new Error(`Çeviri servisi ${yanit.status} hatası döndürdü.`);
  const veri = await yanit.json();
  const sonuc = veri.responseData && veri.responseData.translatedText;
  if (Number(veri.responseStatus) !== 200 || !sonuc || /MYMEMORY WARNING/i.test(sonuc)) {
    throw new Error(veri.quotaFinished || /MYMEMORY WARNING/i.test(sonuc || '')
      ? 'Ücretsiz çeviri servisinin günlük kotası doldu.'
      : 'Çeviri servisi yanıt vermedi.');
  }
  return varliklariCoz(sonuc);
}

/** Paragrafları sırayla çevirir; her paragraf gerekirse parçalara bölünür */
async function talimatiCevir(paragraflar, sinyal, ilerlemeGoster) {
  const chromeDurumu = await chromeCevirmeniDurumu();
  if (chromeDurumu !== 'yok' && chromeDurumu !== 'unavailable') {
    try {
      const cevirmen = await chromeCevirmeniOlustur(ilerlemeGoster);
      chromeDurumSozu = Promise.resolve('available');
      ilerlemeGoster('Chrome çevirmeniyle çevriliyor…');
      const sonuc = [];
      for (const paragraf of paragraflar) {
        sonuc.push(await zamanAsimi(cevirmen.translate(paragraf), 20000, 'Chrome çevirmeni yanıt vermedi.'));
      }
      return { kaynak: 'Chrome çevirmeni', paragraflar: sonuc };
    } catch (hata) {
      // Bu oturumda Chrome çevirmeni tekrar denenmez; doğrudan MyMemory'ye geçilir
      chromeDurumSozu = Promise.resolve('yok');
      console.info('Chrome çevirmeni kullanılamadı, MyMemory deneniyor:', hata.message);
    }
  }
  ilerlemeGoster('MyMemory çeviri servisiyle çevriliyor…');
  const sonuc = [];
  for (const paragraf of paragraflar) {
    const parcalar = await Promise.all(parcalaraBol(paragraf).map((parca) => mymemoryIleCevir(parca, sinyal)));
    sonuc.push(parcalar.join(' '));
  }
  return { kaynak: 'MyMemory', paragraflar: sonuc };
}

/** Açık tarifin yapılışını çevirir; bitince Türkçe sekme yeniden çizilir */
async function talimatCevirisiniBaslat() {
  const yemek = acikYemek;
  const kap = document.querySelector('#api-detay-dil .api-detay__talimat');
  const not = document.querySelector('#api-detay-dil [data-talimat-notu]');
  if (!yemek || !kap || !not) return;

  if (ceviriDenetleyicisi) ceviriDenetleyicisi.abort();
  ceviriDenetleyicisi = new AbortController();
  not.textContent = 'Otomatik çeviri yapılıyor…';
  durumGoster(kap, 'yukleniyor', 'Yapılış Türkçeye çevriliyor…');

  try {
    const sonuc = await talimatiCevir(talimatParagraflari(yemek), ceviriDenetleyicisi.signal, (mesaj) => {
      if (not.isConnected) not.textContent = mesaj;
    });
    ceviriyiKaydet(yemek.idMeal, sonuc);
    if (acikYemek === yemek && detayDili === 'tr') dilIceriginiCiz();
  } catch (hata) {
    if (hata.name === 'AbortError' || !kap.isConnected) return; // pencere kapandı ya da başka tarif açıldı
    kap.replaceChildren(...talimatParagraflari(yemek).map((satir) => ogeOlustur('p', { lang: 'en', metin: satir })));
    not.replaceChildren(
      `Otomatik çeviri yapılamadı: ${hata.message} Şimdilik İngilizce aslı gösteriliyor. `,
      ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--sade dugme--kucuk', veri: { cevir: 'evet' }, metin: 'Tekrar dene' }));
  }
}

function ingilizceIcerik(yemek) {
  const liste = ogeOlustur('ul', { sinif: 'api-malzemeler' },
    malzemeleriAyikla(yemek).map(({ malzeme, olcu }) => ogeOlustur('li', { metin: `${olcu} ${malzeme}`.trim() })));
  const talimat = ogeOlustur('div', { sinif: 'api-detay__talimat' },
    talimatParagraflari(yemek).map((satir) => ogeOlustur('p', { metin: satir })));
  return [ogeOlustur('h3', { metin: 'Ingredients' }), liste, ogeOlustur('h3', { metin: 'Instructions' }), talimat];
}

function turkceIcerik(yemek) {
  const liste = ogeOlustur('ul', { sinif: 'api-malzemeler' });
  for (const { malzeme, olcu } of malzemeleriAyikla(yemek)) {
    const turkce = `${olcuyuCevir(olcu)} ${malzemeyiCevir(malzeme)}`.trim();
    const ingilizce = `${olcu} ${malzeme}`.trim();
    liste.append(ogeOlustur('li', {}, turkce,
      aramaIcinSadelestir(turkce) !== aramaIcinSadelestir(ingilizce)
        ? ogeOlustur('span', { sinif: 'api-ingilizce', lang: 'en', metin: ingilizce })
        : null));
  }

  const talimat = ogeOlustur('div', { sinif: 'api-detay__talimat' });
  const hazirCeviri = ceviri && ceviri.talimatlar && ceviri.talimatlar[yemek.idMeal];
  let not;
  if (hazirCeviri) {
    hazirCeviri.forEach((satir) => talimat.append(ogeOlustur('p', { metin: satir })));
    not = 'Yapılış adımları Mutfak Çırağı için Türkçeye çevrildi. Aslını görmek için "English" sekmesine geç.';
  } else if (kayitliCeviri(yemek.idMeal)) {
    const kayit = kayitliCeviri(yemek.idMeal);
    kayit.paragraflar.forEach((satir) => talimat.append(ogeOlustur('p', { metin: satir })));
    not = `Bu metin ${kayit.kaynak} ile otomatik çevrildi; küçük hatalar olabilir. Aslı "English" sekmesinde.`;
  } else {
    talimatParagraflari(yemek).forEach((satir) => talimat.append(ogeOlustur('p', { lang: 'en', metin: satir })));
    not = [
      'Bu tarifin yapılışının hazır Türkçe çevirisi yok; aşağıda İngilizce aslı var. ',
      ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--kucuk', veri: { cevir: 'evet' }, metin: 'Türkçeye çevir (otomatik)' })
    ];
  }

  return [
    ogeOlustur('h3', { metin: 'Malzemeler' }),
    liste,
    ogeOlustur('p', { sinif: 'api-ceviri-notu', metin: 'Ölçüler: 1 cup ≈ 240 ml (bizim su bardağımız ≈ 200 ml), tbsp = yemek kaşığı, tsp = çay kaşığı.' }),
    ogeOlustur('h3', { metin: 'Yapılışı' }),
    ogeOlustur('p', { sinif: 'api-ceviri-notu', veri: { talimatNotu: 'evet' } }, not),
    talimat
  ];
}

/** Seçili dil sekmesine göre malzeme ve yapılış bölümünü yeniden çizer */
function dilIceriginiCiz() {
  const kap = document.getElementById('api-detay-dil');
  if (!kap || !acikYemek) return;
  document.querySelectorAll('#api-detay-icerik [data-dil]').forEach((dugme) => {
    dugme.setAttribute('aria-pressed', String(dugme.dataset.dil === detayDili));
  });
  kap.lang = detayDili;
  kap.replaceChildren(...(detayDili === 'en' ? ingilizceIcerik(acikYemek) : turkceIcerik(acikYemek)));
  otomatikCeviriyiDene();
}

/** Chrome'un çevirmeni cihazda hazırsa (indirme gerekmiyorsa) çeviri kendiliğinden başlar */
async function otomatikCeviriyiDene() {
  if (!ceviriBekleniyorMu()) return;
  if ((await chromeCevirmeniDurumu()) === 'available' && ceviriBekleniyorMu()) talimatCevirisiniBaslat();
}

function ceviriBekleniyorMu() {
  return detayDili === 'tr' && Boolean(document.querySelector('#api-detay-dil [data-talimat-notu] [data-cevir]'));
}

/** API'den gelen tarif verisini güvenli şekilde (textContent) ekrana yazar */
function detayiCiz(yemek) {
  acikYemek = yemek;
  const turkce = turkceAd(yemek.idMeal);
  document.getElementById('api-detay-baslik').textContent = turkce || yemek.strMeal;

  const gorsel = ogeOlustur('img', {
    src: guvenliGorselAdresi(yemek.strMealThumb, '/large'),
    alt: `${turkce || yemek.strMeal} fotoğrafı`,
    width: 500,
    height: 500
  });
  gorselHatasiniYakala(gorsel);

  const altBaslik = turkce && aramaIcinSadelestir(turkce) !== aramaIcinSadelestir(yemek.strMeal)
    ? ogeOlustur('p', { sinif: 'api-detay__ingilizce', lang: 'en', metin: yemek.strMeal })
    : null;

  const ikiDilli = (turkceMetin, ingilizceMetin) =>
    (turkceMetin && turkceMetin !== ingilizceMetin ? `${turkceMetin} · ${ingilizceMetin}` : ingilizceMetin);
  const rozetler = ogeOlustur('p', { sinif: 'dugme-grubu' },
    yemek.strCategory ? ogeOlustur('span', { sinif: 'rozet', metin: ikiDilli(kategoriAdi(yemek.strCategory), yemek.strCategory) }) : null,
    yemek.strArea ? ogeOlustur('span', { sinif: 'rozet rozet--yesil', metin: ikiDilli(mutfakAdi(yemek.strArea), yemek.strArea) }) : null);

  const dilSecimi = ogeOlustur('div', { sinif: 'dil-secimi', role: 'group', 'aria-label': 'Tarifin dili' },
    ogeOlustur('button', { type: 'button', veri: { dil: 'tr' }, 'aria-pressed': 'false', lang: 'tr', metin: 'Türkçe' }),
    ogeOlustur('button', { type: 'button', veri: { dil: 'en' }, 'aria-pressed': 'false', lang: 'en', metin: 'English' }));

  const baglantilar = ogeOlustur('p', { sinif: 'dugme-grubu' });
  const video = guvenliBaglanti(yemek.strYoutube);
  const kaynak = guvenliBaglanti(yemek.strSource);
  if (video) baglantilar.append(ogeOlustur('a', { sinif: 'dugme dugme--kucuk', href: video, target: '_blank', rel: 'noopener noreferrer', metin: '▶ Videosunu izle' }));
  if (kaynak) baglantilar.append(ogeOlustur('a', { sinif: 'dugme dugme--sade dugme--kucuk', href: kaynak, target: '_blank', rel: 'noopener noreferrer', metin: 'Orijinal kaynak' }));

  // replaceChildren(null) ekrana "null" yazdığı için boş öğeler ayıklanır
  document.getElementById('api-detay-icerik').replaceChildren(...[
    gorsel,
    altBaslik,
    rozetler,
    dilSecimi,
    ogeOlustur('div', { sinif: 'api-detay__dil', id: 'api-detay-dil' }),
    baglantilar
  ].filter(Boolean));
  dilIceriginiCiz();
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
    aramaYap(aranan);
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

  // Türkçe / English sekmesi (olay delegasyonu; içerik her tarifte yeniden çizilir)
  document.getElementById('api-detay-icerik').addEventListener('click', (olay) => {
    if (olay.target.closest('[data-cevir]')) {
      talimatCevirisiniBaslat();
      return;
    }
    const dugme = olay.target.closest('[data-dil]');
    if (!dugme || dugme.dataset.dil === detayDili) return;
    detayDili = dugme.dataset.dil;
    depoyaYaz(DEPO.KESFET_DILI, detayDili);
    dilIceriginiCiz();
  });

  const pencere = document.getElementById('api-detay');
  document.getElementById('api-detay-kapat').addEventListener('click', () => pencere.close());
  // Pencere kapanınca süren çeviri istekleri iptal edilir (kota boşa harcanmasın)
  pencere.addEventListener('close', () => {
    if (ceviriDenetleyicisi) ceviriDenetleyicisi.abort();
  });
  // Pencerenin dışındaki karanlık alana tıklanınca kapanır
  pencere.addEventListener('click', (olay) => {
    if (olay.target === pencere) pencere.close();
  });
}
