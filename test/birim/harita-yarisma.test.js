// Yemek haritası ve mutfak yarışması: veri doğru mu, hesaplar ve soru üretimi doğru çalışıyor mu?
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { KOK, siteyiYukle, veriOku } = require('./yardimci.js');

const { tarifler } = veriOku('data/tarifler.json');
const harita = veriOku('data/harita.json');
const { terimler } = veriOku('data/sozluk.json');
const { fotograflar } = veriOku('data/yarisma.json');
const tarifSozlugu = Object.fromEntries(tarifler.map((t) => [t.id, t]));
const duz = (deger) => JSON.parse(JSON.stringify(deger));

const { al: haritaAl } = siteyiYukle('js/ortak.js', 'js/harita.js');
const { al: yarismaAl } = siteyiYukle('js/ortak.js', 'js/yarisma.js');

/* ---------- Harita verisi ---------- */

test('haritada yedi bölge var; her bölgenin sınırı, tabağı ve sitede bulunan yemekleri var', () => {
  assert.equal(harita.bolgeler.length, 7);
  assert.deepEqual([...harita.tur].sort(), harita.bolgeler.map((b) => b.id).sort());
  for (const b of harita.bolgeler) {
    assert.match(b.yol, /^M [\d. MZz-]+$/, `${b.id}: SVG yolu`);
    assert.ok(b.konum[0] > 0 && b.konum[0] < harita.genislik && b.konum[1] > 0 && b.konum[1] < harita.yukseklik, `${b.id}: konum`);
    assert.ok(b.yemekler.length >= 2, `${b.id}: en az iki yemek`);
    assert.ok(b.yemekler.some((y) => y.tarif === b.tabak), `${b.id}: tabaktaki yemek listede`);
    for (const y of b.yemekler) {
      assert.equal(tarifSozlugu[y.tarif]?.mutfak, 'Türk', `${b.id}: ${y.tarif}`);
      assert.ok(y.neden.length > 20, `${y.tarif}: açıklama`);
    }
  }
});

test('bir yemek yalnızca bir bölgede geçiyor (yarışmada iki doğru cevap olmasın)', () => {
  const hepsi = harita.bolgeler.flatMap((b) => b.yemekler.map((y) => y.tarif));
  assert.equal(new Set(hepsi).size, hepsi.length);
});

test('ana sayfadaki il ve yöresel yemek sayısı veriyle aynı', () => {
  const { iller } = veriOku('data/iller.json');
  const yemek = iller.reduce((toplam, il) => toplam + il.yemekler.length, 0);
  assert.ok(fs.readFileSync(path.join(KOK, 'index.html'), 'utf8').includes(`${iller.length} il, ${yemek} yöresel yemek.`));
});

/* ---------- Harita hesapları ---------- */

test('sinirla, yumusat ve yayNoktasi: turda motor bir duraktan çıkıp diğerine tam varır', () => {
  assert.equal(haritaAl('sinirla(90, -40, 40)'), 40);
  assert.equal(haritaAl('sinirla(-90, -40, 40)'), -40);
  assert.deepEqual([0, 0.5, 1].map((t) => haritaAl(`yumusat(${t})`)), [0, 0.5, 1]);
  assert.ok(haritaAl('yumusat(0.1)') < 0.1, 'yavaş başlar');
  assert.deepEqual(duz(haritaAl('yayNoktasi([100, 200], [300, 100], 0)')), [100, 200]);
  assert.deepEqual(duz(haritaAl('yayNoktasi([100, 200], [300, 100], 1)')), [300, 100]);
  assert.ok(haritaAl('yayNoktasi([0, 100], [200, 100], 0.5)')[1] < 100, 'yol yukarı doğru yay çizer');
});

/* ---------- Yarışma ---------- */

test('karistirilmis diziyi bozmaz, öğe kaybetmez', () => {
  const dizi = [1, 2, 3, 4, 5, 6];
  const sonuc = duz(yarismaAl('karistirilmis')(dizi, () => 0));
  assert.deepEqual(dizi, [1, 2, 3, 4, 5, 6]);
  assert.notDeepEqual(sonuc, dizi);
  assert.deepEqual([...sonuc].sort(), dizi);
});

test('her soruda dört farklı şık var ve doğru cevap şıkların içinde', () => {
  const sorular = [
    ...yarismaAl('terimSorulari')(terimler),
    ...yarismaAl('fotoSorulari')(fotograflar.map((id) => tarifSozlugu[id])),
    ...yarismaAl('yoreSorulari')(harita, tarifSozlugu)
  ];
  assert.ok(sorular.length > 60);
  for (const s of sorular) {
    assert.equal(s.siklar.length, 4, s.dogru);
    assert.equal(new Set(s.siklar).size, 4, s.dogru);
    assert.ok(s.siklar.includes(s.dogru), s.dogru);
    assert.ok(s.aciklama && s.baglanti.adres, s.dogru);
  }
});

test('açıklamasında kendi adı geçen terim sorulmaz', () => {
  const olur = yarismaAl('terimSorulabilirMi');
  assert.equal(olur({ terim: 'Beşamel', aciklama: 'Un, tereyağı ve sütle yapılan beyaz sos.' }), true);
  assert.equal(olur({ terim: 'Bağlamak', aciklama: 'Tariflerde "sosu bağlamak" diye geçer.' }), false);
  assert.ok(terimler.filter((t) => olur(t)).length >= 30, 'yeterince terim kalıyor');
});

test('karışık yarışma 5 terim, 3 fotoğraf ve 2 yöre sorusundan oluşur; tek konuda hep o konu sorulur', () => {
  const havuzlar = {
    terim: yarismaAl('terimSorulari')(terimler),
    foto: yarismaAl('fotoSorulari')(fotograflar.map((id) => tarifSozlugu[id])),
    yore: yarismaAl('yoreSorulari')(harita, tarifSozlugu)
  };
  const say = (sorular, tur) => sorular.filter((s) => s.tur === tur).length;
  const karisik = yarismaAl('sorulariSec')('karisik', havuzlar);
  assert.deepEqual([say(karisik, 'terim'), say(karisik, 'foto'), say(karisik, 'yore')], [5, 3, 2]);
  assert.equal(say(yarismaAl('sorulariSec')('terim', havuzlar), 'terim'), 10);
  assert.equal(say(yarismaAl('sorulariSec')('foto', havuzlar), 'foto'), 10);
});

test('fotoğraf sorularındaki her tarifin gerçek fotoğrafı var (çizim kapak değil)', () => {
  assert.equal(new Set(fotograflar).size, fotograflar.length);
  for (const id of fotograflar) {
    assert.ok(tarifSozlugu[id], id);
    assert.ok(!tarifSozlugu[id].gorsel.kapak, `${id}: kapak çizimi`);
  }
});
