// 81 il haritası: il verisi doğru mu, ziyaret sayacı ve il araması doğru çalışıyor mu?
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { KOK, siteyiYukle, veriOku } = require('./yardimci.js');

const harita = veriOku('data/harita.json');
const { tarifler } = veriOku('data/tarifler.json');
const ilVerisi = fs.existsSync(path.join(KOK, 'data/iller.json')) ? veriOku('data/iller.json') : { iller: [] };
const { iller } = ilVerisi;
const ilBul = (ad) => iller.find((il) => il.ad === ad);

/** SVG yolundaki halkaları nokta listesine çevirir */
const halkalar = (yol) => yol.split('Z').map((parca) => (parca.match(/-?\d+\.?\d*/g) || []).map(Number))
  .filter((n) => n.length > 5).map((n) => Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i], n[2 * i + 1]]));
/** Nokta şeklin içinde mi? (ışın yöntemi) */
const icinde = ([x, y], yol) => halkalar(yol).reduce((ic, h) => h.reduce((s, [x1, y1], i) => {
  const [x2, y2] = h[(i + 1) % h.length];
  return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !s : s;
}, ic), false);

test('81 ilin hepsi var: plaka kodları 01-81, adlar tekil', () => {
  assert.deepEqual(iller.map((il) => il.kod).sort(), Array.from({ length: 81 }, (_, i) => String(i + 1).padStart(2, '0')));
  assert.equal(new Set(iller.map((il) => il.ad)).size, 81);
});

test('il haritası bölge haritasıyla aynı ölçüde ve her il kendi bölgesinin sınırları içinde', () => {
  assert.equal(ilVerisi.genislik, harita.genislik);
  assert.equal(ilVerisi.yukseklik, harita.yukseklik);
  for (const il of iller) {
    const bolge = harita.bolgeler.find((b) => b.id === il.bolge);
    assert.ok(bolge, `${il.ad}: bölgesi yok`);
    assert.ok(icinde(il.konum, il.yol), `${il.ad}: ad noktası ilin dışında`);
    assert.ok(icinde(il.konum, bolge.yol), `${il.ad}: ${bolge.ad} bölgesinin dışında`);
  }
});

test('bölgelerdeki il sayıları doğru (toplam 81)', () => {
  const sayi = Object.fromEntries(harita.bolgeler.map((b) => [b.id, iller.filter((il) => il.bolge === b.id).length]));
  assert.deepEqual(sayi, { marmara: 11, ege: 8, akdeniz: 8, 'ic-anadolu': 13, karadeniz: 18, 'dogu-anadolu': 14, 'guneydogu-anadolu': 9 });
});

test('her yemeğin adı, bir cümlelik açıklaması ve https kaynağı var; tarif bağlantısı varsa sitede gerçekten var', () => {
  const tarifIdleri = new Set(tarifler.map((t) => t.id));
  assert.ok(iller.some((il) => il.yemekler.length));
  for (const il of iller) {
    assert.ok(il.yemekler.length <= 5, `${il.ad}: 5'ten fazla yemek`);
    for (const y of il.yemekler) {
      assert.ok(y.ad && y.aciklama.endsWith('.') && y.aciklama.length <= 120, `${il.ad} / ${y.ad}: açıklama`);
      assert.equal(new URL(y.kaynak).protocol, 'https:', `${il.ad} / ${y.ad}: kaynak`);
      if ('tarif' in y) assert.ok(tarifIdleri.has(y.tarif), `${il.ad} / ${y.ad}: ${y.tarif} tarifi sitede yok`);
    }
  }
});

test('hiçbir yemek iki ilde birden görünmüyor', () => {
  const adlar = iller.flatMap((il) => il.yemekler.map((y) => y.ad));
  assert.deepEqual(adlar.filter((ad, i) => adlar.indexOf(ad) !== i), []);
});

test('Karadeniz\'in 18 ilinin hepsinde yemek var', () => {
  const bos = iller.filter((il) => il.bolge === 'karadeniz' && !il.yemekler.length).map((il) => il.ad);
  assert.equal(iller.filter((il) => il.bolge === 'karadeniz').length, 18);
  assert.deepEqual(bos, []);
});

test('81 ilin hepsinde 3-5 yemek var', () => {
  const eksik = iller.filter((il) => il.yemekler.length < 3).map((il) => il.ad);
  assert.deepEqual(eksik, []);
});
