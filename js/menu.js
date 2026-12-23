/* =========================================================
   menu.js – Haftalık menü planlayıcı
   7 gün × 3 öğün, açılır listeyle ya da sürükle-bırak ile seçim,
   otomatik alışveriş listesi, kopyalama, paylaşma ve yazdırma
   ========================================================= */
'use strict';

let tumTarifler = [];
let tarifHaritasi = new Map();
let olaylarBaglandi = false;

// Alışveriş listesine yazılmayacak malzemeler
const SU_DESENI = /^(sıcak |soğuk |buzlu |kaynar |ılık )?su$/;
// Genelde evde bulunan baharatlar ayrı bir satırda gösterilir
const DOLAP_MALZEMELERI = new Set([
  'tuz', 'karabiber', 'pul biber', 'kimyon', 'kekik', 'toz kırmızı biber', 'sumak',
  'kuru nane', 'muskat rendesi', 'tarçın', 'toz zencefil', 'vanilin'
]);

// Rastgele doldururken her öğüne uygun kategoriler
const OGUN_KATEGORILERI = {
  'Kahvaltı': ['Kahvaltı'],
  'Öğle': ['Çorba', 'Pilav & Makarna', 'Ana Yemek'],
  'Akşam': ['Ana Yemek', 'Pilav & Makarna']
};

document.addEventListener('DOMContentLoaded', menuSayfasiniBaslat);

async function menuSayfasiniBaslat() {
  const izgara = document.getElementById('menu-izgara');
  durumGoster(izgara, 'yukleniyor', 'Menü hazırlanıyor…');
  try {
    const veri = await tarifleriGetir();
    tumTarifler = veri.tarifler;
    tarifHaritasi = new Map(tumTarifler.map((t) => [t.id, t]));
    yeniBasarimlariBildir(tumTarifler, true);
    document.getElementById('kisi-sayisi').value = String(kisiSayisi());
    menuIzgarasiniCiz(veri.kategoriler);
    surukleListesiniCiz('');
    if (!olaylarBaglandi) {
      olaylariBagla();
      olaylarBaglandi = true;
    }
    menuyuGuncelle();
  } catch (hata) {
    durumGoster(izgara, 'hata', hataMesajiUret(hata), menuSayfasiniBaslat);
  }
}

function kisiSayisi() {
  const sayi = Number(depodanOku(DEPO.KISI_SAYISI, 2));
  return Number.isInteger(sayi) && sayi >= 1 && sayi <= 12 ? sayi : 2;
}

/** Malzeme adındaki parantezli açıklamaları atar: "tereyağı (servis için)" → "tereyağı" */
function malzemeAdiniSadelestir(ad) {
  return ad.replace(/\s*\(.*?\)\s*/g, ' ').trim().toLocaleLowerCase('tr');
}

/* ---------- Izgara ---------- */

/** Bütün öğünlerde kullanılacak açılır liste bir kez hazırlanıp kopyalanır */
function secimSablonuOlustur(kategoriler) {
  const secim = ogeOlustur('select', {}, ogeOlustur('option', { value: '', metin: '— Boş —' }));
  for (const kategori of kategoriler) {
    const grup = ogeOlustur('optgroup', { label: kategori });
    tumTarifler
      .filter((t) => t.kategori === kategori)
      .forEach((t) => grup.append(ogeOlustur('option', { value: t.id, metin: t.ad })));
    secim.append(grup);
  }
  return secim;
}

function menuIzgarasiniCiz(kategoriler) {
  const sablon = secimSablonuOlustur(kategoriler);
  const gunKartlari = GUNLER.map((gun, gunSira) => {
    const ogunler = OGUNLER.map((ogun, ogunSira) => {
      const secimId = `secim-${gunSira}-${ogunSira}`;
      const secim = sablon.cloneNode(true);
      secim.id = secimId;
      secim.dataset.gun = gun;
      secim.dataset.ogun = ogun;
      return ogeOlustur('div', { sinif: 'ogun', veri: { gun, ogun } },
        ogeOlustur('label', { for: secimId, metin: ogun }),
        secim,
        ogeOlustur('div', { sinif: 'ogun__secili' })
      );
    });
    return ogeOlustur('li', { sinif: 'gun-karti' }, ogeOlustur('h3', { metin: gun }), ...ogunler);
  });
  document.getElementById('menu-izgara').replaceChildren(...gunKartlari);
}

