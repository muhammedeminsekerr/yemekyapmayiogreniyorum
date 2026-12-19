/* =========================================================
   tarif.js – Tek tarif sayfası (tarif.html?id=...)
   Porsiyon hesaplayıcı, malzeme işaretleme, adım zamanlayıcıları,
   pişirme modu (adımları sesli okuma ile), favori / yaptım / menüye ekle ve kişisel notlar
   ========================================================= */
'use strict';

let tarif = null;            // Bu sayfada gösterilen tarif
let porsiyon = 1;            // Kullanıcının seçtiği kişi sayısı
let pmAdim = 0;              // Pişirme modunda gösterilen adım
let ekranKilidi = null;      // Pişirme modunda ekranın kararmasını önler
let sesBaglami = null;       // Zamanlayıcı bitince bip sesi için
let tumTarifListesi = [];    // Rozet hesabı için bütün tarifler
let sesliOkuma = false;      // Pişirme modunda adımlar sesli okunsun mu
let turkceSes = null;        // Cihazda bulunan Türkçe ses (yoksa varsayılan ses kullanılır)
const zamanlayicilar = new Map(); // adım sırası → { toplam, kalan, bitis, aralik, durum }

const PORSIYON_MIN = 1;
const PORSIYON_MAX = 12;

document.addEventListener('DOMContentLoaded', tarifSayfasiniBaslat);

async function tarifSayfasiniBaslat() {
  const durumAlani = document.getElementById('tarif-durum');
  const id = new URLSearchParams(location.search).get('id');
  const tariflereDon = ogeOlustur('a', { sinif: 'dugme dugme--kucuk', href: 'tarifler.html', metin: 'Tariflere göz at' });

  if (!id) {
    durumGoster(durumAlani, 'hata', 'Adreste bir tarif belirtilmemiş.', null, tariflereDon);
    return;
  }

  durumGoster(durumAlani, 'yukleniyor', 'Tarif yükleniyor…');
  try {
    const veri = await tarifleriGetir();
    tarif = veri.tarifler.find((t) => t.id === id);
    if (!tarif) {
      // Adresten gelen id kullanıcı girdisidir: textContent ile yazıldığı için güvenlidir
      durumGoster(durumAlani, 'hata', `"${id.slice(0, 60)}" adında bir tarif bulunamadı.`, null, tariflereDon);
      return;
    }
    porsiyon = tarif.porsiyon;
    tumTarifListesi = veri.tarifler;
    yeniBasarimlariBildir(tumTarifListesi, true);
    durumAlani.replaceChildren();
    tarifiCiz(veri.tarifler);
    olaylariBagla();
    sonBakilanlaraEkle(tarif.id);
    document.getElementById('tarif').classList.remove('gizli');
  } catch (hata) {
    durumGoster(durumAlani, 'hata', hataMesajiUret(hata), tarifSayfasiniBaslat);
  }
}

/* ---------- Sayfayı doldurma ---------- */

