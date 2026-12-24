/* =========================================================
   harita-sahneleri.js – Haritada canlanan yöre sahneleri
   ---------------------------------------------------------
   Kütüphane ve hazır görsel yok: insanlar, balıklar ve ekmek,
   logodaki iki şefin çizim diliyle (yuvarlak baş, nokta göz, düz
   renk) SVG olarak burada çizilir. Hareketi css/style.css verir;
   "hareketi azalt" açıksa sahne sabit durur.
   ========================================================= */
'use strict';

const SVG_ADRESI = 'http://www.w3.org/2000/svg';
const TEN = '#f1c6a2';
const SAC = '#4a3226';
const CIZGI = '#2b1d16';
const SIYAH = 'var(--sahne-siyah, #232a27)'; // karanlık modda zeminde kaybolmasın diye CSS'ten açılır

/** createElement'in SVG karşılığı */
function svgOlustur(etiket, nitelikler = {}, ...cocuklar) {
  const oge = document.createElementNS(SVG_ADRESI, etiket);
  for (const [ad, deger] of Object.entries(nitelikler)) oge.setAttribute(ad, deger);
  oge.append(...cocuklar);
  return oge;
}

/* ---------- Kısa yollar ---------- */
const grup = (sinif, ...cocuklar) => svgOlustur('g', sinif ? { class: sinif } : {}, ...cocuklar);
const tasinmis = (x, y, ...cocuklar) => svgOlustur('g', { transform: `translate(${x} ${y})` }, ...cocuklar);
const sekil = (d, fill, ek = {}) => svgOlustur('path', { d, fill, ...ek });
const cizgi = (d, stroke, kalinlik, ek = {}) => svgOlustur('path', {
  d, stroke, 'stroke-width': kalinlik, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...ek
});
const daire = (cx, cy, r, fill, ek = {}) => svgOlustur('circle', { cx, cy, r, fill, ...ek });

/** Logodaki yüz: yuvarlak baş, nokta gözler; bıyık ya da gülümseme + al yanak */
function yuz(biyikli) {
  return grup('', daire(0, 0, 12, TEN), daire(-4, -1.5, 1.5, CIZGI), daire(4, -1.5, 1.5, CIZGI),
    ...(biyikli
      ? [sekil('M-6 5.6q3-2.4 6 0q3-2.4 6 0q-3 2.8-6 1q-3 1.8-6-1z', SAC)]
      : [cizgi('M-3.4 4.6q3.4 3 6.8 0', CIZGI, 1.4), daire(-7, 3.4, 2, '#e8907a', { opacity: 0.6 }), daire(7, 3.4, 2, '#e8907a', { opacity: 0.6 })]));
}

/* ---------- Dans eden kişiler ----------
   Ölçüler hep aynı: baş 54, omuz 72, bel 104, ayak 154. Yöreye göre değişen kıyafet, renk ve başlıktır.
   Kollar kişilerden ayrı çizilir, çünkü çoğu oyunda iki kişinin elleri birleşir. */

const bacaklar = (ciz) => tasinmis(0, 104, ...[-1, 1].map((yon) => grup(`sahne-bacak sahne-bacak--${yon < 0 ? 'sol' : 'sag'}`, ...ciz(yon))));
const ayakkabi = (y, renk) => sekil(`M${y * 1.5} 36H${y * 9.5}V46Q${y * 15} 47 ${y * 15} 50H${y * 1.5}Z`, renk);
/** Şalvar: üstü bol, paçası dar. genislik büyüdükçe daha bol durur. */
const salvar = (y, renk, genislik = 15) => sekil(`M0 0H${y * 12}Q${y * genislik} 16 ${y * 11} 28L${y * 9} 40H${y * 2}Z`, renk);
/** Dize kadar pantolon, altında çorap (zeybek ve bar kıyafeti) */
const dizlik = (y, renk, corap) => [sekil(`M${y * 2} 16H${y * 10}V40H${y * 2}Z`, corap), sekil(`M0 0H${y * 12}Q${y * 17} 12 ${y * 12} 21H${y * 1.5}Z`, renk)];

