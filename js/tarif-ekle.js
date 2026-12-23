/* =========================================================
   tarif-ekle.js – Kendi tarifini ekleme sayfası (tarif-ekle.html)
   - Malzeme ve adım satırları JavaScript ile eklenir ve silinir.
   - Form "novalidate"; doğrulamayı JS yapar, hatalar ilgili alanın altına yazılır.
   - Tarifler localStorage'da (DEPO.KENDI_TARIFLER) saklanır; ortak.js onları
     diğer tariflere katar, böylece sitenin her yerinde kullanılırlar.
   - Kullanıcı girdisi ekrana yalnızca textContent ile yazılır.
   ========================================================= */
'use strict';

const BIRIMLER = ['', 'adet', 'su bardağı', 'çay bardağı', 'yemek kaşığı', 'tatlı kaşığı', 'çay kaşığı',
  'gram', 'kilogram', 'mililitre', 'litre', 'paket', 'demet', 'diş', 'dilim', 'tutam'];
const EN_FAZLA_SATIR = 30;   // malzeme ve adım sayısı için üst sınır
const GORSEL_BOYUTU = 600;   // fotoğraf bu boyutta kare olarak saklanır (piksel)
const EN_BUYUK_DOSYA = 15 * 1024 * 1024;
let satirSayaci = 0;         // her satıra benzersiz numara verir (label ile input'u eşleştirmek için)
let gonderimDenendi = false; // ilk "Kaydet"ten sonra hatalar yazdıkça güncellenir
let secilenGorsel = null;    // fotoğraf seçildiyse küçültülmüş JPEG verisi (data:image/jpeg;base64,...)
let duzenlenen = null;       // ?duzenle=<kimlik> ile açıldıysa düzenlenen tarif, değilse null
const BASIT_ALANLAR = ['ad', 'ozet', 'kategori', 'hazirlik', 'pisirme', 'porsiyon'];

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('tarif-formu');

  // ?duzenle=<kimlik> varsa form o tarifle dolar; yoksa üç boş malzeme ve iki boş adımla başlar
  const duzenlenecekId = new URLSearchParams(location.search).get('duzenle');
  duzenlenen = duzenlenecekId ? kendiTarifleriniOku().find((t) => t.id === duzenlenecekId) || null : null;
  if (duzenlenen) {
    duzenlemeModunaGec(duzenlenen);
  } else {
    if (duzenlenecekId) {
      bildirimGoster('Düzenlenecek tarif bulunamadı; silinmiş olabilir.');
      history.replaceState(null, '', location.pathname);
    }
    for (let i = 0; i < 3; i++) malzemeSatiriEkle();
    for (let i = 0; i < 2; i++) adimSatiriEkle();
  }

  document.getElementById('malzeme-ekle').addEventListener('click', () => {
    const satir = malzemeSatiriEkle();
    if (satir) satir.querySelector('input').focus();
  });
  document.getElementById('adim-ekle').addEventListener('click', () => {
    const satir = adimSatiriEkle();
    if (satir) satir.querySelector('textarea').focus();
  });

  // Satır silme: her "Sil" düğmesine ayrı dinleyici yerine forma tek dinleyici (olay delegasyonu)
  form.addEventListener('click', (olay) => {
    const dugme = olay.target.closest('[data-satir-sil]');
    if (dugme) satiriSil(dugme.closest('li'));
  });

  // Fotoğraf: seçilince küçültülüp önizlenir; "Fotoğrafı kaldır" ile vazgeçilir
  const dosyaAlani = document.getElementById('gorsel-dosyasi');
  dosyaAlani.addEventListener('change', async () => {
    const dosya = dosyaAlani.files[0];
    const hata = document.getElementById('gorsel-hata');
    hata.textContent = '';
    if (!dosya) return;
    if (!dosya.type.startsWith('image/')) {
      hata.textContent = 'Lütfen bir fotoğraf dosyası seç (JPEG, PNG, WebP…).';
      dosyaAlani.value = '';
      return;
    }
    if (dosya.size > EN_BUYUK_DOSYA) {
      hata.textContent = 'Fotoğraf çok büyük; en fazla 15 MB olabilir.';
      dosyaAlani.value = '';
      return;
    }
    try {
      gorseliGoster(await fotografiKucult(dosya));
    } catch (sorun) {
      hata.textContent = 'Bu fotoğraf açılamadı. Başka bir fotoğraf dene.';
      dosyaAlani.value = '';
    }
  });
  document.getElementById('gorsel-kaldir').addEventListener('click', () => {
    secilenGorsel = null;
    dosyaAlani.value = '';
    document.getElementById('gorsel-onizleme-kutusu').classList.add('gizli');
    dosyaAlani.focus();
  });

  // Doğrulama: ilk kaydetme denemesinden sonra her değişiklikte hatalar yeniden hesaplanır
  const canliDenetle = () => {
    if (gonderimDenendi) hatalariGoster(tarifVerisiniDenetle(formuOku()));
  };
  form.addEventListener('input', canliDenetle);
  form.addEventListener('change', canliDenetle);

  form.addEventListener('submit', (olay) => {
    olay.preventDefault();
    gonderimDenendi = true;
    const veri = formuOku();
    const hatalar = tarifVerisiniDenetle(veri);
    hatalariGoster(hatalar);
    const hataSayisi = Object.keys(hatalar).length;
    if (hataSayisi) {
      ilkHatayaOdaklan(hatalar);
      bildirimGoster(`Lütfen ${hataSayisi} hatayı düzelt.`);
      return;
    }
    const tarif = tarifNesnesiOlustur(veri, duzenlenen ? duzenlenen.id : yeniKimlik(), secilenGorsel, duzenlenen);
    if (!tarifiKaydet(tarif)) {
      bildirimGoster('Tarif kaydedilemedi: tarayıcının depolama alanı dolu olabilir. Fotoğrafı kaldırıp tekrar dene.');
      return;
    }
    basariMesajiGoster(tarif, Boolean(duzenlenen));
    if (duzenlenen) duzenlenen = tarif; // düzenlemeye devam edilebilir; form dolu kalır
    else formuSifirla();
    kendiTarifListesiniCiz();
  });

  // Listede "Sil": ilk tıklamada onay ister, 4 saniye içinde ikinci tıklamada siler
  document.getElementById('kendi-tarif-listesi').addEventListener('click', (olay) => {
    const dugme = olay.target.closest('[data-sil]');
    if (!dugme) return;
    if (dugme.dataset.onay !== '1') {
      dugme.dataset.onay = '1';
      dugme.textContent = 'Emin misin? Sil';
      dugme.setAttribute('aria-label', `${dugme.dataset.ad}: silmek için tekrar bas`);
      dugme.classList.add('dugme--tehlike');
      setTimeout(() => {
        if (!dugme.isConnected) return;
        dugme.dataset.onay = '';
        dugme.textContent = 'Sil';
        dugme.setAttribute('aria-label', `${dugme.dataset.ad}: sil`);
        dugme.classList.remove('dugme--tehlike');
      }, 4000);
      return;
    }
    tarifiSil(dugme.dataset.sil);
  });

  kendiTarifListesiniCiz();
});

