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

test('Çorum\'da yalnızca Çorum\'un dört yemeği var; hamsi ve horon yok', () => {
  const corum = ilBul('Çorum');
  assert.deepEqual(corum.yemekler.map((y) => y.ad), ['İskilip Dolması', 'Çorum Kuru Mantısı', 'Çorum Yırtma Yemeği', 'Çorum Baklavası']);
  assert.equal(corum.oyun, undefined);
});

test('halk oyunu yalnızca kaynağı olan illerde yazıyor', () => {
  const oyunlu = iller.filter((il) => il.oyun);
  assert.ok(oyunlu.length >= 4);
  const { al } = siteyiYukle('js/ortak.js', 'js/harita-sahneleri.js');
  const sahneler = JSON.parse(JSON.stringify(al('Object.keys(OYUN_SAHNELERI)')));
  for (const il of oyunlu) {
    assert.equal(new URL(il.oyun.kaynak).protocol, 'https:', il.ad);
    assert.ok(sahneler.includes(il.oyun.sahne), `${il.ad}: ${il.oyun.sahne} sahnesi yok`);
  }
  const bolgeSahneleri = JSON.parse(JSON.stringify(al('BOLGE_OYUNLARI')));
  assert.deepEqual(Object.keys(bolgeSahneleri).sort(), harita.bolgeler.map((b) => b.id).sort(), 'yedi bölgenin de sahnesi olmalı');
  assert.ok(Object.values(bolgeSahneleri).every((id) => sahneler.includes(id)));
});

test('81 ilin hepsinde 3-5 yemek var', () => {
  const eksik = iller.filter((il) => il.yemekler.length < 3).map((il) => il.ad);
  assert.deepEqual(eksik, []);
});

test('gezi rotası: 81 ilin hepsinden bir kez geçer, bölgeleri bölmez, plaka sırasından kısadır', () => {
  const { al, baglam } = siteyiYukle('js/ortak.js', 'js/iller-ziyaret.js');
  baglam.iller = iller;
  baglam.tur = harita.tur;
  const rota = JSON.parse(JSON.stringify(al('geziRotasi(iller, tur)')));
  assert.equal(new Set(rota).size, 81);
  const bolgeler = rota.map((kod) => iller.find((il) => il.kod === kod).bolge);
  assert.deepEqual(bolgeler.filter((b, i) => b !== bolgeler[i - 1]), harita.tur);
  const uzunluk = (kodlar) => kodlar.slice(1).reduce((t, kod, i) => {
    const [a, b] = [kodlar[i], kod].map((k) => iller.find((il) => il.kod === k).konum);
    return t + Math.hypot(a[0] - b[0], a[1] - b[1]);
  }, 0);
  assert.ok(uzunluk(rota) < uzunluk(iller.map((il) => il.kod)) / 3, 'komşudan komşuya gitmeli');
});

test('sonraki ve önceki il rotada bir adım gider, uçlarda başa sarar', () => {
  const { al } = siteyiYukle('js/ortak.js', 'js/iller-ziyaret.js');
  assert.equal(al('komsuDurak(["01","02","03"], "01", 1)'), '02');
  assert.equal(al('komsuDurak(["01","02","03"], "03", 1)'), '01');
  assert.equal(al('komsuDurak(["01","02","03"], "01", -1)'), '03');
});

/* ---------- Ziyaret sayacı ---------- */

const yeniSite = () => siteyiYukle('js/ortak.js', 'js/iller-ziyaret.js');
const duz = (deger) => JSON.parse(JSON.stringify(deger)); // vm bağlamındaki dizileri karşılaştırılabilir yapar

test('ziyaret: başta 0, açılan il bir kez sayılır, kayıt kalıcıdır', () => {
  const { al, baglam } = yeniSite();
  assert.deepEqual(duz(al('gezilenIller()')), []);
  assert.equal(al('ziyaretEt("19")'), true, 'ilk açılışta yeni');
  assert.equal(al('ziyaretEt("19")'), false, 'ikinci açılışta yeni değil');
  al('ziyaretEt("61")');
  assert.deepEqual(duz(al('gezilenIller()')), ['19', '61']);
  assert.equal(baglam.localStorage.getItem('mc-il-ziyaretleri'), '["19","61"]');
});

