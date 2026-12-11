# 🍲 Mutfak Çırağı

**Canlı site:** https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/
**GitHub deposu:** https://github.com/muhammedeminsekerr/yemekyapmayiogreniyorum

> CEN303 Web Mobil Programlama – Final Projesi · **Muhammed Emin Şeker** · Öğrenci No: **0000000**
> HTML, CSS ve JavaScript ile, hiçbir çerçeve veya kütüphane kullanılmadan hazırlanmıştır.

![Ana sayfa – masaüstü](img/ekran/masaustu-index.jpg)

## Sitenin amacı

Mutfak Çırağı, yemek yapmayı yeni öğrenenler için hazırlanmış bir tarif ve menü planlama sitesidir. Sitede 50 kolay tarif var. Her tarifte adım adım anlatım, adımlara özel pişirme zamanlayıcısı, porsiyon hesaplayıcı, püf noktaları ve sık yapılan hatalar bulunur. Kullanıcı haftalık menüsünü planlayabilir; alışveriş listesi kişi sayısına göre otomatik hesaplanır. Favoriler, denenen tarifler, kişisel notlar ve menü tarayıcıda (localStorage) saklanır.

## Sayfalar

| Sayfa | Dosya | Açıklama |
|---|---|---|
| Ana Sayfa | `index.html` | Kategoriler, yeni başlayanlar için 8 tarif, "Bugün ne pişirsem?" rastgele öneri, ilerleme çubuğu (kaç tarif denendi), son bakılan tarifler |
| Tarifler | `tarifler.html` | 50 tarifte arama, kategori/zorluk/süre filtresi, sıralama, favoriler, vejetaryen filtresi ve **"Elimde ne var?"** malzeme eşleştirme |
| Tarif detayı | `tarif.html?id=...` | Her yemeğin kendi adresi vardır (ör. `tarif.html?id=pirinc-pilavi`). Porsiyon hesaplayıcı, işaretlenebilir malzeme listesi, adım zamanlayıcıları, tam ekran **pişirme modu**, favori / yaptım / menüye ekle, kişisel notlar, yazdırma |
| Haftalık Menü | `menu.html` | 7 gün × 3 öğün plan, açılır liste ya da **sürükle-bırak** ile seçim, rastgele doldurma, otomatik **alışveriş listesi** (kopyala/yazdır) |
| Dünya Mutfağı | `kesfet.html` | TheMealDB herkese açık API'sinden canlı tarif arama, kategori ve ülke filtresi, rastgele tarif, detay penceresi |
| Mutfak Rehberi | `rehber.html` | Ölçü çevirici (su bardağı → gram), `data/sozluk.json`'dan aranabilir mutfak sözlüğü, fırın sıcaklıkları, mutfak güvenliği, sık sorulanlar |
| İletişim | `iletisim.html` | JavaScript ile doğrulanan form, alan yanında hata mesajları, otomatik taslak kaydı, başarılı gönderim bildirimi |
| 404 | `404.html` | GitHub Pages'in otomatik kullandığı "sayfa bulunamadı" sayfası |

## Gereksinimlerin karşılandığı yerler

Satır numaraları, teslim edilen dosyalardaki ilk ilgili satırı gösterir.

### HTML

| Gereksinim | Nerede |
|---|---|
| En az 3 ayrı sayfa | 8 sayfa: `index.html`, `tarifler.html`, `tarif.html`, `menu.html`, `kesfet.html`, `rehber.html`, `iletisim.html`, `404.html` |
| Tüm sayfalarda ortak gezinme menüsü | Her sayfada aynı `<nav>`, ör. `index.html`, 32. satır |
| Anlamsal etiketler | `<header>` `index.html`, 21. satır, `<nav>` `index.html`, 32. satır, `<main>` `index.html`, 46. satır, `<section>` `index.html`, 47. satır, `<article>` `index.html`, 71. satır, `<footer>` `index.html`, 120. satır; tarif sayfasında `<article>`, `<figure>`, `<figcaption>` `tarif.html`, 58. satır |
| meta viewport | `index.html`, 5. satır (her sayfada) |
| Doğrulama nitelikleri olan form | `required minlength maxlength` `iletisim.html`, 65. satır, `type="email"` `iletisim.html`, 70. satır, `minlength="20"` `iletisim.html`, 97. satır |
| Görsellerde anlamlı alt metni | `index.html`, 63. satır; dinamik kartlarda `js/ortak.js`, 270. satır; tarif sayfasında `js/tarif.js`, 62. satır |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek bir harici stil dosyası | `css/style.css`, ör. `index.html`, 13. satır |
| Flexbox | Üst menü `css/style.css`, 251. satır, düğme grupları `css/style.css`, 462. satır, kart içeriği `css/style.css`, 541. satır |
| CSS Grid | Kart ızgarası `css/style.css`, 526. satır, menü planlayıcı `css/style.css`, 1378. satır, ana sayfa kolajı `css/style.css`, 693. satır |
| En az iki kırılma noktalı medya sorgusu | Tablet `css/style.css`, 2095. satır, masaüstü `css/style.css`, 2147. satır (mobil öncelikli tasarım) |
| Mobilde açılıp kapanan menü | CSS `css/style.css`, 346. satır, JS `js/ortak.js`, 386. satır |
| CSS değişkenleri (:root) | `css/style.css`, 29. satır, karanlık tema `css/style.css`, 63. satır |
| Geçiş / animasyon | `transition` `css/style.css`, 551. satır, `@keyframes` `css/style.css`, 2051. satır ve sonrası |
| :hover ve :focus durumları | `css/style.css`, 163. satır, `css/style.css`, 555. satır, `css/style.css`, 1816. satır |

