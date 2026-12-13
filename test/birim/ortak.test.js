// js/ortak.js içindeki yardımcı fonksiyonların birim testleri
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { siteyiYukle, veriOku } = require('./yardimci.js');

const { al, baglam } = siteyiYukle('js/ortak.js');
const { tarifler } = veriOku('data/tarifler.json');

test('aramaIcinSadelestir Türkçe karakterleri ve büyük harfleri sadeleştirir', () => {
  const sadelestir = al('aramaIcinSadelestir');
  assert.equal(sadelestir('Çorba'), 'corba');
  assert.equal(sadelestir('İÇLİ Köfte Çorbası'), 'icli kofte corbasi');
  assert.equal(sadelestir('  Şehriyeli Pilav '), 'sehriyeli pilav');
});

test('miktarYaz porsiyon hesabında kesirleri okunur yazar', () => {
  const miktarYaz = al('miktarYaz');
  assert.equal(miktarYaz(0.5), '½');
  assert.equal(miktarYaz(0.25), '¼');
  assert.equal(miktarYaz(1.5), '1½');
  assert.equal(miktarYaz(2), '2');
});

test('sureYaz dakikayı saat ve dakikaya çevirir', () => {
  const sureYaz = al('sureYaz');
  assert.equal(sureYaz(30), '30 dk');
  assert.equal(sureYaz(60), '1 sa');
  assert.equal(sureYaz(75), '1 sa 15 dk');
});

test('seviyeBilgisi denenen tarif sayısına göre seviye ve sonraki basamağı verir', () => {
  const seviyeBilgisi = al('seviyeBilgisi');
  assert.equal(seviyeBilgisi(0).ad, 'Çırak adayı');
  assert.equal(seviyeBilgisi(1).ad, 'Mutfak çırağı');
  assert.equal(seviyeBilgisi(4).sonraki.ad, 'Kalfa adayı');
  assert.equal(seviyeBilgisi(130).ad, 'Dünya şefi');
  assert.equal(seviyeBilgisi(130).sonraki, null);
});

test('tarifPuani verilen yıldızı localStorage\'dan okur, yoksa 0 döner', () => {
  baglam.localStorage.setItem('mc-puanlar', JSON.stringify({ menemen: 4 }));
  assert.equal(al('tarifPuani')('menemen'), 4);
  assert.equal(al('tarifPuani')('revani'), 0);
  baglam.localStorage.clear();
});

test('basarimDurumu rozetlerin ilerlemesini doğru hesaplar', () => {
  baglam.localStorage.setItem('mc-yapilanlar', JSON.stringify(['mercimek-corbasi', 'ezogelin-corbasi', 'tel-sehriye-corbasi', 'krep', 'spagetti-karbonara']));
  baglam.localStorage.setItem('mc-puanlar', JSON.stringify({ krep: 5, revani: 3 }));
  const durum = Object.fromEntries(al('basarimDurumu')(tarifler).map((r) => [r.id, r]));
  assert.equal(durum['ilk-adim'].kazanildi, true);
  assert.equal(durum.corbaci.kazanildi, true);               // 3 çorba
  assert.equal(durum['dunya-turu'].mevcut, 2);              // Fransız + İtalyan
  assert.equal(durum.elestirmen.mevcut, 2);
  assert.equal(durum['planli-sef'].mevcut, 0);
  assert.equal(durum['her-telden'].mevcut, 3);              // Çorba, Kahvaltı (krep), Pilav & Makarna (karbonara)
  baglam.localStorage.clear();
});

test('depodanOku bozuk veride varsayılan değeri döner', () => {
  baglam.localStorage.setItem('mc-favoriler', '{bozuk json');
  assert.deepEqual(al('depodanOku')('mc-favoriler', []), []);
  baglam.localStorage.clear();
});