function erkek({ bacak, cizme = SAC, gomlek = '#fff', yelek, islemeli, kusak, serit = '#e2a516', baslik }) {
  return grup('',
    bacaklar((y) => [...[bacak(y)].flat(), ayakkabi(y, cizme)]),
    grup('sahne-govde',
      sekil('M-15 72Q0 63 15 72L12 107H-12Z', gomlek),
      sekil('M-15 72Q-8 67-4 67L-3 107H-12Z', yelek), sekil('M15 72Q8 67 4 67L3 107H12Z', yelek),
      ...(islemeli ? [cizgi('M-4.5 68L-3.8 98', islemeli, 1.6), cizgi('M4.5 68L3.8 98', islemeli, 1.6)]
        : [cizgi('M-9 80Q0 92 9 80', '#cfd6d3', 1.8), daire(0, 87, 2.2, '#cfd6d3')]),
      sekil('M-12.5 98H12.5V107H-12.5Z', kusak), cizgi('M-12 102.5H12', serit, 1.6),
      sekil('M-4 62H4V70H-4Z', TEN)),
    tasinmis(0, 54, yuz(true), ...baslik));
}

/** etek verilirse uzun etekli, verilmezse şalvarlı kadın. onluk: [zemin, çizgi1, çizgi2] renkleri */
function kadin({ etek, biye = '#e2a516', salvarRengi, onluk, elbise, yelek, ayak = '#c8301f', baslik, altlik = [] }) {
  const alt = etek
    ? [bacaklar((y) => [sekil(`M${y * 2} 0H${y * 8}V40H${y * 2}Z`, '#f4f6f5'), ayakkabi(y, ayak)]),
      grup('sahne-etek', sekil('M-11 98H11L21 143Q0 151-21 143Z', etek), cizgi('M-20 139.5Q0 147 20 139.5', biye, 2), ...onlukCiz(onluk))]
    : [bacaklar((y) => [salvar(y, salvarRengi, 25), ayakkabi(y, ayak)]), grup('sahne-etek', ...onlukCiz(onluk))];
  return grup('', ...alt,
    grup('sahne-govde',
      sekil('M-14 72Q0 63 14 72L11 97H-11Z', elbise),
      sekil('M-14 72Q-8 67-3 67L-5 97H-11Z', yelek), sekil('M14 72Q8 67 3 67L5 97H11Z', yelek),
      ...[-4, 0, 4].map((x) => daire(x, 76 - Math.abs(x) / 3, 1.7, '#e2a516')),
      sekil('M-4 62H4V70H-4Z', TEN)),
    tasinmis(0, 54, ...altlik, yuz(false), ...baslik));
}

/** Belde önlük ya da peştamal: düz zemin üstünde boyuna çizgiler */
function onlukCiz([zemin, cizgi1, cizgi2]) {
  return [sekil('M-11.5 97H11.5L16 129Q0 135-16 129Z', zemin),
    ...[[-7, -9.6], [0, 0], [7, 9.6]].flatMap(([ust, alt]) => [cizgi(`M${ust} 98L${alt} 131`, cizgi1, 2.4), cizgi(`M${ust + 2} 98L${alt + 2.6} 131`, cizgi2, 1)]),
    sekil('M-12.5 95H12.5V101H-12.5Z', '#e2a516')];
}

/* Başlıklar: yüzün üstüne çizilir */
const KUKULA = () => [sekil('M-13-2Q-14-15 0-16Q14-15 13-2Q0-8-13-2Z', SIYAH), sekil('M11-7L23-12L19-5L25 1L12-1Z', SIYAH), cizgi('M-12-5Q0-11 12-5', '#e2a516', 1.4)];
const fesVeSarik = (sarik, oya) => [sekil('M-10-7L-8.5-20H8.5L10-7Q0-11-10-7Z', '#b3271b'), cizgi('M-11.5-5.5Q0-11.5 11.5-5.5', sarik, 5.5),
  ...[-9, -4.5, 0, 4.5, 9].map((x) => daire(x, -8.6 + (x * x) / 32, 1.4, oya))];