### JavaScript: DOM ve olaylar

| Gereksinim | Nerede |
|---|---|
| Harici .js dosyası, satır içi olay yok | `js/` klasöründe 9 dosya, ör. `index.html`, 15. satır; HTML'de hiç `onclick` yoktur |
| addEventListener ile en az 3 farklı olay | `click` `js/tarifler.js`, 167. satır, `input` `js/tarifler.js`, 139. satır, `change` `js/tarifler.js`, 152. satır, `submit` `js/iletisim.js`, 89. satır, `reset` `js/tarifler.js`, 197. satır, `keydown` `js/ortak.js`, 402. satır, `focusout` `js/iletisim.js`, 81. satır, `dragstart`/`drop` `js/menu.js`, 269. satır |
| JSON'dan createElement ile dinamik öğe | Yardımcı fonksiyon `js/ortak.js`, 114. satır, tarif kartı `js/ortak.js`, 267. satır, malzeme listesi `js/tarif.js`, 124. satır |
| Arama veya filtreleme | `js/tarifler.js`, 223. satır; sözlük araması `js/rehber.js`, 91. satır |
| classList ile görünüm değiştirme | Karanlık mod `js/ortak.js`, 380. satır, mobil menü `js/ortak.js`, 392. satır, tamamlanan adım `js/tarif.js`, 352. satır |

### JavaScript: veri

| Gereksinim | Nerede |
|---|---|
| fetch ve async/await ile veri çekme | Yerel `data/tarifler.json`: `js/ortak.js`, 197. satır; yerel `data/sozluk.json`: `js/rehber.js`, 74. satır; herkese açık API: `js/kesfet.js`, 22. satır |
| Yükleniyor ve hata durumlarının ekranda gösterilmesi | `js/ortak.js`, 231. satır; kullanım: `js/tarifler.js`, 29. satır, `js/tarifler.js`, 44. satır; "Tekrar dene" düğmesi vardır. Ekran görüntüsü: `img/ekran/masaustu-api-hata.jpg` |
| localStorage ile bilgi saklama | Okuma/yazma `js/ortak.js`, 59. satır. Saklananlar: tema, favoriler, denenen tarifler, son bakılanlar, malzeme tikleri, kişisel notlar, haftalık menü, kişi sayısı, alışveriş tikleri, form taslağı, gönderilen mesajlar (`js/ortak.js`, 17. satır) |

### JavaScript: form

| Gereksinim | Nerede |
|---|---|
| Gönderimde JS ile doğrulama (preventDefault) | `js/iletisim.js`, 89. satır; kurallar `js/iletisim.js`, 18. satır |
| Hata mesajlarının ilgili alanın yanında gösterilmesi | Her alanın altında `<p class="alan-hata">` `iletisim.html`, 66. satır, JS `js/iletisim.js`, 115. satır |
| Başarılı gönderimde geri bildirim | `js/iletisim.js`, 176. satır (teşekkür mesajı + bildirim + gönderilenler listesi) |

### Güvenli kodlama

| Gereksinim | Nerede |
|---|---|
| Kullanıcı girdisi textContent ile yazılır, innerHTML kullanılmaz | Projede **hiç** `innerHTML` yoktur. Bütün metinler `js/ortak.js`, 121. satır üzerinden yazılır. Form: `js/iletisim.js`, 194. satır; adresten gelen id: `js/tarif.js`, 36. satır |
| API anahtarı | Anahtar gerektiren servis kullanılmadı. TheMealDB adresindeki `1`, sitenin eğitim amaçlı herkese açık yayımladığı test anahtarıdır, gizli değildir: `js/kesfet.js`, 10. satır |
| Ek önlemler | İçerik Güvenlik Politikası (CSP) `index.html`, 6. satır; API'den gelen bağlantılarda yalnızca http/https kabul edilir `js/kesfet.js`, 48. satır; sürükle-bırakta yalnızca bilinen tarif kimlikleri kabul edilir `js/menu.js`, 300. satır; dış bağlantılarda `rel="noopener noreferrer"` |