function surukleListesiniCiz(aranan) {
  const kelime = aramaIcinSadelestir(aranan);
  const ogeler = tumTarifler
    .filter((t) => !kelime || aramaIcinSadelestir(t.ad).includes(kelime))
    .map((t) => {
      const gorsel = ogeOlustur('img', { src: t.gorsel.kucuk, alt: gorselAltMetni(t), width: 40, height: 40, loading: 'lazy' });
      gorselHatasiniYakala(gorsel);
      return ogeOlustur('li', { sinif: 'surukle-ogesi', draggable: 'true', veri: { id: t.id } }, gorsel, t.ad);
    });
  const liste = document.getElementById('surukle-listesi');
  if (ogeler.length) {
    liste.replaceChildren(...ogeler);
  } else {
    durumGoster(liste, 'bos', 'Bu adla bir tarif yok.');
  }
}

/** Kayıtlı menüye göre bütün öğünleri, özeti ve alışveriş listesini yeniler */
function menuyuGuncelle() {
  const menu = menuyuOku();
  document.querySelectorAll('.ogun').forEach((kutu) => {
    const id = menu[kutu.dataset.gun]?.[kutu.dataset.ogun] || '';
    const tarif = tarifHaritasi.get(id);
    kutu.querySelector('select').value = tarif ? id : '';
    const secili = kutu.querySelector('.ogun__secili');
    if (tarif) {
      const gorsel = ogeOlustur('img', { src: tarif.gorsel.kucuk, alt: gorselAltMetni(tarif), width: 36, height: 36 });
      gorselHatasiniYakala(gorsel);
      secili.replaceChildren(gorsel, ogeOlustur('a', { href: `tarif.html?id=${encodeURIComponent(id)}`, metin: 'Tarife git →' }));
    } else {
      secili.replaceChildren();
    }
  });
  ozetiGuncelle(menu);
  alisverisListesiniCiz();
}

function planlananOgunler(menu = menuyuOku()) {
  const sonuc = [];
  for (const gun of GUNLER) {
    for (const ogun of OGUNLER) {
      const tarif = tarifHaritasi.get(menu[gun]?.[ogun]);
      if (tarif) sonuc.push({ gun, ogun, tarif });
    }
  }
  return sonuc;
}

function ozetiGuncelle(menu) {
  const planlar = planlananOgunler(menu);
  const farkli = new Set(planlar.map((p) => p.tarif.id)).size;
  const sure = planlar.reduce((toplam, p) => toplam + toplamSure(p.tarif), 0);
  document.getElementById('ozet-ogun').textContent = String(planlar.length);
  document.getElementById('ozet-tarif').textContent = String(farkli);
  document.getElementById('ozet-sure').textContent = sureYaz(sure);
}

function ogunuKaydet(gun, ogun, id) {
  const menu = menuyuOku();
  menu[gun] = menu[gun] || {};
  if (id) {
    menu[gun][ogun] = id;
  } else {
    delete menu[gun][ogun];
  }
  depoyaYaz(DEPO.MENU, menu);
  yeniBasarimlariBildir(tumTarifler);
  menuyuGuncelle();
}

/* ---------- Alışveriş listesi ---------- */

/** Menüdeki bütün tariflerin malzemelerini kişi sayısına göre ölçekleyip toplar */
function alisverisListesiOlustur() {
  const kisi = kisiSayisi();
  const toplamlar = new Map();
  const dolap = new Set();

  for (const { tarif } of planlananOgunler()) {
    const oran = kisi / tarif.porsiyon;
    for (const malzeme of tarif.malzemeler) {
      const ad = malzemeAdiniSadelestir(malzeme.ad);
      if (SU_DESENI.test(ad)) continue;
      if (malzeme.miktar === null || DOLAP_MALZEMELERI.has(ad)) {
        dolap.add(ad);
        continue;
      }
      const anahtar = `${ad}|${malzeme.birim}`;
      const kayit = toplamlar.get(anahtar) || { anahtar, ad, birim: malzeme.birim, miktar: 0, tarifler: new Set() };
      kayit.miktar += malzeme.miktar * oran;
      kayit.tarifler.add(tarif.ad);
      toplamlar.set(anahtar, kayit);
    }
  }

  const kalemler = [...toplamlar.values()].sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  return { kalemler, dolap: [...dolap].sort((a, b) => a.localeCompare(b, 'tr')) };
}

