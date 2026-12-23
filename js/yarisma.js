/* =========================================================
   yarisma.js – Mutfak yarışması
   ---------------------------------------------------------
   Sorular elle yazılmadı; sitedeki verilerden üretilir:
   - terim:  data/sozluk.json   (açıklamayı oku, terimi bul)
   - foto:   data/yarisma.json  (fotoğraftaki yemeği bul)
   - yore:   data/harita.json   (yemeğin bölgesini bul)
   Cevap verilince kart, CSS'teki rotateY ile arkasını döner.
   ========================================================= */
'use strict';

const SORU_SAYISI = 10;
const SIK_SAYISI = 4;
const KARISIK_DAGILIM = { terim: 5, foto: 3, yore: 2 };

let yarismaVerisi = null;
let oyun = null; // { konu, sorular, sira, dogru, yanlislar }

document.addEventListener('DOMContentLoaded', yarismayiHazirla);

/* ---------- Soru üretimi (DOM'a dokunmayan, test edilen fonksiyonlar) ---------- */

/** Fisher-Yates karıştırması: diziyi bozmadan karışık bir kopyasını verir */
function karistirilmis(dizi, rastgele = Math.random) {
  const kopya = [...dizi];
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(rastgele() * (i + 1));
    [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
  }
  return kopya;
}

/** Açıklamasının içinde kendi adı geçen terimler sorulmaz; cevap soruda yazılı olurdu */
function terimSorulabilirMi({ terim, aciklama }) {
  const metin = aramaIcinSadelestir(aciklama);
  return !aramaIcinSadelestir(terim).split(' ')
    .some((kelime) => kelime.length > 3 && metin.includes(kelime.slice(0, 5)));
}

/** Doğru cevaba üç yanlış şık ekleyip karıştırır */
function siklariHazirla(dogru, havuz, rastgele = Math.random) {
  const yanlislar = karistirilmis(havuz.filter((x) => x !== dogru), rastgele).slice(0, SIK_SAYISI - 1);
  return karistirilmis([dogru, ...yanlislar], rastgele);
}

function terimSorulari(terimler, rastgele = Math.random) {
  const adlar = terimler.map((t) => t.terim);
  return karistirilmis(terimler.filter(terimSorulabilirMi), rastgele).map((t) => ({
    tur: 'terim', soru: 'Bu açıklama hangi mutfak terimini anlatıyor?', metin: t.aciklama, dogru: t.terim,
    siklar: siklariHazirla(t.terim, adlar, rastgele), aciklama: t.aciklama,
    baglanti: { adres: 'rehber.html', yazi: 'Mutfak sözlüğüne git' }
  }));
}

function fotoSorulari(tarifler, rastgele = Math.random) {
  const adlar = tarifler.map((t) => t.ad);
  return karistirilmis(tarifler, rastgele).map((t) => ({
    tur: 'foto', soru: 'Fotoğraftaki yemek hangisi?', gorsel: t.gorsel.buyuk, dogru: t.ad,
    siklar: siklariHazirla(t.ad, adlar, rastgele), aciklama: t.ozet,
    baglanti: { adres: `tarif.html?id=${encodeURIComponent(t.id)}`, yazi: 'Tarifine bak' }
  }));
}

function yoreSorulari(harita, tarifSozlugu, rastgele = Math.random) {
  const bolgeAdlari = harita.bolgeler.map((b) => b.ad);
  const sorular = harita.bolgeler.flatMap((b) => b.yemekler
    .filter((y) => y.soru && tarifSozlugu[y.tarif])
    .map((y) => ({
      tur: 'yore', soru: `${y.soru} en çok hangi bölgemizle anılır?`, dogru: b.ad,
      siklar: siklariHazirla(b.ad, bolgeAdlari, rastgele), aciklama: y.neden,
      baglanti: { adres: `harita.html?bolge=${b.id}`, yazi: 'Haritada gör' }
    })));
  return karistirilmis(sorular, rastgele);
}

/** Seçilen konuya göre on soru seçer */
function sorulariSec(konu, havuzlar, rastgele = Math.random) {
  if (konu !== 'karisik') return havuzlar[konu].slice(0, SORU_SAYISI);
  const secilen = Object.entries(KARISIK_DAGILIM).flatMap(([tur, sayi]) => havuzlar[tur].slice(0, sayi));
  return karistirilmis(secilen, rastgele);
}

function sonucMesaji(dogru) {
  if (dogru === SORU_SAYISI) return 'Hepsi doğru! Bu mutfağın ustası sensin.';
  if (dogru >= 7) return 'Çok iyi! Kalfalık yolunda ilerliyorsun.';
  if (dogru >= 4) return 'Fena değil. Yanlışlarına bir göz at, bir tur daha dene.';
  return 'Her usta çıraklıkla başlar. Aşağıdakilere bak, sonra yeniden dene.';
}

/* ---------- Yükleme ---------- */

async function yarismayiHazirla() {
  document.getElementById('yarisma-formu').addEventListener('submit', (olay) => {
    olay.preventDefault();
    oyunuBaslat(new FormData(olay.currentTarget).get('konu'));
  });
  rekoruYaz();
}

