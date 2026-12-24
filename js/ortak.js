/* =========================================================
   ortak.js – Bütün sayfaların kullandığı yardımcı fonksiyonlar
   ---------------------------------------------------------
   - localStorage okuma/yazma
   - DOM öğesi oluşturma (createElement + textContent)
   - Tarif verisini fetch + async/await ile çekme
   - Yükleniyor / hata / boş sonuç durumları
   - Bildirim (toast), tema düğmesi ve mobil menü
   Güvenlik kuralı: Bu projede innerHTML hiç kullanılmaz.
   Ekrana yazılan her metin textContent ile yazılır.
   ========================================================= */
'use strict';

/* ---------- Sabitler ---------- */

// localStorage anahtarları tek yerde toplanır; yazım hatası riskini azaltır
const DEPO = {
  TEMA: 'mc-tema',
  FAVORILER: 'mc-favoriler',
  YAPILANLAR: 'mc-yapilanlar',
  SON_BAKILANLAR: 'mc-son-bakilanlar',
  NOTLAR: 'mc-notlar',
  PUANLAR: 'mc-puanlar',
  BASARIMLAR: 'mc-basarimlar',
  MALZEME_TIKLERI: 'mc-malzeme-tikleri',
  MENU: 'mc-haftalik-menu',
  KISI_SAYISI: 'mc-kisi-sayisi',
  ALISVERIS_TIKLERI: 'mc-alisveris-tikleri',
  FORM_TASLAGI: 'mc-iletisim-taslagi',
  GONDERILENLER: 'mc-gonderilenler',
  KESFET_DILI: 'mc-kesfet-dili',
  KESFET_CEVIRILERI: 'mc-kesfet-cevirileri',
  SESLI_OKUMA: 'mc-sesli-okuma',
  KENDI_TARIFLER: 'mc-kendi-tarifler',
  YARISMA_REKORU: 'mc-yarisma-rekoru',
  IL_ZIYARETLERI: 'mc-il-ziyaretleri'
};

const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const OGUNLER = ['Kahvaltı', 'Öğle', 'Akşam'];

const KATEGORI_SIMGELERI = {
  'Çorba': '🍲',
  'Kahvaltı': '🍳',
  'Pilav & Makarna': '🍝',
  'Ana Yemek': '🍗',
  'Salata & Meze': '🥗',
  'Garnitür': '🥔',
  'Tatlı': '🍰'
};

// Zorluk seviyeleri: çok kolay (doğra, karıştır), kolay (temel teknikler), orta (bozulması kolay bir teknik:
// pilav, terbiye, mayalı hamur, kızartma), zor (birkaç hazırlık bir arada, el becerisi ister)
const ZORLUK_ADLARI = { 1: 'Çok kolay', 2: 'Kolay', 3: 'Orta', 4: 'Zor' };

// Kullanıcının eklediği fotoğrafsız tariflerde kullanılan kategori kapaklarının dosya adları
const KATEGORI_KISALTMALARI = {
  'Çorba': 'corba',
  'Kahvaltı': 'kahvalti',
  'Pilav & Makarna': 'pilav-makarna',
  'Ana Yemek': 'ana-yemek',
  'Salata & Meze': 'salata-meze',
  'Garnitür': 'garnitur',
  'Tatlı': 'tatli'
};

/* ---------- localStorage yardımcıları ---------- */

/** Kayıtlı değeri okur; kayıt yoksa ya da bozuksa varsayılanı döndürür. */
function depodanOku(anahtar, varsayilan) {
  try {
    const ham = localStorage.getItem(anahtar);
    return ham === null ? varsayilan : JSON.parse(ham);
  } catch (hata) {
    return varsayilan;
  }
}

/** Değeri JSON olarak kaydeder. Gizli sekme gibi durumlarda hata yakalanır. */
function depoyaYaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
    return true;
  } catch (hata) {
    console.warn('Kaydedilemedi:', hata);
    return false;
  }
}