const kalpak = (renk) => [sekil('M-13-3Q-16-19 0-19.5Q16-19 13-3Q0-9-13-3Z', renk), cizgi('M-9-14q3-3 6 0t6 0t5 0', '#8b9a93', 1.2, { opacity: 0.7 })];
const pusi = (renk) => [sekil('M11-8Q20 0 17 15L9 9Z', '#fff'), sekil('M-13-2Q-15-16 0-17Q15-16 13-2Q0-8-13-2Z', '#fff'),
  cizgi('M-11-6L-3-15M-6-6L4-16M1-7L10-14M-10-12L-4-5M-3-15L4-7M4-16L11-7M12-2L16 11', renk, 1.5)];
/** Başörtüsünün arkada kalan parçası (altlik) ve alnın üstü (baslik) */
const yazmaArkasi = (renk) => [sekil('M-13-3Q-15-15 0-16Q15-15 13-3L15 16Q9 13 8 8H-8Q-9 13-15 16Z', renk, { stroke: '#cfd6d3', 'stroke-width': 0.8 })];
const yazma = (renk, bant, pul) => [sekil('M-12.6-3Q-12-14 0-14.5Q12-14 12.6-3Q0-9-12.6-3Z', renk), cizgi('M-12-4Q0-10 12-4', bant, 2.2),
  ...[-10, -5, 0, 5, 10].map((x) => daire(x, -7.5 + (x * x) / 40, 1.5, pul))];
/** Saç örgüleri (altlik) ile pullu küçük fes (baslik) */
const orguler = () => [-1, 1].map((y) => cizgi(`M${y * 10}-2Q${y * 17} 8 ${y * 13} 26`, SAC, 5));
const pulluFes = () => [sekil('M-12-2Q-13-14 0-14.5Q13-14 12-2Q6-9 0-9T-12-2Z', SAC), sekil('M-8-11L-7-19H7L8-11Q0-14-8-11Z', '#b3271b'),
  ...[-9, -4.5, 0, 4.5, 9].map((x) => daire(x, -7 + (x * x) / 40, 1.6, '#e2a516'))];

/* ---------- Kollar ve sahnenin kurulması ---------- */
const el = (x, y) => daire(x, y, 4.6, TEN);
const kol = (d, renk = '#fff') => cizgi(d, renk, 8);
const mendil = (x, y, renk) => tasinmis(x, y, grup('sahne-mendil', sekil('M0 0Q8-14 20-8Q15 0 21 8Q8 10 0 0Z', renk, { stroke: '#fff', 'stroke-width': 0.8 })));

/**
 * Bütün sahnelerin iskeleti: arkada manzara, ortada kadın (105) ve erkek (175), önde yörenin yemekleri.
 * tempo: bir zıplamanın süresi (ms); horon hızlı, zeybek ağırdır.
 */
function dansSahnesi({ tempo, arka = [], zemin = '#0a4a2f', kollar, kadinCiz, erkekCiz, on = [], araliklar = [105, 175] }) {
  const cizim = svgOlustur('svg', { viewBox: '0 0 280 176', class: 'yore-cizimi' },
    ...arka,
    svgOlustur('ellipse', { cx: 140, cy: 160, rx: 74, ry: 9, fill: zemin, opacity: 0.35 }),
    grup('sahne-dans', grup('sahne-kol', ...kollar), tasinmis(araliklar[0], 0, kadinCiz), tasinmis(araliklar[1], 0, erkekCiz)),
    ...on);
  cizim.style.setProperty('--tempo', `${tempo}ms`);
  return cizim;
}

/* ---------- Manzara ve yemekler ---------- */
const dalga = (x, y = 158) => cizgi(`M${x - 30} ${y}q7.5-6 15 0t15 0t15 0t15 0M${x - 24} ${y + 9}q6-5 12 0t12 0t12 0t12 0`, '#3f86a3', 3);
const tabak = (x, y, ...icerik) => tasinmis(x, y, svgOlustur('ellipse', { cx: 0, cy: 0, rx: 24, ry: 8, fill: '#fff', stroke: '#c5cfca', 'stroke-width': 1.2 }), ...icerik);
const yaprakli = (x, y, aci, renk) => svgOlustur('ellipse', { cx: 0, cy: 0, rx: 7, ry: 2.8, fill: renk, transform: `translate(${x} ${y}) rotate(${aci})` });