function alisverisListesiniCiz() {
  const { kalemler, dolap } = alisverisListesiOlustur();
  const liste = document.getElementById('alisveris-listesi');
  const ozet = document.getElementById('alisveris-ozeti');
  const tikler = depodanOku(DEPO.ALISVERIS_TIKLERI, []);

  if (!kalemler.length) {
    durumGoster(liste, 'bos', 'Menüne tarif ekledikçe alışveriş listen burada oluşacak.');
    ozet.textContent = '';
    document.getElementById('dolap-listesi').textContent = '';
    return;
  }

  const ogeler = kalemler.map((kalem, sira) => {
    const kutuId = `alisveris-${sira}`;
    const kutu = ogeOlustur('input', { type: 'checkbox', id: kutuId, veri: { anahtar: kalem.anahtar } });
    kutu.checked = tikler.includes(kalem.anahtar);
    const metin = ogeOlustur('span', {},
      ogeOlustur('strong', { metin: `${miktarYaz(kalem.miktar)} ${kalem.birim}`.trim() }),
      ` ${kalem.ad} `,
      ogeOlustur('small', { sinif: 'soluk', metin: `(${[...kalem.tarifler].join(', ')})` })
    );
    return ogeOlustur('li', {}, ogeOlustur('label', { for: kutuId }, kutu, metin));
  });
  liste.replaceChildren(...ogeler);

  const alinan = kalemler.filter((k) => tikler.includes(k.anahtar)).length;
  ozet.textContent = `${kisiSayisi()} kişi için ${kalemler.length} kalem · ${alinan} tanesi alındı`;
  document.getElementById('dolap-listesi').textContent = dolap.length
    ? `Evde olduğundan emin ol: ${dolap.join(', ')}.`
    : '';
}

function alisverisMetni() {
  const { kalemler, dolap } = alisverisListesiOlustur();
  const satirlar = kalemler.map((k) => `☐ ${k.ad}: ${miktarYaz(k.miktar)} ${k.birim}`.trim());
  if (dolap.length) satirlar.push('', `Evde olsun: ${dolap.join(', ')}`);
  return `Mutfak Çırağı alışveriş listesi (${kisiSayisi()} kişilik)\n\n${satirlar.join('\n')}`;
}

/* ---------- Rastgele doldurma ---------- */

function bosOgunleriDoldur() {
  const menu = menuyuOku();
  let eklenen = 0;
  for (const gun of GUNLER) {
    menu[gun] = menu[gun] || {};
    const bugunkuler = new Set(Object.values(menu[gun]));
    for (const ogun of OGUNLER) {
      if (tarifHaritasi.has(menu[gun][ogun])) continue;
      const adaylar = tumTarifler.filter((t) =>
        OGUN_KATEGORILERI[ogun].includes(t.kategori) && !bugunkuler.has(t.id));
      const secilen = adaylar[Math.floor(Math.random() * adaylar.length)];
      menu[gun][ogun] = secilen.id;
      bugunkuler.add(secilen.id);
      eklenen++;
    }
  }
  depoyaYaz(DEPO.MENU, menu);
  yeniBasarimlariBildir(tumTarifler);
  menuyuGuncelle();
  bildirimGoster(eklenen ? `${eklenen} boş öğün dolduruldu.` : 'Bütün öğünler zaten dolu.');
}

/* ---------- Olaylar ---------- */

