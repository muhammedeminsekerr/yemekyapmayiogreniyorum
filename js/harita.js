/* =========================================================
   harita.js – Türkiye yemek haritası (3D, animasyonlu)
   ---------------------------------------------------------
   Kütüphane kullanılmadı. Harita üç parçadan oluşur:
   - Bölgeler: data/harita.json'daki sınırlardan üretilen SVG'ler
   - 3D görünüm: CSS'teki perspective + rotateX/rotateZ/translateZ;
     JavaScript yalnızca --egim ve --donus değişkenlerini değiştirir
   - Yemek turu: servis motoru, requestAnimationFrame ile bölgeden
     bölgeye ilerler; vardığı bölge kendiliğinden seçilir
   ========================================================= */
'use strict';

const SVG_ADRESI = 'http://www.w3.org/2000/svg';
const EGIM = { baslangic: 46, enAz: 15, enCok: 62 };
const DONUS = { enAz: -40, enCok: 40, adim: 12 };
const KENAR_KATMANI = 12;      // bölgenin kalınlığı: aynı şekil 12 kez, her seferinde biraz aşağıda çizilir
const SURUKLEME_ESIGI = 6;     // bundan kısa hareket tıklama sayılır (piksel)
const YOL_SURESI = 1500;       // turda iki bölge arası (ms)
const MOLA_SURESI = 3400;      // turda her bölgede bekleme (ms)

let haritaVerisi = null;
let tarifSozlugu = {};         // id → tarif
let seciliBolge = null;
let egim = EGIM.baslangic;
let donus = 0;
let ucBoyutlu = true;
let turNumarasi = 0;           // her tur bir numara alır; numara değişince eski tur kendini durdurur
let turSuruyor = false;

document.addEventListener('DOMContentLoaded', haritayiYukle);

/* ---------- Hesaplar (DOM'a dokunmayan, test edilen fonksiyonlar) ---------- */

/** Değeri iki sınır arasında tutar */
function sinirla(deger, enAz, enCok) {
  return Math.min(enCok, Math.max(enAz, deger));
}

/** Yavaş başlayıp yavaş biten hareket: 0 → 0, 0.5 → 0.5, 1 → 1 */
function yumusat(t) {
  return t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
}

/** İki durak arasındaki yay: t = 0 ilk durak, t = 1 ikinci durak (ikinci derece Bézier eğrisi) */
function yayNoktasi([x1, y1], [x2, y2], t) {
  const ortaX = (x1 + x2) / 2;
  const ortaY = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.18; // yay yukarı doğru bombeli
  const k = 1 - t;
  return [
    k * k * x1 + 2 * k * t * ortaX + t * t * x2,
    k * k * y1 + 2 * k * t * ortaY + t * t * y2
  ];
}

/* ---------- Yükleme ---------- */

async function haritayiYukle() {
  const detay = document.getElementById('harita-detay');
  durumGoster(detay, 'yukleniyor', 'Harita hazırlanıyor…');
  try {
    const [yanit, tarifVerisi] = await Promise.all([fetch('data/harita.json'), tarifleriGetir()]);
    if (!yanit.ok) throw new Error(`Harita dosyası okunamadı (HTTP ${yanit.status}).`);
    haritaVerisi = await yanit.json();
    tarifSozlugu = Object.fromEntries(tarifVerisi.tarifler.map((t) => [t.id, t]));
    haritayiCiz();
    cipleriCiz();
    haritaKontrolleriniDinle();
    document.getElementById('harita-not').textContent =
      `${haritaVerisi.kaynak} Yemeklerin çoğu artık her yerde pişiyor; harita, en çok hangi yöreyle anıldıklarını gösterir.`;
    // Adreste ?bolge=ege varsa o bölge, yoksa ilk bölge açılır
    const istenen = new URLSearchParams(location.search).get('bolge');
    bolgeSec(haritaVerisi.bolgeler.some((b) => b.id === istenen) ? istenen : 'karadeniz', false);
  } catch (hata) {
    durumGoster(detay, 'hata', hataMesajiUret(hata), haritayiYukle);
  }
}

/* ---------- Haritanın çizimi ---------- */

/** createElement'in SVG karşılığı */
function svgOlustur(etiket, nitelikler = {}, ...cocuklar) {
  const oge = document.createElementNS(SVG_ADRESI, etiket);
  for (const [ad, deger] of Object.entries(nitelikler)) oge.setAttribute(ad, deger);
  oge.append(...cocuklar);
  return oge;
}

