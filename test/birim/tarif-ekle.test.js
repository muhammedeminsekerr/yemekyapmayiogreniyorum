// js/tarif-ekle.js (kendi tarifini ekleme) ve ortak.js'teki ilgili fonksiyonların birim testleri
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { KOK, siteyiYukle, veriOku } = require('./yardimci.js');

const { al, baglam } = siteyiYukle('js/ortak.js', 'js/tarif-ekle.js');
// vm içindeki diziler başka bir "dünyadan" geldiği için karşılaştırmadan önce düz JSON'a çevrilir
const duz = (deger) => JSON.parse(JSON.stringify(deger));

/** Geçerli bir form verisi; testler bunun bir alanını bozarak hata arar */
function gecerliVeri(degisiklik = {}) {
  return {
    ad: 'Annemin Fırın Makarnası', ozet: '', kategori: 'Pilav & Makarna', mutfak: 'İtalyan', zorluk: '2',
    hazirlik: '15', pisirme: '30', porsiyon: '4', vejetaryen: true, ipuclari: 'Diri haşla.\n\n  Kaşarı sonra ekle. ',
    malzemeler: [
      { miktar: '500', birim: 'gram', ad: 'İrmik makarna' },
      { miktar: '1 1/2', birim: 'su bardağı', ad: 'kaşar' },
      { miktar: '', birim: '', ad: '' }               // boş satır yok sayılır
    ],
    adimlar: [
      { metin: 'Makarnayı haşla ve süz.', sure: '8' },
      { metin: 'Beşamelle karıştırıp fırına ver.', sure: '' }
    ],
    ...degisiklik
  };
}

test('miktarCoz tam sayı, ondalık, kesir ve karışık kesri anlar', () => {
  const miktarCoz = al('miktarCoz');
  assert.equal(miktarCoz('2'), 2);
  assert.equal(miktarCoz('1,5'), 1.5);
  assert.equal(miktarCoz('0.25'), 0.25);
  assert.equal(miktarCoz('1/2'), 0.5);
  assert.equal(miktarCoz('1 1/2'), 1.5);
  assert.equal(miktarCoz(''), null);
  assert.equal(miktarCoz('  '), null);
  assert.ok(Number.isNaN(miktarCoz('abc')));
  assert.ok(Number.isNaN(miktarCoz('1/0')));
});

test('tarifVerisiniDenetle geçerli veride hata vermez', () => {
  assert.deepEqual(duz(al('tarifVerisiniDenetle')(gecerliVeri())), {});
});

test('tarifVerisiniDenetle boş formda zorunlu alanları ve en az 2 malzeme/adım kuralını yakalar', () => {
  const bos = { ad: '', ozet: '', kategori: '', mutfak: 'Türk', zorluk: '1', hazirlik: '', pisirme: '', porsiyon: '4',
    vejetaryen: false, ipuclari: '', malzemeler: [{ miktar: '', birim: '', ad: '' }], adimlar: [{ metin: '', sure: '' }] };
  const hatalar = duz(al('tarifVerisiniDenetle')(bos));
  assert.deepEqual(Object.keys(hatalar).sort(), ['ad', 'adimlar', 'hazirlik', 'kategori', 'malzemeler', 'pisirme']);
  assert.match(hatalar.malzemeler, /şu an 0/);
});

test('tarifVerisiniDenetle süre ve kişi sınırlarını denetler', () => {
  const denetle = al('tarifVerisiniDenetle');
  assert.ok(denetle(gecerliVeri({ hazirlik: '0' })).hazirlik, 'hazırlık en az 1 dakika');
  assert.equal(denetle(gecerliVeri({ pisirme: '0' })).pisirme, undefined, 'pişirmesiz tarif olabilir');
  assert.ok(denetle(gecerliVeri({ pisirme: '2.5' })).pisirme, 'süre tam sayı olmalı');
  assert.ok(denetle(gecerliVeri({ porsiyon: '13' })).porsiyon);
  assert.ok(denetle(gecerliVeri({ kategori: 'Kebap' })).kategori, 'yalnızca sitedeki kategoriler');
});

test('tarifVerisiniDenetle hatalı satırı sırasıyla bildirir', () => {
  const veri = gecerliVeri();
  veri.malzemeler[1].miktar = 'iki';
  veri.adimlar[1].metin = 'Kıs';
  const hatalar = duz(al('tarifVerisiniDenetle')(veri));
  assert.match(hatalar['malzeme-1'], /sayı olmalı/);
  assert.match(hatalar['adim-1'], /en az 5 karakter/);
  assert.equal(hatalar['malzeme-0'], undefined);
});

test('tarifNesnesiOlustur form verisini sitenin tarif biçimine çevirir', () => {
  const tarif = duz(al('tarifNesnesiOlustur')(gecerliVeri(), 'kendi-deneme', null));
  assert.equal(tarif.id, 'kendi-deneme');
  assert.equal(tarif.zorluk, 2);
  assert.equal(tarif.hazirlik, 15);
  assert.deepEqual(tarif.malzemeler, [
    { miktar: 500, birim: 'gram', ad: 'İrmik makarna' },
    { miktar: 1.5, birim: 'su bardağı', ad: 'kaşar' }
  ]);
  assert.deepEqual(tarif.adimlar, [
    { metin: 'Makarnayı haşla ve süz.', sure: 8 },
    { metin: 'Beşamelle karıştırıp fırına ver.', sure: 0 }
  ]);
  assert.deepEqual(tarif.ipuclari, ['Diri haşla.', 'Kaşarı sonra ekle.']);
  assert.deepEqual(tarif.ana, ['irmik makarna', 'kaşar'], 'Türkçe küçük harf: İ → i');
  assert.equal(tarif.ozet, 'Kendi eklediğin tarif.');
  assert.equal(tarif.gorsel, null);
});