function aycicegi(x, y) {
  return tasinmis(x, y, cizgi('M0 0V52', '#4f7d2b', 3.4), yaprakli(8, 30, -30, '#6d9a3a'), yaprakli(-8, 38, 30, '#6d9a3a'),
    ...Array.from({ length: 12 }, (_, i) => svgOlustur('ellipse', { cx: 0, cy: -13, rx: 3.6, ry: 7, fill: '#f0bd3e', transform: `rotate(${i * 30})` })), daire(0, 0, 8.5, '#6b4423'));
}

function zeytinDali(x, y, yon) {
  return svgOlustur('g', { transform: `translate(${x} ${y}) scale(${yon} 1)` }, cizgi('M0 52Q4 22 22 0', '#7a6a45', 2.6),
    ...[[4, 38, -50], [-3, 28, 40], [12, 26, -40], [4, 16, 50], [20, 14, -35], [14, 3, 60], [26, -3, -30]].map(([a, b, c]) => yaprakli(a, b, c, '#7d9438')),
    ...[[8, 32], [1, 20], [18, 21]].map(([a, b]) => daire(a, b, 3.4, '#4a5a22')));
}

function portakalDali(x, y) {
  return tasinmis(x, y, sekil('M-3 20H3V52H-3Z', '#7a5533'), daire(0, 4, 21, '#3f7d3a'), daire(-12, 12, 13, '#4b8c44'), daire(12, 12, 13, '#4b8c44'),
    ...[[-10, 2], [6, -5], [12, 10], [-3, 14], [-15, 15]].map(([a, b]) => daire(a, b, 4.8, '#e8821b')));
}

const basak = (x, y, egim) => svgOlustur('g', { transform: `translate(${x} ${y}) rotate(${egim})` }, cizgi('M0 52V4', '#b98a24', 2.2),
  ...[0, 7, 14, 21].flatMap((k) => [yaprakli(-4, k, 60, '#dba936'), yaprakli(4, k, -60, '#dba936')]), yaprakli(0, -5, 90, '#dba936'));

const karliDag = (x, y, boy) => tasinmis(x, y, sekil(`M${-boy} 0L0 ${-boy * 1.25}L${boy} 0Z`, '#7f98a8'),
  sekil(`M${-boy * 0.36} ${-boy * 0.8}L0 ${-boy * 1.25}L${boy * 0.36} ${-boy * 0.8}L${boy * 0.16} ${-boy * 0.7}L0 ${-boy * 0.86}L${-boy * 0.18} ${-boy * 0.68}Z`, '#fff'));

const biberDizisi = (x, y) => tasinmis(x, y, cizgi('M0-34V20', '#7a5533', 2),
  ...[-26, -14, -2, 10].flatMap((k) => [sekil(`M-1 ${k}Q-14 ${k + 2}-13 ${k + 15}Q-6 ${k + 11}-1 ${k + 3}Z`, '#c8301f'), sekil(`M1 ${k + 4}Q14 ${k + 6} 13 ${k + 19}Q6 ${k + 15} 1 ${k + 7}Z`, '#a3271b')]));