/* ---------- Formu okuma, denetleme, tarife çevirme (ekrandan bağımsız, birim testleri var) ---------- */

/** "2", "1,5", "0.5", "1/2", "1 1/2" → sayı; boş → null; okunamazsa NaN */
function miktarCoz(metin) {
  const deger = String(metin).trim().replace(',', '.');
  if (!deger) return null;
  const karisik = deger.match(/^(\d+)\s+(\d+)\/(\d+)$/);   // "1 1/2"
  if (karisik) return Number(karisik[3]) === 0 ? NaN : Number(karisik[1]) + Number(karisik[2]) / Number(karisik[3]);
  const kesir = deger.match(/^(\d+)\/(\d+)$/);              // "1/2"
  if (kesir) return Number(kesir[2]) === 0 ? NaN : Number(kesir[1]) / Number(kesir[2]);
  return /^\d+(\.\d+)?$/.test(deger) ? Number(deger) : NaN;
}

const tamSayiMi = (deger, en, enFazla) => String(deger).trim() !== '' && Number.isInteger(Number(deger))
  && Number(deger) >= en && Number(deger) <= enFazla;

/** Ham form verisini denetler. Her hatalı alan için bir mesaj döner; boş nesne = form geçerli.
 *  Satır hataları "malzeme-0", "adim-1" gibi satır sırasıyla adlandırılır. */