test('tarifNesnesiOlustur düzenlemede eklenme tarihini korur', () => {
  const eskisi = { eklenme: '2026-12-01T10:00:00.000Z' };
  const tarif = duz(al('tarifNesnesiOlustur')(gecerliVeri(), 'kendi-deneme', 'data:image/jpeg;base64,AAAA', eskisi));
  assert.equal(tarif.eklenme, eskisi.eklenme);
  assert.ok(tarif.guncelleme);
  assert.equal(tarif.gorsel.buyuk, 'data:image/jpeg;base64,AAAA');
});

test('kendiTarifleriniOku bozuk kayıtları ayıklar, güvensiz görseli kapakla değiştirir', () => {
  const gecerli = duz(al('tarifNesnesiOlustur')(gecerliVeri(), 'kendi-1', null));
  const kotuGorsel = { ...gecerli, id: 'kendi-2', gorsel: { buyuk: 'javascript:alert(1)' } };
  const fotolu = { ...gecerli, id: 'kendi-3', gorsel: { buyuk: 'data:image/jpeg;base64,AAAA' } };
  baglam.localStorage.setItem('mc-kendi-tarifler', JSON.stringify([
    null, 7, { id: 'kendi-x' }, { ...gecerli, id: 'menemen' }, { ...gecerli, id: 'kendi-k', kategori: 'Kebap' }, gecerli, kotuGorsel, fotolu
  ]));
  const tarifler = duz(al('kendiTarifleriniOku()'));
  assert.deepEqual(tarifler.map((t) => t.id), ['kendi-1', 'kendi-2', 'kendi-3']);
  assert.ok(tarifler.every((t) => t.kendi === true && Array.isArray(t.ekipman) && Array.isArray(t.hatalar)));
  assert.equal(tarifler[0].gorsel.kucuk, 'img/tarifler/kendi-pilav-makarna.svg');
  assert.equal(tarifler[1].gorsel.kapak, true);
  assert.equal(tarifler[2].gorsel.kucuk, 'data:image/jpeg;base64,AAAA');
  baglam.localStorage.removeItem('mc-kendi-tarifler');
});

test('tarifIzleriniTemizle silinen tarifi favori, menü, not ve puanlardan da kaldırır', () => {
  const depo = baglam.localStorage;
  depo.setItem('mc-kendi-tarifler', JSON.stringify([{ id: 'kendi-1' }, { id: 'kendi-2' }]));
  depo.setItem('mc-favoriler', JSON.stringify(['menemen', 'kendi-1']));
  depo.setItem('mc-notlar', JSON.stringify({ 'kendi-1': 'not', menemen: 'iyi' }));
  depo.setItem('mc-puanlar', JSON.stringify({ 'kendi-1': 5 }));
  depo.setItem('mc-haftalik-menu', JSON.stringify({ Pazartesi: { Akşam: 'kendi-1', Öğle: 'menemen' } }));
  al("tarifIzleriniTemizle('kendi-1')");
  assert.deepEqual(JSON.parse(depo.getItem('mc-kendi-tarifler')), [{ id: 'kendi-2' }]);
  assert.deepEqual(JSON.parse(depo.getItem('mc-favoriler')), ['menemen']);
  assert.deepEqual(JSON.parse(depo.getItem('mc-notlar')), { menemen: 'iyi' });
  assert.deepEqual(JSON.parse(depo.getItem('mc-puanlar')), {});
  assert.deepEqual(JSON.parse(depo.getItem('mc-haftalik-menu')), { Pazartesi: { Öğle: 'menemen' } });
});

test('sitedeki her kategorinin, fotoğrafsız eklenen tarifler için bir kapağı var', () => {
  const kisaltmalar = duz(al('KATEGORI_KISALTMALARI'));
  for (const kategori of veriOku('data/tarifler.json').kategoriler) {
    assert.ok(kisaltmalar[kategori], `${kategori} için kısaltma yok`);
    assert.ok(fs.existsSync(path.join(KOK, `img/tarifler/kendi-${kisaltmalar[kategori]}.svg`)), `${kategori} kapağı yok`);
  }
});

test('kendi tarifinde dört zorluk seviyesi seçilebilir; bilinmeyen değer "çok kolay" olur', () => {
  const olustur = al('tarifNesnesiOlustur');
  for (const z of ['1', '2', '3', '4']) assert.equal(olustur(gecerliVeri({ zorluk: z }), 'kendi-z', null).zorluk, Number(z));
  assert.equal(olustur(gecerliVeri({ zorluk: '9' }), 'kendi-z', null).zorluk, 1);
  baglam.localStorage.setItem('mc-kendi-tarifler', JSON.stringify([
    { id: 'kendi-a', ad: 'A', kategori: 'Çorba', zorluk: 4, malzemeler: [], adimlar: [{ metin: 'Karıştır', sure: 0 }] },
    { id: 'kendi-b', ad: 'B', kategori: 'Çorba', zorluk: 7, malzemeler: [], adimlar: [{ metin: 'Karıştır', sure: 0 }] }
  ]));
  assert.deepEqual(duz(al('kendiTarifleriniOku()')).map((t) => t.zorluk), [4, 1]);
  baglam.localStorage.removeItem('mc-kendi-tarifler');
});
