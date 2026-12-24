/* =========================================================
   iller-ziyaret.js – 81 il haritasının sayacı ve il araması
   ---------------------------------------------------------
   Burada yalnızca hesap var, sayfaya dokunulmaz; bu yüzden
   test/birim/iller.test.js bu dosyayı tarayıcısız deneyebilir.
   Gezilen iller localStorage'da plaka koduyla saklanır.
   ========================================================= */
'use strict';

/** İli gezildi diye kaydeder. İlk kez geziliyorsa true döner. */
function ziyaretEt(kod) {
  const gezilen = gezilenIller();
  if (gezilen.includes(kod)) return false;
  depoyaYaz(DEPO.IL_ZIYARETLERI, [...gezilen, kod]);
  return gezilenIller().includes(kod); // olmayan bir plaka okunurken atılır
}

function ziyaretleriSifirla() {
  depoyaYaz(DEPO.IL_ZIYARETLERI, []);
}

/** Toplam ve bölge bölge ilerleme: { gezilen, toplam, bitti, bolgeler: [{ id, ad, gezilen, toplam }] } */
function ziyaretOzeti(iller, bolgeler) {
  const gezilen = new Set(gezilenIller());
  const say = (liste) => liste.filter((il) => gezilen.has(il.kod)).length;
  return {
    gezilen: say(iller),
    toplam: iller.length,
    bitti: iller.length > 0 && say(iller) === iller.length,
    bolgeler: bolgeler.map((b) => {
      const bolgeninIlleri = iller.filter((il) => il.bolge === b.id);
      return { id: b.id, ad: b.ad, gezilen: say(bolgeninIlleri), toplam: bolgeninIlleri.length };
    })
  };
}

/**
 * 81 ili gezme sırası. Bölgeler verilen sırayla gezilir; bölgenin içinde hep en yakın gezilmemiş ile gidilir,
 * böylece harita bir uçtan öbür uca zıplamaz. Plaka kodlarının listesini döndürür.
 */
function geziRotasi(iller, bolgeSirasi) {
  const uzaklik = (a, b) => Math.hypot(a.konum[0] - b.konum[0], a.konum[1] - b.konum[1]);
  const rota = [];
  for (const bolge of bolgeSirasi) {
    const kalan = iller.filter((il) => il.bolge === bolge);
    while (kalan.length) {
      const son = rota[rota.length - 1];
      // İlk durak en batıdaki il; sonrakiler son durulan ile en yakın olan
      kalan.sort((a, b) => (son ? uzaklik(son, a) - uzaklik(son, b) : a.konum[0] - b.konum[0]));
      rota.push(kalan.shift());
    }
  }
  return rota.map((il) => il.kod);
}

/** Rotada bir önceki (-1) ya da bir sonraki (1) il; sona gelince başa sarar */
function komsuDurak(rota, kod, yon) {
  return rota[(rota.indexOf(kod) + yon + rota.length) % rota.length];
}

/** İl adında ya da plakada arar: "corum" → Çorum, "19" → Çorum. Adı yazılanla başlayan iller önce gelir. */
function ilAra(metin, iller) {
  const aranan = aramaIcinSadelestir(metin);
  if (!aranan) return [];
  const sadeAd = (il) => aramaIcinSadelestir(il.ad);
  return iller
    .filter((il) => sadeAd(il).includes(aranan) || il.kod === aranan)
    .sort((a, b) => sadeAd(b).startsWith(aranan) - sadeAd(a).startsWith(aranan) || a.ad.localeCompare(b.ad, 'tr'));
}