/** Veri ilk oyunda bir kez çekilir, sonraki oyunlarda yeniden kullanılır */
async function yarismaVerisiniGetir() {
  if (yarismaVerisi) return yarismaVerisi;
  const jsonGetir = async (yol) => {
    const yanit = await fetch(yol);
    if (!yanit.ok) throw new Error(`${yol} okunamadı (HTTP ${yanit.status}).`);
    return yanit.json();
  };
  const [sozluk, harita, liste, { tarifler }] = await Promise.all([
    jsonGetir('data/sozluk.json'), jsonGetir('data/harita.json'), jsonGetir('data/yarisma.json'), tarifleriGetir()
  ]);
  yarismaVerisi = {
    terimler: sozluk.terimler,
    harita,
    tarifSozlugu: Object.fromEntries(tarifler.map((t) => [t.id, t])),
    fotoTarifleri: liste.fotograflar.map((id) => tarifler.find((t) => t.id === id)).filter(Boolean)
  };
  return yarismaVerisi;
}

/* ---------- Oyun ---------- */

async function oyunuBaslat(konu) {
  const alan = document.getElementById('yarisma-alani');
  document.getElementById('yarisma-giris').classList.add('gizli');
  alan.classList.remove('gizli');
  durumGoster(alan, 'yukleniyor', 'Sorular hazırlanıyor…');
  try {
    const veri = await yarismaVerisiniGetir();
    const havuzlar = {
      terim: terimSorulari(veri.terimler),
      foto: fotoSorulari(veri.fotoTarifleri),
      yore: yoreSorulari(veri.harita, veri.tarifSozlugu)
    };
    oyun = { konu, sorular: sorulariSec(konu, havuzlar), sira: 0, dogru: 0, yanlislar: [] };
    soruyuCiz();
  } catch (hata) {
    durumGoster(alan, 'hata', hataMesajiUret(hata), () => oyunuBaslat(konu));
  }
}

function soruyuCiz() {
  const soru = oyun.sorular[oyun.sira];
  const alan = document.getElementById('yarisma-alani');

  let gorsel = null;
  if (soru.gorsel) {
    // Alt metin cevabı söylemez; ekran okuyucu kullananlar "Mutfak terimleri" konusunu seçebilir
    gorsel = ogeOlustur('img', { sinif: 'yarisma-kart__foto', src: soru.gorsel, alt: 'Sorudaki yemeğin fotoğrafı', width: 320, height: 320 });
    gorselHatasiniYakala(gorsel);
  }

  const siklar = ogeOlustur('ul', { sinif: 'yarisma-siklar' }, soru.siklar.map((sik) =>
    ogeOlustur('li', {}, ogeOlustur('button', { type: 'button', sinif: 'yarisma-sik', veri: { sik }, metin: sik }))));
  siklar.addEventListener('click', (olay) => {
    const dugme = olay.target.closest('[data-sik]');
    if (dugme) cevapla(dugme.dataset.sik);
  });

  const baslik = ogeOlustur('h2', { id: 'yarisma-soru', tabindex: '-1', metin: soru.soru });
  const on = ogeOlustur('div', { sinif: `yarisma-kart__yuz yarisma-kart__on${gorsel ? ' yarisma-kart__on--fotolu' : ''}`, id: 'kart-on' },
    gorsel,
    ogeOlustur('div', { sinif: 'yarisma-kart__govde' },
      baslik,
      soru.metin ? ogeOlustur('blockquote', { metin: soru.metin }) : null,
      siklar));
  const arka = ogeOlustur('div', { sinif: 'yarisma-kart__yuz yarisma-kart__arka', id: 'kart-arka', inert: true });

  alan.replaceChildren(
    ilerlemeOlustur(),
    ogeOlustur('div', { sinif: 'yarisma-sahne', veri: { kalan: Math.min(2, oyun.sorular.length - oyun.sira - 1) } },
      ogeOlustur('div', { sinif: 'yarisma-kart', id: 'yarisma-kart' }, on, arka)));
  baslik.focus({ preventScroll: true });
  // Telefonda önceki kartın altındaki düğmeye inilmişse yeni sorunun başına dönülür
  if (alan.getBoundingClientRect().top < 0) alan.scrollIntoView({ block: 'start' });
}

/** Üstteki on nokta: doğru yeşil, yanlış kırmızı, şimdiki soru çerçeveli */
function ilerlemeOlustur() {
  const noktalar = oyun.sorular.map((soru, i) => {
    let durum = '';
    if (i < oyun.sira) durum = oyun.yanlislar.some((y) => y.soru === soru) ? ' yanlis' : ' dogru';
    else if (i === oyun.sira) durum = ' simdi';
    return ogeOlustur('span', { sinif: `yarisma-nokta${durum}` });
  });
  return ogeOlustur('div', { sinif: 'yarisma-ilerleme' },
    ogeOlustur('p', { metin: `Soru ${oyun.sira + 1} / ${oyun.sorular.length}` }),
    ogeOlustur('div', { sinif: 'yarisma-noktalar', 'aria-hidden': 'true' }, noktalar),
    ogeOlustur('p', { metin: `${oyun.dogru} doğru` }));
}