/** Bölgenin yan yüzü: aynı şeklin alt alta kopyaları. CSS her kopyayı --k kadar kaydırır. */
function kenarKatmanlari(yol) {
  return Array.from({ length: KENAR_KATMANI }, (_, i) => {
    const katman = svgOlustur('path', { d: yol, class: 'harita-kenar' });
    katman.style.setProperty('--k', KENAR_KATMANI - i);
    return katman;
  });
}

function haritayiCiz() {
  const tabla = document.getElementById('harita-tabla');
  const { genislik, yukseklik, bolgeler } = haritaVerisi;
  const kutu = `0 0 ${genislik} ${yukseklik}`;

  // En altta fayans masa, üstünde bütün ülkenin kalınlığı
  const taban = svgOlustur('svg', { viewBox: kutu, class: 'harita-taban' },
    ...bolgeler.flatMap((b) => kenarKatmanlari(b.yol)));

  const parcalar = bolgeler.map((bolge, sira) => {
    const ust = svgOlustur('path', { d: bolge.yol, class: 'harita-ust' });
    ust.dataset.bolge = bolge.id;
    const parca = svgOlustur('svg', { viewBox: kutu, class: `harita-bolge harita-bolge--${bolge.id}` },
      ...kenarKatmanlari(bolge.yol), ust);
    parca.id = `parca-${bolge.id}`;
    parca.style.setProperty('--sira', sira);
    return parca;
  });

  tabla.replaceChildren(ogeOlustur('div', { sinif: 'harita-masa' }), taban, ...parcalar,
    ...bolgeler.map(tabakOlustur),
    ogeOlustur('div', { sinif: 'harita-motor', id: 'harita-motor' }, ogeOlustur('span', { metin: '🛵' })));
  gorunumuUygula();
}

/** Bölgenin üstünde dik duran tabak: yörenin yemeği, adı ve seçilince tüten buharı */
function tabakOlustur(bolge, sira) {
  const tarif = tarifSozlugu[bolge.tabak];
  // Fotoğrafı olmayan yemeğin kapağında yalnızca çizimin olduğu kısım tabağa sığacak şekilde büyütülür
  const gorsel = ogeOlustur('img', { sinif: tarif.gorsel.kapak ? 'harita-tabak__cizim' : null, src: tarif.gorsel.kucuk, alt: gorselAltMetni(tarif), width: 80, height: 80, draggable: 'false' });
  gorselHatasiniYakala(gorsel);
  const tabak = ogeOlustur('div', { sinif: 'harita-tabak', id: `tabak-${bolge.id}`, veri: { bolge: bolge.id } },
    ogeOlustur('div', { sinif: 'harita-tabak__ic' },
      ogeOlustur('span', { sinif: 'harita-tabak__buhar' }, ogeOlustur('i'), ogeOlustur('i'), ogeOlustur('i')),
      ogeOlustur('span', { sinif: 'harita-tabak__foto' }, gorsel),
      ogeOlustur('span', { sinif: 'harita-tabak__ad', metin: bolge.ad })));
  konumla(tabak, bolge.konum);
  tabak.style.setProperty('--sira', sira);
  return tabak;
}

/** Haritadaki bir noktayı (0-1000, 0-430) yüzdeye çevirir; böylece her ekran boyunda doğru yerde durur */
function konumla(oge, [x, y]) {
  oge.style.left = `${(x / haritaVerisi.genislik) * 100}%`;
  oge.style.top = `${(y / haritaVerisi.yukseklik) * 100}%`;
}

/** Açıları CSS değişkenlerine yazar; dönüşümleri CSS yapar */
function gorunumuUygula() {
  const tabla = document.getElementById('harita-tabla');
  const e = ucBoyutlu ? egim : 0;
  const d = ucBoyutlu ? donus : 0;
  const radyan = (d * Math.PI) / 180;
  tabla.style.setProperty('--egim', `${e}deg`);
  tabla.style.setProperty('--donus', `${d}deg`);
  // Kalınlık hep ekranda aşağı doğru görünsün diye kopyaların kayma yönü dönüşe göre hesaplanır
  tabla.style.setProperty('--yan-x', (Math.sin(radyan)).toFixed(4));
  tabla.style.setProperty('--yan-y', (Math.cos(radyan)).toFixed(4));
  tabla.classList.toggle('harita-tabla--duz', !ucBoyutlu);
}