function tarifVerisiniDenetle(veri) {
  const hatalar = {};
  const ad = veri.ad.trim();
  if (!ad) hatalar.ad = 'Tarifin adını yazmalısın.';
  else if (ad.length < 3) hatalar.ad = 'Tarifin adı en az 3 karakter olmalı.';
  else if (ad.length > 60) hatalar.ad = 'Tarifin adı en fazla 60 karakter olabilir.';
  if (veri.ozet.trim().length > 160) hatalar.ozet = 'Kısa açıklama en fazla 160 karakter olabilir.';
  if (!KATEGORI_SIMGELERI[veri.kategori]) hatalar.kategori = 'Bir kategori seçmelisin.';
  if (!tamSayiMi(veri.hazirlik, 1, 600)) hatalar.hazirlik = 'Hazırlık süresi 1 ile 600 dakika arasında tam sayı olmalı.';
  if (!tamSayiMi(veri.pisirme, 0, 600)) hatalar.pisirme = 'Pişirme süresi 0 ile 600 dakika arasında tam sayı olmalı.';
  if (!tamSayiMi(veri.porsiyon, 1, 12)) hatalar.porsiyon = 'Kişi sayısı 1 ile 12 arasında olmalı.';

  // Malzemeler: yalnızca adı ya da miktarı yazılan satırlar sayılır, boş satırlar yok sayılır
  let malzemeSayisi = 0;
  veri.malzemeler.forEach((m, i) => {
    if (!m.ad.trim() && !m.miktar.trim()) return;
    malzemeSayisi++;
    const miktar = miktarCoz(m.miktar);
    if (m.ad.trim().length < 2) hatalar[`malzeme-${i}`] = 'Malzemenin adını yaz.';
    else if (Number.isNaN(miktar)) hatalar[`malzeme-${i}`] = 'Miktar bir sayı olmalı (ör. 2, 1,5 ya da 1/2).';
    else if (miktar !== null && (miktar <= 0 || miktar > 10000)) hatalar[`malzeme-${i}`] = 'Miktar 0\'dan büyük ve 10000\'den küçük olmalı.';
  });
  if (malzemeSayisi < 2) hatalar.malzemeler = `En az 2 malzeme yazmalısın (şu an ${malzemeSayisi}).`;

  let adimSayisi = 0;
  veri.adimlar.forEach((a, i) => {
    if (!a.metin.trim() && !a.sure.trim()) return;
    adimSayisi++;
    if (a.metin.trim().length < 5) hatalar[`adim-${i}`] = 'Adımı biraz daha açık yaz (en az 5 karakter).';
    else if (a.sure.trim() && !tamSayiMi(a.sure, 1, 600)) hatalar[`adim-${i}`] = 'Süre 1 ile 600 dakika arasında tam sayı olmalı.';
  });
  if (adimSayisi < 2) hatalar.adimlar = `En az 2 adım yazmalısın (şu an ${adimSayisi}).`;
  return hatalar;
}