test('ziyaret: bozuk ya da elle değiştirilmiş kayıt sayfayı bozmaz', () => {
  const { al, baglam } = yeniSite();
  for (const bozuk of ['{', '"19"', '{"a":1}', 'null', '[1,null,"00","82","abc"]']) {
    baglam.localStorage.setItem('mc-il-ziyaretleri', bozuk);
    assert.deepEqual(duz(al('gezilenIller()')), [], bozuk);
  }
  baglam.localStorage.setItem('mc-il-ziyaretleri', '["19","19","99","61"]');
  assert.deepEqual(duz(al('gezilenIller()')), ['19', '61']);
  assert.equal(al('ziyaretEt("99")'), false, 'olmayan plaka kaydedilmez');
});

test('ziyaret özeti: bölge bölge sayar, 81/81 olunca biter, sıfırlanınca 0 olur', () => {
  const { al, baglam } = yeniSite();
  baglam.iller = iller;
  baglam.bolgeler = harita.bolgeler;
  al('ziyaretEt("19"); ziyaretEt("61"); ziyaretEt("35")');
  let ozet = duz(al('ziyaretOzeti(iller, bolgeler)'));
  assert.equal(ozet.gezilen, 3);
  assert.equal(ozet.toplam, 81);
  assert.equal(ozet.bitti, false);
  assert.deepEqual(ozet.bolgeler.find((b) => b.id === 'karadeniz'), { id: 'karadeniz', ad: 'Karadeniz', gezilen: 2, toplam: 18 });
  assert.deepEqual(ozet.bolgeler.find((b) => b.id === 'ege').gezilen, 1);
  al('iller.forEach((il) => ziyaretEt(il.kod))');
  ozet = duz(al('ziyaretOzeti(iller, bolgeler)'));
  assert.equal(ozet.gezilen, 81);
  assert.equal(ozet.bitti, true);
  assert.ok(ozet.bolgeler.every((b) => b.gezilen === b.toplam));
  al('ziyaretleriSifirla()');
  assert.equal(al('ziyaretOzeti(iller, bolgeler)').gezilen, 0);
});

test('81 il gezilince "Türkiye gezgini" rozeti kazanılır, 80 ilde kazanılmaz', () => {
  const { al, baglam } = yeniSite();
  baglam.iller = iller;
  const rozet = () => al('basarimDurumu([])').find((r) => r.id === 'turkiye-gezgini');
  al('iller.slice(0, 80).forEach((il) => ziyaretEt(il.kod))');
  assert.deepEqual([rozet().mevcut, rozet().kazanildi], [80, false]);
  al('ziyaretEt(iller[80].kod)');
  assert.equal(rozet().kazanildi, true);
});

/* ---------- İl arama ve yakınlaşma hesabı ---------- */

test('il arama: Türkçe harfsiz yazınca da bulur, adı öyle başlayan il önce gelir', () => {
  const { al, baglam } = siteyiYukle('js/ortak.js', 'js/iller-ziyaret.js');
  baglam.iller = iller;
  const bul = (metin) => duz(al(`ilAra(${JSON.stringify(metin)}, iller)`)).map((il) => il.ad);
  assert.deepEqual(bul('corum'), ['Çorum']);
  assert.equal(bul('ist')[0], 'İstanbul');
  assert.equal(bul('elazig')[0], 'Elâzığ');
  assert.equal(bul('yalova')[0], 'Yalova');
  assert.deepEqual(bul('kir').slice(0, 3), ['Kırıkkale', 'Kırklareli', 'Kırşehir']);
  assert.equal(bul('19')[0], 'Çorum', 'plaka koduyla da bulunur');
  assert.deepEqual(bul(''), []);
  assert.deepEqual(bul('xyz'), []);
});

test('kadraj: seçilen bölge ekrana sığacak kadar yakınlaşır, sınırları aşmaz', () => {
  const { al } = siteyiYukle('js/ortak.js', 'js/harita-sahneleri.js', 'js/iller-ziyaret.js', 'js/harita.js');
  assert.deepEqual(duz(al('sekilKutusu("M 10 20 30 20 30 60 10 60 Z M 50 5 52 5 52 9 Z")')), [10, 5, 42, 55]);
  const alan = '{ genislik: 1000, yukseklik: 600 }';
  assert.equal(al(`yakinlik([0, 0, 1000, 430], 1, ${alan}, 0)`) < 1, true, 'bütün ülke paylı sığar');
  const bolge = al(`yakinlik([300, 40, 500, 150], 1, ${alan}, 40)`);
  assert.ok(bolge > 1.5 && 500 * bolge <= 1000 && 150 * bolge * Math.cos(40 * Math.PI / 180) <= 600);
  assert.equal(al(`yakinlik([300, 40, 2, 2], 1, ${alan}, 0)`), al('EN_COK_YAKINLIK'), 'küçük il sonsuza kadar büyümez');
});