function tarifiCiz(tumTarifler) {
  document.title = `${tarif.ad} Nasıl Yapılır? | Mutfak Çırağı`;
  document.querySelector('meta[name="description"]').setAttribute('content', `${tarif.ad} tarifi: ${tarif.ozet}`);
  document.getElementById('kirinti-ad').textContent = tarif.ad;

  const gorsel = document.getElementById('tarif-gorseli');
  // Sayfanın en büyük öğesi bu görsel; tarayıcı onu diğer isteklerden önce indirsin (Largest Contentful Paint)
  gorsel.fetchPriority = 'high';
  gorselHatasiniYakala(gorsel);
  gorsel.src = tarif.gorsel.buyuk;
  // Sitenin fotoğraflarının küçük (400) ve büyük (700) iki sürümü var; kullanıcının fotoğrafı tek sürüm (600)
  if (!tarif.kendi) {
    gorsel.srcset = `${tarif.gorsel.kucuk} 400w, ${tarif.gorsel.buyuk} 700w`;
    gorsel.sizes = '(min-width: 1024px) 420px, 100vw';
  }
  gorsel.alt = tarif.gorsel.kapak ? `${tarif.ad} kapak görseli` : `${tarif.ad} – servis edilmiş hali`;

  // Fotoğrafı henüz olmayan tariflerde kapak görseli gösterilir
  let kaynak;
  if (tarif.kendi) {
    kaynak = tarif.gorsel.kapak
      ? 'Bu tarife fotoğraf eklemedin; görsel bir kapak çizimidir. "Düzenle" ile fotoğraf ekleyebilirsin.'
      : 'Fotoğraf: senin fotoğrafın';
  } else {
    kaynak = tarif.gorsel.kapak
      ? 'Bu tarifin fotoğrafı henüz eklenmedi; görsel bir kapak çizimidir.'
      : `Fotoğraf: ${tarif.gorsel.kaynak} (“${tarif.gorsel.orijinalAd}”)`;
  }
  if (tarif.gorselNotu) kaynak += ` · ${tarif.gorselNotu}`;
  document.getElementById('gorsel-kaynak').textContent = kaynak;

  document.getElementById('tarif-kategori').textContent = `${KATEGORI_SIMGELERI[tarif.kategori]} ${tarif.kategori}`;
  // Mutfak rozeti, aynı mutfaktaki diğer tarifleri listeleyen sayfaya bağlanır
  const mutfakRozeti = document.getElementById('tarif-mutfak');
  const turkMutfagi = (tarif.mutfak || 'Türk') === 'Türk';
  mutfakRozeti.textContent = turkMutfagi ? tarifMutfakAdi(tarif) : `🌍 ${tarifMutfakAdi(tarif)}`;
  mutfakRozeti.href = `tarifler.html?mutfak=${turkMutfagi ? 'turk' : 'dunya'}`;
  document.getElementById('tarif-vejetaryen').classList.toggle('gizli', !tarif.vejetaryen);
  // Kullanıcının eklediği tarifte düzenleme bağlantısı görünür
  const kendiRozeti = document.getElementById('tarif-kendi');
  kendiRozeti.classList.toggle('gizli', !tarif.kendi);
  if (tarif.kendi) kendiRozeti.href = `tarif-ekle.html?duzenle=${encodeURIComponent(tarif.id)}`;
  document.getElementById('tarif-adi').textContent = tarif.ad;
  document.getElementById('tarif-ozet').textContent = tarif.ozet;
  document.getElementById('sure-hazirlik').textContent = sureYaz(tarif.hazirlik);
  document.getElementById('sure-pisirme').textContent = tarif.pisirme ? sureYaz(tarif.pisirme) : 'Yok';
  document.getElementById('sure-toplam').textContent = sureYaz(toplamSure(tarif));
  document.getElementById('tarif-zorluk').textContent = ZORLUK_ADLARI[tarif.zorluk];

  if (tarif.onemli) {
    document.getElementById('onemli-metin').textContent = tarif.onemli;
    document.getElementById('onemli-not').classList.remove('gizli');
  }

  durumDugmeleriniGuncelle();
  menuFormunuDoldur();
  malzemeleriCiz();
  adimlariCiz();
  listeyiDoldur('ipucu-listesi', tarif.ipuclari);
  listeyiDoldur('hata-listesi', tarif.hatalar);
  document.getElementById('ogren-metni').textContent = tarif.ogren;
  document.getElementById('ekipman-listesi').replaceChildren(
    ...tarif.ekipman.map((e) => ogeOlustur('li', { sinif: 'rozet rozet--sari', metin: e })));
  // Kullanıcının eklediği tariflerde bu bilgiler boş olabilir; boş kutular gösterilmez
  document.querySelector('.ogren-kutusu').classList.toggle('gizli', !tarif.ogren);
  document.querySelector('.ipucu-kutusu').classList.toggle('gizli', tarif.ipuclari.length === 0);
  document.querySelector('.hata-ipucu-kutusu').classList.toggle('gizli', tarif.hatalar.length === 0);
  document.getElementById('ekipman-bolumu').classList.toggle('gizli', tarif.ekipman.length === 0);
  document.getElementById('kisisel-not').value = depodanOku(DEPO.NOTLAR, {})[tarif.id] || '';
  puaniGoster(tarifPuani(tarif.id));
  benzerTarifleriCiz(tumTarifler);
}