function olaylariBagla() {
  const izgara = document.getElementById('menu-izgara');

  // change: öğün seçimi (21 açılır liste tek dinleyiciyle)
  izgara.addEventListener('change', (olay) => {
    const secim = olay.target;
    if (secim.tagName !== 'SELECT') return;
    ogunuKaydet(secim.dataset.gun, secim.dataset.ogun, secim.value);
  });

  // Sürükle-bırak: liste öğesi sürüklenmeye başlar
  const surukleListesi = document.getElementById('surukle-listesi');
  surukleListesi.addEventListener('dragstart', (olay) => {
    const oge = olay.target.closest('.surukle-ogesi');
    if (!oge) return;
    olay.dataTransfer.setData('text/plain', oge.dataset.id);
    olay.dataTransfer.effectAllowed = 'copy';
    oge.classList.add('suruklenen');
  });
  surukleListesi.addEventListener('dragend', (olay) => {
    olay.target.closest('.surukle-ogesi')?.classList.remove('suruklenen');
  });

  // Öğün kutuları bırakma hedefidir
  izgara.addEventListener('dragover', (olay) => {
    if (!olay.target.closest('.ogun')) return;
    olay.preventDefault(); // bırakmaya izin vermek için gerekli
    olay.dataTransfer.dropEffect = 'copy';
  });
  izgara.addEventListener('dragenter', (olay) => {
    olay.target.closest('.ogun')?.classList.add('surukle-ustunde');
  });
  izgara.addEventListener('dragleave', (olay) => {
    const kutu = olay.target.closest('.ogun');
    if (kutu && !kutu.contains(olay.relatedTarget)) kutu.classList.remove('surukle-ustunde');
  });
  izgara.addEventListener('drop', (olay) => {
    const kutu = olay.target.closest('.ogun');
    if (!kutu) return;
    olay.preventDefault();
    kutu.classList.remove('surukle-ustunde');
    const id = olay.dataTransfer.getData('text/plain');
    // Bırakılan veri başka bir siteden de gelebilir: yalnızca bilinen tarif kimlikleri kabul edilir
    if (!tarifHaritasi.has(id)) {
      bildirimGoster('Buraya yalnızca listedeki tarifleri bırakabilirsin.');
      return;
    }
    ogunuKaydet(kutu.dataset.gun, kutu.dataset.ogun, id);
    bildirimGoster(`${tarifHaritasi.get(id).ad} → ${kutu.dataset.gun} ${kutu.dataset.ogun.toLocaleLowerCase('tr')}`, 'basari');
  });

  document.getElementById('surukle-ara').addEventListener('input', (olay) => {
    surukleListesiniCiz(olay.target.value);
  });

  // Kişi sayısı değişince alışveriş listesi yeniden hesaplanır
  document.getElementById('kisi-sayisi').addEventListener('input', (olay) => {
    const sayi = Number(olay.target.value);
    if (!Number.isInteger(sayi) || sayi < 1 || sayi > 12) return;
    depoyaYaz(DEPO.KISI_SAYISI, sayi);
    alisverisListesiniCiz();
  });
  document.getElementById('kisi-sayisi').addEventListener('change', (olay) => {
    olay.target.value = String(kisiSayisi());
  });

  document.getElementById('rastgele-doldur').addEventListener('click', bosOgunleriDoldur);

  // Menüyü temizle: yanlışlıkla silmeyi önlemek için iki adımlı onay
  const temizleDugmesi = document.getElementById('menuyu-temizle');
  let onayZamanlayicisi = null;
  temizleDugmesi.addEventListener('click', () => {
    if (temizleDugmesi.dataset.onay !== 'bekliyor') {
      temizleDugmesi.dataset.onay = 'bekliyor';
      temizleDugmesi.textContent = 'Emin misin? Tekrar bas';
      onayZamanlayicisi = setTimeout(() => {
        delete temizleDugmesi.dataset.onay;
        temizleDugmesi.textContent = 'Menüyü temizle';
      }, 3000);
      return;
    }
    clearTimeout(onayZamanlayicisi);
    delete temizleDugmesi.dataset.onay;
    temizleDugmesi.textContent = 'Menüyü temizle';
    depoyaYaz(DEPO.MENU, {});
    depoyaYaz(DEPO.ALISVERIS_TIKLERI, []);
    menuyuGuncelle();
    bildirimGoster('Menü temizlendi.');
  });

  // Alışveriş listesindeki tikler kaydedilir
  document.getElementById('alisveris-listesi').addEventListener('change', (olay) => {
    if (olay.target.type !== 'checkbox') return;
    const kutular = [...document.querySelectorAll('#alisveris-listesi input')];
    const tikler = kutular.filter((k) => k.checked).map((k) => k.dataset.anahtar);
    depoyaYaz(DEPO.ALISVERIS_TIKLERI, tikler);
    // Listeyi yeniden çizmek yerine yalnızca özet güncellenir; böylece klavye odağı kaybolmaz
    document.getElementById('alisveris-ozeti').textContent =
      `${kisiSayisi()} kişi için ${kutular.length} kalem · ${tikler.length} tanesi alındı`;
  });

  document.getElementById('tikleri-sifirla').addEventListener('click', () => {
    depoyaYaz(DEPO.ALISVERIS_TIKLERI, []);
    alisverisListesiniCiz();
  });

  // Paylaş düğmesi yalnızca paylaşım menüsü olan cihazlarda (çoğunlukla telefonlarda) görünür
  const paylasDugmesi = document.getElementById('listeyi-paylas');
  if (navigator.share) {
    paylasDugmesi.classList.remove('gizli');
    paylasDugmesi.addEventListener('click', async () => {
      try {
        await navigator.share({ title: 'Alışveriş listesi', text: alisverisMetni() });
      } catch (hata) {
        if (hata.name !== 'AbortError') bildirimGoster('Liste paylaşılamadı; "Kopyala" düğmesini kullanabilirsin.', 'hata');
      }
    });
  }

  document.getElementById('listeyi-kopyala').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(alisverisMetni());
      bildirimGoster('Alışveriş listesi panoya kopyalandı 📋', 'basari');
    } catch (hata) {
      bildirimGoster('Kopyalanamadı. Tarayıcın panoya erişime izin vermiyor olabilir.');
    }
  });

  document.getElementById('listeyi-yazdir').addEventListener('click', () => window.print());
}
