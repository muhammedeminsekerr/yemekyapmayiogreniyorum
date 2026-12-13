// Tarayıcı için yazılmış site dosyalarını Node'da çalıştırmak için küçük bir ortam.
// Dosyalar ayrı bir "vm" bağlamında, sitedeki sırayla yüklenir; DOM ve localStorage yerine sahteleri kullanılır.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const KOK = path.join(__dirname, '..', '..');

function sahteDepo() {
  const veri = new Map();
  return {
    getItem: (anahtar) => (veri.has(anahtar) ? veri.get(anahtar) : null),
    setItem: (anahtar, deger) => veri.set(anahtar, String(deger)),
    removeItem: (anahtar) => veri.delete(anahtar),
    clear: () => veri.clear()
  };
}

/** Verilen site dosyalarını yükler; al('fonksiyonAdi') ile içlerindeki fonksiyon ve sabitlere erişilir */
function siteyiYukle(...dosyalar) {
  const bos = () => {};
  const baglam = {
    console,
    URLSearchParams,
    setTimeout,
    clearTimeout,
    localStorage: sahteDepo(),
    navigator: {},
    location: { search: '', href: 'http://localhost/' },
    document: {
      addEventListener: bos,
      querySelector: () => null,
      querySelectorAll: () => [],
      getElementById: () => null,
      documentElement: { classList: { add: bos, remove: bos, toggle: bos }, dataset: {} }
    }
  };
  baglam.window = baglam;
  baglam.self = baglam;
  vm.createContext(baglam);
  for (const dosya of dosyalar) {
    vm.runInContext(fs.readFileSync(path.join(KOK, dosya), 'utf8'), baglam, { filename: dosya });
  }
  return {
    al: (ifade) => vm.runInContext(ifade, baglam),
    baglam
  };
}

function veriOku(dosya) {
  return JSON.parse(fs.readFileSync(path.join(KOK, dosya), 'utf8'));
}

module.exports = { KOK, siteyiYukle, veriOku };