/** Geçerli form verisini sitenin tarif biçimine (data/tarifler.json'daki gibi) çevirir */
function tarifNesnesiOlustur(veri, id, gorsel = null, eskisi = null) {
  const malzemeler = veri.malzemeler
    .filter((m) => m.ad.trim())
    .map((m) => ({ miktar: miktarCoz(m.miktar), birim: m.birim, ad: m.ad.trim() }));
  const ad = veri.ad.trim();
  return {
    id,
    ad,
    kategori: veri.kategori,
    zorluk: ZORLUK_ADLARI[veri.zorluk] ? Number(veri.zorluk) : 1,
    hazirlik: Number(veri.hazirlik),
    pisirme: Number(veri.pisirme),
    porsiyon: Number(veri.porsiyon),
    vejetaryen: veri.vejetaryen,
    mutfak: veri.mutfak || 'Türk',
    malzemeler,
    adimlar: veri.adimlar
      .filter((a) => a.metin.trim())
      .map((a) => ({ metin: a.metin.trim(), sure: a.sure.trim() ? Number(a.sure) : 0 })),
    ipuclari: veri.ipuclari.split('\n').map((s) => s.trim()).filter(Boolean),
    ozet: veri.ozet.trim() || 'Kendi eklediğin tarif.',
    // "Elimde ne var?" eşleştirmesi ve arama için ilk dört malzemenin adı
    ana: malzemeler.slice(0, 4).map((m) => m.ad.toLocaleLowerCase('tr')),
    gorsel: gorsel ? { buyuk: gorsel } : null,
    eklenme: eskisi ? eskisi.eklenme : new Date().toISOString(),
    guncelleme: eskisi ? new Date().toISOString() : null
  };
}

/** Tarifi siler ve ona bağlı kayıtları (favori, menü, not, puan…) temizler; menü silinmiş bir tarife işaret etmez */
function tarifIzleriniTemizle(id) {
  const kayitli = depodanOku(DEPO.KENDI_TARIFLER, []);
  depoyaYaz(DEPO.KENDI_TARIFLER, (Array.isArray(kayitli) ? kayitli : []).filter((t) => t && t.id !== id));
  for (const anahtar of [DEPO.FAVORILER, DEPO.YAPILANLAR, DEPO.SON_BAKILANLAR]) {
    const liste = depodanOku(anahtar, []);
    if (Array.isArray(liste) && liste.includes(id)) depoyaYaz(anahtar, liste.filter((x) => x !== id));
  }
  for (const anahtar of [DEPO.NOTLAR, DEPO.PUANLAR, DEPO.MALZEME_TIKLERI]) {
    const nesne = depodanOku(anahtar, {});
    if (nesne && id in nesne) {
      delete nesne[id];
      depoyaYaz(anahtar, nesne);
    }
  }
  const menu = depodanOku(DEPO.MENU, {});
  let menuDegisti = false;
  for (const gun of Object.values(menu)) {
    for (const [ogun, tarifId] of Object.entries(gun || {})) {
      if (tarifId === id) {
        delete gun[ogun];
        menuDegisti = true;
      }
    }
  }
  if (menuDegisti) depoyaYaz(DEPO.MENU, menu);
}

