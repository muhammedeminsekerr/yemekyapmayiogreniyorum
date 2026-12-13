/* =========================================================
   anasayfa.js – Ana sayfa: kategoriler, mutfaklar, başlangıç tarifleri,
   "Bugün ne pişirsem?" önerisi, ilerleme ve son bakılanlar
   ========================================================= */
'use strict';

let sonOnerilenId = null;

document.addEventListener('DOMContentLoaded', anaSayfayiBaslat);

async function anaSayfayiBaslat() {
  const kategoriKabi = document.getElementById('kategori-listesi');
  const baslangicKabi = document.getElementById('baslangic-tarifleri');

  durumGoster(kategoriKabi, 'yukleniyor', 'Kategoriler yükleniyor…');
  durumGoster(baslangicKabi, 'yukleniyor', 'Tarifler yükleniyor…');

  try {
    const veri = await tarifleriGetir();
    kategorileriCiz(veri, kategoriKabi);
    baslangicTarifleriniCiz(veri.tarifler, baslangicKabi);
    sonBakilanlariCiz(veri.tarifler);
    ilerlemeyiGuncelle(veri.tarifler.length);
    basarimlariCiz(veri.tarifler);
    yeniBasarimlariBildir(veri.tarifler, true);
    istatistikleriYaz(veri);
    oneriyiHazirla(veri.tarifler);
    favoriDugmeleriniDinle(baslangicKabi);
    favoriDugmeleriniDinle(document.getElementById('son-bakilanlar'));
  } catch (hata) {
    const mesaj = hataMesajiUret(hata);
    durumGoster(kategoriKabi, 'hata', mesaj, anaSayfayiBaslat);
    baslangicKabi.replaceChildren();
  }
}

function kategorileriCiz(veri, kap) {
  const ogeler = veri.kategoriler.map((kategori) => {
    const sayi = veri.tarifler.filter((t) => t.kategori === kategori).length;
    const baglanti = ogeOlustur('a', {
      sinif: 'kategori-karti',
      href: `tarifler.html?kategori=${encodeURIComponent(kategori)}`
    },
    ogeOlustur('span', { sinif: 'kategori-karti__simge', 'aria-hidden': 'true', metin: KATEGORI_SIMGELERI[kategori] }),
    ogeOlustur('strong', { metin: kategori }),
    ogeOlustur('span', { metin: `${sayi} tarif` }));
    return ogeOlustur('li', {}, baglanti);
  });
  kap.replaceChildren(...ogeler);
}

/**
 * Yeni başlayanlar için 8 tarif: önce her kategoriden en kısa sürede biten
 * "çok kolay" tarif seçilir (çeşitlilik için), kalan yer en kısa tariflerle dolar.
 */
function baslangicTarifleriniCiz(tarifler, kap) {
  const kolaylar = tarifler
    .filter((t) => t.zorluk === 1 && t.pisirme > 0)
    .sort((a, b) => toplamSure(a) - toplamSure(b));
  const secilenler = [];
  const kullanilanKategoriler = new Set();
  for (const tarif of kolaylar) {
    if (!kullanilanKategoriler.has(tarif.kategori)) {
      secilenler.push(tarif);
      kullanilanKategoriler.add(tarif.kategori);
    }
  }
  for (const tarif of kolaylar) {
    if (secilenler.length >= 8) break;
    if (!secilenler.includes(tarif)) secilenler.push(tarif);
  }
  kap.replaceChildren(...secilenler.slice(0, 8).map((t) => tarifKartiOlustur(t)));
}

function sonBakilanlariCiz(tarifler) {
  const idler = depodanOku(DEPO.SON_BAKILANLAR, []);
  const bulunanlar = idler
    .map((id) => tarifler.find((t) => t.id === id))
    .filter(Boolean)
    .slice(0, 3);
  if (!bulunanlar.length) return;
  document.getElementById('son-bakilanlar').replaceChildren(...bulunanlar.map((t) => tarifKartiOlustur(t)));
  document.getElementById('son-bakilanlar-bolumu').classList.remove('gizli');
}

/** Rozetleri ilerlemeleriyle çizer; kazanılmayanlar soluk görünür */
function basarimlariCiz(tarifler) {
  const durumlar = basarimDurumu(tarifler);
  const kazanilan = durumlar.filter((r) => r.kazanildi).length;
  document.getElementById('basarim-ozet').textContent =
    `${durumlar.length} rozetten ${kazanilan} tanesini kazandın. Tarif yaptıkça, puan verip not aldıkça yenileri açılır.`;
  document.getElementById('basarim-listesi').replaceChildren(...durumlar.map((rozet) =>
    ogeOlustur('li', { sinif: `basarim-karti${rozet.kazanildi ? ' basarim-karti--kazanildi' : ''}` },
      ogeOlustur('span', { sinif: 'basarim-karti__simge', 'aria-hidden': 'true', metin: rozet.simge }),
      ogeOlustur('strong', { metin: rozet.ad }),
      ogeOlustur('span', { sinif: 'basarim-karti__aciklama', metin: rozet.aciklama }),
      ogeOlustur('span', {
        sinif: 'basarim-karti__durum',
        metin: rozet.kazanildi ? '✓ Kazandın' : `${rozet.mevcut}/${rozet.hedef}`
      }))));
}