const kofteTabagi = (x, y) => tabak(x, y, ...[[-12, -3], [-3, -5], [6, -3], [-7, 1], [2, 1]].map(([a, b]) => svgOlustur('ellipse', { cx: a, cy: b, rx: 5.6, ry: 3, fill: '#7a4526' })), sekil('M11-1Q20-7 21 1Q15 4 11-1Z', '#4f7d2b'));
const boyozTabagi = (x, y) => tabak(x, y, ...[[-9, -4], [9, -4]].map(([a, b]) => grup('', svgOlustur('ellipse', { cx: a, cy: b, rx: 9.5, ry: 5.6, fill: '#dc9a3a' }), cizgi(`M${a - 6} ${b}q6-5 11-1q-4 4-8 1`, '#a86a1c', 1.4))));
const sisTabagi = (x, y) => tabak(x, y, cizgi('M-28-6H26', '#8a949a', 2), svgOlustur('rect', { x: -19, y: -10, width: 36, height: 8, rx: 4, fill: '#8a4522' }), cizgi('M-13-9V-3M-6-9V-3M1-9V-3M8-9V-3', '#5f2d14', 1.4), sekil('M-6 3Q2-2 10 3Z', '#c8301f'));
const mantiTabagi = (x, y) => tasinmis(x, y, sekil('M-22-6Q-20 10 0 10T22-6Z', '#c8301f'), svgOlustur('ellipse', { cx: 0, cy: -6, rx: 22, ry: 6.5, fill: '#fffdf4' }),
  ...[[-11, -6], [-3, -8], [5, -5], [12, -7], [-5, -3]].map(([a, b]) => sekil(`M${a - 3} ${b + 2}L${a} ${b - 3}L${a + 3} ${b + 2}Z`, '#e9cf9a', { stroke: '#c39a55', 'stroke-width': 0.7 })), cizgi('M-14-5Q-4-10 6-5T16-6', '#c8301f', 1.4));
const cagKebabi = (x, y) => tasinmis(x, y, cizgi('M-20 8V-14M22 8V-14', '#5d6a70', 3), cizgi('M-28-10H30', '#8a949a', 2.4), sekil('M-16-10Q-15-21-3-21H8Q18-20 18-10Q17 1 6 1H-4Q-15 0-16-10Z', '#8a4522'),
  cizgi('M-10-18V-2M-3-20V0M4-20V0M11-18V-2', '#5f2d14', 1.6), sekil('M-9 9q3-9 6-2q3-9 6-1q3-7 5 3Z', '#e8821b'));
const baklavaTepsisi = (x, y) => tasinmis(x, y, svgOlustur('ellipse', { cx: 0, cy: 0, rx: 26, ry: 9.5, fill: '#9aa5a8' }), svgOlustur('ellipse', { cx: 0, cy: -2, rx: 23, ry: 7.6, fill: '#e0a13a' }),
  cizgi('M-17-6L9 4M-6-9L19 1M17-6L-9 4M6-9L-19 1', '#b06f18', 1.2), ...[[-10, -2], [0, -5], [0, 1], [10, -2]].map(([a, b]) => daire(a, b, 2, '#7d9438')));

/* ---------- Karadeniz: horon ---------- */

/** Denizden sıçrayan hamsi */
function hamsi(x, y, sira) {
  const balik = tasinmis(x, y, grup('sahne-hamsi',
    sekil('M-13 0Q-3-7 12-1Q14 0 12 1Q-3 7-13 0Z', '#fff', { stroke: '#3f6f86', 'stroke-width': 0.8 }), sekil('M-13 0Q-3-7 12-1L12 0Q-2-2-13 0Z', '#3f6f86'),
    sekil('M-11 0L-19-5Q-16 0-19 5Z', '#3f6f86'), daire(8, -0.8, 1.2, CIZGI)));
  balik.firstChild.style.setProperty('--sira', sira);
  return balik;
}

/** Üstü çizilerek pişirilen yuvarlak mısır ekmeği */
function misirEkmegi(x, y) {
  return tasinmis(x, y,
    sekil('M-20-6V1Q-20 9 0 9T20 1V-6Z', '#c98a1b'), svgOlustur('ellipse', { cx: 0, cy: -6, rx: 20, ry: 7.5, fill: '#f0bd3e' }),
    cizgi('M-14-10L14-2M-14-2L14-10', '#c98a1b', 1.8));
}

function misirKocani(x, y) {
  return tasinmis(x, y,
    sekil('M-9 8Q-13-8 0-15Q13-8 9 8Z', '#6d9a3a'), sekil('M-6 6Q-8-14 0-21Q8-14 6 6Z', '#f0bd3e'),
    cizgi('M0-19V4M-4-12V4M4-12V4M-6-6H6M-6 0H6', '#c98a1b', 1), sekil('M-10 8Q-9-6-2-9Q-5 2 0 8ZM10 8Q9-6 2-9Q5 2 0 8Z', '#4f7d2b'));
}