/* ---------- Bölge seçimi ---------- */

function cipleriCiz() {
  document.getElementById('harita-cipleri').replaceChildren(...haritaVerisi.bolgeler.map((b) =>
    ogeOlustur('li', {}, ogeOlustur('button', {
      type: 'button', sinif: `cip harita-cip harita-bolge--${b.id}`, 'aria-pressed': 'false', veri: { bolge: b.id }, metin: b.ad
    }))));
}

function bolgeSec(id, adresiGuncelle = true) {
  const bolge = haritaVerisi.bolgeler.find((b) => b.id === id);
  if (!bolge) return;
  seciliBolge = id;
  for (const b of haritaVerisi.bolgeler) {
    document.getElementById(`parca-${b.id}`).classList.toggle('secili', b.id === id);
    document.getElementById(`tabak-${b.id}`).classList.toggle('secili', b.id === id);
  }
  document.querySelectorAll('.harita-cip').forEach((cip) => {
    cip.setAttribute('aria-pressed', String(cip.dataset.bolge === id));
  });
  bolgeDetayiniCiz(bolge);
  if (adresiGuncelle) history.replaceState(null, '', `?bolge=${id}`);
}

function bolgeDetayiniCiz(bolge) {
  const yemekler = bolge.yemekler.filter((y) => tarifSozlugu[y.tarif]).map((y) => {
    const tarif = tarifSozlugu[y.tarif];
    const gorsel = ogeOlustur('img', { src: tarif.gorsel.kucuk, alt: gorselAltMetni(tarif), width: 64, height: 64, loading: 'lazy' });
    gorselHatasiniYakala(gorsel);
    return ogeOlustur('li', {},
      ogeOlustur('a', { sinif: 'yore-yemegi', href: `tarif.html?id=${encodeURIComponent(tarif.id)}` },
        gorsel,
        ogeOlustur('span', { sinif: 'yore-yemegi__yazi' },
          ogeOlustur('strong', { metin: tarif.ad }),
          ogeOlustur('span', { metin: y.neden }),
          ogeOlustur('small', { metin: `⏱ ${sureYaz(toplamSure(tarif))}, ${ZORLUK_ADLARI[tarif.zorluk].toLocaleLowerCase('tr')}` }))));
  });

  const detay = document.getElementById('harita-detay');
  detay.className = `panel harita-detay harita-bolge--${bolge.id}`;
  detay.replaceChildren(
    ogeOlustur('h2', { metin: bolge.ad }),
    ogeOlustur('p', { metin: bolge.ozet }),
    ogeOlustur('ul', { sinif: 'yore-listesi' }, yemekler),
    ogeOlustur('p', { sinif: 'soluk yore-meshur' },
      ogeOlustur('strong', { metin: 'Yörede bunlar da meşhur: ' }), `${bolge.meshur.join(', ')}.`));
}

/* ---------- Çevirme, tıklama ve düğmeler ---------- */

function haritaKontrolleriniDinle() {
  const sahne = document.getElementById('harita-sahne');

  document.getElementById('harita-cipleri').addEventListener('click', (olay) => {
    const cip = olay.target.closest('[data-bolge]');
    if (!cip) return;
    turuBitir();
    bolgeSec(cip.dataset.bolge);
  });

  document.getElementById('harita-sola').addEventListener('click', () => cevir(-DONUS.adim));
  document.getElementById('harita-saga').addEventListener('click', () => cevir(DONUS.adim));
  document.getElementById('harita-boyut').addEventListener('click', (olay) => {
    ucBoyutlu = !ucBoyutlu;
    olay.currentTarget.setAttribute('aria-pressed', String(ucBoyutlu));
    gorunumuUygula();
  });
  document.getElementById('harita-tur').addEventListener('click', () => (turSuruyor ? turuBitir() : turaCik()));

  suruklemeyiDinle(sahne);
}

function cevir(derece) {
  if (!ucBoyutlu) document.getElementById('harita-boyut').click();
  donus = sinirla(donus + derece, DONUS.enAz, DONUS.enCok);
  gorunumuUygula();
}