### Kod yönetimi

| Gereksinim | Nerede |
|---|---|
| Düzenli klasör yapısı | `css/`, `js/`, `img/`, `data/` (aşağıda) |
| Açıklayıcı değişken ve fonksiyon adları | Türkçe ve anlamlı adlar: `tarifleriGetir`, `filtreleVeSirala`, `alisverisListesiOlustur`, `zamanlayiciIslemi`… |
| GitHub deposu ve commit geçmişi | Depo bağlantısı en üstte |

## Fazladan eklenen özellikler

- **Porsiyon hesaplayıcı:** Malzeme miktarları kişi sayısına göre yeniden hesaplanır ve ½, ¼ gibi kesirlerle gösterilir (`js/ortak.js`, 166. satır).
- **Adım zamanlayıcıları:** Bitiş anı saklandığı için sekme arka plandayken de doğru sayar; süre dolunca Web Audio API ile bip sesi çalar (`js/tarif.js`, 259. satır).
- **Pişirme modu:** Native `<dialog>` ile tam ekran adım adım görünüm; ← → tuşlarıyla gezilir, Screen Wake Lock API ile ekran kararmaz (`js/tarif.js`, 311. satır).
- **"Elimde ne var?":** Seçilen malzemelere göre tarifler eşleşme oranıyla sıralanır, eksik malzemeler gösterilir.
- **Haftalık menü ve alışveriş listesi:** Sürükle-bırak, rastgele doldurma, kişi sayısına göre toplanan malzemeler, panoya kopyalama (Clipboard API).
- **Olay delegasyonu:** Kart listelerinde her karta ayrı dinleyici yerine kapsayıcıya tek dinleyici eklenir (`js/ortak.js`, 326. satır).
- **İstek iptali ve önbellek:** Hızlı arka arkaya yapılan aramalarda eski API isteği `AbortController` ile iptal edilir (`js/kesfet.js`, 26. satır).
- **Erişilebilirlik:** "İçeriğe geç" bağlantısı, `aria-expanded`, `aria-pressed`, `aria-live` bölgeleri, klavye ile tam kullanım, `prefers-reduced-motion` desteği.
- **Yazdırma stili:** Tarif ve alışveriş listesi temiz şekilde yazdırılır (`css/style.css`, 2262. satır).
- **Adres çubuğuyla filtre paylaşımı:** `tarifler.html?kategori=Çorba` gibi adresler filtreyi açar.
- **Türkçe karakterden bağımsız arama:** "corba" yazınca "Çorba" bulunur (`js/ortak.js`, 154. satır).
- **Karanlık mod:** Sistem tercihine uyar, seçim kaydedilir; sayfa açılırken beyaz parlama olmaz (`js/tema.js`).

## Kullanılan API ve veri kaynakları