function horonSahnesi() {
  return dansSahnesi({
    tempo: 420,
    arka: [dalga(34), dalga(246), hamsi(22, 128, 0), hamsi(48, 118, 2), hamsi(236, 122, 1), hamsi(260, 132, 3)],
    // Dıştaki eller havada, içtekiler birleşik
    kollar: [kol('M95 78Q74 82 70 54'), el(70, 48), kol('M185 78Q206 82 210 54'), el(210, 48),
      kol('M115 78Q130 84 138 58'), kol('M165 78Q150 84 142 58'), el(137.5, 51), el(142.5, 51)],
    // Belinde keşan peştamal, başında yazma
    kadinCiz: kadin({ etek: '#11603f', onluk: ['#a3271b', CIZGI, '#fff'], elbise: '#11603f', yelek: '#c8301f', altlik: yazmaArkasi('#fff'), baslik: yazma('#fff', SAC, '#e2a516') }),
    // Zıpka (dar paçalı bol pantolon), siyah yelek ve kukula
    erkekCiz: erkek({ bacak: (y) => salvar(y, SIYAH), yelek: SIYAH, kusak: '#c8301f', baslik: KUKULA() }),
    on: [misirKocani(66, 160), misirEkmegi(140, 163)]
  });
}

/* ---------- Marmara (Trakya): hora ---------- */
function horaSahnesi() {
  return dansSahnesi({
    tempo: 460,
    arka: [aycicegi(28, 104), aycicegi(54, 116), aycicegi(250, 106)],
    kollar: [kol('M95 78Q74 82 70 58'), el(70, 52), mendil(70, 50, '#c8301f'), kol('M185 78Q202 92 204 106'), el(204, 109),
      kol('M115 78Q130 92 138 76'), kol('M165 78Q150 92 142 76'), el(137.5, 71), el(142.5, 71)],
    kadinCiz: kadin({ salvarRengi: '#2f7396', onluk: ['#c8301f', '#e2a516', '#fff'], elbise: '#fff', yelek: '#7a2a5a', altlik: yazmaArkasi('#f5d568'), baslik: yazma('#f5d568', '#c8301f', '#fff') }),
    erkekCiz: erkek({ bacak: (y) => salvar(y, '#5a4636', 20), yelek: '#24475e', islemeli: '#e2a516', kusak: '#c8301f', baslik: kalpak(SIYAH) }),
    on: [kofteTabagi(140, 164)]
  });
}

/* ---------- Ege: zeybek ---------- */
function zeybekSahnesi() {
  return dansSahnesi({
    tempo: 1150,
    arka: [zeytinDali(14, 106, 1), zeytinDali(266, 106, -1), dalga(250, 162)],
    // Zeybekte eller tutuşmaz: kollar kartal gibi iki yana açılır
    kollar: [kol('M85 77Q66 80 56 64'), el(54, 59), kol('M103 77Q120 80 130 64'), el(132, 59),
      kol('M177 77Q160 80 150 64', '#24475e'), el(148, 59), kol('M199 77Q216 80 226 64', '#24475e'), el(228, 59)],
    kadinCiz: kadin({ etek: '#8c2146', onluk: ['#f4e3c1', '#8c2146', '#e2a516'], elbise: '#fff', yelek: '#8c2146', altlik: yazmaArkasi('#fff'), baslik: yazma('#fff', '#7d9438', '#c8301f') }),
    erkekCiz: erkek({ bacak: (y) => dizlik(y, '#24475e', '#fff'), yelek: '#24475e', islemeli: '#e2a516', kusak: '#c8301f', baslik: fesVeSarik('#e8821b', '#fff') }),
    on: [boyozTabagi(141, 165)],
    araliklar: [94, 188]
  });
}

