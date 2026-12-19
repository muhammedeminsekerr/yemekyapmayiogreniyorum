// Sayfa ve script dosyaları için yapısal kontroller:
// - her sayfanın scriptleri birlikte yüklendiğinde ad çakışması (aynı adla iki const/let/function) olmamalı
// - HTML içinde onclick gibi satır içi olay ve satır içi script olmamalı
// - JavaScript'te innerHTML'e değer atanmamalı (kullanıcı girdisi yalnızca textContent ile yazılır)
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { KOK } = require('./yardimci.js');

const sayfalar = fs.readdirSync(KOK).filter((d) => d.endsWith('.html'));
const scriptler = fs.readdirSync(path.join(KOK, 'js')).filter((d) => d.endsWith('.js'));

test('her sayfanın scriptleri birlikte yüklenince sözdizimi hatası ya da ad çakışması yok', () => {
  for (const sayfa of sayfalar) {
    const html = fs.readFileSync(path.join(KOK, sayfa), 'utf8');
    // 404.html'deki adresler sitenin kök klasöründen başlar (/yemekyapmayiogreniyorum/js/...); dosya yoluna çevrilir
    const kaynaklar = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((e) => e[1].replace(/^\/yemekyapmayiogreniyorum\//, ''));
    const birlesik = kaynaklar.map((k) => fs.readFileSync(path.join(KOK, k), 'utf8')).join('\n;\n');
    assert.doesNotThrow(() => new vm.Script(birlesik, { filename: sayfa }), `${sayfa}: ${kaynaklar.join(', ')}`);
  }
});

test('HTML dosyalarında satır içi olay (onclick vb.) ve satır içi script yok', () => {
  for (const sayfa of sayfalar) {
    const html = fs.readFileSync(path.join(KOK, sayfa), 'utf8');
    assert.doesNotMatch(html, /\son[a-z]+\s*=/i, `${sayfa}: satır içi olay`);
    assert.doesNotMatch(html, /<script(?![^>]*\ssrc=)[^>]*>/i, `${sayfa}: satır içi script`);
  }
});

test('JavaScript dosyalarında innerHTML ya da outerHTML\'e değer atanmıyor', () => {
  for (const dosya of scriptler) {
    const kod = fs.readFileSync(path.join(KOK, 'js', dosya), 'utf8');
    assert.doesNotMatch(kod, /\.(inner|outer)HTML\s*\+?=/, `${dosya}: innerHTML ataması`);
    assert.doesNotMatch(kod, /insertAdjacentHTML|document\.write\(/, `${dosya}`);
  }
});

test('her sayfada meta viewport, dil bilgisi ve tek harici stil dosyası var', () => {
  for (const sayfa of sayfalar) {
    const html = fs.readFileSync(path.join(KOK, sayfa), 'utf8');
    assert.match(html, /<meta name="viewport"/, sayfa);
    assert.match(html, /<html lang="tr"/, sayfa);
    assert.equal([...html.matchAll(/<link rel="stylesheet"/g)].length, 1, sayfa);
  }
});
