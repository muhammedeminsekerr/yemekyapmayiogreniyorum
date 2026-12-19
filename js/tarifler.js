/* =========================================================
   tarifler.js – Tarif listesi: arama, mutfak/kategori/zorluk/süre
   filtreleri, sıralama ve "Elimde ne var?" malzeme eşleştirme
   ========================================================= */
'use strict';

const SURE_SINIRI_YOK = 90;
const ILK_GOSTERILEN_MALZEME = 20; // "Elimde ne var?" panelinde ilk açılışta görünen çip sayısı

// Filtrelerin anlık durumu tek bir nesnede tutulur
const filtre = {
  arama: '',
  mutfak: 'hepsi',      // 'hepsi' | 'turk' | 'dunya'
  kategori: 'Tümü',
  zorluk: 'hepsi',
  maxSure: SURE_SINIRI_YOK,
  siralama: 'onerilen',
  favori: false,
  vejetaryen: false,
  denenmemis: false,
  kendi: false,              // yalnızca kullanıcının eklediği tarifler
  elimdekiler: new Set()
};

let tumTarifler = [];
let olaylarBaglandi = false;
let tumMalzemelerAcik = false;

document.addEventListener('DOMContentLoaded', tarifleriBaslat);

async function tarifleriBaslat() {
  const liste = document.getElementById('tarif-listesi');
  durumGoster(liste, 'yukleniyor', 'Tarifler yükleniyor…');
  try {
    const veri = await tarifleriGetir();
    tumTarifler = veri.tarifler;
    adrestenFiltreOku();
    mutfakCipleriniGuncelle();
    kategoriCipleriniCiz(veri.kategoriler);
    malzemeCipleriniCiz();
    formuFiltreyeGoreDoldur();
    if (!olaylarBaglandi) {
      olaylariBagla();
      olaylarBaglandi = true;
    }
    listeyiGuncelle();
  } catch (hata) {
    document.getElementById('sonuc-sayisi').textContent = '';
    durumGoster(liste, 'hata', hataMesajiUret(hata), tarifleriBaslat);
  }
}

/** tarifler.html?kategori=Çorba&q=yumurta gibi adreslerden başlangıç filtresi okunur */
function adrestenFiltreOku() {
  const parametreler = new URLSearchParams(location.search);
  if (parametreler.has('q')) filtre.arama = parametreler.get('q').slice(0, 50);
  if (parametreler.has('kategori')) filtre.kategori = parametreler.get('kategori');
  if (['turk', 'dunya'].includes(parametreler.get('mutfak'))) filtre.mutfak = parametreler.get('mutfak');
  if (['1', '2', '3', '4'].includes(parametreler.get('zorluk'))) filtre.zorluk = parametreler.get('zorluk');
  if (parametreler.get('favori') === '1') filtre.favori = true;
  if (parametreler.get('kendi') === '1') filtre.kendi = true;
}

/** Filtre durumu adres çubuğuna yazılır; sayfa yenilenince ya da paylaşılınca korunur */
function adresiGuncelle() {
  const parametreler = new URLSearchParams();
  if (filtre.arama) parametreler.set('q', filtre.arama);
  if (filtre.mutfak !== 'hepsi') parametreler.set('mutfak', filtre.mutfak);
  if (filtre.kategori !== 'Tümü') parametreler.set('kategori', filtre.kategori);
  if (filtre.zorluk !== 'hepsi') parametreler.set('zorluk', filtre.zorluk);
  if (filtre.favori) parametreler.set('favori', '1');
  if (filtre.kendi) parametreler.set('kendi', '1');
  const sorgu = parametreler.toString();
  history.replaceState(null, '', sorgu ? `?${sorgu}` : location.pathname);
}

const turkMu = (tarif) => tarif.mutfak === 'Türk';

/** Mutfak düğmelerine tarif sayılarını yazar ve seçili olanı işaretler */
function mutfakCipleriniGuncelle() {
  const turkSayisi = tumTarifler.filter(turkMu).length;
  const sayilar = { hepsi: tumTarifler.length, turk: turkSayisi, dunya: tumTarifler.length - turkSayisi };
  const adlar = { hepsi: 'Hepsi', turk: 'Türk mutfağı', dunya: 'Dünya mutfağı' };
  document.querySelectorAll('#mutfak-cipleri [data-mutfak]').forEach((cip) => {
    const anahtar = cip.dataset.mutfak;
    cip.textContent = `${adlar[anahtar]} (${sayilar[anahtar]})`;
    cip.setAttribute('aria-pressed', String(anahtar === filtre.mutfak));
  });
}