/* ---------- Akdeniz: Çukurova halayı ---------- */
function cukurovaSahnesi() {
  return dansSahnesi({
    tempo: 500,
    arka: [portakalDali(32, 104), dalga(248, 160)],
    kollar: [kol('M95 78Q82 92 80 104', '#e8821b'), el(80, 107), kol('M185 78Q206 80 210 54'), el(210, 48), mendil(210, 46, '#e2a516'),
      kol('M115 78Q128 96 137 99', '#e8821b'), kol('M165 78Q152 96 143 99'), el(137.5, 101), el(142.5, 101)],
    kadinCiz: kadin({ salvarRengi: '#b8412a', onluk: ['#24475e', '#e2a516', '#fff'], elbise: '#e8821b', yelek: '#24475e', altlik: yazmaArkasi('#fff'), baslik: yazma('#fff', '#e8821b', '#24475e') }),
    erkekCiz: erkek({ bacak: (y) => salvar(y, SIYAH, 26), yelek: '#b98a4a', islemeli: '#fff', kusak: '#e8821b', serit: '#fff', baslik: pusi('#e8821b') }),
    on: [sisTabagi(140, 165)]
  });
}

/* ---------- İç Anadolu: kaşık oyunu ---------- */
function kasikSahnesi() {
  const kasik = (x, y, yon) => tasinmis(x, y, grup('sahne-kasik', ...[-16, 14].map((aci) => svgOlustur('g', { transform: `rotate(${aci * yon})` },
    cizgi('M0 3V-14', '#b0763a', 2.4), svgOlustur('ellipse', { cx: 0, cy: -18, rx: 4, ry: 5.6, fill: '#c98f4e', stroke: '#8a5a28', 'stroke-width': 0.8 })))));
  return dansSahnesi({
    tempo: 380,
    arka: [basak(20, 108, -6), basak(36, 102, 2), basak(52, 110, 9), basak(230, 110, -9), basak(246, 102, -2), basak(262, 108, 6)],
    kollar: [kasik(74, 44, -1), kasik(127, 58, 1), kasik(153, 58, -1), kasik(206, 44, 1),
      kol('M92 78Q74 76 74 52', '#e2a516'), el(74, 46), kol('M110 78Q126 84 127 66', '#e2a516'), el(127, 60),
      kol('M170 78Q154 84 153 66'), el(153, 60), kol('M188 78Q206 76 206 52'), el(206, 46)],
    kadinCiz: kadin({ salvarRengi: '#7a3f8c', onluk: ['#e2a516', '#7a3f8c', '#fff'], elbise: '#e2a516', yelek: '#7a3f8c', altlik: orguler(), baslik: pulluFes() }),
    erkekCiz: erkek({ bacak: (y) => salvar(y, '#8a6a3c', 22), yelek: '#7a2a24', islemeli: '#e2a516', kusak: '#11603f', baslik: fesVeSarik('#fff', '#11603f') }),
    on: [mantiTabagi(140, 164)],
    araliklar: [101, 179]
  });
}

/* ---------- Doğu Anadolu: bar ---------- */
function barSahnesi() {
  return dansSahnesi({
    tempo: 900,
    zemin: '#3b5564',
    arka: [karliDag(40, 162, 36), karliDag(16, 162, 24), karliDag(244, 162, 34), karliDag(268, 162, 22),
      ...[[60, 40], [24, 70], [222, 34], [256, 78], [140, 22]].map(([x, y]) => daire(x, y, 2.4, '#fff'))],
    kollar: [kol('M95 78Q80 92 80 106', '#4f3f86'), el(80, 109), kol('M185 78Q200 92 200 106', '#4d5c66'), el(200, 109),
      kol('M115 78Q128 98 137 104', '#4f3f86'), kol('M165 78Q152 98 143 104', '#4d5c66'), el(137.5, 106), el(142.5, 106)],
    kadinCiz: kadin({ etek: '#4f3f86', onluk: ['#efe6d2', '#c8301f', '#4f3f86'], elbise: '#4f3f86', yelek: '#6b57a8', altlik: yazmaArkasi('#f6f1e6'), baslik: yazma('#f6f1e6', '#c8301f', '#e2a516') }),
    erkekCiz: erkek({ bacak: (y) => dizlik(y, '#4d5c66', '#f4f6f5'), cizme: SIYAH, yelek: '#4d5c66', islemeli: '#e2a516', kusak: '#e2a516', serit: '#c8301f', baslik: kalpak(SIYAH) }),
    on: [cagKebabi(140, 160)]
  });
}

