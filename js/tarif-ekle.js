/* =========================================================
   tarif-ekle.js – Kendi tarifini ekleme sayfası (tarif-ekle.html)
   - Malzeme ve adım satırları JavaScript ile eklenir ve silinir.
   - Kullanıcı girdisi ekrana yalnızca textContent ile yazılır.
   ========================================================= */
'use strict';

const BIRIMLER = ['', 'adet', 'su bardağı', 'çay bardağı', 'yemek kaşığı', 'tatlı kaşığı', 'çay kaşığı',
  'gram', 'kilogram', 'mililitre', 'litre', 'paket', 'demet', 'diş', 'dilim', 'tutam'];
const EN_FAZLA_SATIR = 30;   // malzeme ve adım sayısı için üst sınır
let satirSayaci = 0;         // her satıra benzersiz numara verir (label ile input'u eşleştirmek için)

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('tarif-formu');

  // Boş form iki adım ve üç malzeme satırıyla başlar
  for (let i = 0; i < 3; i++) malzemeSatiriEkle();
  for (let i = 0; i < 2; i++) adimSatiriEkle();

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

  kendiTarifListesiniCiz();
});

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
    ogeOlustur('img', { src: tarif.gorsel.kucuk, alt: '', width: 56, height: 56 }),
    ogeOlustur('div', { sinif: 'kendi-tarif__bilgi' },
      ogeOlustur('a', { href: `tarif.html?id=${encodeURIComponent(tarif.id)}`, metin: tarif.ad }),
      ogeOlustur('span', { metin: `${KATEGORI_SIMGELERI[tarif.kategori]} ${tarif.kategori} · ⏱ ${sureYaz(toplamSure(tarif))}` })))));
}
