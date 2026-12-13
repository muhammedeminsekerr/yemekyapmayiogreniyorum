// js/kesfet.js (Dünya Mutfağı) içindeki çeviri ve ölçü fonksiyonlarının birim testleri
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { siteyiYukle, veriOku } = require('./yardimci.js');

const { al } = siteyiYukle('js/ortak.js', 'js/kesfet.js');
// Sözlük normalde fetch ile yüklenir; testte doğrudan verilir
al('(sozluk) => { ceviri = sozluk; }')(veriOku('data/ceviri.json'));

test('olcuyuCevir İngilizce ölçüleri Türkçeye çevirir, cup ve libreye karşılık ekler', () => {
  const cevir = al('olcuyuCevir');
  assert.equal(cevir('2 cups'), '2 su bardağı (480 ml)');
  assert.equal(cevir('1/2 cup'), '1/2 su bardağı (120 ml)');
  assert.equal(cevir('1 lb'), '1 libre (~450 g)');
  assert.equal(cevir('8 oz'), '8 ons (~227 g)');
  assert.equal(cevir('3 tbs'), '3 yemek kaşığı');
  assert.equal(cevir('1/2 tsp'), '1/2 çay kaşığı');
  assert.equal(cevir('2 cloves chopped'), '2 diş doğranmış');
  assert.equal(cevir('to taste'), 'göz kararı');
});

test('miktariOku kesirli miktarları sayıya çevirir', () => {
  const oku = al('miktariOku');
  assert.equal(oku('1 1/2'), 1.5);
  assert.equal(oku('3/4'), 0.75);
  assert.equal(oku('½'), 0.5);
  assert.equal(oku('2.5'), 2.5);
});

test('malzemeyiCevir sözlükteki malzemeyi Türkçeye çevirir, olmayanı olduğu gibi bırakır', () => {
  const cevir = al('malzemeyiCevir');
  assert.equal(cevir('Red Pepper Paste'), 'biber salçası');
  assert.equal(cevir('rice'), 'pirinç');
  assert.equal(cevir('dragon fruit'), 'dragon fruit');
});

test('ingilizceKarsiligi ekli Türkçe kelimelerde en uzun kökü bulur', () => {
  const karsilik = al('ingilizceKarsiligi');
  assert.equal(karsilik('tavuklu'), 'chicken');
  assert.equal(karsilik('balikli'), 'fish');     // "bal" (honey) değil "balık" (fish)
  assert.equal(karsilik('pilav'), 'rice');
  assert.equal(karsilik('chicken'), 'chicken');  // İngilizce kelime olduğu gibi kalır
});

test('parcalaraBol uzun metni MyMemory sınırına (450 karakter) uygun parçalara böler', () => {
  const cumle = 'Soğanları ince doğra ve tereyağında pembeleşene kadar kavur. ';
  const parcalar = al('parcalaraBol')(cumle.repeat(30));
  assert.ok(parcalar.length > 1);
  for (const parca of parcalar) assert.ok(parca.length <= 450, `${parca.length} karakter`);
  assert.equal(parcalar.join(' ').replace(/\s+/g, ' '), cumle.repeat(30).trim().replace(/\s+/g, ' '));
});

test('varliklariCoz çeviri servisinden gelen HTML kodlarını düz metne çevirir', () => {
  const coz = al('varliklariCoz');
  assert.equal(coz('Fırını 180&#39;e ısıt &amp; bekle'), "Fırını 180'e ısıt & bekle");
  assert.equal(coz('&lt;b&gt;kalın&lt;/b&gt;'), '<b>kalın</b>');  // etiket değil, düz metin olarak kalır
});

test('yereldeAra Türkçe aramada bütün kelimeleri içeren yemekleri bulur', () => {
  const sonuc = al('yereldeAra')(['tavuk', 'corba']).map((y) => al('turkceAd')(y.idMeal));
  assert.ok(sonuc.length >= 3);
  for (const ad of sonuc) assert.match(ad.toLocaleLowerCase('tr'), /tavuk/);
});