/* ---------- Güneydoğu Anadolu: halay ---------- */
function halaySahnesi() {
  return dansSahnesi({
    tempo: 520,
    zemin: '#7a3a1c',
    arka: [biberDizisi(26, 118), biberDizisi(52, 108), biberDizisi(252, 112)],
    // Omuz omuza: içteki kollar birbirinin omzunda
    kollar: [kol('M102 78Q86 90 88 104', '#e2a516'), el(88, 107), kol('M178 78Q204 78 208 54'), el(208, 48), mendil(208, 46, '#c8301f'),
      kol('M120 76Q140 70 162 74', '#e2a516'), kol('M160 80Q140 74 118 80')],
    kadinCiz: kadin({ etek: '#e2a516', biye: '#c8301f', onluk: ['#c8301f', '#e2a516', '#11603f'], elbise: '#e2a516', yelek: '#11603f', altlik: yazmaArkasi('#7a2a5a'), baslik: yazma('#7a2a5a', '#e2a516', '#e2a516') }),
    erkekCiz: erkek({ bacak: (y) => salvar(y, '#4a4038', 28), yelek: '#8a7a5c', kusak: '#c8301f', baslik: pusi(SIYAH) }),
    on: [baklavaTepsisi(140, 165)],
    araliklar: [111, 169]
  });
}

/** Oyun → sahne. İl panelinde yalnızca o ilde oynandığı kaynakta yazan oyunun sahnesi çıkar. */
const OYUN_SAHNELERI = {
  horon: { ad: 'Horon', ciz: horonSahnesi, aciklama: 'Yöresel kıyafetli bir kadın ve bir erkek el ele horon tepiyor; çevrelerinde sıçrayan hamsiler, mısır ekmeği ve mısır koçanı var.' },
  hora: { ad: 'Hora', ciz: horaSahnesi, aciklama: 'Trakya kıyafetli bir kadın ve bir erkek mendil sallayarak hora oynuyor; çevrelerinde ayçiçekleri, önlerinde köfte tabağı var.' },
  zeybek: { ad: 'Zeybek', ciz: zeybekSahnesi, aciklama: 'Kolları iki yana açık bir efe ve bir kadın ağır ağır zeybek oynuyor; çevrelerinde zeytin dalları, önlerinde boyoz var.' },
  cukurova: { ad: 'Çukurova halayı', ciz: cukurovaSahnesi, aciklama: 'El ele tutuşan bir kadın ve bir erkek mendil sallayarak halay çekiyor; yanlarında portakal ağacı, önlerinde şiş kebap var.' },
  kasik: { ad: 'Kaşık oyunu', ciz: kasikSahnesi, aciklama: 'Ellerinde tahta kaşıklar olan bir kadın ve bir erkek karşılıklı oynuyor; çevrelerinde buğday başakları, önlerinde mantı var.' },
  bar: { ad: 'Bar', ciz: barSahnesi, aciklama: 'El ele tutuşan bir kadın ve bir erkek ağır adımlarla bar oynuyor; arkalarında karlı dağlar, önlerinde cağ kebabı var.' },
  halay: { ad: 'Halay', ciz: halaySahnesi, aciklama: 'Omuz omuza vermiş bir kadın ve başında puşi olan bir erkek halay çekiyor; çevrelerinde kuru biber dizileri, önlerinde baklava var.' }
};

/** Bölge haritada canlanınca oynayan sahne */
const BOLGE_OYUNLARI = {
  marmara: 'hora', ege: 'zeybek', akdeniz: 'cukurova', 'ic-anadolu': 'kasik', karadeniz: 'horon', 'dogu-anadolu': 'bar', 'guneydogu-anadolu': 'halay'
};