function kategoriCipleriniCiz(kategoriler) {
  const kap = document.getElementById('kategori-cipleri');
  if (!['Tümü', ...kategoriler].includes(filtre.kategori)) filtre.kategori = 'Tümü';
  const cipler = ['Tümü', ...kategoriler].map((kategori) =>
    ogeOlustur('button', {
      type: 'button',
      sinif: 'cip',
      'aria-pressed': String(kategori === filtre.kategori),
      veri: { kategori },
      metin: kategori === 'Tümü' ? 'Tümü' : `${KATEGORI_SIMGELERI[kategori]} ${kategori}`
    }));
  kap.replaceChildren(...cipler);
}

/**
 * Tariflerdeki "ana" malzemeleri kullanım sıklığına göre sıralayıp çip olarak gösterir.
 * Çok sayıda malzeme olduğu için önce en sık kullanılan 20 tanesi görünür;
 * seçilmiş malzemeler her zaman görünür kalır, gerisi "+N malzeme daha" ile açılır.
 */
function malzemeCipleriniCiz() {
  const sayac = new Map();
  for (const tarif of tumTarifler) {
    for (const malzeme of tarif.ana) sayac.set(malzeme, (sayac.get(malzeme) || 0) + 1);
  }
  const siraliMalzemeler = [...sayac.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'tr'))
    .map(([malzeme]) => malzeme);

  const gorunenler = tumMalzemelerAcik
    ? siraliMalzemeler
    : siraliMalzemeler.filter((m, sira) => sira < ILK_GOSTERILEN_MALZEME || filtre.elimdekiler.has(m));

  const cipler = gorunenler.map((malzeme) =>
    ogeOlustur('button', {
      type: 'button',
      sinif: 'cip',
      'aria-pressed': String(filtre.elimdekiler.has(malzeme)),
      veri: { malzeme },
      metin: malzeme
    }));

  if (siraliMalzemeler.length > ILK_GOSTERILEN_MALZEME) {
    const gizliSayisi = siraliMalzemeler.length - gorunenler.length;
    cipler.push(ogeOlustur('button', {
      type: 'button',
      sinif: 'cip cip--daha',
      'aria-expanded': String(tumMalzemelerAcik),
      veri: { daha: 'evet' },
      metin: tumMalzemelerAcik ? 'Daha az göster' : `+${gizliSayisi} malzeme daha`
    }));
  }
  document.getElementById('malzeme-cipleri').replaceChildren(...cipler);
}

function formuFiltreyeGoreDoldur() {
  document.getElementById('arama').value = filtre.arama;
  document.getElementById('zorluk').value = filtre.zorluk;
  document.getElementById('sure').value = String(filtre.maxSure);
  document.getElementById('siralama').value = filtre.siralama;
  document.getElementById('sadece-favori').checked = filtre.favori;
  document.getElementById('sadece-vejetaryen').checked = filtre.vejetaryen;
  document.getElementById('denenmemis').checked = filtre.denenmemis;
  document.getElementById('kendi-tariflerim').checked = filtre.kendi;
  sureEtiketiniGuncelle();
}

function sureEtiketiniGuncelle() {
  document.getElementById('sure-degeri').textContent =
    filtre.maxSure >= SURE_SINIRI_YOK ? 'Sınır yok' : `en fazla ${filtre.maxSure} dk`;
}

/**
 * Filtre paneli masaüstünde hep açık, mobilde ise katlanmış başlar
 * (sonuçlar ekranın altında kaybolmasın diye). Adresten bir filtre geldiyse açık kalır.
 */
function filtrePaneliniAyarla() {
  const panel = document.getElementById('filtre-detay');
  const masaustu = window.matchMedia('(min-width: 1024px)');
  const filtreVarMi = filtre.kategori !== 'Tümü' || filtre.zorluk !== 'hepsi' || filtre.favori || filtre.kendi;
  panel.open = masaustu.matches || filtreVarMi;
  masaustu.addEventListener('change', (olay) => {
    if (olay.matches) panel.open = true;
  });
}

