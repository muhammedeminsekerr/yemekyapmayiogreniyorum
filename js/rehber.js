/* =========================================================
   rehber.js – Mutfak rehberi: ölçü çevirici ve mutfak sözlüğü
   ========================================================= */
'use strict';

// Bir ölçünün mililitre karşılığı (su bardağı = 200 ml kabul edilir)
const OLCULER = {
  'su bardağı': 200,
  'çay bardağı': 100,
  'yemek kaşığı': 15,
  'tatlı kaşığı': 10,
  'çay kaşığı': 5
};

// Yaklaşık yoğunluklar (gram / ml). Kuru malzemelerde sıkıştırmaya göre değişir.
const YOGUNLUKLAR = {
  'Su': 1,
  'Süt': 1.03,
  'Yoğurt': 1.05,
  'Sıvı yağ': 0.92,
  'Eritilmiş tereyağı': 0.91,
  'Bal': 1.4,
  'Un': 0.55,
  'Toz şeker': 0.9,
  'Pudra şekeri': 0.6,
  'Pirinç': 0.9,
  'Kırmızı mercimek': 0.85,
  'Kakao': 0.45
};

let sozlukTerimleri = [];

document.addEventListener('DOMContentLoaded', () => {
  ceviriciyiHazirla();
  sozluguYukle();
});

/* ---------- Ölçü çevirici ---------- */

function ceviriciyiHazirla() {
  const form = document.getElementById('cevirici');
  const birimSecimi = document.getElementById('cevir-birim');
  const malzemeSecimi = document.getElementById('cevir-malzeme');

  birimSecimi.replaceChildren(...Object.keys(OLCULER).map((b) => ogeOlustur('option', { value: b, metin: b })));
  malzemeSecimi.replaceChildren(...Object.keys(YOGUNLUKLAR).map((m) => ogeOlustur('option', { value: m, metin: m })));
  malzemeSecimi.value = 'Un';

  // Hem yazarken (input) hem seçim değişince (change) hesaplanır
  form.addEventListener('input', hesapla);
  form.addEventListener('change', hesapla);
  form.addEventListener('submit', (olay) => olay.preventDefault());
  hesapla();
}

function hesapla() {
  const miktar = Number(document.getElementById('cevir-miktar').value);
  const birim = document.getElementById('cevir-birim').value;
  const malzeme = document.getElementById('cevir-malzeme').value;
  const sonuc = document.getElementById('cevir-sonuc');

  if (!Number.isFinite(miktar) || miktar <= 0 || miktar > 50) {
    sonuc.textContent = '0 ile 50 arasında bir miktar gir.';
    return;
  }
  const ml = miktar * OLCULER[birim];
  const gram = ml * YOGUNLUKLAR[malzeme];
  const gramMetni = gram < 10 ? gram.toFixed(1).replace('.', ',') : String(Math.round(gram));
  sonuc.textContent = `${miktarYaz(miktar)} ${birim} ${malzeme.toLocaleLowerCase('tr')} ≈ ${gramMetni} gram (${Math.round(ml)} ml)`;
}

/* ---------- Mutfak sözlüğü (data/sozluk.json) ---------- */

async function sozluguYukle() {
  const liste = document.getElementById('sozluk-listesi');
  durumGoster(liste, 'yukleniyor', 'Sözlük yükleniyor…');
  try {
    const yanit = await fetch('data/sozluk.json');
    if (!yanit.ok) throw new Error(`Sözlük dosyası okunamadı (HTTP ${yanit.status}).`);
    const veri = await yanit.json();
    sozlukTerimleri = veri.terimler;
    sozluguCiz('');
    document.getElementById('sozluk-ara').addEventListener('input', geciktir((olay) => {
      sozluguCiz(olay.target.value);
    }, 200));
  } catch (hata) {
    durumGoster(liste, 'hata', hataMesajiUret(hata), sozluguYukle);
  }
}

function sozluguCiz(aranan) {
  const liste = document.getElementById('sozluk-listesi');
  const kelime = aramaIcinSadelestir(aranan);
  const sonuc = sozlukTerimleri.filter((t) =>
    !kelime || aramaIcinSadelestir(`${t.terim} ${t.aciklama}`).includes(kelime));

  document.getElementById('sozluk-sayisi').textContent = `${sonuc.length} terim`;
  if (!sonuc.length) {
    durumGoster(liste, 'bos', 'Bu terimi bulamadık. Başka bir kelime dene.');
    return;
  }
  // <dl> içinde <div> gruplaması HTML5'te geçerlidir
  liste.replaceChildren(...sonuc.map((t) =>
    ogeOlustur('div', { sinif: 'sozluk-ogesi' },
      ogeOlustur('dt', { metin: t.terim }),
      ogeOlustur('dd', { metin: t.aciklama }))));
}