/** Bir kimlik listesinde (favoriler, yapılanlar) öğe var mı? */
function listedeVarMi(anahtar, id) {
  return depodanOku(anahtar, []).includes(id);
}

/** Kimliği listeye ekler ya da listeden çıkarır. Yeni durumu döndürür. */
function listedeDegistir(anahtar, id) {
  const liste = depodanOku(anahtar, []);
  const konum = liste.indexOf(id);
  if (konum === -1) {
    liste.push(id);
  } else {
    liste.splice(konum, 1);
  }
  depoyaYaz(anahtar, liste);
  return konum === -1;
}

const favoriMi = (id) => listedeVarMi(DEPO.FAVORILER, id);
const yapildiMi = (id) => listedeVarMi(DEPO.YAPILANLAR, id);

function sonBakilanlaraEkle(id) {
  const liste = depodanOku(DEPO.SON_BAKILANLAR, []).filter((x) => x !== id);
  liste.unshift(id);
  depoyaYaz(DEPO.SON_BAKILANLAR, liste.slice(0, 6));
}

/** Yemek haritasında gezilen illerin plaka kodları. Bozuk kayıtlar ve olmayan plakalar atılır. */
function gezilenIller() {
  const liste = depodanOku(DEPO.IL_ZIYARETLERI, []);
  if (!Array.isArray(liste)) return [];
  return [...new Set(liste)].filter((kod) => typeof kod === 'string' && /^(0[1-9]|[1-7]\d|8[01])$/.test(kod));
}

function menuyuOku() {
  return depodanOku(DEPO.MENU, {});
}

function menuyeEkle(gun, ogun, tarifId) {
  const menu = menuyuOku();
  menu[gun] = menu[gun] || {};
  menu[gun][ogun] = tarifId;
  depoyaYaz(DEPO.MENU, menu);
}

/* ---------- DOM yardımcıları ---------- */

/**
 * document.createElement için kısa yol.
 * ozellikler: { sinif, metin, veri: {...}, diğer HTML nitelikleri }
 * Metin her zaman textContent ile atanır; HTML olarak yorumlanmaz.
 */
function ogeOlustur(etiket, ozellikler = {}, ...cocuklar) {
  const oge = document.createElement(etiket);
  for (const [ad, deger] of Object.entries(ozellikler)) {
    if (deger === null || deger === undefined || deger === false) continue;
    if (ad === 'sinif') {
      oge.className = deger;
    } else if (ad === 'metin') {
      oge.textContent = deger;
    } else if (ad === 'veri') {
      Object.assign(oge.dataset, deger);
    } else if (deger === true) {
      oge.setAttribute(ad, '');
    } else {
      oge.setAttribute(ad, deger);
    }
  }
  for (const cocuk of cocuklar.flat()) {
    if (cocuk === null || cocuk === undefined || cocuk === false) continue;
    oge.append(cocuk instanceof Node ? cocuk : document.createTextNode(String(cocuk)));
  }
  return oge;
}

/** Kullanıcının tarife verdiği yıldız (1-5); puan verilmemişse 0 */
function tarifPuani(id) {
  return depodanOku(DEPO.PUANLAR, {})[id] || 0;
}

/** "Türk mutfağı", "İtalyan mutfağı" gibi okunur mutfak adı */
function tarifMutfakAdi(tarif) {
  return `${tarif.mutfak || 'Türk'} mutfağı`;
}

/** Fotoğrafı olmayan tariflerde kapak görseli kullanılır; alt metin buna göre yazılır. */
function gorselAltMetni(tarif) {
  return tarif.gorsel.kapak ? `${tarif.ad} kapak görseli` : `${tarif.ad} fotoğrafı`;
}

/** Görsel yüklenemezse yer tutucu görsel gösterilir. */
function gorselHatasiniYakala(gorsel) {
  gorsel.addEventListener('error', () => {
    gorsel.src = 'img/yer-tutucu.svg';
  }, { once: true });
}