function listeyiDoldur(id, maddeler) {
  document.getElementById(id).replaceChildren(...maddeler.map((m) => ogeOlustur('li', { metin: m })));
}

function durumDugmeleriniGuncelle() {
  const favori = favoriMi(tarif.id);
  const favoriDugmesi = document.getElementById('favori-dugmesi');
  favoriDugmesi.setAttribute('aria-pressed', String(favori));
  favoriDugmesi.textContent = favori ? '♥ Favorilerinde' : '♡ Favorilere ekle';

  const yapildi = yapildiMi(tarif.id);
  const yapildiDugmesi = document.getElementById('yapildi-dugmesi');
  yapildiDugmesi.setAttribute('aria-pressed', String(yapildi));
  yapildiDugmesi.textContent = yapildi ? '✓ Bunu yaptın' : '✓ Bu tarifi yaptım';
}

function menuFormunuDoldur() {
  const gunSecimi = document.getElementById('menu-gun');
  const ogunSecimi = document.getElementById('menu-ogun');
  gunSecimi.replaceChildren(...GUNLER.map((g) => ogeOlustur('option', { value: g, metin: g })));
  ogunSecimi.replaceChildren(...OGUNLER.map((o) => ogeOlustur('option', { value: o, metin: o })));

  // Bugünün gününü ve kategoriye uygun öğünü önceden seç
  const bugun = (new Date().getDay() + 6) % 7; // JS'te pazar 0'dır; listemiz pazartesiden başlar
  gunSecimi.value = GUNLER[bugun];
  ogunSecimi.value = tarif.kategori === 'Kahvaltı' ? 'Kahvaltı' : 'Akşam';
}

/** Malzemeleri seçilen porsiyona göre yeniden hesaplayarak çizer */
function malzemeleriCiz() {
  const oran = porsiyon / tarif.porsiyon;
  const tikler = depodanOku(DEPO.MALZEME_TIKLERI, {})[tarif.id] || [];

  const ogeler = tarif.malzemeler.map((malzeme, sira) => {
    const kutu = ogeOlustur('input', { type: 'checkbox', id: `malzeme-${sira}`, veri: { sira: String(sira) } });
    kutu.checked = tikler.includes(sira);
    const metin = ogeOlustur('span');
    if (malzeme.miktar !== null) {
      const miktar = `${miktarYaz(malzeme.miktar * oran)} ${malzeme.birim}`.trim();
      metin.append(ogeOlustur('span', { sinif: 'malzeme-miktar', metin: miktar }), ' ');
    }
    metin.append(malzeme.ad);
    return ogeOlustur('li', {}, ogeOlustur('label', { for: `malzeme-${sira}` }, kutu, metin));
  });
  document.getElementById('malzeme-listesi').replaceChildren(...ogeler);

  document.getElementById('porsiyon-degeri').textContent = `${porsiyon} kişilik`;
  document.getElementById('porsiyon-azalt').disabled = porsiyon <= PORSIYON_MIN;
  document.getElementById('porsiyon-artir').disabled = porsiyon >= PORSIYON_MAX;

  let not = `Tarifin aslı ${tarif.porsiyon} kişilik`;
  if (tarif.porsiyonNotu) not += ` (${tarif.porsiyonNotu})`;
  not += porsiyon === tarif.porsiyon ? '.' : `; miktarlar ${porsiyon} kişiye göre hesaplandı.`;
  document.getElementById('porsiyon-notu').textContent = not;
}

function adimlariCiz() {
  const ogeler = tarif.adimlar.map((adim, sira) => {
    const numara = ogeOlustur('button', {
      type: 'button',
      sinif: 'adim__numara',
      'aria-pressed': 'false',
      'aria-label': `${sira + 1}. adımı tamamlandı olarak işaretle`,
      veri: { adim: String(sira) },
      metin: String(sira + 1)
    });
    const metin = ogeOlustur('div', { sinif: 'adim__metin' }, ogeOlustur('p', { metin: adim.metin }));
    if (adim.sure > 0) metin.append(zamanlayiciOlustur(sira, adim.sure));
    return ogeOlustur('li', { sinif: 'adim', id: `adim-${sira + 1}` }, numara, metin);
  });
  document.getElementById('adim-listesi').replaceChildren(...ogeler);
}