function ilerlemeyiGuncelle(toplam) {
  const yapilanSayisi = depodanOku(DEPO.YAPILANLAR, []).length;
  const { ad, sonraki } = seviyeBilgisi(yapilanSayisi);
  const cubuk = document.getElementById('ilerleme-cubugu');
  const yuzde = Math.round((yapilanSayisi / toplam) * 100);

  document.getElementById('seviye-adi').textContent = `${ad} · ${yapilanSayisi}/${toplam}`;
  cubuk.setAttribute('aria-valuemax', String(toplam));
  cubuk.setAttribute('aria-valuenow', String(yapilanSayisi));
  // Genişlik bir CSS değişkeniyle aktarılır (CSS: .ilerleme__dolgu { width: var(--ilerleme) })
  cubuk.querySelector('.ilerleme__dolgu').style.setProperty('--ilerleme', `${yuzde}%`);

  let metin;
  if (yapilanSayisi === 0) {
    metin = 'Henüz hiç tarif denemedin. Bir tarifi yaptıktan sonra tarif sayfasındaki "Bu tarifi yaptım" düğmesine bas.';
  } else if (sonraki) {
    metin = `Harika gidiyorsun! "${sonraki.ad}" seviyesine ${sonraki.esik - yapilanSayisi} tarif kaldı.`;
  } else {
    metin = 'Bütün tarifleri denedin. Artık gerçek bir mutfak ustasısın!';
  }
  document.getElementById('ilerleme-metni').textContent = metin;
  document.getElementById('ist-yapilan').textContent = String(yapilanSayisi);
}

function istatistikleriYaz(veri) {
  document.getElementById('ist-tarif').textContent = String(veri.tarifler.length);
  document.getElementById('ist-kategori').textContent = String(veri.kategoriler.length);
  // "Türk mutfağı / Dünya mutfağı" kartlarındaki tarif sayıları
  const turkSayisi = veri.tarifler.filter((t) => (t.mutfak || 'Türk') === 'Türk').length;
  document.getElementById('mutfak-sayi-turk').textContent = `${turkSayisi} tarif`;
  document.getElementById('mutfak-sayi-dunya').textContent = `${veri.tarifler.length - turkSayisi} tarif`;
}

function oneriyiHazirla(tarifler) {
  const dugme = document.getElementById('oneri-dugmesi');
  const sonucAlani = document.getElementById('oneri-sonucu');

  dugme.addEventListener('click', () => {
    const sadeceKolay = document.getElementById('sadece-kolay').checked;
    const denemediklerim = document.getElementById('denemediklerim').checked;
    const yapilanlar = depodanOku(DEPO.YAPILANLAR, []);

    let adaylar = tarifler.filter((t) =>
      (!sadeceKolay || t.zorluk === 1) &&
      (!denemediklerim || !yapilanlar.includes(t.id)));

    // Aynı tarifi art arda önermemek için bir önceki öneriyi çıkar
    if (adaylar.length > 1) adaylar = adaylar.filter((t) => t.id !== sonOnerilenId);

    if (!adaylar.length) {
      durumGoster(sonucAlani, 'bos', 'Bu seçeneklere uyan tarif kalmadı. Kutucuklardan birini kaldırıp tekrar dene.');
      return;
    }

    const secilen = adaylar[Math.floor(Math.random() * adaylar.length)];
    sonOnerilenId = secilen.id;

    const gorsel = ogeOlustur('img', { src: secilen.gorsel.kucuk, alt: gorselAltMetni(secilen), width: 150, height: 150 });
    gorselHatasiniYakala(gorsel);
    const kart = ogeOlustur('div', { sinif: 'oneri-karti' },
      gorsel,
      ogeOlustur('div', {},
        ogeOlustur('h3', { metin: secilen.ad }),
        ogeOlustur('p', { metin: `${secilen.ozet} (${sureYaz(toplamSure(secilen))})` }),
        ogeOlustur('a', { sinif: 'dugme dugme--kucuk', href: `tarif.html?id=${encodeURIComponent(secilen.id)}`, metin: 'Tarife git →' })
      )
    );
    sonucAlani.replaceChildren(kart);
    dugme.textContent = '🎲 Başka bir tane öner';
  });
}