function olaylariBagla() {
  const form = document.getElementById('filtre-formu');
  const listeyiGecikmeliGuncelle = geciktir(listeyiGuncelle, 250);
  filtrePaneliniAyarla();

  // 1) input: arama kutusuna yazdıkça (250 ms gecikmeyle) liste güncellenir
  document.getElementById('arama').addEventListener('input', (olay) => {
    filtre.arama = olay.target.value.slice(0, 50);
    listeyiGecikmeliGuncelle();
  });

  // 2) input: süre kaydırıcısı
  document.getElementById('sure').addEventListener('input', (olay) => {
    filtre.maxSure = Number(olay.target.value);
    sureEtiketiniGuncelle();
    listeyiGuncelle();
  });

  // 3) change: açılır listeler ve onay kutuları
  form.addEventListener('change', (olay) => {
    const hedef = olay.target;
    if (hedef.id === 'zorluk') filtre.zorluk = hedef.value;
    if (hedef.id === 'sadece-favori') filtre.favori = hedef.checked;
    if (hedef.id === 'sadece-vejetaryen') filtre.vejetaryen = hedef.checked;
    if (hedef.id === 'denenmemis') filtre.denenmemis = hedef.checked;
    if (hedef.id === 'kendi-tariflerim') filtre.kendi = hedef.checked;
    listeyiGuncelle();
  });

  document.getElementById('siralama').addEventListener('change', (olay) => {
    filtre.siralama = olay.target.value;
    listeyiGuncelle();
  });

  // 4) click: mutfak, kategori ve malzeme çipleri (olay delegasyonu)
  document.getElementById('mutfak-cipleri').addEventListener('click', (olay) => {
    const cip = olay.target.closest('[data-mutfak]');
    if (!cip) return;
    filtre.mutfak = cip.dataset.mutfak;
    mutfakCipleriniGuncelle();
    listeyiGuncelle();
  });

  document.getElementById('kategori-cipleri').addEventListener('click', (olay) => {
    const cip = olay.target.closest('[data-kategori]');
    if (!cip) return;
    filtre.kategori = cip.dataset.kategori;
    document.querySelectorAll('#kategori-cipleri .cip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c === cip));
    });
    listeyiGuncelle();
  });

  document.getElementById('malzeme-cipleri').addEventListener('click', (olay) => {
    if (olay.target.closest('[data-daha]')) {
      tumMalzemelerAcik = !tumMalzemelerAcik;
      malzemeCipleriniCiz();
      document.querySelector('#malzeme-cipleri [data-daha]').focus();
      return;
    }
    const cip = olay.target.closest('[data-malzeme]');
    if (!cip) return;
    const malzeme = cip.dataset.malzeme;
    if (filtre.elimdekiler.has(malzeme)) {
      filtre.elimdekiler.delete(malzeme);
    } else {
      filtre.elimdekiler.add(malzeme);
    }
    cip.setAttribute('aria-pressed', String(filtre.elimdekiler.has(malzeme)));
    listeyiGuncelle();
  });

  // 5) submit: Enter'a basılınca sayfa yenilenmesin
  form.addEventListener('submit', (olay) => {
    olay.preventDefault();
    listeyiGuncelle();
  });

  // 6) reset: "Filtreleri temizle"
  form.addEventListener('reset', (olay) => {
    olay.preventDefault();
    filtreleriSifirla();
  });

  // Favori düğmeleri: "Sadece favorilerim" açıksa liste yeniden çizilir
  favoriDugmeleriniDinle(document.getElementById('tarif-listesi'), () => {
    if (filtre.favori) listeyiGuncelle();
  });
}

function filtreleriSifirla() {
  Object.assign(filtre, {
    arama: '', mutfak: 'hepsi', kategori: 'Tümü', zorluk: 'hepsi', maxSure: SURE_SINIRI_YOK,
    favori: false, vejetaryen: false, denenmemis: false, kendi: false
  });
  filtre.elimdekiler.clear();
  formuFiltreyeGoreDoldur();
  mutfakCipleriniGuncelle();
  document.querySelectorAll('#kategori-cipleri .cip').forEach((c) => {
    c.setAttribute('aria-pressed', String(c.dataset.kategori === 'Tümü'));
  });
  tumMalzemelerAcik = false;
  malzemeCipleriniCiz();
  listeyiGuncelle();
}

/**
 * Arama uygunluk puanı: aranan kelime tarifin adında geçiyorsa yüksek,
 * yalnızca ana malzemelerinde geçiyorsa orta, yalnızca kategori ya da mutfak adında ("italyan") geçiyorsa düşük puan.
 * Kelimelerden biri hiçbir yerde yoksa 0 döner (tarif elenir).
 */
function aramaPuani(tarif, kelimeler) {
  const ad = ` ${aramaIcinSadelestir(tarif.ad)}`;
  const malzemeler = aramaIcinSadelestir(tarif.ana.join(' '));
  const kategori = aramaIcinSadelestir(`${tarif.kategori} ${tarif.mutfak}`);
  let puan = 0;
  for (const kelime of kelimeler) {
    if (ad.includes(` ${kelime}`)) puan += 100;      // bir kelimenin başında: "pilav" → "Pirinç Pilavı"
    else if (ad.includes(kelime)) puan += 60;         // kelimenin içinde
    else if (malzemeler.includes(kelime)) puan += 30; // ana malzemelerde
    else if (kategori.includes(kelime)) puan += 10;   // yalnızca kategori ya da mutfak adında
    else return 0;
  }
  return puan;
}