function benzerTarifleriCiz(tumTarifler) {
  const ayniKategori = tumTarifler.filter((t) => t.kategori === tarif.kategori && t.id !== tarif.id);
  const digerleri = tumTarifler.filter((t) => t.kategori !== tarif.kategori);
  const karistir = (dizi) => dizi
    .map((oge) => ({ oge, sira: Math.random() }))
    .sort((a, b) => a.sira - b.sira)
    .map(({ oge }) => oge);
  const secilenler = [...karistir(ayniKategori), ...karistir(digerleri)].slice(0, 4);
  document.getElementById('benzer-listesi').replaceChildren(...secilenler.map((t) => tarifKartiOlustur(t)));
}

/* ---------- Zamanlayıcılar ---------- */

function zamanlayiciOlustur(sira, dakika) {
  if (!zamanlayicilar.has(sira)) {
    zamanlayicilar.set(sira, { toplam: dakika * 60, kalan: dakika * 60, bitis: 0, aralik: null, durum: 'hazir' });
  }
  const kap = ogeOlustur('div', { sinif: 'zamanlayici', veri: { zamanlayici: String(sira) } },
    ogeOlustur('span', { sinif: 'zamanlayici__ekran', role: 'timer', 'aria-label': 'Kalan süre' }),
    ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--sade dugme--kucuk', veri: { islem: 'baslat', sira: String(sira) } }),
    ogeOlustur('button', { type: 'button', sinif: 'dugme dugme--sade dugme--kucuk', veri: { islem: 'sifirla', sira: String(sira) }, metin: 'Sıfırla' })
  );
  zamanlayiciArayuzunuGuncelle(sira, kap);
  return kap;
}

function ikiHane(sayi) {
  return String(sayi).padStart(2, '0');
}

/** Bir zamanlayıcının listede ve pişirme modundaki bütün görünümlerini günceller */
function zamanlayiciArayuzunuGuncelle(sira, tekKap = null) {
  const z = zamanlayicilar.get(sira);
  if (!z) return;
  const kaplar = tekKap ? [tekKap] : document.querySelectorAll(`[data-zamanlayici="${sira}"]`);
  const dakika = Math.floor(z.kalan / 60);
  const saniye = z.kalan % 60;
  const etiketler = {
    hazir: `⏱ ${Math.round(z.toplam / 60)} dk başlat`,
    calisiyor: '⏸ Duraklat',
    duraklatildi: '▶ Devam et',
    bitti: '✓ Süre doldu'
  };
  kaplar.forEach((kap) => {
    kap.querySelector('.zamanlayici__ekran').textContent = `${ikiHane(dakika)}:${ikiHane(saniye)}`;
    kap.querySelector('[data-islem="baslat"]').textContent = etiketler[z.durum];
    kap.classList.toggle('calisiyor', z.durum === 'calisiyor');
    kap.classList.toggle('bitti', z.durum === 'bitti');
  });
}

function zamanlayiciIslemi(sira, islem) {
  const z = zamanlayicilar.get(sira);
  if (!z) return;

  if (islem === 'sifirla') {
    clearInterval(z.aralik);
    Object.assign(z, { kalan: z.toplam, durum: 'hazir', aralik: null });
  } else if (z.durum === 'calisiyor') {
    clearInterval(z.aralik);
    z.durum = 'duraklatildi';
  } else if (z.durum === 'bitti') {
    return;
  } else {
    sesiHazirla();
    bildirimIzniIste();
    z.durum = 'calisiyor';
    // Bitiş anı saklanır; sekme arka plandayken bile süre doğru hesaplanır
    z.bitis = Date.now() + z.kalan * 1000;
    z.aralik = setInterval(() => {
      z.kalan = Math.max(0, Math.ceil((z.bitis - Date.now()) / 1000));
      if (z.kalan === 0) {
        clearInterval(z.aralik);
        z.durum = 'bitti';
        sesliUyari();
        seslendir(`${sira + 1}. adımın süresi doldu.`);
        bildirimGoster(`⏰ ${sira + 1}. adımın süresi doldu!`, 'basari');
        sistemBildirimiGonder(sira);
      }
      zamanlayiciArayuzunuGuncelle(sira);
    }, 250);
  }
  zamanlayiciArayuzunuGuncelle(sira);
}