/** Benzersiz kimlik: kendi-<zaman><rastgele> (JSON'daki tariflerle çakışmaz) */
function yeniKimlik() {
  return `kendi-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Yeni tarifi ekler ya da aynı kimlikli tarifin yerine yazar. Kaydedilemezse false döner. */
function tarifiKaydet(tarif) {
  const kayitli = depodanOku(DEPO.KENDI_TARIFLER, []);
  const liste = Array.isArray(kayitli) ? kayitli : [];
  const sira = liste.findIndex((t) => t && t.id === tarif.id);
  if (sira >= 0) liste[sira] = tarif;
  else liste.push(tarif);
  return depoyaYaz(DEPO.KENDI_TARIFLER, liste);
}

/* ---------- Formun ekranla ilgili kısmı ---------- */

function formuOku() {
  const form = document.getElementById('tarif-formu');
  const veri = new FormData(form);
  const deger = (ad) => String(veri.get(ad) || '');
  return {
    ad: deger('ad'),
    ozet: deger('ozet'),
    kategori: deger('kategori'),
    mutfak: deger('mutfak'),
    zorluk: deger('zorluk'),
    hazirlik: deger('hazirlik'),
    pisirme: deger('pisirme'),
    porsiyon: deger('porsiyon'),
    vejetaryen: veri.get('vejetaryen') === 'on',
    ipuclari: deger('ipuclari'),
    malzemeler: [...document.querySelectorAll('#malzeme-satirlari li')].map((li) => ({
      miktar: li.querySelector('[name="miktar"]').value,
      birim: li.querySelector('[name="birim"]').value,
      ad: li.querySelector('[name="malzeme"]').value
    })),
    adimlar: [...document.querySelectorAll('#adim-satirlari li')].map((li) => ({
      metin: li.querySelector('[name="adim"]').value,
      sure: li.querySelector('[name="sure"]').value
    }))
  };
}

function hatalariGoster(hatalar) {
  for (const ad of BASIT_ALANLAR) {
    const mesaj = hatalar[ad] || '';
    const alan = document.getElementById(ad);
    document.getElementById(`${ad}-hata`).textContent = mesaj;
    alan.setAttribute('aria-invalid', String(Boolean(mesaj)));
    alan.closest('.form-alan').classList.toggle('gecersiz', Boolean(mesaj));
  }
  document.getElementById('malzemeler-hata').textContent = hatalar.malzemeler || '';
  document.getElementById('adimlar-hata').textContent = hatalar.adimlar || '';
  satirHatalariniGoster('#malzeme-satirlari li', 'malzeme', hatalar);
  satirHatalariniGoster('#adim-satirlari li', 'adim', hatalar);
}

function satirHatalariniGoster(secici, onek, hatalar) {
  document.querySelectorAll(secici).forEach((satir, i) => {
    const mesaj = hatalar[`${onek}-${i}`] || '';
    satir.querySelector('.alan-hata').textContent = mesaj;
    satir.classList.toggle('gecersiz', Boolean(mesaj));
    satir.querySelectorAll('input, textarea').forEach((alan) => alan.setAttribute('aria-invalid', String(Boolean(mesaj))));
  });
}

/** Odak, formdaki sırasıyla ilk hatalı alana gider */
function ilkHatayaOdaklan(hatalar) {
  const ilkAlan = BASIT_ALANLAR.find((ad) => hatalar[ad]);
  if (ilkAlan) {
    document.getElementById(ilkAlan).focus();
    return;
  }
  const gruplar = [['malzeme', '#malzeme-satirlari li', 'malzemeler'], ['adim', '#adim-satirlari li', 'adimlar']];
  for (const [onek, secici, grupAnahtari] of gruplar) {
    const satirlar = [...document.querySelectorAll(secici)];
    const hatali = satirlar.find((s, i) => hatalar[`${onek}-${i}`]);
    if (hatali || hatalar[grupAnahtari]) {
      (hatali || satirlar[0]).querySelector('input, textarea').focus();
      return;
    }
  }
}

function basariMesajiGoster(tarif, duzenlemeMi = false) {
  const alan = document.getElementById('ekle-basari');
  alan.replaceChildren(ogeOlustur('div', { sinif: 'basari-mesaji', role: 'status' },
    ogeOlustur('h2', { metin: duzenlemeMi ? `"${tarif.ad}" güncellendi ✓` : `"${tarif.ad}" kaydedildi 🎉` }),
    ogeOlustur('p', { metin: duzenlemeMi
      ? 'Değişiklikler tarif sayfasında, listede ve menüde görünür.'
      : 'Artık tarif listesinde, haftalık menüde ve pişirme modunda kullanabilirsin.' }),
    ogeOlustur('p', {}, ogeOlustur('a', { href: `tarif.html?id=${encodeURIComponent(tarif.id)}`, metin: 'Tarifi aç →' }))));
  alan.classList.remove('gizli');
  alan.focus();
  bildirimGoster(duzenlemeMi ? 'Değişiklikler kaydedildi ✓' : 'Tarifin kaydedildi ✓', 'basari');
}

/** Formu düzenlenecek tarifin bilgileriyle doldurur, başlık ve düğme metinlerini değiştirir */
function duzenlemeModunaGec(tarif) {
  const form = document.getElementById('tarif-formu');
  form.elements.ad.value = tarif.ad;
  form.elements.ozet.value = tarif.ozet === 'Kendi eklediğin tarif.' ? '' : tarif.ozet;
  form.elements.kategori.value = tarif.kategori;
  form.elements.mutfak.value = tarif.mutfak || 'Türk';
  form.elements.hazirlik.value = tarif.hazirlik;
  form.elements.pisirme.value = tarif.pisirme;
  form.elements.porsiyon.value = tarif.porsiyon;
  form.elements.vejetaryen.checked = Boolean(tarif.vejetaryen);
  form.querySelector(`input[name="zorluk"][value="${ZORLUK_ADLARI[tarif.zorluk] ? tarif.zorluk : 1}"]`).checked = true;
  form.elements.ipuclari.value = tarif.ipuclari.join('\n');
  tarif.malzemeler.forEach((m) => malzemeSatiriEkle(m));
  tarif.adimlar.forEach((a) => adimSatiriEkle(a));
  if (!tarif.gorsel.kapak) gorseliGoster(tarif.gorsel.buyuk);

  document.getElementById('sayfa-basligi').textContent = 'Tarifi düzenle';
  document.getElementById('form-baslik').textContent = `"${tarif.ad}" tarifini düzenliyorsun`;
  document.getElementById('kaydet-dugmesi').textContent = 'Değişiklikleri kaydet';
  const vazgec = document.getElementById('duzenlemeyi-birak');
  vazgec.href = `tarif.html?id=${encodeURIComponent(tarif.id)}`;
  vazgec.classList.remove('gizli');
  document.title = `${tarif.ad} – Tarifi düzenle | Mutfak Çırağı`;
}

/** Fotoğrafı ortadan kare kırpar, 600×600'e küçültür ve JPEG verisine çevirir (Canvas API).
 *  Telefon fotoğrafları birkaç MB olabilir; küçültülünce localStorage'a sığacak kadar (yaklaşık 50-100 KB) olur. */
function fotografiKucult(dosya) {
  return new Promise((coz, reddet) => {
    const okuyucu = new FileReader();
    okuyucu.addEventListener('error', () => reddet(okuyucu.error));
    okuyucu.addEventListener('load', () => {
      const resim = new Image();
      resim.addEventListener('error', () => reddet(new Error('Fotoğraf açılamadı')));
      resim.addEventListener('load', () => {
        const kenar = Math.min(resim.naturalWidth, resim.naturalHeight);
        const tuval = document.createElement('canvas');
        tuval.width = GORSEL_BOYUTU;
        tuval.height = GORSEL_BOYUTU;
        const cizim = tuval.getContext('2d');
        cizim.fillStyle = '#ffffff'; // saydam PNG'lerde arka plan siyah olmasın
        cizim.fillRect(0, 0, GORSEL_BOYUTU, GORSEL_BOYUTU);
        cizim.drawImage(resim, (resim.naturalWidth - kenar) / 2, (resim.naturalHeight - kenar) / 2, kenar, kenar,
          0, 0, GORSEL_BOYUTU, GORSEL_BOYUTU);
        coz(tuval.toDataURL('image/jpeg', 0.8));
      });
      resim.src = okuyucu.result; // data: adresi; sayfanın İçerik Güvenlik Politikası buna izin verir
    });
    okuyucu.readAsDataURL(dosya);
  });
}

/** Fotoğraf önizlemesini gösterir ve seçili fotoğrafı saklar */
function gorseliGoster(veri) {
  secilenGorsel = veri;
  document.getElementById('gorsel-onizleme').src = veri;
  document.getElementById('gorsel-onizleme-kutusu').classList.remove('gizli');
}

function tarifiSil(id) {
  const tarif = kendiTarifleriniOku().find((t) => t.id === id);
  if (!tarif) return;
  tarifIzleriniTemizle(id);
  kendiTarifListesiniCiz();
  bildirimGoster(`"${tarif.ad}" silindi.`);
  // Düzenlenen tarif silindiyse form boş "yeni tarif" haline döner
  if (duzenlenen && duzenlenen.id === id) location.replace('tarif-ekle.html');
}

/** Formu ilk haline getirir: üç boş malzeme, iki boş adım, hata yok */
function formuSifirla() {
  const form = document.getElementById('tarif-formu');
  form.reset();
  gonderimDenendi = false;
  secilenGorsel = null;
  document.getElementById('malzeme-satirlari').replaceChildren();
  document.getElementById('adim-satirlari').replaceChildren();
  for (let i = 0; i < 3; i++) malzemeSatiriEkle();
  for (let i = 0; i < 2; i++) adimSatiriEkle();
  document.getElementById('gorsel-onizleme-kutusu').classList.add('gizli');
  document.getElementById('gorsel-hata').textContent = '';
  hatalariGoster({});
}

/* ---------- Malzeme ve adım satırları ---------- */

/** Etiket ve alandan oluşan küçük kutu */
function satirAlani(etiketMetni, alan) {
  return ogeOlustur('div', { sinif: 'satir-alani' },
    ogeOlustur('label', { for: alan.id, metin: etiketMetni }),
    alan);
}

function silDugmesi(etiket) {
  return ogeOlustur('button', { type: 'button', sinif: 'ikon-dugme satir-sil', 'aria-label': etiket, veri: { satirSil: '1' }, metin: '✕' });
}

function malzemeSatiriEkle(malzeme = { miktar: null, birim: '', ad: '' }) {
  const liste = document.getElementById('malzeme-satirlari');
  if (liste.children.length >= EN_FAZLA_SATIR) {
    bildirimGoster(`En fazla ${EN_FAZLA_SATIR} malzeme ekleyebilirsin.`);
    return null;
  }
  const no = ++satirSayaci;
  const miktar = ogeOlustur('input', { type: 'text', id: `miktar-${no}`, name: 'miktar', inputmode: 'decimal', maxlength: 8, placeholder: 'ör. 2', 'aria-describedby': `malzeme-${no}-hata` });
  miktar.value = malzeme.miktar === null || malzeme.miktar === undefined ? '' : String(malzeme.miktar).replace('.', ',');
  const birim = ogeOlustur('select', { id: `birim-${no}`, name: 'birim' },
    BIRIMLER.map((b) => ogeOlustur('option', { value: b, metin: b || '(birimsiz)' })));
  birim.value = BIRIMLER.includes(malzeme.birim) ? malzeme.birim : '';
  const ad = ogeOlustur('input', { type: 'text', id: `malzeme-${no}`, name: 'malzeme', maxlength: 60, placeholder: 'ör. domates', 'aria-describedby': `malzeme-${no}-hata` });
  ad.value = malzeme.ad || '';

  const satir = ogeOlustur('li', { sinif: 'malzeme-satiri' },
    satirAlani('Miktar', miktar),
    satirAlani('Birim', birim),
    satirAlani('Malzeme', ad),
    silDugmesi('Bu malzemeyi sil'),
    ogeOlustur('p', { sinif: 'alan-hata', id: `malzeme-${no}-hata`, 'aria-live': 'polite' }));
  liste.append(satir);
  return satir;
}

function adimSatiriEkle(adim = { metin: '', sure: 0 }) {
  const liste = document.getElementById('adim-satirlari');
  if (liste.children.length >= EN_FAZLA_SATIR) {
    bildirimGoster(`En fazla ${EN_FAZLA_SATIR} adım ekleyebilirsin.`);
    return null;
  }
  const no = ++satirSayaci;
  const metin = ogeOlustur('textarea', { id: `adim-${no}`, name: 'adim', rows: 2, maxlength: 400, placeholder: 'ör. Soğanları pembeleşene kadar kavur.', 'aria-describedby': `adim-${no}-hata` });
  metin.value = adim.metin || '';
  const sure = ogeOlustur('input', { type: 'number', id: `sure-${no}`, name: 'sure', min: 0, max: 600, step: 1, inputmode: 'numeric', placeholder: '0', 'aria-describedby': `adim-${no}-hata` });
  sure.value = adim.sure > 0 ? String(adim.sure) : '';

  const satir = ogeOlustur('li', { sinif: 'adim-satiri' },
    satirAlani('Ne yapılacak?', metin),
    satirAlani('Süre (dk, isteğe bağlı)', sure),
    silDugmesi('Bu adımı sil'),
    ogeOlustur('p', { sinif: 'alan-hata', id: `adim-${no}-hata`, 'aria-live': 'polite' }));
  liste.append(satir);
  return satir;
}

/** Satırı siler; listede en az bir satır kalır (son satır silinmez, içi temizlenir) */
function satiriSil(satir) {
  const liste = satir.parentElement;
  if (liste.children.length === 1) {
    satir.querySelectorAll('input, textarea').forEach((alan) => { alan.value = ''; });
    satir.querySelectorAll('select').forEach((alan) => { alan.selectedIndex = 0; });
    return;
  }
  // Silinen satırın yerine odak bir sonraki (yoksa bir önceki) satıra geçer; klavye kullanıcısı kaybolmaz
  const komsu = satir.nextElementSibling || satir.previousElementSibling;
  satir.remove();
  komsu.querySelector('input, textarea').focus();
}

/* ---------- Eklenen tarifler listesi ---------- */

function kendiTarifListesiniCiz() {
  const liste = document.getElementById('kendi-tarif-listesi');
  const tarifler = kendiTarifleriniOku();
  if (!tarifler.length) {
    liste.replaceChildren(ogeOlustur('li', { sinif: 'kendi-tarif-bos', metin: 'Henüz tarif eklemedin. İlk tarifini soldaki formla ekleyebilirsin.' }));
    return;
  }
  liste.replaceChildren(...tarifler.map((tarif) => ogeOlustur('li', { sinif: 'kendi-tarif' },
    ogeOlustur('img', { src: tarif.gorsel.kucuk, alt: gorselAltMetni(tarif), width: 56, height: 56 }),
    ogeOlustur('div', { sinif: 'kendi-tarif__bilgi' },
      ogeOlustur('a', { href: `tarif.html?id=${encodeURIComponent(tarif.id)}`, metin: tarif.ad }),
      ogeOlustur('span', { metin: `${KATEGORI_SIMGELERI[tarif.kategori]} ${tarif.kategori} · ⏱ ${sureYaz(toplamSure(tarif))}` })),
    ogeOlustur('div', { sinif: 'kendi-tarif__islemler' },
      ogeOlustur('a', { sinif: 'dugme dugme--sade dugme--kucuk', href: `tarif-ekle.html?duzenle=${encodeURIComponent(tarif.id)}`, 'aria-label': `${tarif.ad}: düzenle`, metin: 'Düzenle' }),
      ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--sade dugme--kucuk', 'aria-label': `${tarif.ad}: sil`, veri: { sil: tarif.id, ad: tarif.ad }, metin: 'Sil' })))));
}