| Kaynak | Kullanım |
|---|---|
| `data/tarifler.json` | 50 tarifin tamamı (malzemeler, adımlar, süreler, püf noktaları). Proje içindeki yerel veri dosyasıdır. |
| `data/sozluk.json` | Mutfak sözlüğündeki 25 terim |
| [TheMealDB API](https://www.themealdb.com/api.php) | Dünya Mutfağı sayfasında canlı arama (`search.php`), filtre (`filter.php`), detay (`lookup.php`), rastgele (`random.php`), listeler (`list.php`). Anahtar gerektirmez; eğitim amaçlı test anahtarı `1` kullanılır. |
| TheMealDB görselleri | 50 tarifin fotoğrafları TheMealDB'den alınıp `img/tarifler/` klasörüne WebP olarak küçültülmüştür. Fotoğraflar temsilidir; fotoğraf başka bir ülkenin benzer yemeğine aitse (ör. menemen için shakshuka) bu durum tarif sayfasında fotoğrafın altında belirtilmiştir (10 tarif). |
| Google Fonts | Fraunces (başlıklar) ve Nunito (metin) yazı tipleri |

## Klasör yapısı

```
yemekyapmayiogreniyorum/
├── index.html, tarifler.html, tarif.html, menu.html,
│   kesfet.html, rehber.html, iletisim.html, 404.html
├── css/
│   └── style.css          # tek stil dosyası
├── js/
│   ├── tema.js            # karanlık temayı sayfa çizilmeden uygular
│   ├── ortak.js           # bütün sayfaların ortak fonksiyonları
│   ├── anasayfa.js, tarifler.js, tarif.js, menu.js,
│   └── kesfet.js, rehber.js, iletisim.js
├── data/
│   ├── tarifler.json      # 50 tarif
│   └── sozluk.json        # mutfak sözlüğü
└── img/
    ├── logo.svg, favicon.svg, yer-tutucu.svg
    ├── tarifler/          # 100 tarif görseli (küçük ve büyük WebP)
    └── ekran/             # README ekran görüntüleri
```

## Yerelde çalıştırma

`fetch` ile yerel JSON okunduğu için `index.html` dosyaya çift tıklanarak (`file://`) açılırsa tarayıcı güvenlik nedeniyle veriyi okumaz; site bu durumda ekranda açıklayıcı bir uyarı gösterir. Yerelde denemek için:

- **VS Code:** Live Server eklentisi → `index.html` üzerinde sağ tık → *Open with Live Server* (İçerik Güvenlik Politikası, Live Server'ın otomatik yenileme için eklediği satır içi script'i engeller; konsolda bir uyarı görünür, site normal çalışır.)
- **veya terminal:** proje klasöründe `python -m http.server 8000` → tarayıcıda `http://localhost:8000`

## Ekran görüntüleri

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Ana Sayfa | ![](img/ekran/masaustu-index.jpg) | ![](img/ekran/mobil-index.jpg) |
| Tarifler | ![](img/ekran/masaustu-tarifler.jpg) | ![](img/ekran/mobil-tarifler.jpg) |
| Tarif detayı | ![](img/ekran/masaustu-tarif.jpg) | ![](img/ekran/mobil-tarif.jpg) |
| Haftalık Menü | ![](img/ekran/masaustu-menu.jpg) | ![](img/ekran/mobil-menu.jpg) |
| Dünya Mutfağı | ![](img/ekran/masaustu-kesfet.jpg) | ![](img/ekran/mobil-kesfet.jpg) |
| Mutfak Rehberi | ![](img/ekran/masaustu-rehber.jpg) | ![](img/ekran/mobil-rehber.jpg) |
| İletişim | ![](img/ekran/masaustu-iletisim.jpg) | ![](img/ekran/mobil-iletisim.jpg) |

| Pişirme modu | Form hataları | Karanlık mod |
|---|---|---|
| ![](img/ekran/masaustu-pisirme-modu.jpg) | ![](img/ekran/masaustu-form-hatalari.jpg) | ![](img/ekran/masaustu-karanlik-mod.jpg) |

| API hata durumu | Mobil menü açık |
|---|---|
| ![](img/ekran/masaustu-api-hata.jpg) | ![](img/ekran/mobil-menu-acik.jpg) |

## Test

- W3C Nu HTML doğrulayıcısı: 8 sayfada hata yok.
- Bütün sayfalar masaüstü (1366 px) ve telefon (390 px) genişliğinde konsol hatası olmadan açılır.
- Arama, filtreler, porsiyon hesabı, zamanlayıcı, pişirme modu, menü planlayıcı, alışveriş listesi, form doğrulama, taslak, API araması ve hata durumları tarayıcıda tek tek denendi.
- Güvenlik denemesi: Ad soyad ya da tarif adı alanına `<img src=x onerror=alert(1)>` yazıldığında kod çalışmaz, ekranda düz metin olarak görünür.

## Yapay zekâ ve kaynak kullanımı beyanı

> ⚠️ **Bu bölümü teslimden önce kendi çalışmana göre düzenle.** Ödev yönergesi, yapay zekânın nerede ve nasıl kullanıldığının açıkça yazılmasını istiyor.

Bu projede **Claude (Anthropic) yapay zekâ asistanı** kullanıldı:

- **Yapay zekânın yaptıkları:** Site yapısının ve sayfaların planlanması; HTML, CSS ve JavaScript kodunun ilk sürümünün yazılması; 50 tarifin metinlerinin (malzeme, adım, püf noktası) hazırlanması; tarif fotoğraflarının TheMealDB'den seçilip küçültülmesi; tarayıcıda otomatik testler ve ekran görüntülerinin alınması; bu README'nin taslağı.
- **Benim yaptıklarım:** *(Buraya kendi yaptıklarını dürüstçe yaz. Örneğin: kodu satır satır inceleyip anlamak, şu değişiklikleri yapmak…, kendi tarifimi eklemek…, siteyi GitHub Pages'te yayınlamak, telefonumda test etmek…)*

Kullanılan diğer kaynaklar: [MDN Web Docs](https://developer.mozilla.org/tr/), [TheMealDB API belgeleri](https://www.themealdb.com/api.php).