/** Fareyle ya da parmakla sürükleyince harita döner; kısa dokunuş ise bölge seçer. */
function suruklemeyiDinle(sahne) {
  let baslangic = null;
  let suruklendi = false;

  sahne.addEventListener('pointerdown', (olay) => {
    baslangic = { x: olay.clientX, y: olay.clientY, donus, egim };
    suruklendi = false;
  });

  sahne.addEventListener('pointermove', (olay) => {
    if (!baslangic || !ucBoyutlu) return;
    const dx = olay.clientX - baslangic.x;
    const dy = olay.clientY - baslangic.y;
    if (!suruklendi) {
      if (Math.hypot(dx, dy) < SURUKLEME_ESIGI) return;
      suruklendi = true;
      sahne.setPointerCapture(olay.pointerId);
      sahne.classList.add('surukleniyor');
    }
    donus = sinirla(baslangic.donus + dx * 0.15, DONUS.enAz, DONUS.enCok);
    // Parmakla dikey hareket sayfayı kaydırır; eğimi yalnızca fare değiştirir
    if (olay.pointerType === 'mouse') egim = sinirla(baslangic.egim - dy * 0.15, EGIM.enAz, EGIM.enCok);
    gorunumuUygula();
  });

  const birak = () => {
    baslangic = null;
    sahne.classList.remove('surukleniyor');
  };
  sahne.addEventListener('pointerup', birak);
  sahne.addEventListener('pointercancel', birak);

  sahne.addEventListener('click', (olay) => {
    if (suruklendi) return; // sürükleme bittiğinde gelen tıklama bölge seçmesin
    const hedef = olay.target.closest('[data-bolge]');
    if (!hedef) return;
    turuBitir();
    bolgeSec(hedef.dataset.bolge);
  });
}

/* ---------- Yemek turu ---------- */

const bekle = (ms) => new Promise((bitti) => { setTimeout(bitti, ms); });

/** Motoru bir duraktan diğerine sürer. Tur yarıda kesilirse false döner. */
function motoruSur(nereden, nereye, numara) {
  const motor = document.getElementById('harita-motor');
  motor.classList.toggle('saga-bakiyor', nereye[0] > nereden[0]);
  // Hareketi azalt tercihi açıksa motor yolu gitmez, doğrudan varır
  const sure = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : YOL_SURESI;
  return new Promise((bitti) => {
    let baslangicZamani = null;
    const kare = (zaman) => {
      if (numara !== turNumarasi) { bitti(false); return; }
      if (baslangicZamani === null) baslangicZamani = zaman;
      const t = sure ? Math.min(1, (zaman - baslangicZamani) / sure) : 1;
      konumla(motor, yayNoktasi(nereden, nereye, yumusat(t)));
      if (t < 1) requestAnimationFrame(kare);
      else bitti(true);
    };
    requestAnimationFrame(kare);
  });
}

/** Yedi bölgeyi sırayla gezer; her durakta bölgeyi seçip biraz bekler. */
async function turaCik() {
  const numara = ++turNumarasi;
  const duraklar = haritaVerisi.tur.map((id) => haritaVerisi.bolgeler.find((b) => b.id === id));
  turGorunumunuAyarla(true);
  konumla(document.getElementById('harita-motor'), duraklar[0].konum);
  bolgeSec(duraklar[0].id);

  for (let i = 1; i < duraklar.length; i++) {
    await bekle(MOLA_SURESI);
    if (numara !== turNumarasi) return;
    const vardi = await motoruSur(duraklar[i - 1].konum, duraklar[i].konum, numara);
    if (!vardi) return;
    bolgeSec(duraklar[i].id);
  }
  await bekle(MOLA_SURESI);
  if (numara !== turNumarasi) return;
  turuBitir();
  bildirimGoster('Yedi bölgeyi gezdin. Sıra mutfakta!', 'basari');
}

function turuBitir() {
  turNumarasi++;
  turGorunumunuAyarla(false);
}

function turGorunumunuAyarla(suruyor) {
  turSuruyor = suruyor;
  const dugme = document.getElementById('harita-tur');
  dugme.setAttribute('aria-pressed', String(suruyor));
  dugme.textContent = suruyor ? '⏹ Turu durdur' : '🛵 Yemek turuna çık';
  document.getElementById('harita-motor').classList.toggle('yolda', suruyor);
}