/** Bütün filtreleri uygular, eşleşme oranlarını hesaplar ve sıralar */
function filtreleVeSirala() {
  const kelimeler = aramaIcinSadelestir(filtre.arama).split(/\s+/).filter(Boolean);
  const favoriler = depodanOku(DEPO.FAVORILER, []);
  const yapilanlar = depodanOku(DEPO.YAPILANLAR, []);
  const eslesmeler = new Map();
  const puanlar = new Map();

  let sonuc = tumTarifler.filter((tarif) => {
    if (filtre.mutfak === 'turk' && !turkMu(tarif)) return false;
    if (filtre.mutfak === 'dunya' && turkMu(tarif)) return false;
    if (filtre.kategori !== 'Tümü' && tarif.kategori !== filtre.kategori) return false;
    if (filtre.zorluk !== 'hepsi' && tarif.zorluk !== Number(filtre.zorluk)) return false;
    if (filtre.maxSure < SURE_SINIRI_YOK && toplamSure(tarif) > filtre.maxSure) return false;
    if (filtre.favori && !favoriler.includes(tarif.id)) return false;
    if (filtre.vejetaryen && !tarif.vejetaryen) return false;
    if (filtre.denenmemis && yapilanlar.includes(tarif.id)) return false;
    if (filtre.kendi && !tarif.kendi) return false;
    if (kelimeler.length) {
      const puan = aramaPuani(tarif, kelimeler);
      if (!puan) return false;
      puanlar.set(tarif.id, puan);
    }
    return true;
  });

  // Adında ya da malzemesinde eşleşen tarif varsa, yalnızca kategori adı tutan tarifler gösterilmez
  // (ör. "pilav" araması "Pilav & Makarna" kategorisindeki makarnaları getirmez)
  if (kelimeler.length) {
    const enYuksek = Math.max(0, ...puanlar.values());
    const esik = 30 * kelimeler.length;
    if (enYuksek >= esik) sonuc = sonuc.filter((tarif) => puanlar.get(tarif.id) >= esik);
  }

  // "Elimde ne var?" seçiliyse her tarif için eşleşme oranı hesaplanır
  if (filtre.elimdekiler.size) {
    sonuc = sonuc.filter((tarif) => {
      const olanlar = tarif.ana.filter((m) => filtre.elimdekiler.has(m));
      if (!olanlar.length) return false;
      eslesmeler.set(tarif.id, {
        olan: olanlar.length,
        toplam: tarif.ana.length,
        oran: olanlar.length / tarif.ana.length,
        eksikler: tarif.ana.filter((m) => !filtre.elimdekiler.has(m))
      });
      return true;
    });
    sonuc.sort((a, b) => eslesmeler.get(b.id).oran - eslesmeler.get(a.id).oran || toplamSure(a) - toplamSure(b));
    return { sonuc, eslesmeler };
  }

  const siralayicilar = {
    // Arama yapılıyorsa en uygun sonuç en üstte; değilse kolaydan zora,
    // aynı zorlukta fotoğraflı tarifler önce (kapak çizimliler sonra), sonra kısadan uzuna
    onerilen: (a, b) => (puanlar.get(b.id) || 0) - (puanlar.get(a.id) || 0) ||
      a.zorluk - b.zorluk || Number(Boolean(a.gorsel.kapak)) - Number(Boolean(b.gorsel.kapak)) ||
      toplamSure(a) - toplamSure(b),
    sure: (a, b) => toplamSure(a) - toplamSure(b),
    ad: (a, b) => a.ad.localeCompare(b.ad, 'tr'),
    zorluk: (a, b) => b.zorluk - a.zorluk || a.ad.localeCompare(b.ad, 'tr'),
    // Puan verilen tarifler en yüksek puandan başlayarak önce gelir
    puanim: (a, b) => tarifPuani(b.id) - tarifPuani(a.id) || a.ad.localeCompare(b.ad, 'tr')
  };
  sonuc.sort(siralayicilar[filtre.siralama] || siralayicilar.onerilen);
  return { sonuc, eslesmeler };
}

function listeyiGuncelle() {
  const liste = document.getElementById('tarif-listesi');
  const sayacMetni = document.getElementById('sonuc-sayisi');
  const { sonuc, eslesmeler } = filtreleVeSirala();

  adresiGuncelle();

  if (!sonuc.length) {
    sayacMetni.textContent = 'Hiç tarif bulunamadı';
    const temizle = ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--sade dugme--kucuk', metin: 'Filtreleri temizle' });
    temizle.addEventListener('click', filtreleriSifirla);
    durumGoster(liste, 'bos', 'Aradığın ölçütlere uyan tarif yok. Filtreleri gevşetmeyi dene.', null, temizle);
    return;
  }

  sayacMetni.textContent = `${sonuc.length} tarif bulundu`;
  liste.replaceChildren(...sonuc.map((tarif) => tarifKartiOlustur(tarif, eslesmeler.get(tarif.id) || null)));
}