/* ---------- Süre dolunca sistem bildirimi (Notification API) ---------- */

let bildirimOncesiBaslik = '';

/** İzin yalnızca bir kez, kullanıcı zamanlayıcıyı başlattığında (tıklama anında) sorulur */
function bildirimIzniIste() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {});
  }
}

/** Sekme görünmüyorsa (başka sekmede ya da uygulamada) bildirim gönderir ve sekme başlığını değiştirir */
function sistemBildirimiGonder(sira) {
  if (!document.hidden) return;
  if (!bildirimOncesiBaslik) bildirimOncesiBaslik = document.title;
  document.title = `⏰ Süre doldu! – ${tarif.ad}`;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const bildirim = new Notification('⏰ Süre doldu!', {
      body: `${tarif.ad}: ${sira + 1}. adım bitti.`,
      icon: 'img/favicon.svg',
      tag: `zamanlayici-${sira}`
    });
    bildirim.addEventListener('click', () => {
      window.focus();
      bildirim.close();
    });
  } catch (hata) {
    // Android Chrome bu şekilde bildirime izin vermez; sesli uyarı ve titreşim yine çalışır
    console.info('Sistem bildirimi gösterilemedi:', hata.message);
  }
}

/** Kullanıcı sekmeye dönünce başlık eski haline gelir */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && bildirimOncesiBaslik) {
    document.title = bildirimOncesiBaslik;
    bildirimOncesiBaslik = '';
  }
});

/** Tarayıcılar sesi ancak kullanıcı bir şeye tıkladıktan sonra açmaya izin verir */
function sesiHazirla() {
  const SesSinifi = window.AudioContext || window.webkitAudioContext;
  if (!SesSinifi) return;
  if (!sesBaglami) sesBaglami = new SesSinifi();
  if (sesBaglami.state === 'suspended') sesBaglami.resume();
}

/** Web Audio API ile üç kısa bip sesi (dosya gerekmez) */
function sesliUyari() {
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  if (!sesBaglami) return;
  const simdi = sesBaglami.currentTime;
  [0, 0.35, 0.7].forEach((gecikme) => {
    const osilator = sesBaglami.createOscillator();
    const kazanc = sesBaglami.createGain();
    osilator.frequency.value = 880;
    osilator.connect(kazanc);
    kazanc.connect(sesBaglami.destination);
    kazanc.gain.setValueAtTime(0.0001, simdi + gecikme);
    kazanc.gain.exponentialRampToValueAtTime(0.3, simdi + gecikme + 0.02);
    kazanc.gain.exponentialRampToValueAtTime(0.0001, simdi + gecikme + 0.25);
    osilator.start(simdi + gecikme);
    osilator.stop(simdi + gecikme + 0.3);
  });
}

/* ---------- Pişirme modu (<dialog>) ---------- */

function pisirmeModunuAc() {
  pmAdim = 0;
  pisirmeModunuCiz();
  document.getElementById('pisirme-modu').showModal();
  ekraniAcikTut();
}

function pisirmeModunuCiz() {
  const adim = tarif.adimlar[pmAdim];
  const toplam = tarif.adimlar.length;
  document.getElementById('pm-baslik').textContent = `Pişirme modu: ${tarif.ad}`;
  document.getElementById('pm-numara').textContent = `Adım ${pmAdim + 1} / ${toplam}`;
  document.getElementById('pm-metin').textContent = adim.metin;
  document.getElementById('pm-ilerleme').style.setProperty('--ilerleme', `${((pmAdim + 1) / toplam) * 100}%`);
  document.getElementById('pm-zamanlayici').replaceChildren(adim.sure > 0 ? zamanlayiciOlustur(pmAdim, adim.sure) : '');
  document.getElementById('pm-onceki').disabled = pmAdim === 0;
  document.getElementById('pm-sonraki').textContent = pmAdim === toplam - 1 ? 'Bitir ✓' : 'Sonraki →';
  adimiSeslendir();
}

