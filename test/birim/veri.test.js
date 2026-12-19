// data/tarifler.json ve data/ceviri.json için bütünlük testleri
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { KOK, veriOku } = require('./yardimci.js');

const { tarifler, kategoriler } = veriOku('data/tarifler.json');
const BIRIMLER = ['su bardağı', 'yemek kaşığı', 'tatlı kaşığı', 'çay kaşığı', 'adet', 'gram', 'kilogram',
  'diş', 'dal', 'demet', 'tutam', 'dilim', 'yaprak', 'paket', null, ''];

test('130 tarif var: 100 Türk, 30 dünya yemeği', () => {
  assert.equal(tarifler.length, 130);
  assert.equal(tarifler.filter((t) => t.mutfak === 'Türk').length, 100);
  assert.equal(tarifler.filter((t) => t.mutfak !== 'Türk').length, 30);
});

test('tarif kimlikleri benzersiz ve adreste kullanılabilir', () => {
  const kimlikler = tarifler.map((t) => t.id);
  assert.equal(new Set(kimlikler).size, kimlikler.length);
  for (const id of kimlikler) assert.match(id, /^[a-z0-9-]+$/);
});

test('her tarifin kategorisi, adımları ve malzemeleri geçerli', () => {
  for (const t of tarifler) {
    assert.ok(kategoriler.includes(t.kategori), `${t.id}: ${t.kategori}`);
    assert.ok(t.adimlar.length >= 2, `${t.id}: adım yok`);
    assert.ok(t.malzemeler.length >= 1, `${t.id}: malzeme yok`);
    for (const m of t.malzemeler) assert.ok(BIRIMLER.includes(m.birim), `${t.id}: "${m.birim}" birimi`);
    for (const a of t.adimlar) assert.ok(a.metin.length > 10 && a.sure >= 0, `${t.id}: adım`);
    assert.ok([1, 2, 3, 4].includes(t.zorluk), `${t.id}: zorluk`);
  }
});

test('her tarifin görsel dosyaları depoda var', () => {
  for (const t of tarifler) {
    for (const dosya of [t.gorsel.kucuk, t.gorsel.buyuk]) {
      assert.ok(fs.existsSync(path.join(KOK, dosya)), `${t.id}: ${dosya} yok`);
    }
  }
});

test('Dünya Mutfağı sözlüğünde 790 yemek adı ve 30 Türkçe yapılış var', () => {
  const ceviri = veriOku('data/ceviri.json');
  assert.equal(Object.keys(ceviri.yemekler).length, 790);
  assert.equal(Object.keys(ceviri.talimatlar).length, 30);
  assert.equal(Object.keys(ceviri.mutfaklar).length, 37);
  for (const [ad, ingilizce] of Object.values(ceviri.yemekler)) assert.ok(ad && ingilizce);
});

test('mutfak sözlüğü: terimler benzersiz, Türk alfabesine göre sıralı ve açıklamalı', () => {
  const { terimler } = veriOku('data/sozluk.json');
  assert.ok(terimler.length >= 60, `${terimler.length} terim`);
  const adlar = terimler.map((t) => t.terim.toLocaleLowerCase('tr'));
  assert.equal(new Set(adlar).size, adlar.length, 'aynı terim iki kez var');
  const sirali = [...adlar].sort((a, b) => a.localeCompare(b, 'tr'));
  assert.deepEqual(adlar, sirali, 'terimler alfabetik değil');
  for (const t of terimler) assert.ok(t.aciklama.length >= 30, `${t.terim}: açıklama çok kısa`);
});

test('dört zorluk seviyesi de kullanılıyor ve örnek tarifler doğru seviyede', () => {
  const seviye = Object.fromEntries(tarifler.map((t) => [t.id, t.zorluk]));
  for (const z of [1, 2, 3, 4]) assert.ok(tarifler.some((t) => t.zorluk === z), `${z}. seviyede tarif yok`);
  // çok kolay: doğra, karıştır; kolay: temel teknik; orta: pilav, terbiye, mayalı hamur, kızartma; zor: birkaç hazırlık bir arada
  assert.equal(seviye['sahanda-yumurta'], 1);
  assert.equal(seviye['cacik'], 1);
  assert.equal(seviye['mercimek-corbasi'], 2);
  assert.equal(seviye['sade-pirinc-pilavi'], 3);
  assert.equal(seviye['yayla-corbasi'], 3);
  assert.equal(seviye['mihlama'], 3);
  assert.equal(seviye['patlican-musakka'], 3);
  assert.equal(seviye['karniyarik'], 4);
  assert.equal(seviye['hunkar-begendi'], 4);
  assert.equal(seviye['yaprak-sarmasi'], 4);
});