/** Arka arkaya gelen olaylarda fonksiyonu son olaydan belli bir süre sonra çalıştırır. */
function geciktir(fonksiyon, beklemeMs = 250) {
  let zamanlayici;
  return (...argumanlar) => {
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(() => fonksiyon(...argumanlar), beklemeMs);
  };
}

/** Türkçe karakterleri sadeleştirir: "Çorba" ve "corba" aramada eşleşsin diye. */
function aramaIcinSadelestir(metin) {
  return String(metin)
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

/* ---------- Biçimlendirme ---------- */

/** 1.5 → "1½", 0.25 → "¼", 312.5 → "315" */
function miktarYaz(sayi) {
  if (sayi === null || sayi === undefined) return '';
  if (sayi >= 20) return String(Math.round(sayi / 5) * 5);
  if (sayi >= 10) return String(Math.round(sayi));
  const kesirler = [[0, ''], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
  const tam = Math.floor(sayi);
  const kalan = sayi - tam;
  const [deger, simge] = kesirler.reduce((enYakin, aday) =>
    Math.abs(aday[0] - kalan) < Math.abs(enYakin[0] - kalan) ? aday : enYakin);
  const tamKisim = deger === 1 ? tam + 1 : tam;
  if (tamKisim === 0) return simge || '¼';
  return `${tamKisim}${simge}`;
}

function toplamSure(tarif) {
  return tarif.hazirlik + tarif.pisirme;
}

/** 95 → "1 sa 35 dk" */
function sureYaz(dakika) {
  if (dakika < 60) return `${dakika} dk`;
  const saat = Math.floor(dakika / 60);
  const kalan = dakika % 60;
  return kalan ? `${saat} sa ${kalan} dk` : `${saat} sa`;
}

/* ---------- Veri: fetch + async/await ---------- */

let tarifOnbellegi = null;

/** data/tarifler.json dosyasını bir kez çeker, sonraki çağrılarda önbellekten verir. */
async function tarifleriGetir() {
  if (tarifOnbellegi) return tarifOnbellegi;
  const yanit = await fetch('data/tarifler.json');
  if (!yanit.ok) {
    throw new Error(`Veri dosyası okunamadı (HTTP ${yanit.status}).`);
  }
  tarifOnbellegi = await yanit.json();
  // Kullanıcının eklediği tarifler listenin sonuna katılır; böylece arama, filtreler, tarif sayfası,
  // haftalık menü ve alışveriş listesi onlarla da hiçbir değişiklik gerekmeden çalışır.
  tarifOnbellegi.tarifler = tarifOnbellegi.tarifler.concat(kendiTarifleriniOku());
  return tarifOnbellegi;
}

/* ---------- Kullanıcının eklediği tarifler ---------- */

/** Fotoğrafsız tarifin kategorisine göre kapak görseli */
function kendiKapagi(kategori) {
  const yol = `img/tarifler/kendi-${KATEGORI_KISALTMALARI[kategori]}.svg`;
  return { kucuk: yol, buyuk: yol, kaynak: 'Mutfak Çırağı', orijinalAd: null, kapak: true };
}

/** localStorage'daki tarifleri okur. Bozuk ya da elle değiştirilmiş kayıtlar sayfayı çökertmesin diye
 *  her tarif denetlenir; görsel yalnızca formda üretilen JPEG verisi olabilir, değilse kapak kullanılır. */
function kendiTarifleriniOku() {
  const liste = depodanOku(DEPO.KENDI_TARIFLER, []);
  if (!Array.isArray(liste)) return [];
  return liste
    .filter((t) => t && typeof t.id === 'string' && t.id.startsWith('kendi-') && typeof t.ad === 'string'
      && KATEGORI_SIMGELERI[t.kategori] && Array.isArray(t.malzemeler) && Array.isArray(t.adimlar) && t.adimlar.length > 0)
    .map((t) => {
      const foto = t.gorsel && typeof t.gorsel.buyuk === 'string' && t.gorsel.buyuk.startsWith('data:image/jpeg;base64,');
      return {
        ...t,
        kendi: true,
        ozet: t.ozet || '',
        ogren: t.ogren || '',
        ipuclari: Array.isArray(t.ipuclari) ? t.ipuclari : [],
        hatalar: Array.isArray(t.hatalar) ? t.hatalar : [],
        ekipman: Array.isArray(t.ekipman) ? t.ekipman : [],
        ana: Array.isArray(t.ana) ? t.ana : [],
        zorluk: ZORLUK_ADLARI[t.zorluk] ? t.zorluk : 1,
        gorsel: foto ? { kucuk: t.gorsel.buyuk, buyuk: t.gorsel.buyuk, kaynak: 'Senin fotoğrafın', orijinalAd: null } : kendiKapagi(t.kategori)
      };
    });
}

/** Hataya göre kullanıcıya anlaşılır bir mesaj üretir. */
function hataMesajiUret(hata) {
  if (location.protocol === 'file:') {
    return 'Site dosyadan (file://) açıldığı için veri okunamadı. Siteyi VS Code Live Server ile ya da yayındaki adresinden aç.';
  }
  if (!navigator.onLine) {
    return 'İnternet bağlantın yok gibi görünüyor. Bağlantını kontrol edip tekrar dene.';
  }
  if (hata instanceof TypeError) {
    // fetch, sunucuya hiç ulaşamazsa TypeError fırlatır
    return 'Sunucuya ulaşılamadı. Bağlantını kontrol edip tekrar dene.';
  }
  if (hata instanceof SyntaxError) {
    return 'Gelen veri okunamadı (JSON biçimi bozuk).';
  }
  return hata && hata.message ? hata.message : 'Bilinmeyen bir hata oluştu.';
}

/* ---------- Durum kutuları ---------- */

/**
 * Bir kabın içine yükleniyor / hata / boş durum kutusu yerleştirir.
 * tur: 'yukleniyor' | 'hata' | 'bos'
 */
function durumGoster(kap, tur, mesaj, tekrarDene = null, ekOge = null) {
  const kutu = ogeOlustur('div', {
    sinif: `durum durum--${tur}`,
    role: tur === 'hata' ? 'alert' : 'status'
  });
  if (tur === 'bos') kutu.append(ogeOlustur('span', { sinif: 'durum__simge', 'aria-hidden': 'true', metin: '🍽️' }));
  if (tur === 'hata') kutu.append(ogeOlustur('strong', { metin: 'Bir sorun oluştu' }));
  kutu.append(ogeOlustur('p', { metin: mesaj }));
  if (tekrarDene) {
    const dugme = ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--kucuk', metin: 'Tekrar dene' });
    dugme.addEventListener('click', tekrarDene);
    kutu.append(dugme);
  }
  if (ekOge) kutu.append(ekOge);
  // Liste içinde <li> rolü değiştirilemez; durum kutusu bir <li>'nin içine konur
  const listeMi = kap.tagName === 'UL' || kap.tagName === 'OL';
  kap.replaceChildren(listeMi ? ogeOlustur('li', { sinif: 'durum-satiri' }, kutu) : kutu);
}

/** Ekranın altında birkaç saniye görünen bildirim. */
function bildirimGoster(mesaj, tur = 'bilgi') {
  let alan = document.querySelector('.bildirimler');
  if (!alan) {
    alan = ogeOlustur('div', { sinif: 'bildirimler', 'aria-live': 'polite' });
    document.body.append(alan);
  }
  const bildirim = ogeOlustur('div', { sinif: `bildirim bildirim--${tur}`, metin: mesaj });
  alan.append(bildirim);
  setTimeout(() => {
    bildirim.classList.add('kapaniyor');
    bildirim.addEventListener('animationend', () => bildirim.remove(), { once: true });
  }, 3200);
}

/* ---------- Tarif kartı ---------- */

/** Bir tarif için <li><article class="tarif-karti">…</article></li> oluşturur. */
function tarifKartiOlustur(tarif, eslesme = null) {
  const gorsel = ogeOlustur('img', {
    src: tarif.gorsel.kucuk,
    alt: gorselAltMetni(tarif),
    width: 400,
    height: 400,
    loading: 'lazy',
    decoding: 'async'
  });
  gorselHatasiniYakala(gorsel);

  // Kullanıcı tarife puan verdiyse ya da not aldıysa kartta da görünür
  const puan = tarifPuani(tarif.id);
  const notuVar = Boolean(depodanOku(DEPO.NOTLAR, {})[tarif.id]);
  const bilgiler = ogeOlustur('ul', { sinif: 'tarif-karti__bilgi' },
    ogeOlustur('li', { metin: `⏱ ${sureYaz(toplamSure(tarif))}` }),
    ogeOlustur('li', { metin: `📊 ${ZORLUK_ADLARI[tarif.zorluk]}` }),
    ogeOlustur('li', { metin: `👥 ${tarif.porsiyon} kişilik` }),
    puan ? ogeOlustur('li', { sinif: 'tarif-karti__puan', title: `Puanın: ${puan} yıldız`, metin: `★ ${puan}/5` }) : null,
    notuVar ? ogeOlustur('li', { title: 'Bu tarife not almışsın', metin: '📝 Notun var' }) : null
  );

  let eslesmeOgesi = null;
  if (eslesme) {
    eslesmeOgesi = ogeOlustur('p', { sinif: 'tarif-karti__eslesme', metin: `${eslesme.olan}/${eslesme.toplam} ana malzeme sende ` });
    if (eslesme.eksikler.length) {
      eslesmeOgesi.append(ogeOlustur('span', { metin: `· Eksik: ${eslesme.eksikler.join(', ')}` }));
    }
  }

  // Dünya mutfağından tariflerde ülke rozeti de gösterilir
  const rozetler = ogeOlustur('div', { sinif: 'tarif-karti__rozetler' },
    ogeOlustur('span', { sinif: 'rozet', metin: `${KATEGORI_SIMGELERI[tarif.kategori] || ''} ${tarif.kategori}` }),
    tarif.mutfak && tarif.mutfak !== 'Türk' ? ogeOlustur('span', { sinif: 'rozet rozet--sari', metin: `🌍 ${tarif.mutfak}` }) : null,
    tarif.kendi ? ogeOlustur('span', { sinif: 'rozet rozet--yesil', metin: '📝 Senin tarifin' }) : null);

  const icerik = ogeOlustur('div', { sinif: 'tarif-karti__icerik' },
    rozetler,
    ogeOlustur('h3', { metin: tarif.ad }),
    ogeOlustur('p', { sinif: 'tarif-karti__ozet', metin: tarif.ozet }),
    eslesmeOgesi,
    bilgiler
  );

  const baglanti = ogeOlustur('a', {
    sinif: 'tarif-karti__baglanti',
    href: `tarif.html?id=${encodeURIComponent(tarif.id)}`
  }, ogeOlustur('div', { sinif: 'tarif-karti__gorsel' }, gorsel), icerik);

  const favori = favoriMi(tarif.id);
  const favoriDugmesi = ogeOlustur('button', {
    type: 'button',
    sinif: 'ikon-dugme favori-dugme',
    'aria-pressed': String(favori),
    'aria-label': favori ? `${tarif.ad}: favorilerden çıkar` : `${tarif.ad}: favorilere ekle`,
    veri: { favori: tarif.id, ad: tarif.ad },
    metin: favori ? '♥' : '♡'
  });

  const kart = ogeOlustur('article', { sinif: 'tarif-karti' }, baglanti, favoriDugmesi);
  if (yapildiMi(tarif.id)) {
    kart.append(ogeOlustur('span', { sinif: 'rozet yapildi-rozeti', metin: '✓ Yaptın' }));
  }
  return ogeOlustur('li', {}, kart);
}

/**
 * Kart listelerindeki favori düğmelerini tek bir dinleyiciyle yönetir
 * (olay delegasyonu). Her karta ayrı dinleyici eklemek gerekmez.
 */
function favoriDugmeleriniDinle(kap, degisince = null) {
  kap.addEventListener('click', (olay) => {
    const dugme = olay.target.closest('[data-favori]');
    if (!dugme) return;
    const id = dugme.dataset.favori;
    const eklendi = listedeDegistir(DEPO.FAVORILER, id);
    dugme.setAttribute('aria-pressed', String(eklendi));
    dugme.setAttribute('aria-label', `${dugme.dataset.ad}: ${eklendi ? 'favorilerden çıkar' : 'favorilere ekle'}`);
    dugme.textContent = eklendi ? '♥' : '♡';
    bildirimGoster(eklendi ? `${dugme.dataset.ad} favorilerine eklendi ♥` : `${dugme.dataset.ad} favorilerinden çıkarıldı`);
    if (degisince) degisince(id, eklendi);
  });
}

/* ---------- İlerleme seviyesi ---------- */

function seviyeBilgisi(yapilanSayisi) {
  const seviyeler = [
    { esik: 0, ad: 'Çırak adayı' },
    { esik: 1, ad: 'Mutfak çırağı' },
    { esik: 5, ad: 'Kalfa adayı' },
    { esik: 10, ad: 'Mutfak kalfası' },
    { esik: 25, ad: 'Kıdemli kalfa' },
    { esik: 50, ad: 'Usta yolunda' },
    { esik: 100, ad: 'Mutfak ustası' },
    { esik: 130, ad: 'Dünya şefi' }
  ];
  let simdiki = seviyeler[0];
  let sonraki = null;
  for (const seviye of seviyeler) {
    if (yapilanSayisi >= seviye.esik) {
      simdiki = seviye;
    } else {
      sonraki = seviye;
      break;
    }
  }
  return { ad: simdiki.ad, sonraki };
}

/* ---------- Başarım rozetleri ---------- */

// Her rozetin bir hedefi ve ilerlemeyi ölçen bir fonksiyonu var; ölçüm localStorage'daki verilerden yapılır
const BASARIMLAR = [
  { id: 'ilk-adim', simge: '🥄', ad: 'İlk adım', aciklama: 'İlk tarifini yap', hedef: 1, olc: (v) => v.yapilanlar.length },
  { id: 'corbaci', simge: '🍲', ad: 'Çorbacı', aciklama: '3 çorba yap', hedef: 3, olc: (v) => v.kategoridenYapilan('Çorba') },
  { id: 'kahvalti-sever', simge: '🍳', ad: 'Kahvaltı sever', aciklama: '3 kahvaltılık yap', hedef: 3, olc: (v) => v.kategoridenYapilan('Kahvaltı') },
  { id: 'pilav-ustasi', simge: '🍚', ad: 'Pilav ustası', aciklama: '3 pilav ya da makarna yap', hedef: 3, olc: (v) => v.kategoridenYapilan('Pilav & Makarna') },
  { id: 'meze-sofrasi', simge: '🥗', ad: 'Meze sofrası', aciklama: '3 salata ya da meze yap', hedef: 3, olc: (v) => v.kategoridenYapilan('Salata & Meze') },
  { id: 'tatli-disi', simge: '🍰', ad: 'Tatlı dişi', aciklama: '3 tatlı yap', hedef: 3, olc: (v) => v.kategoridenYapilan('Tatlı') },
  { id: 'her-telden', simge: '🧺', ad: 'Her telden', aciklama: '7 kategorinin her birinden bir tarif yap', hedef: 7, olc: (v) => new Set(v.yapilanlar.map((t) => t.kategori)).size },
  { id: 'ev-yemekleri', simge: '🫖', ad: 'Ev yemekleri', aciklama: '10 Türk yemeği yap', hedef: 10, olc: (v) => v.yapilanlar.filter((t) => t.mutfak === 'Türk').length },
  { id: 'dunya-turu', simge: '🌍', ad: 'Dünya turu', aciklama: 'Dünya mutfağından 5 farklı ülkenin yemeğini yap', hedef: 5, olc: (v) => new Set(v.yapilanlar.filter((t) => t.mutfak !== 'Türk').map((t) => t.mutfak)).size },
  { id: 'elestirmen', simge: '⭐', ad: 'Eleştirmen', aciklama: '5 tarife puan ver', hedef: 5, olc: (v) => v.puanSayisi },
  { id: 'not-defteri', simge: '📝', ad: 'Not defteri', aciklama: '3 tarife not al', hedef: 3, olc: (v) => v.notSayisi },
  { id: 'planli-sef', simge: '📅', ad: 'Planlı şef', aciklama: 'Haftalık menüde 7 öğün planla', hedef: 7, olc: (v) => v.menudekiOgunSayisi },
  { id: 'turkiye-gezgini', simge: '🧭', ad: 'Türkiye gezgini', aciklama: 'Yemek haritasında 81 ili gez', hedef: 81, olc: (v) => v.gezilenIlSayisi }
];

/** Bütün rozetlerin güncel durumu: { ...rozet, mevcut, kazanildi } */
function basarimDurumu(tarifler) {
  const harita = new Map(tarifler.map((t) => [t.id, t]));
  const yapilanlar = depodanOku(DEPO.YAPILANLAR, []).map((id) => harita.get(id)).filter(Boolean);
  const veri = {
    yapilanlar,
    kategoridenYapilan: (kategori) => yapilanlar.filter((t) => t.kategori === kategori).length,
    puanSayisi: Object.keys(depodanOku(DEPO.PUANLAR, {})).length,
    notSayisi: Object.keys(depodanOku(DEPO.NOTLAR, {})).length,
    menudekiOgunSayisi: Object.values(menuyuOku())
      .reduce((toplam, gun) => toplam + Object.values(gun || {}).filter(Boolean).length, 0),
    gezilenIlSayisi: gezilenIller().length
  };
  return BASARIMLAR.map((rozet) => {
    const mevcut = Math.min(rozet.olc(veri), rozet.hedef);
    return { ...rozet, mevcut, kazanildi: mevcut >= rozet.hedef };
  });
}

/**
 * Yeni kazanılan rozetleri bulur, kaydeder ve bildirir.
 * sessiz = true ise yalnızca kaydeder (sayfa ilk açıldığında eski rozetler için bildirim yağmuru olmasın diye).
 */
function yeniBasarimlariBildir(tarifler, sessiz = false) {
  const bilinenler = new Set(depodanOku(DEPO.BASARIMLAR, []));
  const yeniler = basarimDurumu(tarifler).filter((r) => r.kazanildi && !bilinenler.has(r.id));
  if (!yeniler.length) return;
  depoyaYaz(DEPO.BASARIMLAR, [...bilinenler, ...yeniler.map((r) => r.id)]);
  if (!sessiz) {
    yeniler.forEach((rozet) => bildirimGoster(`🏅 Yeni rozet: ${rozet.simge} ${rozet.ad}! Bütün rozetlerin ana sayfada.`, 'basari'));
  }
}

/* ---------- Tema ve mobil menü (her sayfada) ---------- */

function temaDugmesiniHazirla() {
  const dugme = document.querySelector('.tema-dugme');
  if (!dugme) return;

  const gorunumuGuncelle = () => {
    const koyuMu = document.documentElement.classList.contains('koyu');
    dugme.textContent = koyuMu ? '☀️' : '🌙';
    dugme.setAttribute('aria-label', koyuMu ? 'Açık temaya geç' : 'Karanlık temaya geç');
    dugme.setAttribute('aria-pressed', String(koyuMu));
  };

  gorunumuGuncelle();
  dugme.addEventListener('click', () => {
    // classList.toggle sınıf eklendiyse true, kaldırıldıysa false döndürür
    const koyuMu = document.documentElement.classList.toggle('koyu');
    depoyaYaz(DEPO.TEMA, koyuMu ? 'koyu' : 'acik');
    gorunumuGuncelle();
  });
}

function mobilMenuyuHazirla() {
  const dugme = document.querySelector('.menu-dugme');
  const menu = document.getElementById('ana-menu');
  if (!dugme || !menu) return;

  const menuyuAyarla = (acik) => {
    menu.classList.toggle('acik', acik);
    dugme.setAttribute('aria-expanded', String(acik));
    dugme.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
  };

  dugme.addEventListener('click', () => {
    menuyuAyarla(!menu.classList.contains('acik'));
  });

  // Esc tuşu menüyü kapatır ve odağı düğmeye geri verir
  document.addEventListener('keydown', (olay) => {
    if (olay.key === 'Escape' && menu.classList.contains('acik')) {
      menuyuAyarla(false);
      dugme.focus();
    }
  });

  // Menünün dışına tıklanınca menü kapanır
  document.addEventListener('click', (olay) => {
    if (!menu.contains(olay.target) && !dugme.contains(olay.target)) {
      menuyuAyarla(false);
    }
  });

  // Ekran masaüstü genişliğine geçince açık kalan mobil menüyü sıfırla
  window.matchMedia('(min-width: 1024px)').addEventListener('change', () => menuyuAyarla(false));
}

/* ---------- Telefona yüklenebilir site (PWA) ---------- */

// Sitenin kök adresi: ortak.js'in bulunduğu js/ klasörünün bir üstü. 404 sayfası alt klasörlerde de
// açıldığı için service worker'ın adresi sayfanın adresine göre değil, buna göre çözülür.
const SITE_KOKU = document.currentScript ? new URL('../', document.currentScript.src).href : './';
let yuklemeIstegi = null; // tarayıcının "uygulamayı yükle" penceresi; düğmeye basılınca açılır

/** sw.js'i kaydeder. Sayfa tamamen yüklendikten sonra yapılır, ilk açılışı yavaşlatmaz. */
function servisCalisaniniKaydet() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('sw.js', SITE_KOKU).href)
      .catch((hata) => console.info('Service worker kaydedilemedi:', hata.message));
  });
}

/** Chrome, Edge ve Android, site yüklenebilir olduğunda "beforeinstallprompt" olayını gönderir.
 *  Olay saklanır ve alt bilgideki "Uygulama olarak yükle" düğmesi görünür hale gelir. */
function yuklemeDugmesiniHazirla() {
  const dugme = document.getElementById('uygulamayi-yukle');
  if (!dugme) return;
  window.addEventListener('beforeinstallprompt', (olay) => {
    olay.preventDefault(); // tarayıcının kendi küçük çubuğu yerine sitenin düğmesi kullanılır
    yuklemeIstegi = olay;
    dugme.classList.remove('gizli');
  });
  dugme.addEventListener('click', async () => {
    if (!yuklemeIstegi) return;
    yuklemeIstegi.prompt();
    await yuklemeIstegi.userChoice;
    yuklemeIstegi = null;
    dugme.classList.add('gizli');
  });
  window.addEventListener('appinstalled', () => {
    dugme.classList.add('gizli');
    bildirimGoster('Mutfak Çırağı uygulama olarak yüklendi 🎉', 'basari');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  temaDugmesiniHazirla();
  mobilMenuyuHazirla();
  yuklemeDugmesiniHazirla();
  servisCalisaniniKaydet();
});