function pisirmeModundaGit(yon) {
  const yeni = pmAdim + yon;
  if (yeni < 0) return;
  if (yeni >= tarif.adimlar.length) {
    document.getElementById('pisirme-modu').close();
    bildirimGoster('Afiyet olsun! "Bu tarifi yaptım" düğmesiyle ilerlemeni kaydetmeyi unutma.', 'basari');
    return;
  }
  pmAdim = yeni;
  pisirmeModunuCiz();
}

/* ---------- Adımları sesli okuma (Web Speech API) ---------- */

function sesliOkumaDestekleniyor() {
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

/** Cihazdaki Türkçe sesi bulur. Ses listesi bazı tarayıcılarda sonradan yüklendiği için
 *  "voiceschanged" olayında tekrar bakılır. */
function turkceSesiBul() {
  turkceSes = speechSynthesis.getVoices().find((ses) => ses.lang.toLowerCase().startsWith('tr')) || null;
}

/** Metni sesli okur. Chrome uzun metinleri yarıda kesebildiği için metin cümlelere bölünür,
 *  cümleler sırayla okunur. Yeni okuma başlamadan öncekisi susturulur. */
function seslendir(metin) {
  if (!sesliOkuma || !sesliOkumaDestekleniyor()) return;
  speechSynthesis.cancel();
  // Rakamdan sonraki nokta cümle sonu sayılmaz: "2. adımın süresi doldu" bölünmez
  metin.split(/(?<=\D[.!?])\s+/).forEach((cumle) => {
    const soz = new SpeechSynthesisUtterance(cumle);
    soz.lang = 'tr-TR';
    if (turkceSes) soz.voice = turkceSes;
    soz.rate = 0.95;
    speechSynthesis.speak(soz);
  });
}

function adimiSeslendir() {
  seslendir(`Adım ${pmAdim + 1}. ${tarif.adimlar[pmAdim].metin}`);
}

function sesliDugmesiniGuncelle() {
  const dugme = document.getElementById('pm-sesli');
  dugme.setAttribute('aria-pressed', String(sesliOkuma));
  // Yazı kısa kalır (telefonda başlığa yer kalsın); açık olduğu yeşil renkten ve aria-pressed'den anlaşılır
  dugme.textContent = sesliOkuma ? '🔊 Sesli oku' : '🔈 Sesli oku';
}

function sesliOkumayiDegistir() {
  sesliOkuma = !sesliOkuma;
  depoyaYaz(DEPO.SESLI_OKUMA, sesliOkuma);
  sesliDugmesiniGuncelle();
  if (!sesliOkuma) {
    speechSynthesis.cancel();
    return;
  }
  if (!turkceSes) bildirimGoster('Bu cihazda Türkçe ses bulunamadı; adımlar cihazın varsayılan sesiyle okunacak.');
  adimiSeslendir();
}

/** Desteklenmeyen tarayıcıda düğme gizli kalır; destekleniyorsa son seçim hatırlanır */
function sesliOkumayiHazirla() {
  if (!sesliOkumaDestekleniyor()) return;
  sesliOkuma = depodanOku(DEPO.SESLI_OKUMA, false) === true;
  turkceSesiBul();
  speechSynthesis.addEventListener('voiceschanged', turkceSesiBul);
  document.getElementById('pm-sesli').classList.remove('gizli');
  sesliDugmesiniGuncelle();
}

/** Screen Wake Lock API: destekleyen tarayıcılarda ekranın kararmasını önler */
async function ekraniAcikTut() {
  try {
    if ('wakeLock' in navigator) ekranKilidi = await navigator.wakeLock.request('screen');
  } catch (hata) {
    ekranKilidi = null; // Desteklenmiyorsa ya da pil tasarrufu açıksa sessizce geç
  }
}

/* ---------- Paylaşma ---------- */

async function tarifiPaylas() {
  const paylasim = {
    title: `${tarif.ad} Nasıl Yapılır?`,
    text: `${tarif.ad}: ${tarif.ozet}`,
    url: location.href
  };
  if (navigator.share) {
    try {
      await navigator.share(paylasim);
      return;
    } catch (hata) {
      if (hata.name === 'AbortError') return; // kullanıcı paylaşım menüsünü kapattı
    }
  }
  try {
    await navigator.clipboard.writeText(location.href);
    bildirimGoster('🔗 Tarifin bağlantısı kopyalandı, istediğin yere yapıştırabilirsin.', 'basari');
  } catch (hata) {
    bildirimGoster('Bağlantı kopyalanamadı; adres çubuğundaki adresi kopyalayabilirsin.', 'hata');
  }
}

/* ---------- Yıldız puanı ---------- */

function puaniKaydet(puan) {
  const puanlar = depodanOku(DEPO.PUANLAR, {});
  if (puan) puanlar[tarif.id] = puan;
  else delete puanlar[tarif.id];
  depoyaYaz(DEPO.PUANLAR, puanlar);
  puaniGoster(puan);
}

/** Seçili yıldıza kadar olan yıldızları doldurur; puan yoksa "Puanı sil" düğmesi gizlenir */
function puaniGoster(puan) {
  document.querySelectorAll('#yildizlar input').forEach((secenek) => {
    secenek.checked = Number(secenek.value) === puan;
    secenek.nextElementSibling.classList.toggle('dolu', Number(secenek.value) <= puan);
  });
  document.getElementById('puani-sil').classList.toggle('gizli', !puan);
}

/* ---------- Olaylar ---------- */

function olaylariBagla() {
  // Porsiyon artır / azalt
  document.getElementById('porsiyon-azalt').addEventListener('click', () => {
    porsiyon = Math.max(PORSIYON_MIN, porsiyon - 1);
    malzemeleriCiz();
  });
  document.getElementById('porsiyon-artir').addEventListener('click', () => {
    porsiyon = Math.min(PORSIYON_MAX, porsiyon + 1);
    malzemeleriCiz();
  });

  // Malzeme tikleri (change olayı, delegasyon) localStorage'a kaydedilir
  document.getElementById('malzeme-listesi').addEventListener('change', (olay) => {
    if (olay.target.type !== 'checkbox') return;
    const tumTikler = depodanOku(DEPO.MALZEME_TIKLERI, {});
    tumTikler[tarif.id] = [...document.querySelectorAll('#malzeme-listesi input:checked')]
      .map((kutu) => Number(kutu.dataset.sira));
    depoyaYaz(DEPO.MALZEME_TIKLERI, tumTikler);
  });

  document.getElementById('tikleri-temizle').addEventListener('click', () => {
    const tumTikler = depodanOku(DEPO.MALZEME_TIKLERI, {});
    delete tumTikler[tarif.id];
    depoyaYaz(DEPO.MALZEME_TIKLERI, tumTikler);
    malzemeleriCiz();
  });

  // Adım numarasına tıklayınca adım tamamlandı olarak işaretlenir
  document.getElementById('adim-listesi').addEventListener('click', (olay) => {
    const dugme = olay.target.closest('[data-adim]');
    if (!dugme) return;
    const tamam = dugme.closest('.adim').classList.toggle('tamam');
    dugme.setAttribute('aria-pressed', String(tamam));
  });

  // Zamanlayıcı düğmeleri hem listede hem pişirme modunda olduğu için belge düzeyinde dinlenir
  document.addEventListener('click', (olay) => {
    const dugme = olay.target.closest('[data-islem]');
    if (!dugme) return;
    zamanlayiciIslemi(Number(dugme.dataset.sira), dugme.dataset.islem);
  });

  document.getElementById('favori-dugmesi').addEventListener('click', () => {
    const eklendi = listedeDegistir(DEPO.FAVORILER, tarif.id);
    durumDugmeleriniGuncelle();
    bildirimGoster(eklendi ? 'Favorilerine eklendi ♥' : 'Favorilerinden çıkarıldı');
  });

  document.getElementById('yapildi-dugmesi').addEventListener('click', () => {
    const eklendi = listedeDegistir(DEPO.YAPILANLAR, tarif.id);
    durumDugmeleriniGuncelle();
    if (eklendi) {
      const sayi = depodanOku(DEPO.YAPILANLAR, []).length;
      bildirimGoster(`Tebrikler! Şimdiye kadar ${sayi} tarif denedin. Seviyen: ${seviyeBilgisi(sayi).ad}`, 'basari');
      yeniBasarimlariBildir(tumTarifListesi);
    } else {
      bildirimGoster('İşaret kaldırıldı');
    }
  });

  // Menüye ekle: düğme formu açar/kapatır (aria-expanded), form submit ile kaydeder
  const menuDugmesi = document.getElementById('menuye-ekle-ac');
  const menuFormu = document.getElementById('menuye-ekle-formu');
  menuDugmesi.addEventListener('click', () => {
    const acik = menuFormu.classList.toggle('gizli') === false;
    menuDugmesi.setAttribute('aria-expanded', String(acik));
    if (acik) document.getElementById('menu-gun').focus();
  });
  menuFormu.addEventListener('submit', (olay) => {
    olay.preventDefault();
    const gun = document.getElementById('menu-gun').value;
    const ogun = document.getElementById('menu-ogun').value;
    if (!GUNLER.includes(gun) || !OGUNLER.includes(ogun)) return;
    menuyeEkle(gun, ogun, tarif.id);
    menuFormu.classList.add('gizli');
    menuDugmesi.setAttribute('aria-expanded', 'false');
    bildirimGoster(`${tarif.ad}, ${gun} ${ogun.toLocaleLowerCase('tr')} öğününe eklendi.`, 'basari');
    yeniBasarimlariBildir(tumTarifListesi);
  });

  document.getElementById('yazdir-dugmesi').addEventListener('click', () => window.print());

  // Paylaş: telefonda paylaşım menüsü (Web Share API), desteklenmiyorsa bağlantı panoya kopyalanır
  document.getElementById('paylas-dugmesi').addEventListener('click', tarifiPaylas);

  // Yıldız puanı: radyo düğmeleri değişince (change) kaydedilir
  document.getElementById('yildizlar').addEventListener('change', (olay) => {
    const puan = Number(olay.target.value);
    puaniKaydet(puan);
    document.getElementById('puan-durumu').textContent = `${puan} yıldız verdin ✓`;
    yeniBasarimlariBildir(tumTarifListesi);
  });
  document.getElementById('puani-sil').addEventListener('click', () => {
    puaniKaydet(0);
    document.getElementById('puan-durumu').textContent = 'Puan silindi.';
  });

  // Kişisel not: yazmayı bırakınca (geciktirilmiş) kaydedilir
  const notKutusu = document.getElementById('kisisel-not');
  const notDurumu = document.getElementById('not-durumu');
  const notuKaydet = geciktir(() => {
    const notlar = depodanOku(DEPO.NOTLAR, {});
    const metin = notKutusu.value.trim();
    if (metin) {
      notlar[tarif.id] = metin;
    } else {
      delete notlar[tarif.id];
    }
    depoyaYaz(DEPO.NOTLAR, notlar);
    const saat = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    notDurumu.textContent = `Kaydedildi ✓ (${saat})`;
    yeniBasarimlariBildir(tumTarifListesi);
  }, 600);
  notKutusu.addEventListener('input', () => {
    notDurumu.textContent = 'Yazıyorsun…';
    notuKaydet();
  });

  // Pişirme modu
  const pisirmeModu = document.getElementById('pisirme-modu');
  document.getElementById('pisirme-modu-ac').addEventListener('click', pisirmeModunuAc);
  document.getElementById('pm-kapat').addEventListener('click', () => pisirmeModu.close());
  document.getElementById('pm-sesli').addEventListener('click', sesliOkumayiDegistir);
  sesliOkumayiHazirla();
  document.getElementById('pm-onceki').addEventListener('click', () => pisirmeModundaGit(-1));
  document.getElementById('pm-sonraki').addEventListener('click', () => pisirmeModundaGit(1));
  pisirmeModu.addEventListener('keydown', (olay) => {
    if (olay.key === 'ArrowRight') pisirmeModundaGit(1);
    if (olay.key === 'ArrowLeft') pisirmeModundaGit(-1);
  });
  pisirmeModu.addEventListener('close', () => {
    if (sesliOkumaDestekleniyor()) speechSynthesis.cancel();
    if (ekranKilidi) {
      ekranKilidi.release();
      ekranKilidi = null;
    }
  });

  // Favori düğmeleri: "Bunları da sevebilirsin" kartları
  favoriDugmeleriniDinle(document.getElementById('benzer-listesi'));
}
