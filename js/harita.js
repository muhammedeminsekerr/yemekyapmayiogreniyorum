/* =========================================================
   harita.js – Türkiye yemek haritası (3D, 7 bölge, 81 il)
   ---------------------------------------------------------
   Kütüphane kullanılmadı. Akış: ülke → bölge → il.
   - Bölge sınırları data/harita.json'dan, il sınırları ve ilin
     yemekleri data/iller.json'dan gelir; ikisi aynı ölçüdedir.
   - 3D görünüm: CSS'teki perspective + rotateX/rotateZ/scale.
     JavaScript yalnızca CSS değişkenlerini hesaplayıp yazar.
     Kalınlık (12 katman) yalnızca bölgelerde var; iller tek katman.
   - Yöre sahneleri: js/harita-sahneleri.js
   - Gezilen iller ve il araması: js/iller-ziyaret.js
   ========================================================= */
'use strict';

const EGIM = { baslangic: 46, enAz: 15, enCok: 62 };
const DONUS = { enAz: -40, enCok: 40, adim: 12 };
const KENAR_KATMANI = 12;      // bölgenin kalınlığı: aynı şekil 12 kez, her seferinde biraz aşağıda çizilir
const SURUKLEME_ESIGI = 6;     // bundan kısa hareket tıklama sayılır (piksel)
const YOL_SURESI = 1100;       // turda iki il arası (ms)
const MOLA_SURESI = 4200;      // turda her ilde bekleme: yemekler okunabilsin (ms)
const EN_COK_YAKINLIK = 5;     // Yalova gibi küçük iller sonsuza kadar büyümesin
const YAKINLASMA_SURESI = 700; // css/style.css'teki .harita-tabla geçişiyle aynı (ms)
const YAKIN_EGIM = 0.72;       // yakınlaşınca harita biraz doğrulur, il adları rahat okunur

let haritaVerisi = null;
let ilVerisi = null;
let tarifSozlugu = {};         // id → tarif
let kutular = {};              // bölge id'si ya da plaka → [x, y, genişlik, yükseklik]
let seciliBolge = null;
let seciliIl = null;
let yakin = false;             // bir bölgeye yaklaşıldı mı?
let rota = [];                 // 81 ilin gezilme sırası (plaka kodları)
let canliBolge = null;         // ülke görünümünde üstüne gelinen (sahnesi oynayan) bölge
let egim = EGIM.baslangic;
let donus = 0;
let ucBoyutlu = true;
let turNumarasi = 0;           // her tur bir numara alır; numara değişince eski tur kendini durdurur
let turSuruyor = false;
let turYarida = false;         // tur duraklatıldıysa düğme "devam et" der
let netlestirme = null;        // yakınlaşma bitince çalışacak zamanlayıcı

document.addEventListener('DOMContentLoaded', haritayiYukle);

const ogeBul = (id) => document.getElementById(id);
const masaustuMu = () => window.matchMedia('(min-width: 1024px)').matches;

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

/** SVG yolunu çevreleyen kutu: [x, y, genişlik, yükseklik] */
function sekilKutusu(yol) {
  const sayilar = yol.match(/-?\d+\.?\d*/g).map(Number);
  const xler = sayilar.filter((_, i) => i % 2 === 0);
  const yler = sayilar.filter((_, i) => i % 2 === 1);
  const [x, y] = [Math.min(...xler), Math.min(...yler)];
  return [x, y, Math.max(...xler) - x, Math.max(...yler) - y];
}

/** Kutu görünen alana (pay bırakarak) sığsın diye harita kaç kat büyümeli? birim: haritanın 1 biriminin piksel karşılığı */
function yakinlik([, , genislik, yukseklik], birim, alan, egimDerece) {
  const kisalma = Math.cos((egimDerece * Math.PI) / 180); // yatırılan harita ekranda kısalır
  return Math.min(
    EN_COK_YAKINLIK,
    (alan.genislik * 0.92) / (genislik * birim),
    (alan.yukseklik * 0.8) / (yukseklik * birim * kisalma)
  );
}

/* ---------- Yükleme ---------- */

async function haritayiYukle() {
  const yukleme = ogeBul('harita-yukleme');
  durumGoster(yukleme, 'yukleniyor', 'Harita hazırlanıyor…');
  try {
    const [bolgeler, iller, tarifVerisi] = await Promise.all([veriGetir('data/harita.json'), veriGetir('data/iller.json'), tarifleriGetir()]);
    haritaVerisi = bolgeler;
    ilVerisi = iller;
    tarifSozlugu = Object.fromEntries(tarifVerisi.tarifler.map((t) => [t.id, t]));
    kutular = Object.fromEntries([
      ...haritaVerisi.bolgeler.map((b) => [b.id, sekilKutusu(b.yol)]),
      ...ilVerisi.iller.map((il) => [il.kod, sekilKutusu(il.yol)])
    ]);
    rota = geziRotasi(ilVerisi.iller, haritaVerisi.tur);
    yukleme.replaceChildren();
    haritayiCiz();
    cipleriCiz();
    listeyiCiz();
    haritaKontrolleriniDinle();
    aramayiDinle();
    ziyaretleriGoster();
    ogeBul('harita-not').textContent = `${ilVerisi.kaynak} Yemeklerin çoğu artık her yerde pişiyor; harita, en çok hangi yöreyle anıldıklarını gösterir.`;
    adrestenAc();
  } catch (hata) {
    durumGoster(yukleme, 'hata', hataMesajiUret(hata), haritayiYukle);
  }
}

async function veriGetir(yol) {
  const yanit = await fetch(yol);
  if (!yanit.ok) throw new Error(`Harita dosyası okunamadı (HTTP ${yanit.status}).`);
  return yanit.json();
}

