/* =========================================================
   iletisim.js – Form doğrulama, taslak kaydetme ve geri bildirim
   - HTML'deki required / type="email" / minlength nitelikleri korunur,
     form "novalidate" olduğu için mesajları JS gösterir.
   - Hata mesajları ilgili alanın hemen altına yazılır.
   - Kullanıcı girdisi ekrana yalnızca textContent ile yazılır.
   ========================================================= */
'use strict';

const ALANLAR = ['adSoyad', 'eposta', 'konu', 'tarifAdi', 'mesaj', 'onay'];
const AD_DESENI = /^[a-zA-ZçğıöşüÇĞİÖŞÜâîûÂÎÛ\s'.-]+$/;
const EPOSTA_DESENI = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const dokunulanAlanlar = new Set();
let gonderimDenendi = false;

/** Her alan için hata mesajı döndüren kurallar ("" = geçerli) */
const KURALLAR = {
  adSoyad(alan) {
    const deger = alan.value.trim();
    if (!deger) return 'Adını ve soyadını yazmalısın.';
    if (deger.length < 3) return 'Ad soyad en az 3 karakter olmalı.';
    if (!AD_DESENI.test(deger)) return 'Ad soyad yalnızca harflerden oluşmalı.';
    return '';
  },
  eposta(alan) {
    const deger = alan.value.trim();
    if (!deger) return 'E-posta adresini yazmalısın.';
    if (alan.validity.typeMismatch || !EPOSTA_DESENI.test(deger)) return 'Geçerli bir e-posta adresi yaz (ör. ad@ornek.com).';
    return '';
  },
  konu(alan) {
    return alan.value ? '' : 'Bir konu seçmelisin.';
  },
  tarifAdi(alan) {
    const tarifOnerisiMi = document.getElementById('konu').value === 'Tarif önerisi';
    if (tarifOnerisiMi && alan.value.trim().length < 3) return 'Önerdiğin tarifin adını yaz (en az 3 karakter).';
    return '';
  },
  mesaj(alan) {
    const uzunluk = alan.value.trim().length;
    if (!uzunluk) return 'Mesaj alanı boş bırakılamaz.';
    if (uzunluk < 20) return `Mesajın en az 20 karakter olmalı (şu an ${uzunluk}).`;
    return '';
  },
  onay(alan) {
    return alan.checked ? '' : 'Devam etmek için bu kutuyu işaretlemelisin.';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('iletisim-formu');
  taslagiGeriYukle(form);
  karakterSayaciniGuncelle();
  tarifAdiZorunlulugunuAyarla();
  gonderilenleriCiz();

  const taslagiKaydet = geciktir(() => taslagiKaydetHemen(form), 400);

  // input: yazdıkça sayaç, taslak ve (dokunulmuşsa) anlık doğrulama
  form.addEventListener('input', (olay) => {
    const ad = olay.target.name;
    if (ad === 'mesaj') karakterSayaciniGuncelle();
    if (dokunulanAlanlar.has(ad) || gonderimDenendi) alaniDogrula(ad);
    taslagiKaydet();
  });

  // change: konu değişince tarif adı zorunluluğu güncellenir
  form.addEventListener('change', (olay) => {
    if (olay.target.name === 'konu') {
      tarifAdiZorunlulugunuAyarla();
      if (dokunulanAlanlar.has('tarifAdi') || gonderimDenendi) alaniDogrula('tarifAdi');
    }
    if (ALANLAR.includes(olay.target.name) && (dokunulanAlanlar.has(olay.target.name) || gonderimDenendi)) {
      alaniDogrula(olay.target.name);
    }
    taslagiKaydet();
  });

  // focusout: kullanıcı alandan çıkınca o alan doğrulanır
  form.addEventListener('focusout', (olay) => {
    const ad = olay.target.name;
    if (!ALANLAR.includes(ad) || ad === 'onay') return;
    dokunulanAlanlar.add(ad);
    alaniDogrula(ad);
  });

  // submit: tarayıcının varsayılan gönderimi durdurulur, JS ile doğrulanır
  form.addEventListener('submit', (olay) => {
    olay.preventDefault();
    gonderimDenendi = true;
    const hataliAlanlar = ALANLAR.filter((ad) => !alaniDogrula(ad));
    if (hataliAlanlar.length) {
      document.getElementById(hataliAlanlar[0]).focus();
      bildirimGoster(`Lütfen ${hataliAlanlar.length} alanı düzelt.`);
      return;
    }
    basariliGonderim(form);
  });

  // reset: "Formu temizle"
  form.addEventListener('reset', () => {
    // Tarayıcı alanları temizledikten sonra çalışsın diye bir sonraki adıma bırakılır
    setTimeout(() => formuSifirla(form), 0);
  });

  document.getElementById('taslagi-sil').addEventListener('click', () => {
    form.reset();
  });
});

/* ---------- Doğrulama ---------- */

/** Alanı doğrular, mesajı alanın altına yazar. Geçerliyse true döndürür. */
function alaniDogrula(ad) {
  const alan = document.getElementById(ad);
  const hataMesaji = KURALLAR[ad](alan);
  const kutu = alan.closest('.form-alan');
  document.getElementById(`${ad}-hata`).textContent = hataMesaji;
  alan.setAttribute('aria-invalid', String(Boolean(hataMesaji)));
  kutu.classList.toggle('gecersiz', Boolean(hataMesaji));
  kutu.classList.toggle('gecerli', !hataMesaji && ad !== 'onay' && (ad !== 'tarifAdi' || alan.value.trim() !== ''));
  return !hataMesaji;
}

function tarifAdiZorunlulugunuAyarla() {
  const zorunlu = document.getElementById('konu').value === 'Tarif önerisi';
  const alan = document.getElementById('tarifAdi');
  alan.required = zorunlu;
  alan.setAttribute('aria-required', String(zorunlu));
  document.getElementById('tarif-zorunlu').classList.toggle('gizli', !zorunlu);
}

function karakterSayaciniGuncelle() {
  const mesaj = document.getElementById('mesaj');
  document.getElementById('mesaj-sayac').textContent = `${mesaj.value.length} / ${mesaj.maxLength}`;
}

/* ---------- Taslak (localStorage) ---------- */

function taslagiKaydetHemen(form) {
  const veri = new FormData(form);
  const taslak = {
    adSoyad: veri.get('adSoyad') || '',
    eposta: veri.get('eposta') || '',
    konu: veri.get('konu') || '',
    tarifAdi: veri.get('tarifAdi') || '',
    mesaj: veri.get('mesaj') || '',
    puan: veri.get('puan') || ''
  };
  const bosMu = Object.values(taslak).every((d) => !d);
  if (bosMu) {
    localStorage.removeItem(DEPO.FORM_TASLAGI);
  } else {
    depoyaYaz(DEPO.FORM_TASLAGI, taslak);
  }
}

function taslagiGeriYukle(form) {
  const taslak = depodanOku(DEPO.FORM_TASLAGI, null);
  if (!taslak || typeof taslak !== 'object') return;
  for (const ad of ['adSoyad', 'eposta', 'tarifAdi', 'mesaj']) {
    if (typeof taslak[ad] === 'string') form.elements[ad].value = taslak[ad];
  }
  const konuSecimi = form.elements.konu;
  if ([...konuSecimi.options].some((o) => o.value === taslak.konu)) konuSecimi.value = taslak.konu;
  if (taslak.puan) {
    const radyo = [...form.elements.puan].find((r) => r.value === taslak.puan);
    if (radyo) radyo.checked = true;
  }
  document.getElementById('taslak-bilgisi').classList.remove('gizli');
}

/* ---------- Gönderim ---------- */

function basariliGonderim(form) {
  const veri = new FormData(form);
  const adSoyad = veri.get('adSoyad').trim();
  const kayit = {
    tarih: new Date().toISOString(),
    adSoyad,
    konu: veri.get('konu'),
    tarifAdi: (veri.get('tarifAdi') || '').trim(),
    mesaj: veri.get('mesaj').trim().slice(0, 140)
  };

  const gonderilenler = depodanOku(DEPO.GONDERILENLER, []);
  gonderilenler.unshift(kayit);
  depoyaYaz(DEPO.GONDERILENLER, gonderilenler.slice(0, 5));

  // Kullanıcının adı textContent ile yazılır: "<script>" yazsa bile düz metin görünür
  const basariAlani = document.getElementById('basari-alani');
  basariAlani.replaceChildren(ogeOlustur('div', { sinif: 'basari-mesaji', role: 'status' },
    ogeOlustur('h2', { metin: `Teşekkürler, ${adSoyad}! 🎉` }),
    ogeOlustur('p', { metin: `"${kayit.konu}" konulu mesajını aldık. En kısa sürede ${veri.get('eposta').trim()} adresine dönüş yapacağız.` })
  ));
  basariAlani.classList.remove('gizli');
  basariAlani.focus();

  form.reset();
  gonderilenleriCiz();
  bildirimGoster('Mesajın gönderildi ✓', 'basari');
}

function formuSifirla(form) {
  dokunulanAlanlar.clear();
  gonderimDenendi = false;
  ALANLAR.forEach((ad) => {
    document.getElementById(`${ad}-hata`).textContent = '';
    document.getElementById(ad).removeAttribute('aria-invalid');
    document.getElementById(ad).closest('.form-alan').classList.remove('gecersiz', 'gecerli');
  });
  localStorage.removeItem(DEPO.FORM_TASLAGI);
  document.getElementById('taslak-bilgisi').classList.add('gizli');
  karakterSayaciniGuncelle();
  tarifAdiZorunlulugunuAyarla();
}

function gonderilenleriCiz() {
  const liste = document.getElementById('gonderilenler');
  const gonderilenler = depodanOku(DEPO.GONDERILENLER, []);
  if (!Array.isArray(gonderilenler) || !gonderilenler.length) {
    durumGoster(liste, 'bos', 'Henüz bir mesaj göndermedin.');
    return;
  }
  liste.replaceChildren(...gonderilenler.map((k) => {
    const tarih = new Date(k.tarih);
    const baslik = k.tarifAdi ? `${k.konu}: ${k.tarifAdi}` : k.konu;
    return ogeOlustur('li', {},
      ogeOlustur('time', { datetime: k.tarih, metin: tarih.toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }) }),
      ogeOlustur('strong', { metin: baslik }),
      ogeOlustur('p', { sinif: 'soluk', metin: k.mesaj }));
  }));
}