function cevapla(sik) {
  const kart = document.getElementById('yarisma-kart');
  if (kart.classList.contains('dondu')) return; // aynı soruya iki kez cevap verilemez
  const soru = oyun.sorular[oyun.sira];
  const dogruMu = sik === soru.dogru;
  if (dogruMu) oyun.dogru++;
  else oyun.yanlislar.push({ soru, cevap: sik });

  const sonMu = oyun.sira === oyun.sorular.length - 1;
  const ileri = ogeOlustur('button', { type: 'button', sinif: 'dugme', metin: sonMu ? 'Sonucu gör' : 'Sıradaki soru' });
  ileri.addEventListener('click', () => {
    oyun.sira++;
    if (sonMu) sonucuCiz();
    else soruyuCiz();
  });

  const arka = document.getElementById('kart-arka');
  arka.classList.add(dogruMu ? 'dogru' : 'yanlis');
  arka.replaceChildren(...[
    ogeOlustur('p', { sinif: 'yarisma-kart__hukum', metin: dogruMu ? '✓ Doğru!' : '✗ Bu sefer olmadı' }),
    ogeOlustur('p', { sinif: 'yarisma-kart__cevap', metin: soru.dogru }),
    dogruMu ? null : ogeOlustur('p', { metin: `Senin cevabın: ${sik}` }),
    ogeOlustur('p', { metin: soru.aciklama }),
    ogeOlustur('div', { sinif: 'dugme-grubu' }, ileri,
      ogeOlustur('a', { sinif: 'dugme dugme--sade', href: soru.baglanti.adres, target: '_blank', rel: 'noopener', metin: soru.baglanti.yazi }))
  ].filter(Boolean)); // doğru cevapta "Senin cevabın" satırı yoktur (null), listeden çıkarılır

  // Görünmeyen yüz inert olur: ne klavyeyle gezilir ne ekran okuyucu okur
  document.getElementById('kart-on').inert = true;
  arka.inert = false;
  kart.classList.add('dondu');
  ileri.focus({ preventScroll: true });
}

/* ---------- Sonuç ve rekor ---------- */

function sonucuCiz() {
  const eskiRekor = depodanOku(DEPO.YARISMA_REKORU, 0);
  const yeniRekor = oyun.dogru > eskiRekor;
  if (yeniRekor) depoyaYaz(DEPO.YARISMA_REKORU, oyun.dogru);

  const tekrar = ogeOlustur('button', { type: 'button', sinif: 'dugme', metin: 'Yeniden yarış' });
  tekrar.addEventListener('click', () => oyunuBaslat(oyun.konu));
  const konuDegistir = ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--sade', metin: 'Konu değiştir' });
  konuDegistir.addEventListener('click', girisiGoster);

  const baslik = ogeOlustur('h2', { tabindex: '-1', metin: `${SORU_SAYISI} soruda ${oyun.dogru} doğru` });
  document.getElementById('yarisma-alani').replaceChildren(
    ogeOlustur('section', { sinif: 'panel yarisma-sonuc' },
      ogeOlustur('div', { sinif: 'yarisma-tabak', 'aria-hidden': 'true' },
        ogeOlustur('strong', { metin: oyun.dogru }), ogeOlustur('span', { metin: `/ ${SORU_SAYISI}` })),
      baslik,
      ogeOlustur('p', { metin: sonucMesaji(oyun.dogru) }),
      yeniRekor ? ogeOlustur('p', { sinif: 'yarisma-rekor-yazisi', metin: `Yeni rekorun: ${oyun.dogru} doğru` }) : null,
      ogeOlustur('div', { sinif: 'dugme-grubu' }, tekrar, konuDegistir),
      oyun.yanlislar.length ? ogeOlustur('h3', { metin: 'Yanlışların' }) : null,
      oyun.yanlislar.length ? ogeOlustur('ul', { sinif: 'yarisma-yanlislar' }, oyun.yanlislar.map(({ soru }) =>
        ogeOlustur('li', {},
          ogeOlustur('strong', { metin: `${soru.tur === 'yore' ? `${soru.soru} ` : ''}${soru.dogru}` }),
          ogeOlustur('span', { metin: ` ${soru.aciklama} ` }),
          ogeOlustur('a', { href: soru.baglanti.adres, metin: soru.baglanti.yazi })))) : null));
  rekoruYaz();
  baslik.focus({ preventScroll: true });
}

function girisiGoster() {
  document.getElementById('yarisma-alani').classList.add('gizli');
  document.getElementById('yarisma-giris').classList.remove('gizli');
  document.querySelector('#yarisma-formu input:checked').focus();
}

function rekoruYaz() {
  const rekor = depodanOku(DEPO.YARISMA_REKORU, 0);
  document.getElementById('yarisma-rekor').textContent = rekor
    ? `En iyi sonucun: ${SORU_SAYISI} soruda ${rekor} doğru.`
    : 'Henüz rekorun yok; ilk turu oyna, en iyi sonucun burada kalsın.';
}