/** Adreste ?il=19 ya da ?bolge=ege varsa orası açılır; yoksa bütün ülke görünür */
function adrestenAc() {
  const adres = new URLSearchParams(location.search);
  if (ilBul(adres.get('il'))) ilSec(adres.get('il'));
  else if (bolgeBul(adres.get('bolge'))) bolgeSec(adres.get('bolge'));
}

const bolgeBul = (id) => haritaVerisi.bolgeler.find((b) => b.id === id);
const ilBul = (kod) => ilVerisi.iller.find((il) => il.kod === kod);

/* ---------- Haritanın çizimi ---------- */

/** Bölgenin yan yüzü: aynı şeklin alt alta kopyaları. CSS her kopyayı --k kadar kaydırır. */
function kenarKatmanlari(yol) {
  return Array.from({ length: KENAR_KATMANI }, (_, i) => {
    const katman = svgOlustur('path', { d: yol, class: 'harita-kenar' });
    katman.style.setProperty('--k', KENAR_KATMANI - i);
    return katman;
  });
}

/** Kutusunun yerine oturan küçük SVG. Her parça yalnızca kendi alanı kadar olduğu için telefonda da hafif kalır. */
function haritaParcasi([x, y, genislik, yukseklik], sinif, ...cocuklar) {
  const parca = svgOlustur('svg', { viewBox: `${x} ${y} ${genislik} ${yukseklik}`, class: sinif }, ...cocuklar);
  konumla(parca, [x, y]);
  parca.style.width = `${(genislik / haritaVerisi.genislik) * 100}%`;
  parca.style.height = `${(yukseklik / haritaVerisi.yukseklik) * 100}%`;
  return parca;
}

function haritayiCiz() {
  const { genislik, yukseklik, bolgeler } = haritaVerisi;
  // En altta bütün ülkenin kalınlığı, üstünde ayrı ayrı kalkabilen bölgeler
  const taban = haritaParcasi([0, 0, genislik, yukseklik], 'harita-taban', ...bolgeler.flatMap((b) => kenarKatmanlari(b.yol)));

  const parcalar = bolgeler.map((bolge, sira) => {
    const iller = ilVerisi.iller.filter((il) => il.bolge === bolge.id);
    const parca = haritaParcasi(kutular[bolge.id], `harita-bolge harita-bolge--${bolge.id}`,
      ...kenarKatmanlari(bolge.yol),
      svgOlustur('path', { d: bolge.yol, class: 'harita-ust', 'data-bolge': bolge.id }),
      ...iller.map((il) => svgOlustur('path', { d: il.yol, class: 'harita-il', 'data-il': il.kod, 'data-bolge': bolge.id })),
      svgOlustur('path', { d: bolge.yol, class: 'harita-cizgi' }),
      ...iller.map((il) => ilAdi(il)));
    parca.id = `parca-${bolge.id}`;
    parca.style.setProperty('--sira', sira);
    return parca;
  });

  ogeBul('harita-tabla').replaceChildren(taban, ...parcalar, ...bolgeler.map(tabakOlustur),
    ogeOlustur('div', { sinif: 'harita-motor', id: 'harita-motor' }, ogeOlustur('span', { metin: '🛵' })));
  gorunumuUygula();
}

function ilAdi(il) {
  const yazi = svgOlustur('text', { dy: '0.35em', class: 'harita-il-adi', 'data-ad': il.kod });
  yazi.textContent = il.ad;
  return yazi;
}

/** Yazıyı ilin ortasına koyar; yatık haritada basık görünmesin diye boyuna uzatır */
function ilAdiniYerlestir(yazi, il, dikey) {
  yazi.setAttribute('transform', `translate(${il.konum[0]} ${il.konum[1]}) scale(1 ${dikey.toFixed(3)})`);
}

/** Bölgenin üstünde dik duran tabak. Bölge canlanınca tabağın yerini, varsa yörenin sahnesi alır. */
function tabakOlustur(bolge, sira) {
  const tarif = tarifSozlugu[bolge.tabak];
  const sahne = OYUN_SAHNELERI[BOLGE_OYUNLARI[bolge.id]];
  // Fotoğrafı olmayan yemeğin kapağında yalnızca çizimin olduğu kısım tabağa sığacak şekilde büyütülür
  const gorsel = ogeOlustur('img', { sinif: tarif.gorsel.kapak ? 'harita-tabak__cizim' : null, src: tarif.gorsel.kucuk, alt: gorselAltMetni(tarif), width: 80, height: 80, draggable: 'false' });
  gorselHatasiniYakala(gorsel);
  const tabak = ogeOlustur('div', { sinif: `harita-tabak${sahne ? ' harita-tabak--sahneli' : ''}`, id: `tabak-${bolge.id}`, veri: { bolge: bolge.id } },
    ogeOlustur('div', { sinif: 'harita-tabak__ic' },
      sahne ? ogeOlustur('span', { sinif: 'harita-tabak__sahne' }, sahne.ciz()) : null,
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

/** Açıları ve yakınlığı CSS değişkenlerine yazar; dönüşümleri CSS yapar */
function gorunumuUygula() {
  const tabla = ogeBul('harita-tabla');
  const sahne = ogeBul('harita-sahne');
  const e = ucBoyutlu ? egim * (yakin ? YAKIN_EGIM : 1) : 0;
  const d = ucBoyutlu ? donus : 0;
  const radyan = (d * Math.PI) / 180;
  sahne.style.setProperty('--egim', `${e}deg`);
  sahne.style.setProperty('--donus', `${d}deg`);
  // Kalınlık hep ekranda aşağı doğru görünsün diye kopyaların kayma yönü dönüşe göre hesaplanır
  tabla.style.setProperty('--yan-x', (Math.sin(radyan)).toFixed(4));
  tabla.style.setProperty('--yan-y', (Math.cos(radyan)).toFixed(4));
  sahne.classList.toggle('harita-sahne--duz', !ucBoyutlu);
  sahne.classList.toggle('yakin', yakin);

  // Masaüstünde açık panel haritanın sağını kaplar; harita kalan alana ortalanır
  const detay = ogeBul('harita-detay');
  const panel = masaustuMu() && detay.classList.contains('acik') ? detay.offsetWidth : 0;
  const alan = { genislik: sahne.clientWidth - panel, yukseklik: sahne.clientHeight };
  const birim = sahne.clientWidth / haritaVerisi.genislik; // haritanın 1 birimi, hiç büyütülmemişken kaç piksel
  let kutu = [0, 0, haritaVerisi.genislik, haritaVerisi.yukseklik];
  if (yakin) kutu = kutular[seciliBolge];
  else alan.genislik *= 0.93; // yatık haritanın bize yakın kenarı perspektiften büyür, ona pay kalsın
  let olcek = yakinlik(kutu, birim, alan, e);
  if (seciliIl) {
    // İl seçilince biraz daha yaklaşılır ama komşuları da görünmeye devam eder
    kutu = kutular[seciliIl];
    const [x, y, g, h] = kutu;
    olcek = Math.max(olcek, Math.min(yakinlik([x, y, g * 2.2, h * 2.2], birim, alan, e), olcek * 1.8));
  }
  const [x, y, g, h] = kutu;
  tabla.style.setProperty('--olcek', ((olcek * sahne.clientWidth) / tabla.offsetWidth).toFixed(4));
  tabla.style.setProperty('--odak-x', `${(50 - ((x + g / 2) / haritaVerisi.genislik) * 100).toFixed(3)}%`);
  tabla.style.setProperty('--odak-y', `${(50 - ((y + h / 2) / haritaVerisi.yukseklik) * 100).toFixed(3)}%`);
  tabla.style.setProperty('--kay-x', `${-panel / 2}px`);
  const dikey = 1 / Math.cos((e * Math.PI) / 180);
  if (yakin) ilAdlariniAyarla(birim * olcek, dikey);
  clearTimeout(netlestirme);
  netlestirme = setTimeout(() => haritayiNetlestir(olcek), YAKINLASMA_SURESI + 60);
}

/**
 * scale() ile büyütülen parçaları tarayıcı bulanık bir resim gibi büyütür. Yakınlaşma bitince aynı büyüklük
 * scale yerine gerçek genişlikle verilir; görüntü yerinden oynamaz ama çizgiler ve yazılar net çizilir.
 */
function haritayiNetlestir(olcek) {
  const sahne = ogeBul('harita-sahne');
  const tabla = ogeBul('harita-tabla');
  if (Math.abs(tabla.style.getPropertyValue('--olcek') - 1) < 0.001) return;
  sahne.classList.add('gecissiz');
  tabla.style.width = `${(olcek * 100).toFixed(3)}%`;
  tabla.style.setProperty('--olcek', '1');
  tabla.getBoundingClientRect(); // yeni ölçü, geçişler kapalıyken uygulansın
  sahne.classList.remove('gecissiz');
}

/**
 * İl adları her yakınlıkta aynı boyda görünür. İline sığmayan ya da daha büyük bir ilin adıyla çakışan ad
 * gizlenir (üstüne gelince ya da il seçilince çıkar; hepsi paneldeki düğmelerde zaten yazar).
 */
function ilAdlariniAyarla(pikselBirim, dikey) {
  const boy = masaustuMu() ? 14 : 11.5;
  ogeBul('harita-tabla').style.setProperty('--yazi', `${(boy / pikselBirim).toFixed(2)}px`);
  const yerlesen = [];
  const alani = (kod) => kutular[kod][2] * kutular[kod][3];
  const iller = ilVerisi.iller.filter((il) => il.bolge === seciliBolge).sort((a, b) => alani(b.kod) - alani(a.kod));
  for (const il of iller) {
    const yari = il.ad.length * boy * 0.29; // yazının tahmini yarı genişliği
    const [x, y] = [il.konum[0] * pikselBirim, (il.konum[1] * pikselBirim) / dikey];
    const sigar = yari * 2 <= kutular[il.kod][2] * pikselBirim;
    const cakisir = yerlesen.some((o) => Math.abs(o.x - x) < o.yari + yari && Math.abs(o.y - y) < boy * 1.2);
    const goster = sigar && !cakisir && il.kod !== seciliIl; // seçilen ilin adı kalkan parçada yazar
    if (goster) yerlesen.push({ x, y, yari });
    const yazi = ogeBul(`parca-${seciliBolge}`).querySelector(`[data-ad="${il.kod}"]`);
    yazi.classList.toggle('sigmaz', !goster);
    yazi.classList.toggle('secili-ad', il.kod === seciliIl);
    ilAdiniYerlestir(yazi, il, dikey);
  }
  const kalkanYazi = document.querySelector('.harita-kalkan .harita-il-adi');
  if (kalkanYazi) ilAdiniYerlestir(kalkanYazi, ilBul(seciliIl), dikey);
}

/* ---------- Seçim: ülke → bölge → il ---------- */

function cipleriCiz() {
  ogeBul('harita-cipleri').replaceChildren(...haritaVerisi.bolgeler.map((b) =>
    ogeOlustur('li', {}, ogeOlustur('button', { type: 'button', sinif: `harita-cip harita-bolge--${b.id}`, 'aria-pressed': 'false', veri: { bolge: b.id } },
      ogeOlustur('span', { sinif: 'harita-cip__ad', metin: b.ad }),
      ogeOlustur('span', { sinif: 'harita-cip__sayi' }),
      ogeOlustur('span', { sinif: 'harita-cip__cubuk', 'aria-hidden': 'true' }, ogeOlustur('i'))))));
}

/** Seçilen bölge ve ili haritada, düğmelerde ve adres çubuğunda gösterir */
function secimiGoster() {
  for (const b of haritaVerisi.bolgeler) {
    ogeBul(`parca-${b.id}`).classList.toggle('secili', b.id === seciliBolge);
    ogeBul(`tabak-${b.id}`).classList.toggle('secili', b.id === seciliBolge);
  }
  document.querySelectorAll('.harita-cip').forEach((cip) => {
    cip.setAttribute('aria-pressed', String(cip.dataset.bolge === seciliBolge));
  });
  ogeBul('harita-geri').hidden = !yakin;
  const adres = seciliIl ? `?il=${seciliIl}` : seciliBolge ? `?bolge=${seciliBolge}` : '';
  history.replaceState(null, '', location.pathname + adres);
  ilKaldir();
  gorunumuUygula();
  listeyiSuz(); // ölçümden sonra: uzun listenin yerleşimi yakınlaşmayı bekletmesin
}

/** Bölgeye yaklaşır; panelde bölgenin sahnesi ve il düğmeleri çıkar. */
function bolgeSec(id, { odakla = null } = {}) {
  const bolge = bolgeBul(id);
  canlandir(null);
  seciliBolge = id;
  seciliIl = null;
  yakin = true;
  bolgeDetayiniCiz(bolge);
  secimiGoster();
  duyur(`${bolge.ad} seçildi, ${ilVerisi.iller.filter((il) => il.bolge === id).length} il.`, odakla);
  haritayaKaydir();
}

/** İli açar: harita ile yaklaşır, panelde yalnızca o ilin yemekleri görünür, il gezildi diye kaydedilir. */
function ilSec(kod, { odakla = null, kaydir = true } = {}) {
  const il = ilBul(kod);
  canlandir(null);
  seciliBolge = il.bolge;
  seciliIl = kod;
  yakin = true;
  const yeniMi = ziyaretEt(kod);
  ziyaretleriGoster();
  ilDetayiniCiz(il);
  secimiGoster();
  const ozet = ziyaretOzeti(ilVerisi.iller, haritaVerisi.bolgeler);
  duyur(`${il.ad} açıldı, ${il.yemekler.length} yemek. ${ozet.gezilen}/${ozet.toplam} il gezdin.`, odakla);
  if (kaydir) haritayaKaydir();
  if (yeniMi && ozet.bitti) kutla();
}

function ulkeyeDon() {
  const odakPaneldeydi = ogeBul('harita-detay').contains(document.activeElement);
  seciliBolge = null;
  seciliIl = null;
  yakin = false;
  ogeBul('harita-detay').classList.remove('acik');
  secimiGoster();
  duyur('Bütün Türkiye gösteriliyor.');
  if (odakPaneldeydi) ogeBul('harita-tur').focus({ preventScroll: true }); // panel gizlendi, klavyeyle gezen yerini kaybetmesin
}

/** İl il gezme: rotadaki bir sonraki (1) ya da bir önceki (-1) ile geçer */
function komsuyaGit(yon, odakla) {
  ilSec(komsuDurak(rota, seciliIl, yon), { odakla });
}

/** Bir adım geri: ilden bölgeye, bölgeden ülkeye */
function geriGit(odakla) {
  if (seciliIl) bolgeSec(seciliBolge, { odakla });
  else ulkeyeDon();
}

/** Seçilen il, tek katmanlı ayrı bir parça olarak bölgesinden yukarı kalkar */
function ilKaldir() {
  ogeBul('harita-kalkan')?.remove();
  if (!seciliIl) return;
  const il = ilBul(seciliIl);
  const parca = haritaParcasi(kutular[il.kod], `harita-kalkan harita-bolge--${il.bolge}`,
    svgOlustur('path', { d: il.yol, class: 'harita-kalkan__golge' }), svgOlustur('path', { d: il.yol, class: 'harita-kalkan__ust' }), ilAdi(il));
  parca.id = 'harita-kalkan';
  ogeBul(`parca-${il.bolge}`).after(parca);
}

/** Ekran okuyucuya kısa bilgi verir. odakla: panelde odağın geçeceği öğe (seçici); haritadan tıklandıysa odak taşınmaz. */
function duyur(mesaj, odakla = null) {
  ogeBul('harita-durum').textContent = mesaj;
  if (odakla) ogeBul('harita-detay').querySelector(odakla).focus({ preventScroll: true });
}

/** Panel açılınca harita ile panel birlikte görünsün: telefonda panel haritanın altında açılır, ekran oraya kayar */
function haritayaKaydir() {
  const ust = ogeBul('harita-sahne').getBoundingClientRect().top;
  if (!masaustuMu() || ust < 0) ogeBul('harita-sahne').scrollIntoView();
}

/** Ülke görünümünde bölgeyi yükseltir ve sahnesini oynatır (null: hepsi iner) */
function canlandir(id) {
  if (id === canliBolge) return;
  canliBolge = id;
  for (const b of haritaVerisi.bolgeler) {
    ogeBul(`parca-${b.id}`).classList.toggle('canli', b.id === id);
    ogeBul(`tabak-${b.id}`).classList.toggle('canli', b.id === id);
  }
}

/* ---------- Panel ---------- */

function detayiAc(bolgeId, ...icerik) {
  const detay = ogeBul('harita-detay');
  detay.className = `harita-detay acik harita-bolge--${bolgeId}`;
  const kapat = ogeOlustur('button', { type: 'button', sinif: 'ikon-dugme harita-detay__kapat', 'aria-label': 'Paneli kapat, bütün Türkiye\'ye dön', veri: { kapat: '' }, metin: '✕' });
  detay.replaceChildren(...[kapat, ...icerik].filter(Boolean)); // boş (null) parçalar "null" diye yazılmasın
  detay.scrollTop = 0;
}

/** Halk oyunu sahnesi panelde: çizim + ne olduğunu anlatan metin */
function sahnePaneli(oyunId) {
  const sahne = OYUN_SAHNELERI[oyunId];
  const cizim = sahne.ciz();
  cizim.setAttribute('role', 'img');
  cizim.setAttribute('aria-label', sahne.aciklama);
  return ogeOlustur('div', { sinif: 'yore-sahnesi' }, cizim);
}

function bolgeDetayiniCiz(bolge) {
  const gezilen = new Set(gezilenIller());
  const iller = ilVerisi.iller.filter((il) => il.bolge === bolge.id).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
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

  detayiAc(bolge.id,
    ogeOlustur('h2', { metin: bolge.ad, tabindex: '-1' }),
    sahnePaneli(BOLGE_OYUNLARI[bolge.id]),
    ogeOlustur('p', { metin: bolge.ozet }),
    ogeOlustur('h3', { metin: `${iller.length} ilinden birini seç` }),
    ogeOlustur('ul', { sinif: 'il-dugmeleri' }, iller.map((il) => ogeOlustur('li', {},
      ogeOlustur('button', { type: 'button', sinif: `cip il-cip${gezilen.has(il.kod) ? ' il-cip--gezildi' : ''}`, veri: { il: il.kod } },
        gezilen.has(il.kod) ? ogeOlustur('span', { 'aria-label': 'gezildi', role: 'img', metin: '✓' }) : null, il.ad)))),
    ogeOlustur('h3', { metin: 'Sitede tarifi olanlar' }),
    ogeOlustur('ul', { sinif: 'yore-listesi' }, yemekler),
    ogeOlustur('p', { sinif: 'soluk yore-meshur' },
      ogeOlustur('strong', { metin: 'Yörede bunlar da meşhur: ' }), `${bolge.meshur.join(', ')}.`));
}

const KAYNAK_ADLARI = [
  ['turkpatent.gov.tr', 'Türk Patent'], ['kulturportali.gov.tr', 'Kültür Portalı'], ['ktb.gov.tr', 'Kültür ve Turizm Müdürlüğü'],
  ['dergipark.org.tr', 'DergiPark'], ['kureansiklopedi.com', 'KÜRE Ansiklopedi'], ['goturkiye.com', 'GoTürkiye'], ['meb.gov.tr', 'MEB ders kitabı'],
  ['meb.k12.tr', 'MEB okul sitesi'], ['kalkinmakutuphanesi.gov.tr', 'Serhat Kalkınma Ajansı'], ['gap.gov.tr', 'GAP İdaresi'], ['bel.tr', 'Belediye'],
  ['gov.tr', 'Valilik'], ['folklorekibi.com', 'İstanbul Halk Oyunları Grubu'], ['gazetemerhaba.com', 'Merhaba Gazetesi']
];

/** Kaynağın adresini okunur bir adla bağlantıya çevirir */
function kaynakBaglantisi(adres, konu) {
  const site = new URL(adres).hostname;
  const ad = KAYNAK_ADLARI.find(([alan]) => site.endsWith(alan))?.[1] || site;
  return ogeOlustur('a', { sinif: 'kaynak', href: adres, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Kaynak: ${ad} (${konu}, yeni sekmede açılır)`, metin: `Kaynak: ${ad}` });
}

function ilDetayiniCiz(il) {
  const yemekler = il.yemekler.map((y) => {
    const tarif = tarifSozlugu[y.tarif];
    return ogeOlustur('li', { sinif: 'il-yemegi' },
      ogeOlustur('h3', { metin: y.ad }),
      ogeOlustur('p', { metin: y.aciklama }),
      ogeOlustur('p', { sinif: 'il-yemegi__alt' },
        tarif
          ? ogeOlustur('a', { sinif: 'il-yemegi__tarif', href: `tarif.html?id=${encodeURIComponent(tarif.id)}`, metin: `Sitedeki tarif: ${tarif.ad}` })
          : ogeOlustur('span', { sinif: 'soluk', metin: 'Tarifi yakında' }),
        kaynakBaglantisi(y.kaynak, y.ad)));
  });

  detayiAc(il.bolge,
    ogeOlustur('button', { type: 'button', sinif: 'harita-detay__geri', veri: { geri: '' }, metin: `‹ ${bolgeBul(il.bolge).ad}` }),
    ogeOlustur('div', { sinif: 'il-basligi' },
      ogeOlustur('h2', { metin: il.ad, tabindex: '-1' }),
      ogeOlustur('span', { sinif: 'plaka', role: 'img', 'aria-label': `Plaka kodu ${il.kod}` }, ogeOlustur('span', { metin: il.kod }))),
    ilGezintisi(il),
    yemekler.length
      ? ogeOlustur('ul', { sinif: 'il-yemekleri' }, yemekler)
      : ogeOlustur('p', { sinif: 'il-bos', metin: 'Bu ilin yemekleri kaynaklardan doğrulanıyor, yakında burada olacak.' }),
    il.oyun ? sahnePaneli(il.oyun.sahne) : null,
    il.oyun ? ogeOlustur('p', { sinif: 'il-oyunu' }, ogeOlustur('strong', { metin: 'Yörenin halk oyunu: ' }), `${il.oyun.ad} `, kaynakBaglantisi(il.oyun.kaynak, `${il.ad} halk oyunu`)) : null);
}

/** Panelin üstündeki "önceki il / sonraki il" düğmeleri */
function ilGezintisi(il) {
  const dugme = (yon) => {
    const ad = ilBul(komsuDurak(rota, il.kod, yon)).ad;
    return ogeOlustur('button', { type: 'button', sinif: 'il-gezinti__dugme', 'aria-label': `${yon < 0 ? 'Önceki' : 'Sonraki'} il: ${ad}`, veri: { git: yon }, metin: yon < 0 ? `← ${ad}` : `${ad} →` });
  };
  return ogeOlustur('div', { sinif: 'il-gezinti' }, dugme(-1),
    ogeOlustur('span', { sinif: 'soluk', metin: `${rota.indexOf(il.kod) + 1}. durak` }), dugme(1));
}

/* ---------- Haritanın altındaki liste: 81 ilin yemekleri ---------- */

function listeyiCiz() {
  ogeBul('il-listesi').replaceChildren(...haritaVerisi.tur.map((id) => {
    const iller = ilVerisi.iller.filter((il) => il.bolge === id).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    const grup = ogeOlustur('section', { sinif: `il-grubu harita-bolge--${id}`, veri: { grup: id } },
      ogeOlustur('h3', { metin: bolgeBul(id).ad }),
      ogeOlustur('ul', { sinif: 'il-satirlari' }, iller.map(ilSatiri)));
    grup.style.setProperty('--il', iller.length); // CSS görünmeyen gruba bu kadar yer ayırır
    return grup;
  }));
}

function ilSatiri(il) {
  return ogeOlustur('li', { sinif: 'il-satiri', veri: { satir: il.kod } },
    ogeOlustur('button', { type: 'button', sinif: 'il-satiri__ad', veri: { il: il.kod } },
      ogeOlustur('span', { sinif: 'plaka plaka--kucuk', 'aria-hidden': 'true' }, ogeOlustur('span', { metin: il.kod })), il.ad,
      ogeOlustur('span', { sinif: 'gorunmez', metin: ', haritada aç' })),
    il.yemekler.length
      ? ogeOlustur('ul', {}, il.yemekler.map((y) => ogeOlustur('li', {}, tarifSozlugu[y.tarif]
        ? ogeOlustur('a', { href: `tarif.html?id=${encodeURIComponent(y.tarif)}`, metin: y.ad })
        : y.ad)))
      : ogeOlustur('p', { sinif: 'soluk', metin: 'Kaynaklardan doğrulanıyor.' }));
}

/** Liste haritayı izler: ülke görünümünde 81 il, bir bölgeye yaklaşınca yalnızca o bölgenin illeri */
function listeyiSuz() {
  const gorunen = ilVerisi.iller.filter((il) => !yakin || il.bolge === seciliBolge);
  document.querySelectorAll('.il-grubu').forEach((grup) => { grup.hidden = yakin && grup.dataset.grup !== seciliBolge; });
  document.querySelectorAll('.il-satiri').forEach((satir) => satir.classList.toggle('il-satiri--acik', satir.dataset.satir === seciliIl));
  ogeBul('il-listesi-ozet').textContent = `${yakin ? `${bolgeBul(seciliBolge).ad}: ` : ''}${gorunen.length} il, ${gorunen.reduce((t, il) => t + il.yemekler.length, 0)} yemek`;
  ogeBul('il-listesi-hepsi').hidden = !yakin;
}

/* ---------- Gezi defteri: sayaç, bölge ilerlemesi, kutlama ---------- */

function ziyaretleriGoster() {
  const gezilen = new Set(gezilenIller());
  const ozet = ziyaretOzeti(ilVerisi.iller, haritaVerisi.bolgeler);
  ogeBul('harita-sayi').textContent = `${ozet.gezilen}/${ozet.toplam}`;
  ogeBul('harita-sayac').classList.toggle('harita-sayac--bitti', ozet.bitti);
  document.querySelectorAll('.harita-il').forEach((yol) => yol.classList.toggle('gezildi', gezilen.has(yol.dataset.il)));
  document.querySelectorAll('.il-satiri').forEach((satir) => satir.classList.toggle('il-satiri--gezildi', gezilen.has(satir.dataset.satir)));
  document.querySelectorAll('.harita-cip').forEach((cip) => {
    const b = ozet.bolgeler.find((x) => x.id === cip.dataset.bolge);
    cip.querySelector('.harita-cip__sayi').textContent = `${b.gezilen}/${b.toplam} il`;
    cip.querySelector('i').style.setProperty('--dolu', b.gezilen / b.toplam);
  });
  ogeBul('gezi-sifirla').disabled = ozet.gezilen === 0;
}

/** 81/81: konfeti yağar, bildirim çıkar, "Türkiye gezgini" rozeti kazanılır */
function kutla() {
  const renkler = ['#c8301f', '#e2a516', '#1e7a4a', '#2f7396', '#ffffff'];
  ogeBul('harita-konfeti').replaceChildren(...Array.from({ length: 60 }, (_, i) => {
    const parca = ogeOlustur('i');
    parca.style.setProperty('--x', `${(i * 37) % 100}%`);
    parca.style.setProperty('--gecikme', `${(i % 12) * 130}ms`);
    parca.style.setProperty('--renk', renkler[i % renkler.length]);
    return parca;
  }));
  setTimeout(() => ogeBul('harita-konfeti').replaceChildren(), 7000);
  bildirimGoster('🎉 81 ilin 81\'ini de gezdin!', 'basari');
  yeniBasarimlariBildir(Object.values(tarifSozlugu));
}

function sifirlamaSorusu(acik) {
  ogeBul('gezi-onay').hidden = !acik;
  ogeBul('gezi-sifirla').setAttribute('aria-expanded', String(acik));
  ogeBul(acik ? 'gezi-vazgec' : 'gezi-sifirla').focus();
}

/* ---------- İl arama ---------- */

function aramayiDinle() {
  const kutu = ogeBul('il-ara');
  const liste = ogeBul('il-sonuclari');
  let etkin = 0;

  let kapanma = null;

  const kapat = () => {
    liste.hidden = true;
    kutu.setAttribute('aria-expanded', 'false');
    kutu.removeAttribute('aria-activedescendant');
  };
  const etkiniGoster = () => {
    [...liste.children].forEach((oge, i) => oge.setAttribute('aria-selected', String(i === etkin)));
    const oge = liste.children[etkin];
    if (oge.dataset.il) kutu.setAttribute('aria-activedescendant', oge.id);
    oge.scrollIntoView({ block: 'nearest' });
  };
  const listele = () => {
    clearTimeout(kapanma); // kutuya hemen geri dönüldüyse bekleyen kapanma listeyi gizlemesin
    if (!kutu.value.trim()) { kapat(); return; }
    const gezilen = new Set(gezilenIller());
    const bulunan = ilAra(kutu.value, ilVerisi.iller).slice(0, 8);
    liste.replaceChildren(...(bulunan.length
      ? bulunan.map((il) => ogeOlustur('li', { role: 'option', id: `il-sonuc-${il.kod}`, veri: { il: il.kod } },
        ogeOlustur('span', { metin: `${gezilen.has(il.kod) ? '✓ ' : ''}${il.ad}` }), ogeOlustur('small', { metin: bolgeBul(il.bolge).ad })))
      : [ogeOlustur('li', { role: 'option', 'aria-disabled': 'true', metin: 'Böyle bir il yok. Adın ilk harflerini dene.' })]));
    liste.hidden = false;
    kutu.setAttribute('aria-expanded', 'true');
    etkin = 0;
    etkiniGoster();
  };
  const sec = (oge) => {
    if (!oge?.dataset.il) return;
    kutu.value = '';
    kapat();
    turuBitir();
    ilSec(oge.dataset.il, { odakla: 'h2' });
  };

  kutu.addEventListener('input', listele);
  kutu.addEventListener('focus', listele);
  kutu.addEventListener('blur', () => { kapanma = setTimeout(kapat, 150); }); // listeye tıklanabilsin diye biraz bekler
  kutu.addEventListener('keydown', (olay) => {
    if (liste.hidden) return;
    if (olay.key === 'Enter') { olay.preventDefault(); sec(liste.children[etkin]); }
    if (olay.key === 'Escape') { olay.stopPropagation(); kapat(); }
    if (olay.key !== 'ArrowDown' && olay.key !== 'ArrowUp') return;
    olay.preventDefault();
    const adet = liste.children.length;
    etkin = (etkin + (olay.key === 'ArrowDown' ? 1 : adet - 1)) % adet;
    etkiniGoster();
  });
  liste.addEventListener('click', (olay) => sec(olay.target.closest('[data-il]')));
}

/* ---------- Çevirme, tıklama ve düğmeler ---------- */

function haritaKontrolleriniDinle() {
  const sahne = ogeBul('harita-sahne');

  const cipler = ogeBul('harita-cipleri');
  cipler.addEventListener('click', (olay) => {
    const cip = olay.target.closest('[data-bolge]');
    if (!cip) return;
    turuBitir();
    bolgeSec(cip.dataset.bolge, { odakla: 'h2' });
  });
  // Klavyeyle ya da fareyle düğmenin üstüne gelince de haritadaki bölge canlanır
  for (const tur of ['focusin', 'pointerover']) {
    cipler.addEventListener(tur, (olay) => {
      const cip = olay.target.closest('[data-bolge]');
      if (cip && !yakin && !turSuruyor) canlandir(cip.dataset.bolge);
    });
  }

  ogeBul('harita-detay').addEventListener('click', (olay) => {
    const dugme = olay.target.closest('button');
    if (!dugme) return;
    turuBitir();
    if (dugme.dataset.il) ilSec(dugme.dataset.il, { odakla: 'h2' });
    else if (dugme.dataset.git) komsuyaGit(Number(dugme.dataset.git), `[data-git="${dugme.dataset.git}"]`); // odak aynı düğmede kalır, art arda basılabilir
    else if ('geri' in dugme.dataset) geriGit('h2');
    else if ('kapat' in dugme.dataset) ulkeyeDon();
  });

  ogeBul('il-listesi').addEventListener('click', (olay) => {
    const dugme = olay.target.closest('button[data-il]');
    if (!dugme) return;
    turuBitir();
    ilSec(dugme.dataset.il, { odakla: 'h2' });
  });

  for (const id of ['harita-geri', 'il-listesi-hepsi']) ogeBul(id).addEventListener('click', () => { turuBitir(); ulkeyeDon(); });
  ogeBul('harita-sola').addEventListener('click', () => cevir(-DONUS.adim));
  ogeBul('harita-saga').addEventListener('click', () => cevir(DONUS.adim));
  ogeBul('harita-boyut').addEventListener('click', (olay) => {
    ucBoyutlu = !ucBoyutlu;
    olay.currentTarget.setAttribute('aria-pressed', String(ucBoyutlu));
    gorunumuUygula();
  });
  ogeBul('harita-tur').addEventListener('click', () => (turSuruyor ? turuBitir() : turaCik()));

  ogeBul('gezi-sifirla').addEventListener('click', () => sifirlamaSorusu(ogeBul('gezi-onay').hidden));
  ogeBul('gezi-vazgec').addEventListener('click', () => sifirlamaSorusu(false));
  ogeBul('gezi-evet').addEventListener('click', () => {
    ziyaretleriSifirla();
    sifirlamaSorusu(false);
    ziyaretleriGoster();
    if (seciliBolge) ulkeyeDon();
    duyur('Gezi defteri sıfırlandı.');
    ogeBul('gezi-baslik').focus();
  });

  document.addEventListener('keydown', (olay) => {
    // Bir il açıkken sağ/sol ok tuşlarıyla il il gezilir (yazı kutusundayken değil)
    const yon = { ArrowRight: 1, ArrowLeft: -1 }[olay.key];
    if (yon && seciliIl && !olay.target.closest('input, textarea, select') && !olay.altKey && !olay.ctrlKey && !olay.metaKey) {
      olay.preventDefault();
      turuBitir();
      komsuyaGit(yon, ogeBul('harita-detay').contains(document.activeElement) ? `[data-git="${yon}"]` : null);
    }
    if (olay.key === 'Escape' && yakin) geriGit(ogeBul('harita-detay').contains(document.activeElement) ? 'h2' : null);
  });

  suruklemeyiDinle(sahne);
  ustuneGelmeyiDinle(sahne);
  new ResizeObserver(geciktir(gorunumuUygula, 120)).observe(sahne);
}

function cevir(derece) {
  if (!ucBoyutlu) ogeBul('harita-boyut').click();
  donus = sinirla(donus + derece, DONUS.enAz, DONUS.enCok);
  gorunumuUygula();
}

/** Fare bir bölgenin üstüne gelince bölge canlanır, bir ilin üstüne gelince ilin adı çıkar */
function ustuneGelmeyiDinle(sahne) {
  let inis = null;
  let sonIl = null;
  const ustundekiIl = (kod) => kod !== sonIl && sahne.querySelectorAll('[data-il], [data-ad]').forEach((oge) => {
    sonIl = kod;
    oge.classList.toggle('uzerinde', (oge.dataset.il || oge.dataset.ad) === kod);
  });
  sahne.addEventListener('pointermove', (olay) => {
    if (olay.pointerType !== 'mouse' || turSuruyor || sahne.classList.contains('surukleniyor')) return;
    if (yakin) { ustundekiIl(olay.target.closest('[data-il]')?.dataset.il); return; }
    clearTimeout(inis);
    const bolge = olay.target.closest('[data-bolge]')?.dataset.bolge;
    if (bolge) canlandir(bolge);
    else inis = setTimeout(() => canlandir(null), 300); // yükselen bölge farenin altından kayınca hemen inmesin
  });
  sahne.addEventListener('pointerleave', () => {
    clearTimeout(inis);
    ustundekiIl(null);
    if (!turSuruyor) canlandir(null);
  });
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
    if (yakin && hedef.dataset.il) ilSec(hedef.dataset.il);
    else if (!yakin || hedef.dataset.bolge !== seciliBolge) bolgeSec(hedef.dataset.bolge);
  });
}

/* ---------- Yemek turu ---------- */

const bekle = (ms) => new Promise((bitti) => { setTimeout(bitti, ms); });

/** Motoru bir duraktan diğerine sürer. Tur yarıda kesilirse false döner. */
function motoruSur(nereden, nereye, numara) {
  const motor = ogeBul('harita-motor');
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

/**
 * 81 il turu: motor illeri rota sırasıyla gezer, her durakta ilin paneli açılır.
 * Açık bir il varsa oradan, yoksa henüz gezilmemiş ilk ilden başlar; duraklatılınca kaldığı ilden sürer.
 */
async function turaCik() {
  const numara = ++turNumarasi;
  const gezilen = new Set(gezilenIller());
  let durak = seciliIl || rota.find((kod) => !gezilen.has(kod)) || rota[0];
  turGorunumunuAyarla(true);
  konumla(ogeBul('harita-motor'), ilBul(durak).konum);
  if (durak !== seciliIl) ilSec(durak);
  haritayaKaydir();

  for (let i = 1; i < rota.length; i++) {
    await bekle(MOLA_SURESI);
    if (numara !== turNumarasi) return;
    const sonraki = komsuDurak(rota, durak, 1);
    const vardi = await motoruSur(ilBul(durak).konum, ilBul(sonraki).konum, numara);
    if (!vardi) return;
    durak = sonraki;
    ilSec(durak, { kaydir: false }); // tur sürerken sayfayı oynatma; kişi aşağıyı okuyor olabilir
  }
  turuBitir();
  turYarida = false;
  turGorunumunuAyarla(false);
  bildirimGoster('81 il turu bitti. Sıra mutfakta!', 'basari');
}

/** Turu duraklatır. Elle bir yer seçilince de çağrılır; "devam et" o ilden sürdürür. */
function turuBitir() {
  if (!turSuruyor) return;
  turNumarasi++;
  turYarida = true;
  turGorunumunuAyarla(false);
}

function turGorunumunuAyarla(suruyor) {
  turSuruyor = suruyor;
  const dugme = ogeBul('harita-tur');
  dugme.setAttribute('aria-pressed', String(suruyor));
  dugme.textContent = suruyor ? '⏸ Turu duraklat' : turYarida ? '▶ Tura devam et' : '🛵 81 il turuna çık';
  ogeBul('harita-motor').classList.toggle('yolda', suruyor);
}
