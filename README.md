<div align="center">

<img src="img/logo.svg" width="84" alt="Mutfak Çırağı logosu">

# Mutfak Çırağı

**Yemek yapmayı öğrenenler için 100 Türk yemeği ve 30 dünya yemeğiyle 130 kolay tarif, adım adım pişirme modu, haftalık menü planlayıcı ve Türkçe + İngilizce dünya mutfağı**

**Canlı site:** https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/<br>
**GitHub deposu:** https://github.com/muhammedeminsekerr/yemekyapmayiogreniyorum

[**🌐 Siteyi aç**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/) · [**📖 Tarifler**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/tarifler.html) · [**🍚 Örnek tarif: Pilav nasıl yapılır?**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/tarif.html?id=pirinc-pilavi) · [**📅 Haftalık menü**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/menu.html)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Kütüphane](https://img.shields.io/badge/k%C3%BCt%C3%BCphane-yok-3f7d4e)
![Tarif](https://img.shields.io/badge/tarif-130-c2410c)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-yay%C4%B1nda-24292f?logo=github)
[![Testler](https://github.com/muhammedeminsekerr/yemekyapmayiogreniyorum/actions/workflows/testler.yml/badge.svg)](https://github.com/muhammedeminsekerr/yemekyapmayiogreniyorum/actions/workflows/testler.yml)
![Lighthouse erişilebilirlik](https://img.shields.io/badge/Lighthouse%20eri%C5%9Filebilirlik-100-2f7a43)

**CEN303 Web Mobil Programlama – Final Projesi**<br>
Muhammed Emin Şeker · Recep Tayyip Erdoğan Üniversitesi, Bilgisayar Mühendisliği

</div>

![Mutfak Çırağı ana sayfası](img/ekran/masaustu-index.jpg)

## Bu projeyi neden yaptım?

Yemek yapmayı yeni öğreniyorum. Final projesi için yalnızca ödevi karşılayan bir site değil, benim de mutfakta gerçekten kullanabileceğim bir site istedim. Mutfak Çırağı bu yüzden kolay tariflerle başlıyor ve her tarifte ne yapılacağını adım adım gösteriyor: malzemeleri kişi sayısına göre hesaplıyor, süreli adımlarda zamanlayıcı tutuyor, telefonu tezgâha koyup takip edilebilecek büyük yazılı bir pişirme modu sunuyor. Haftalık menüyü planlayınca alışveriş listesini de kendisi çıkarıyor.

Site HTML, CSS ve JavaScript ile, hiçbir çerçeve veya kütüphane kullanılmadan yapıldı ve GitHub Pages'te yayında.

## Öne çıkanlar

- 🍳 **130 kolay tarif:** 100'ü Türk mutfağından, 30'u dünya mutfağından; 94'ü "çok kolay", 36'sı "kolay". Her yemeğin "… nasıl yapılır?" başlıklı kendi sayfası var; sade pirinç pilavından hünkar beğendiye, mıhlamadan ev pizzasına.
- 🫖 **Türk mutfağı / dünya mutfağı:** Tarif listesinde tek tıkla mutfak seçimi; dünya yemeklerinin kartında ülkesi yazar (🌍 İtalyan, 🌍 Fransız…).
- ⚖️ **Porsiyon hesaplayıcı:** Kişi sayısı değişince bütün malzeme miktarları ½, ¼ gibi kesirlerle yeniden hesaplanıyor.
- ⏱️ **Adım zamanlayıcıları:** Süreli her adımda zamanlayıcı var; süre dolunca bip sesi ve bildirim geliyor.
- 👩‍🍳 **Pişirme modu:** Tam ekran, büyük yazılı, ← → tuşlarıyla gezilen adım adım görünüm; açıkken ekran kararmıyor.
- 🧺 **Elimde ne var?:** Evdeki malzemeler seçilince en uygun tarifler ve eksik malzemeler çıkıyor.
- 📅 **Haftalık menü ve alışveriş listesi:** Sürükle-bırak ile plan, kişi sayısına göre toplanan alışveriş listesi, kopyala ve yazdır.
- 🌍 **Dünya mutfağı, iki dilde:** TheMealDB API'sinden canlı 790 tarif. Yemek adları, malzemeler ve ölçüler Türkçe, İngilizce asılları yanında; Türkçe arama ("pilav", "tavuk çorbası"); çevirisi olmayan tarifler tek tıkla otomatik çevriliyor.
- 🎓 **Öğrenme odaklı:** Her tarifte "Bu tarifte öğreneceklerin", püf noktaları ve sık yapılan hatalar; ölçü çevirici ve mutfak sözlüğü.
- 🌙 **Karanlık mod, telefon uyumu ve erişilebilirlik:** Mobil öncelikli tasarım, klavyeyle tam kullanım, ekran okuyucu desteği.
- 🔒 **Güvenli kod:** Projede hiç `innerHTML` yok; bütün metinler `textContent` ile yazılıyor, her sayfada içerik güvenlik politikası var.
- ⭐ **Puan, rozet ve bildirim:** Tariflere yıldız ve not, 12 başarım rozeti, zamanlayıcı bitince bildirim, tek tıkla paylaşma.
- ✅ **Otomatik testler:** 23 birim testi ve 70 uçtan uca kontrol her push'ta GitHub Actions'ta çalışır; Lighthouse erişilebilirlik puanı bütün sayfalarda 100.

## İçindekiler

- [Sitede neler var?](#sitede-neler-var)
- [Site nasıl oluşturuldu?](#site-nasıl-oluşturuldu)
- [Gereksinimlerin karşılandığı yerler](#gereksinimlerin-karşılandığı-yerler)
- [Fazladan eklenen özellikler](#fazladan-eklenen-özellikler)
- [Son eklenen özellikler](#son-eklenen-özellikler)
- [Kullanılan API ve veri kaynakları](#kullanılan-api-ve-veri-kaynakları)
- [Klasör yapısı](#klasör-yapısı)
- [Yayına alma](#yayına-alma)
- [Yerelde çalıştırma](#yerelde-çalıştırma)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Test](#test)
- [Yapay zekâ kullanımı](#yapay-zekâ-kullanımı)

## Sitede neler var?

### Ana Sayfa (`index.html`)
- **Giriş:** "Mutfakta yeni misin? 130 kolay tarifle başla." başlığı, tariflere ve menü planlayıcıya giden düğmeler, kısa bir özet (tarif sayısı, kategori sayısı, denenen tarif sayısı) ve fotoğraflı tariflerin 5 saniyede bir yumuşakça değiştiği bir vitrin. Vitrindeki tarife tıklanınca tarif sayfası açılır; vitrin durdurulabilir ve ← → tuşlarıyla gezilebilir.
- **Bugün ne pişirsem?:** Düğmeye basınca rastgele bir tarif önerilir. "Sadece çok kolay tarifler" ve "Henüz denemediklerim" seçenekleri vardır; aynı tarif art arda önerilmez.
- **Mutfak yolculuğun:** Denenen tarif sayısına göre dolan bir ilerleme çubuğu ve seviye adı (Çırak adayı → Mutfak çırağı → Kalfa adayı → Mutfak kalfası → Kıdemli kalfa → Usta yolunda → Mutfak ustası; son basamaklar 100 tarifte Mutfak ustası, 130 tarifin hepsinde Dünya şefi).
- **Kategoriler:** 7 kategori ve her birindeki tarif sayısı. Tıklanınca tarifler sayfası o kategoriyle açılır.
- **Buradan başla:** Her kategoriden en kısa sürede pişen "çok kolay" tariflerden seçilmiş 8 tarif.
- **Son baktıkların:** En son açılan 3 tarif.

### Tarifler (`tarifler.html`)
- 130 tarifin kart listesi.
- **Mutfak seçimi:** "Hepsi (130)", "Türk mutfağı (100)", "Dünya mutfağı (30)" düğmeleri. Seçim adres çubuğuna yazılır (`tarifler.html?mutfak=dunya`); "italyan" ya da "fransız" diye aramak da o ülkenin tariflerini getirir. Her kartta fotoğraf, kategori, kısa açıklama, toplam süre, zorluk, kişi sayısı ve favori düğmesi var; denenen tariflerde "✓ Yaptın" rozeti çıkar.
- **Arama:** Tarif adında, ana malzemelerinde ve kategorisinde arar; adında geçen sonuçlar öne alınır (ör. "pilav" yazınca yalnızca pilavlar gelir). Türkçe karakter yazmadan da bulur ("corba" → "Çorba").
- **Filtreler:** Kategori, zorluk, en fazla süre (kaydırıcı), sadece favoriler, vejetaryen, henüz denenmemiş. Telefonda filtreler sonuçları aşağı itmesin diye katlanır bir panelin içindedir.
- **Elimde ne var?:** Evdeki malzemeler seçilir; tarifler, malzemelerinin ne kadarının elde olduğuna göre sıralanır ve eksik malzemeler kartta yazar. En sık kullanılan 20 malzeme görünür, kalanlar "+N malzeme daha" düğmesiyle açılır.
- **Sıralama:** Önerilen (kolaydan zora), süre, ad, zorluk.
- Sonuç sayısı canlı güncellenir; sonuç yoksa "Filtreleri temizle" düğmesi çıkar. Filtreler adres çubuğuna da yazılır (ör. `tarifler.html?kategori=Çorba`).

### Tarif sayfası (`tarif.html?id=...`)
- Her yemeğin kendi adresi vardır: `tarif.html?id=pirinc-pilavi` sayfası "Şehriyeli Pirinç Pilavı Nasıl Yapılır?" başlığıyla açılır. 130 tarifin hepsi aynı şablon sayfayı kullanır.
- Fotoğraf ve kaynağı (fotoğrafı henüz olmayan 35 tarifte kategori renginde bir kapak çizimi), kategori, mutfak rozeti ("Türk mutfağı" ya da "🌍 İtalyan mutfağı"; tıklanınca aynı mutfaktaki tarifler listelenir), vejetaryen rozeti, kısa açıklama; hazırlık, pişirme ve toplam süre ile zorluk.
- Ön hazırlık gerektiren tariflerde uyarı kutusu (ör. "Fasulyeleri bir gece önceden ıslatman gerekir").
- **Malzemeler:** Kişi sayısı 1 ile 12 arasında değiştirilebilir; bütün miktarlar yeniden hesaplanır ve ½, ¼, ¾ gibi kesirlerle yazılır. Hazırlanan malzemeler işaretlenir, işaretler sayfa kapansa da hatırlanır. Altında gerekli ekipman listesi var.
- **Yapılışı:** Numaralı adımlar. Bitirilen adımın numarasına tıklanınca adım işaretlenir. Süreli adımlarda zamanlayıcı vardır (başlat / duraklat / sıfırla); süre dolunca bip sesi çalar, telefonda titreşir ve ekranda bildirim çıkar.
- **Pişirme modu:** Tam ekran, büyük yazılı, adım adım görünüm. Klavyedeki ← → tuşlarıyla gezilir, Esc ile kapanır; açıkken ekran kararmaz.
- **Bu tarifte öğreneceklerin**, **Püf noktaları** ve **Sık yapılan hatalar** kutuları.
- **Düğmeler:** Favorilere ekle, Bu tarifi yaptım, Menüye ekle (gün ve öğün seçilerek), Yazdır.
- **Notların:** Tarife özel not alanı; yazmayı bırakınca otomatik kaydedilir.
- **Bunları da sevebilirsin:** Öncelikle aynı kategoriden seçilen 4 tarif.

### Haftalık Menü (`menu.html`)
- Pazartesi'den Pazar'a 7 gün, her gün kahvaltı, öğle ve akşam öğünü (21 öğün).
- Öğün, açılır listeden seçilir ya da bilgisayarda sağdaki tarif listesinden sürüklenip öğünün üzerine bırakılır.
- **Boşları rastgele doldur:** Boş öğünlere uygun kategoriden tarif seçer (kahvaltıya kahvaltılık, akşama ana yemek…) ve aynı gün aynı tarifi iki kez koymaz.
- **Özet:** Planlanan öğün sayısı, farklı tarif sayısı, haftada mutfakta geçecek toplam süre.
- **Alışveriş listesi:** Menüdeki bütün tariflerin malzemeleri, seçilen kişi sayısına göre ölçeklenip toplanır (ör. iki tarifte geçen soğanlar tek satırda). Alınanlar işaretlenir; liste panoya kopyalanabilir ya da yazdırılabilir. Tuz, karabiber gibi baharatlar "evde olduğundan emin ol" satırında ayrıca yazılır.

### Dünya Mutfağı (`kesfet.html`)
- TheMealDB API'sinden canlı tarifler. Açılışta Türk mutfağı listelenir.
- **İki dil:** API'nin içeriği İngilizce. Kartlarda yemeğin Türkçe adı büyük, İngilizce asıl adı altında küçük yazar ("Adana Kebap" / *Adana kebab*). Kategori ve mutfak listeleri de iki dillidir: "Tavuk (Chicken)", "Türk (Turkish)".
- **Türkçe arama:** "pilav", "tavuk çorbası", "kek" gibi Türkçe kelimeler sitenin sözlüğündeki 790 yemek adında aranır; aynı anda kelimenin İngilizce karşılığı ("rice", "chicken soup") API'de de aranır. İngilizce yazmak da çalışır.
- Kategori ve mutfak seçimi, "Rastgele" düğmesi. Mutfak listesinde yalnızca gerçekten tarifi olan 37 mutfak var (API'nin kendi listesindeki 195 ülkenin çoğunda tarif yok).
- **Tarif penceresi:** Fotoğraf, Türkçe ve İngilizce ad, kategori, mutfak ve **Türkçe / English** sekmesi. Türkçe sekmede malzemeler ve ölçüler çevrilmiş olarak, her birinin altında İngilizce aslıyla yazar ("2 su bardağı (480 ml) pirinç" / *2 cups rice*). Seçilen dil hatırlanır.
- **Yapılış çevirisi:** Türk mutfağındaki 30 tarifin yapılışı Türkçeye çevrilmiş olarak gelir. Diğer tariflerde "Türkçeye çevir" düğmesi vardır: önce Chrome'un cihazda çalışan çevirmeni, o yoksa ücretsiz MyMemory servisi kullanılır; yapılan çeviriler saklanır, aynı tarif tekrar açılınca beklemeden gelir.
- Yüklenirken dönen bir gösterge, bağlantı koparsa "Tekrar dene" düğmeli hata kutusu çıkar. Tarif servisine ulaşılamasa bile Türkçe arama sözlükteki sonuçları göstermeye devam eder.

### Mutfak Rehberi (`rehber.html`)
- **Ölçü çevirici:** Miktar, ölçü (su bardağı, çay bardağı, yemek/tatlı/çay kaşığı) ve malzeme seçilince yaklaşık gram ve mililitre karşılığı yazar (ör. 1 su bardağı un ≈ 110 gram).
- **Fırın sıcaklıkları** tablosu.
- **Mutfak sözlüğü:** "Kavurmak", "demlendirmek", "benmari" gibi 25 terim; aranabilir.
- **Mutfak güvenliği** kuralları ve açılıp kapanan **sık sorulanlar** ("Pilavım neden lapa oldu?" gibi).

### İletişim (`iletisim.html`)
- Ad soyad, e-posta, konu, tarif adı, mesaj, isteğe bağlı değerlendirme ve onay kutusundan oluşan form.
- Hatalar ilgili alanın hemen altında yazar; konu "Tarif önerisi" seçilirse tarif adı zorunlu hale gelir. Mesaj alanında karakter sayacı var.
- Yazılanlar taslak olarak saklanır, sayfa yenilense de geri gelir. Başarılı gönderimde teşekkür mesajı çıkar ve mesaj "Gönderdiklerin" listesine eklenir.

### Tüm sayfalarda ortak
- Üstte menü (Ana Sayfa, Tarifler, Haftalık Menü, Dünya Mutfağı, Mutfak Rehberi, İletişim); telefonda açılıp kapanan bir menüye dönüşür.
- Karanlık / açık tema düğmesi; seçim hatırlanır, ilk açılışta cihazın tema tercihine uyulur.
- Ekranın altında birkaç saniye görünen kısa bildirimler (ör. "Favorilerine eklendi ♥").
- Klavye kullanıcıları için "İçeriğe geç" bağlantısı ve görünür odak çerçeveleri.
- Altta sayfa bağlantıları ve kaynaklar.

## Site nasıl oluşturuldu?

### Genel yapı

Site, sunucu tarafı kodu olmayan statik bir sitedir. HTML dosyaları sayfanın iskeletini (başlıklar, boş listeler, düğmeler) içerir; içerik JavaScript ile `data/tarifler.json` dosyasından okunup yerleştirilir. Dünya Mutfağı sayfası ise içeriği TheMealDB API'sinden, Türkçe karşılıkları `data/ceviri.json` sözlüğünden alır. Bir tarif sayfası açıldığında olanlar:

```
tarif.html?id=menemen açılır
 ├─ <head> içindeki js/tema.js hemen çalışır → kayıtlı tema "koyu" ise <html class="koyu">
 ├─ HTML iskelet çizilir
 ├─ "defer" ile yüklenen js/ortak.js ve js/tarif.js, HTML okunduktan sonra çalışır
 └─ DOMContentLoaded
      ├─ ortak.js → tema düğmesi ve mobil menü dinleyicileri
      └─ tarif.js → tarifSayfasiniBaslat()
           1. Adresteki id okunur (URLSearchParams)
           2. "Tarif yükleniyor…" kutusu gösterilir
           3. await fetch('data/tarifler.json')
           4. id'ye uyan tarif bulunur; yoksa hata kutusu gösterilir
           5. Malzemeler, adımlar ve kartlar createElement + textContent ile oluşturulur
           6. Düğmelere addEventListener ile olaylar bağlanır
           7. Favori, not, menü gibi bilgiler localStorage'a kaydedilir
```

### HTML

- 8 sayfanın hepsi aynı üst bölüm (`<header>` + `<nav>`) ve alt bölümü (`<footer>`) paylaşır; içerik `<main>` içindedir. Bölümler `<section>`, kendi başına anlamlı içerikler (tarif kartı, tarifin kendisi) `<article>`, fotoğraf ve kaynağı `<figure>` / `<figcaption>` ile işaretlenmiştir.
- JavaScript'in dolduracağı yerler HTML'de boş kaplar olarak durur, ör. `<ul class="kart-izgarasi" id="tarif-listesi"></ul>`. Böylece sayfanın yapısı HTML'den okunabilir.
- Pişirme modu ve API detay penceresi tarayıcının yerleşik `<dialog>` öğesiyle yapıldı; arka planı karartma, odağı içeride tutma ve Esc ile kapanma hazır gelir.
- Erişilebilirlik için `aria-expanded` (menü açık mı), `aria-pressed` (favori basılı mı), `aria-live` (değişen sonuç sayısı ekran okuyucuda okunsun), `aria-describedby` (form alanı ↔ hata mesajı) kullanıldı.
- Her sayfanın başında bir İçerik Güvenlik Politikası (`Content-Security-Policy`) etiketi var; yalnızca sitenin kendi dosyalarından script çalışabilir, veri isteği de yalnızca siteye, TheMealDB'ye ve MyMemory çeviri servisine gidebilir.

### CSS (`css/style.css`)

Bütün stil tek dosyada, başta bir içindekiler listesiyle 18 bölüm halinde (değişkenler, temel stiller, üst bölüm, düğmeler, kartlar, her sayfanın kendi bölümü, durumlar, animasyonlar, medya sorguları, yazdırma).

**Renkler ve ölçüler değişkenlerde.** Bütün renkler `:root` içinde tanımlı, bileşenler yalnızca bu değişkenleri kullanır. Karanlık tema için JS `<html>` etiketine `koyu` sınıfını ekler; bu sınıf aynı değişkenleri koyu renklerle değiştirir ve bütün site tek satırla renk değiştirir:

```css
:root {
  --renk-zemin: #fbf7f1;
  --renk-metin: #2a211b;
  --renk-ana: #c2410c;      /* domates kırmızısı */
  --renk-vurgu: #3f7d4e;    /* fesleğen yeşili */
  --yaricap: 16px;
  --gecis: 200ms ease;
}

.koyu {
  --renk-zemin: #161210;
  --renk-metin: #f4ece4;
  --renk-ana: #f28a4b;
}

body {
  background: var(--renk-zemin);
  color: var(--renk-metin);
}
```

**Yazı tipleri:** Başlıklarda Fraunces, metinde Nunito (Google Fonts). HTML'de yalnızca tek bir stil dosyası bağlı kalsın diye fontlar `style.css`'in başında `@import` ile alındı.

**Mobil öncelikli tasarım.** Stiller önce telefon için yazıldı; ekran genişledikçe iki kırılma noktası devreye girer:

```css
/* Tablet: 600px ve üzeri */
@media (min-width: 600px) {
  .menu-izgara { grid-template-columns: repeat(2, 1fr); }
  .alisveris-listesi { columns: 2; }
}

/* Masaüstü: 1024px ve üzeri */
@media (min-width: 1024px) {
  .menu-dugme { display: none; }          /* hamburger gizlenir */
  .tarifler-duzeni { grid-template-columns: 290px 1fr; }  /* filtre paneli solda */
  .menu-izgara { grid-template-columns: repeat(4, 1fr); }
}
```

| Bölüm | Telefon | Tablet (600px+) | Masaüstü (1024px+) |
|---|---|---|---|
| Menü | Hamburger, açılır panel | Hamburger | Yatay menü |
| Tarifler | Filtreler katlı, tek sütun kart | 2-3 sütun kart | Solda sabit filtre paneli |
| Tarif sayfası | Alt alta | Alt alta | Fotoğraf + bilgiler yan yana, malzemeler solda sabit |
| Haftalık menü | 1 sütun | 2 sütun | 4 sütun + sürükle-bırak listesi |

**Grid ve Flexbox.** İki boyutlu yerleşimlerde (kart ızgarası, menü planlayıcı, fotoğraf kolajı, alt bölüm) Grid, tek yönlü hizalamalarda (üst menü, düğme grupları, kartın içi) Flexbox kullanıldı. Kart ızgarası, sığdığı kadar sütun açar:

```css
.kart-izgarasi {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: 1.25rem;
}
```

**Mobil menü.** Menü gizliyken `opacity: 0; visibility: hidden; transform: translateY(-10px)` durumundadır; JS `acik` sınıfını ekleyince `transition` ile kayarak açılır. Hamburger simgesinin üç çizgisi, menü açıkken CSS ile X'e döner.

**Durumlar ve geri bildirim.** Bütün düğme, bağlantı ve kartlarda `:hover`, klavye kullanıcıları için belirgin `:focus-visible` çerçevesi var. Basılı çip ve düğmeler `[aria-pressed="true"]` seçicisiyle renklenir; işaretlenen malzeme `input:checked + span` ile üstü çizili görünür.

**Animasyonlar.** Kartlar üzerine gelince hafifçe yükselir (`transition`); kartlar ve pencereler belirerek gelir (`@keyframes belir`), yükleniyor göstergesi döner (`@keyframes don`), bildirimler aşağıdan kayar, biten zamanlayıcı nabız gibi atar. Hareket hassasiyeti olan kullanıcılarda (`prefers-reduced-motion`) animasyonlar kapanır.

**Yazdırma.** `@media print` ile menü, düğmeler ve notlar gizlenir; tarif ya da alışveriş listesi kâğıda temiz çıkar.

### JavaScript (`js/`)

Hiçbir kütüphane kullanılmadı. Her sayfa iki dosya yükler: bütün sayfaların ortak fonksiyonlarını içeren `ortak.js` ve o sayfanın kendi dosyası.

| Dosya | Görevi |
|---|---|
| `tema.js` | `<head>`'de `defer` olmadan yüklenir ve kayıtlı temayı sayfa çizilmeden uygular; karanlık temada beyaz parlama olmaz. |
| `ortak.js` | localStorage yardımcıları, `ogeOlustur` (createElement kısayolu), `tarifleriGetir` (fetch), `durumGoster` (yükleniyor / hata / boş kutusu), `bildirimGoster`, `tarifKartiOlustur`, `miktarYaz`, tema ve mobil menü. |
| `anasayfa.js` | Kategoriler, başlangıç tarifleri, rastgele öneri, ilerleme çubuğu, son bakılanlar. |
| `tarifler.js` | Arama, filtreler, sıralama, "Elimde ne var?" eşleştirmesi. |
| `tarif.js` | Porsiyon hesabı, malzeme işaretleri, zamanlayıcılar, pişirme modu, favori / yaptım / menüye ekle, notlar. |
| `menu.js` | 21 öğünlük plan, sürükle-bırak, rastgele doldurma, alışveriş listesi. |
| `kesfet.js` | TheMealDB API istekleri, sonuç kartları, detay penceresi; Türkçe sözlükle iki dilli gösterim, Türkçe arama, ölçü çevirisi ve otomatik çeviri. |
| `rehber.js` | Ölçü çevirici ve sözlük. |
| `iletisim.js` | Form doğrulama, taslak kaydı, gönderim. |

**Öğeleri oluşturma.** Sayfadaki bütün dinamik içerik `document.createElement` ile oluşturulur. Kodu kısaltmak için küçük bir yardımcı yazıldı; metinler her zaman `textContent` ile atanır:

```js
function ogeOlustur(etiket, ozellikler = {}, ...cocuklar) {
  const oge = document.createElement(etiket);
  // 'sinif' → className, 'metin' → textContent, 'veri' → data-* , diğerleri → setAttribute
  ...
  return oge;
}

const kart = ogeOlustur('article', { sinif: 'tarif-karti' },
  ogeOlustur('h3', { metin: tarif.ad }),
  ogeOlustur('p', { sinif: 'tarif-karti__ozet', metin: tarif.ozet }));
```

**Veriyi çekme.** Tarifler `fetch` ve `async/await` ile okunur. `fetch` 404 gibi durumlarda kendiliğinden hata vermediği için `yanit.ok` ayrıca kontrol edilir. Veri bir kez çekilir, sonraki çağrılar önbellekten döner:

```js
async function tarifleriGetir() {
  if (tarifOnbellegi) return tarifOnbellegi;
  const yanit = await fetch('data/tarifler.json');
  if (!yanit.ok) {
    throw new Error(`Veri dosyası okunamadı (HTTP ${yanit.status}).`);
  }
  tarifOnbellegi = await yanit.json();
  return tarifOnbellegi;
}
```

Her sayfa veriyi beklerken ekranda "yükleniyor" kutusu gösterir, hata olursa "Tekrar dene" düğmeli bir hata kutusu çıkar. Site dosyadan (`file://`) açılmışsa ya da internet yoksa hata mesajı buna göre değişir:

```js
durumGoster(liste, 'yukleniyor', 'Tarifler yükleniyor…');
try {
  const veri = await tarifleriGetir();
  // ... kartları çiz
} catch (hata) {
  durumGoster(liste, 'hata', hataMesajiUret(hata), tarifleriBaslat);
}
```

**Olaylar ve olay delegasyonu.** Projede `click`, `input`, `change`, `submit`, `reset`, `keydown`, `focusout`, `dragstart`, `dragover`, `dragenter`, `dragleave`, `drop`, `dragend`, `close` ve `DOMContentLoaded` olayları kullanıldı. 130 kartın her birine ayrı dinleyici eklemek yerine listenin kendisine tek dinleyici eklenir; tıklanan düğme `closest()` ile bulunur. Liste yeniden çizilse bile dinleyici çalışmaya devam eder:

```js
kap.addEventListener('click', (olay) => {
  const dugme = olay.target.closest('[data-favori]');
  if (!dugme) return;
  const eklendi = listedeDegistir(DEPO.FAVORILER, dugme.dataset.favori);
  dugme.setAttribute('aria-pressed', String(eklendi));
  dugme.textContent = eklendi ? '♥' : '♡';
});
```

**Arama ve filtreleme.** Bütün filtreler tek bir `filtre` nesnesinde tutulur; herhangi bir filtre değişince `filtreleVeSirala()` 130 tarifi sırayla kontrol eder ve liste yeniden çizilir. Arama kutusunda her tuşa basışta değil, yazmayı bıraktıktan 250 ms sonra arama yapılır (`geciktir` fonksiyonu). Türkçe karakterler `normalize('NFD')` ile sadeleştirildiği için "corba" yazınca "Çorba" bulunur. Her sonuca puan verilir: kelime tarifin adında geçiyorsa yüksek, yalnızca malzemelerde geçiyorsa orta, yalnızca kategoride ya da mutfak adında ("italyan") geçiyorsa düşük puan; adında geçen bir sonuç varsa düşük puanlılar listeden çıkarılır. Mutfak filtresi her tarifteki `mutfak` alanına bakar: `"Türk"` olanlar Türk mutfağı, diğerleri (`"İtalyan"`, `"Fransız"`…) dünya mutfağıdır. Önerilen sıralamada aynı zorluktaki fotoğraflı tarifler, kapak çizimlilerden önce gelir. "Elimde ne var?" seçiliyse her tarif için seçili malzemelerin tarifin ana malzemelerine oranı hesaplanır ve liste bu orana göre sıralanır.

**Porsiyon hesabı.** JSON'da miktarlar sayı olarak saklanır (`"miktar": 1.5`). Seçilen kişi sayısı tarifin asıl kişi sayısına bölünür, her miktar bu oranla çarpılır ve `miktarYaz` fonksiyonu sonucu en yakın kesre yuvarlar (1.5 → "1½", 0.25 → "¼"; 20'nin üzerindeki gramlar 5'in katına yuvarlanır).

**Zamanlayıcı.** Tarayıcılar arka plandaki sekmelerde `setInterval`'i yavaşlatabildiği için kalan süre her saniye bir azaltılmaz; bitiş anı saklanır ve kalan süre her seferinde bu andan hesaplanır. Süre dolunca Web Audio API ile ses dosyası olmadan üç kısa bip çalınır:

```js
z.bitis = Date.now() + z.kalan * 1000;
z.aralik = setInterval(() => {
  z.kalan = Math.max(0, Math.ceil((z.bitis - Date.now()) / 1000));
  if (z.kalan === 0) { /* durdur, bip çal, bildirim göster */ }
  zamanlayiciArayuzunuGuncelle(sira);
}, 250);
```

Aynı zamanlayıcı hem adım listesinde hem pişirme modunda göründüğü için durumu bir `Map` içinde tutulur ve iki görünüm birlikte güncellenir. Pişirme modunda Screen Wake Lock API ile ekranın kararması engellenir.

**Haftalık menü ve alışveriş listesi.** Menü, `{ "Pazartesi": { "Kahvaltı": "menemen", ... } }` biçiminde localStorage'da tutulur. Alışveriş listesi hesaplanırken menüdeki her tarifin malzemeleri kişi sayısına göre ölçeklenir; "ad + birim" anahtarıyla bir `Map` içinde toplanır, böylece farklı tariflerde geçen aynı malzeme tek satırda birleşir. Sürükle-bırakta bırakılan değer, yalnızca listede gerçekten var olan bir tarifin kimliğiyse kabul edilir.

**API istekleri.** Dünya Mutfağı sayfasında aynı istek ikinci kez gönderilmesin diye yanıtlar bir `Map`'te saklanır. Kullanıcı hızlıca arka arkaya arama yaparsa eski istek `AbortController` ile iptal edilir; böylece geç gelen eski sonuç yenisinin üstüne yazılmaz:

```js
async function apiGetir(yol, kanal) {
  if (yanitOnbellegi.has(yol)) return yanitOnbellegi.get(yol);
  aktifIstekler.get(kanal)?.abort();
  const denetleyici = new AbortController();
  aktifIstekler.set(kanal, denetleyici);
  const yanit = await fetch(API_KOKU + yol, { signal: denetleyici.signal });
  if (!yanit.ok) throw new Error(`Tarif servisi ${yanit.status} hatası döndürdü.`);
  ...
}
```

**İki dilli Dünya Mutfağı.** API İngilizce olduğu için `data/ceviri.json` adlı bir sözlük hazırlandı: 14 kategori, 37 mutfak, en sık geçen 450 malzeme, API'deki 790 yemeğin hepsinin Türkçe adı ve Türk mutfağındaki 30 tarifin Türkçe yapılışı. Sözlük, API isteğiyle aynı anda yüklenir; yüklenemezse sayfa İngilizce çalışmaya devam eder. Ölçüler düzenli ifadelerle çevrilir; "cup" gibi bizdeki su bardağından farklı ölçülerin mililitre karşılığı da yazılır (`2 cups` → `2 su bardağı (480 ml)`). Türkçe aramada ekli kelimeler için en uzun eşleşen kök kullanılır: "balıklı" → balık → *fish*.

Hazır çevirisi olmayan yapılış metinleri için sırayla üç yol denenir. Bazı tarayıcılarda çeviri sorgusu hiç yanıt vermeyebildiği için her adımın bir süre sınırı var (`zamanAsimi` fonksiyonu):

```js
// 1) Chrome'un yerleşik çevirmeni (Chrome 138+, masaüstü): cihazda çalışır, sınırsızdır
if ((await chromeCevirmeniDurumu()) !== 'yok') {
  const cevirmen = await chromeCevirmeniOlustur(ilerlemeGoster); // model iniyorsa yüzde gösterilir
  ...
}
// 2) MyMemory: istek başına en fazla 500 bayt; metin cümlelerden parçalara bölünür
const parcalar = await Promise.all(parcalaraBol(paragraf).map((p) => mymemoryIleCevir(p, sinyal)));
// 3) İkisi de olmazsa İngilizce aslı ve "Tekrar dene" düğmesi gösterilir
```

Yapılan çeviriler localStorage'da saklanır (en yeni 40 tarif). Pencere kapanırsa süren istekler `AbortController` ile iptal edilir.

**localStorage.** Bütün anahtarlar `ortak.js`'teki `DEPO` nesnesinde toplandı. Değerler `JSON.stringify` ile yazılıp `JSON.parse` ile okunur; gizli sekme veya dolu depo gibi durumlar `try/catch` ile yakalanır.

| Anahtar | Saklanan bilgi |
|---|---|
| `mc-tema` | Açık / koyu tema |
| `mc-favoriler`, `mc-yapilanlar`, `mc-son-bakilanlar` | Tarif kimliği listeleri |
| `mc-malzeme-tikleri`, `mc-notlar` | Tarif başına işaretli malzemeler ve kişisel notlar |
| `mc-haftalik-menu`, `mc-kisi-sayisi`, `mc-alisveris-tikleri` | Menü planı ve alışveriş listesi |
| `mc-iletisim-taslagi`, `mc-gonderilenler` | Form taslağı ve gönderilen mesajlar |
| `mc-kesfet-dili`, `mc-kesfet-cevirileri` | Dünya Mutfağı'nda seçilen dil (Türkçe / English) ve otomatik çevrilen tarifler |
| `mc-puanlar`, `mc-basarimlar` | Tariflere verilen yıldızlar ve bildirimi gösterilmiş rozetler |

**Form doğrulama.** HTML'deki `required`, `type="email"`, `minlength` nitelikleri korundu; forma `novalidate` eklendiği için mesajları tarayıcı yerine JavaScript gösterir. `submit` olayında `preventDefault()` ile sayfa yenilenmesi durdurulur ve her alan `KURALLAR` nesnesindeki kendi fonksiyonuyla kontrol edilir. Kullanıcı bir alandan çıkınca (`focusout`) o alan doğrulanır, sonra yazdıkça (`input`) mesaj anlık güncellenir. Hata varsa ilk hatalı alana odaklanılır.

**Güvenlik.** Projede `innerHTML` hiç kullanılmadı; kullanıcıdan, adres çubuğundan ya da API'den gelen her metin `textContent` ile yazılır. Böylece forma `<img src=x onerror=alert(1)>` yazılsa bile kod çalışmaz, düz metin olarak görünür. API'den gelen bağlantılarda yalnızca `http`/`https` adresleri, görsellerde yalnızca TheMealDB'nin kendi adresi kabul edilir. Çeviri servisinden gelen metinler de `textContent` ile yazılır; içindeki `&#39;` gibi HTML kodları `innerHTML` kullanılmadan, düzenli ifadeyle düz metne çevrilir.

### Veri dosyası (`data/tarifler.json`)

Her tarif aşağıdaki biçimdedir (kısaltılmış). Miktarların sayı olması porsiyon hesabını, `sure` alanı adımlara otomatik zamanlayıcı eklenmesini, `ana` alanı da "Elimde ne var?" eşleştirmesini sağlar.

```json
{
  "id": "menemen",
  "ad": "Menemen",
  "kategori": "Kahvaltı",
  "zorluk": 1,
  "hazirlik": 10,
  "pisirme": 15,
  "porsiyon": 2,
  "vejetaryen": true,
  "mutfak": "Türk",
  "ana": ["yumurta", "domates", "biber", "tereyağı"],
  "malzemeler": [
    { "miktar": 3, "birim": "adet", "ad": "yumurta" },
    { "miktar": 0.5, "birim": "çay kaşığı", "ad": "tuz" }
  ],
  "adimlar": [
    { "metin": "Biberleri ince halkalar halinde doğra...", "sure": 0 },
    { "metin": "...Biberleri ekleyip yumuşayana kadar 4 dakika sotele.", "sure": 4 }
  ],
  "ipuclari": ["..."],
  "hatalar": ["..."],
  "gorsel": { "kucuk": "img/tarifler/menemen-k.webp", "buyuk": "img/tarifler/menemen-b.webp" }
}
```

Dünya Mutfağı'nın Türkçe sözlüğü `data/ceviri.json` dosyasındadır:

```json
{
  "kategoriler": { "Chicken": "Tavuk", "Dessert": "Tatlı" },
  "mutfaklar": { "Turkish": "Türk", "France": "Fransız" },
  "malzemeler": { "rice": "pirinç", "red pepper paste": "biber salçası" },
  "aramaSozlugu": { "pilav": "rice", "tavuk": "chicken" },
  "yemekler": { "53262": ["Adana Kebap", "Adana kebab", "....jpg"] },
  "talimatlar": { "53262": ["Biberleri mutfak robotunda ince ince çek...", "..."] }
}
```

## Gereksinimlerin karşılandığı yerler

Satır numaraları, teslim edilen dosyalardaki ilk ilgili satırı gösterir.

### HTML

| Gereksinim | Nerede |
|---|---|
| En az 3 ayrı sayfa | 8 sayfa: `index.html`, `tarifler.html`, `tarif.html`, `menu.html`, `kesfet.html`, `rehber.html`, `iletisim.html`, `404.html` |
| Tüm sayfalarda ortak gezinme menüsü | Her sayfada aynı `<nav>`, ör. `index.html`, 39. satır |
| Anlamsal etiketler | `<header>` `index.html`, 28. satır, `<nav>` `index.html`, 39. satır, `<main>` `index.html`, 53. satır, `<section>` `index.html`, 54. satır, `<article>` `index.html`, 87. satır, `<footer>` `index.html`, 173. satır; tarif sayfasında `<article>`, `<figure>`, `<figcaption>` `tarif.html`, 65. satır |
| meta viewport | `index.html`, 5. satır (her sayfada) |
| Doğrulama nitelikleri olan form | `required minlength maxlength` `iletisim.html`, 72. satır, `type="email"` `iletisim.html`, 77. satır, `minlength="20"` `iletisim.html`, 104. satır |
| Görsellerde anlamlı alt metni | `index.html`, 72. satır; dinamik kartlarda `js/ortak.js`, 152. satır; Dünya Mutfağı kartlarında `js/kesfet.js`, 228. satır; tarif sayfasında `js/tarif.js`, 67. satır |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek bir harici stil dosyası | `css/style.css`, ör. `index.html`, 20. satır |
| Flexbox | Üst menü `css/style.css`, 253. satır, düğme grupları `css/style.css`, 464. satır, kart içeriği `css/style.css`, 571. satır |
| CSS Grid | Kart ızgarası `css/style.css`, 556. satır, menü planlayıcı `css/style.css`, 1688. satır, ana sayfa girişi `css/style.css`, 716. satır ve vitrini `css/style.css`, 735. satır |
| En az iki kırılma noktalı medya sorgusu | Tablet `css/style.css`, 1038. satır, masaüstü `css/style.css`, 2556. satır (mobil öncelikli tasarım) |
| Mobilde açılıp kapanan menü | CSS `css/style.css`, 348. satır, JS `js/ortak.js`, 468. satır |
| CSS değişkenleri (:root) | `css/style.css`, 29. satır, karanlık tema `css/style.css`, 63. satır |
| Geçiş / animasyon | `transition` `css/style.css`, 581. satır, `@keyframes` `css/style.css`, 2460. satır ve sonrası; ana sayfa vitrininde yumuşak geçiş `css/style.css`, 755. satır |
| :hover ve :focus durumları | `css/style.css`, 165. satır, `css/style.css`, 585. satır, `css/style.css`, 2214. satır |

### JavaScript: DOM ve olaylar

| Gereksinim | Nerede |
|---|---|
| Harici .js dosyası, satır içi olay yok | `js/` klasöründe 9 dosya, ör. `index.html`, 22. satır; HTML'de hiç `onclick` yoktur |
| addEventListener ile en az 3 farklı olay | `click` `js/tarifler.js`, 214. satır, `input` `js/tarifler.js`, 178. satır, `change` `js/tarifler.js`, 191. satır, `submit` `js/iletisim.js`, 89. satır, `reset` `js/tarifler.js`, 250. satır, `keydown` `js/ortak.js`, 484. satır, `focusout` `js/iletisim.js`, 81. satır, `dragstart`/`drop` `js/menu.js`, 272. satır, `visibilitychange` `js/tarif.js`, 300. satır, `mouseenter`/`focusin` `js/anasayfa.js`, 124. satır |
| JSON'dan createElement ile dinamik öğe | Yardımcı fonksiyon `js/ortak.js`, 118. satır, tarif kartı `js/ortak.js`, 287. satır, malzeme listesi `js/tarif.js`, 138. satır |
| Arama veya filtreleme | `js/tarifler.js`, 298. satır, puanlama `js/tarifler.js`, 282. satır, mutfak filtresi `js/tarifler.js`, 77. satır; sözlük araması `js/rehber.js`, 91. satır; Dünya Mutfağı'nda Türkçe arama `js/kesfet.js`, 168. satır |
| classList ile görünüm değiştirme | Karanlık mod `js/ortak.js`, 462. satır, mobil menü `js/ortak.js`, 474. satır, tamamlanan adım `js/tarif.js`, 452. satır, vitrinde görünen slayt `js/anasayfa.js`, 164. satır |

### JavaScript: veri

| Gereksinim | Nerede |
|---|---|
| fetch ve async/await ile veri çekme | Yerel `data/tarifler.json`: `js/ortak.js`, 216. satır; yerel `data/sozluk.json`: `js/rehber.js`, 74. satır; herkese açık API: `js/kesfet.js`, 48. satır; Türkçe sözlük `data/ceviri.json`: `js/kesfet.js`, 24. satır; çeviri API'si: `js/kesfet.js`, 491. satır |
| Yükleniyor ve hata durumlarının ekranda gösterilmesi | `js/ortak.js`, 250. satır; kullanım: `js/tarifler.js`, 32. satır, `js/tarifler.js`, 48. satır; "Tekrar dene" düğmesi vardır. Ekran görüntüsü: `img/ekran/masaustu-api-hata.jpg` |
| localStorage ile bilgi saklama | Okuma/yazma `js/ortak.js`, 63. satır. Saklananlar: tema, favoriler, denenen tarifler, son bakılanlar, malzeme tikleri, kişisel notlar, haftalık menü, kişi sayısı, alışveriş tikleri, form taslağı, gönderilen mesajlar, Dünya Mutfağı dil seçimi ve otomatik çeviriler (`js/ortak.js`, 17. satır) |

### JavaScript: form

| Gereksinim | Nerede |
|---|---|
| Gönderimde JS ile doğrulama (preventDefault) | `js/iletisim.js`, 89. satır; kurallar `js/iletisim.js`, 18. satır |
| Hata mesajlarının ilgili alanın yanında gösterilmesi | Her alanın altında `<p class="alan-hata">` `iletisim.html`, 73. satır, JS `js/iletisim.js`, 115. satır |
| Başarılı gönderimde geri bildirim | `js/iletisim.js`, 176. satır (teşekkür mesajı + bildirim + gönderilenler listesi) |

### Güvenli kodlama

| Gereksinim | Nerede |
|---|---|
| Kullanıcı girdisi textContent ile yazılır, innerHTML kullanılmaz | Projede **hiç** `innerHTML` yoktur. Bütün metinler `js/ortak.js`, 125. satır üzerinden yazılır. Form: `js/iletisim.js`, 194. satır; adresten gelen id: `js/tarif.js`, 37. satır |
| API anahtarı | Anahtar gerektiren servis kullanılmadı. TheMealDB adresindeki `1`, sitenin eğitim amaçlı herkese açık yayımladığı test anahtarıdır, gizli değildir: `js/kesfet.js`, 12. satır. MyMemory çeviri servisi de anahtarsız kullanılır: `js/kesfet.js`, 395. satır |
| Ek önlemler | İçerik Güvenlik Politikası (CSP) `index.html`, 6. satır; API'den gelen bağlantılarda yalnızca http/https kabul edilir `js/kesfet.js`, 74. satır; sürükle-bırakta yalnızca bilinen tarif kimlikleri kabul edilir `js/menu.js`, 303. satır; dış bağlantılarda `rel="noopener noreferrer"` |

### Kod yönetimi

| Gereksinim | Nerede |
|---|---|
| Düzenli klasör yapısı | `css/`, `js/`, `img/`, `data/` (aşağıda) |
| Açıklayıcı değişken ve fonksiyon adları | Türkçe ve anlamlı adlar: `tarifleriGetir`, `filtreleVeSirala`, `alisverisListesiOlustur`, `zamanlayiciIslemi`… |
| GitHub deposu ve commit geçmişi | Depo bağlantısı en üstte |
| Otomatik testler (ekstra) | Birim testleri `test/birim/`, uçtan uca testler `test/uctan_uca.py`, her push'ta çalıştıran iş akışı `.github/workflows/testler.yml` |

## Fazladan eklenen özellikler

- **Porsiyon hesaplayıcı:** Malzeme miktarları kişi sayısına göre yeniden hesaplanır ve ½, ¼ gibi kesirlerle gösterilir (`js/ortak.js`, 185. satır).
- **Adım zamanlayıcıları:** Bitiş anı saklandığı için sekme arka plandayken de doğru sayar; süre dolunca Web Audio API ile bip sesi çalar (`js/tarif.js`, 316. satır).
- **Pişirme modu:** Native `<dialog>` ile tam ekran adım adım görünüm; ← → tuşlarıyla gezilir, Screen Wake Lock API ile ekran kararmaz (`js/tarif.js`, 368. satır).
- **"Elimde ne var?":** Seçilen malzemelere göre tarifler eşleşme oranıyla sıralanır, eksik malzemeler gösterilir.
- **Haftalık menü ve alışveriş listesi:** Sürükle-bırak, rastgele doldurma, kişi sayısına göre toplanan malzemeler, panoya kopyalama (Clipboard API).
- **Olay delegasyonu:** Kart listelerinde her karta ayrı dinleyici yerine kapsayıcıya tek dinleyici eklenir (`js/ortak.js`, 356. satır).
- **İki dilli Dünya Mutfağı:** 790 yemek adı, 450 malzeme, 37 mutfak ve 14 kategoriyi kapsayan Türkçe sözlük; Türkçe arama; ölçü çevirisi; Türkçe / English sekmesi (`js/kesfet.js`, 569. satır).
- **Otomatik çeviri zinciri:** Chrome Translator API → MyMemory → İngilizce aslı; zaman sınırları, model indirme yüzdesi ve localStorage önbelleği (`js/kesfet.js`, 507. satır).
- **Kapak çizimleri:** Fotoğrafı olmayan 35 tarif için kategori renginde, simgeli SVG kapaklar; tarif sayfasında bunun bir çizim olduğu yazar (`js/ortak.js`, 152. satır).
- **İstek iptali ve önbellek:** Hızlı arka arkaya yapılan aramalarda eski API isteği `AbortController` ile iptal edilir (`js/kesfet.js`, 52. satır).
- **Erişilebilirlik:** "İçeriğe geç" bağlantısı, `aria-expanded`, `aria-pressed`, `aria-live` bölgeleri, klavye ile tam kullanım, `prefers-reduced-motion` desteği.
- **Yazdırma stili:** Tarif ve alışveriş listesi temiz şekilde yazdırılır (`css/style.css`, 2671. satır).
- **Adres çubuğuyla filtre paylaşımı:** `tarifler.html?kategori=Çorba` gibi adresler filtreyi açar.
- **Türkçe karakterden bağımsız arama:** "corba" yazınca "Çorba" bulunur (`js/ortak.js`, 173. satır).
- **Karanlık mod:** Sistem tercihine uyar, seçim kaydedilir; sayfa açılırken beyaz parlama olmaz (`js/tema.js`).

## Son eklenen özellikler

Ödev yönergesinde asgari gereksinimlerin bir alt sınır olduğu, fazlasının değerlendirmede artı puan sağladığı yazıyor. Siteyi teslime hazırladıktan sonra aşağıdaki özellikleri ayrıca ekledim. Hepsi bu bölümde bir arada; her biri ayrı commit'lerle depoda.

### 1. Tarife yıldız puanı ve not

- Tarif sayfasındaki **Puanın ve notların** bölümünde tarife 1-5 yıldız verilir. Yıldızlar aslında gizlenmiş radyo düğmeleridir; bu sayede fareyle olduğu kadar klavyedeki ok tuşlarıyla ve ekran okuyucuyla da kullanılır. Fareyle üzerine gelince o yıldıza kadar olanlar sarı görünür (CSS `~` kardeş seçicisiyle önizleme). Puan `mc-puanlar` anahtarıyla localStorage'da saklanır: `js/tarif.js`, 402. satır, CSS `css/style.css`, 1513. satır.
- Puan verilen ya da not alınan tariflerin kartında "★ 4/5" ve "📝 Notun var" yazar: `js/ortak.js`, 300. satır. Tarif listesinde **Puanıma göre** sıralama var: `js/tarifler.js`, 357. satır.

### 2. Zamanlayıcı bitince bildirim

- Adım zamanlayıcısının süresi dolduğunda başka bir sekmedeysen bilgisayarın ya da telefonun bildirimi gelir (**Notification API**). İzin, yalnızca ilk zamanlayıcı başlatılırken bir kez sorulur: `js/tarif.js`, 271. satır.
- Sekme görünmüyorsa bildirim gönderilir ve sekme başlığı "⏰ Süre doldu! – Tarif adı" olur; sekmeye dönünce `visibilitychange` olayıyla eski başlık geri gelir: `js/tarif.js`, 278. satır.
- Android'deki Chrome bu şekilde (sayfanın içinden) bildirim oluşturmaya izin vermiyor; orada mevcut sesli uyarı ve titreşim çalışmaya devam eder.

### 3. Paylaş düğmesi

- Tarif sayfasındaki **🔗 Paylaş** düğmesi telefonda paylaşım menüsünü açar (**Web Share API**), tarif WhatsApp gibi bir uygulamayla gönderilebilir. Paylaşım menüsü olmayan tarayıcılarda tarifin bağlantısı panoya kopyalanır (Clipboard API): `js/tarif.js`, 378. satır.
- Haftalık menüde alışveriş listesi de aynı yolla gönderilebilir; bu düğme yalnızca paylaşım menüsü olan cihazlarda görünür: `js/menu.js`, 372. satır.

### 4. Başarım rozetleri

Ana sayfadaki **Rozetlerin** bölümünde 12 rozet ve her birinin ilerlemesi (ör. "2/3") görünür.

| Rozetler (örnek ilerlemeyle) | Tarif sayfasında puan ve not |
|---|---|
| ![](img/ekran/masaustu-rozetler.jpg) | ![](img/ekran/masaustu-puan-not.jpg) |
 Yeni bir rozet kazanılınca ekranın altında bildirim çıkar. Rozetler localStorage'daki verilerden hesaplanır.

| Rozet | Koşul | Rozet | Koşul |
|---|---|---|---|
| 🥄 İlk adım | İlk tarifini yap | 🧺 Her telden | 7 kategorinin her birinden bir tarif |
| 🍲 Çorbacı | 3 çorba | 🫖 Ev yemekleri | 10 Türk yemeği |
| 🍳 Kahvaltı sever | 3 kahvaltılık | 🌍 Dünya turu | 5 farklı ülkenin yemeği |
| 🍚 Pilav ustası | 3 pilav ya da makarna | ⭐ Eleştirmen | 5 tarife puan ver |
| 🥗 Meze sofrası | 3 salata ya da meze | 📝 Not defteri | 3 tarife not al |
| 🍰 Tatlı dişi | 3 tatlı | 📅 Planlı şef | Haftalık menüde 7 öğün planla |

- Rozet tanımları (her rozetin hedefi ve ilerlemeyi ölçen fonksiyonu): `js/ortak.js`, 399. satır; ilerleme hesabı `js/ortak.js`, 415. satır; ana sayfada çizim `js/anasayfa.js`, 225. satır; yeni rozet bildirimi `js/ortak.js`, 436. satır. Sayfa ilk açıldığında daha önce kazanılmış rozetler sessizce kaydedilir; böylece bildirim yalnızca gerçekten yeni kazanılan rozet için çıkar.

### 5. Otomatik testler ve GitHub Actions

Sitenin kendisinde hiçbir kütüphane yok; testler yalnızca geliştirme için, ayrı `test/` klasöründe.

- **Birim testleri (`test/birim/`, 23 test):** Node.js'in kendi test çalıştırıcısıyla (`node:test`) yazıldı. Tarayıcı için yazılmış dosyalar Node'un `vm` modülüyle, sahte bir `document` ve `localStorage` ile yüklenir: `test/birim/yardimci.js`, 21. satır. Denenenler: Türkçe karakter sadeleştirme, kesirli miktarlar, süre yazımı, seviye ve rozet hesabı, ölçü çevirisi (`2 cups` → `2 su bardağı (480 ml)`), Türkçe arama kökleri, çeviri metninin parçalara bölünmesi, veri dosyalarının bütünlüğü (130 tarif, benzersiz kimlikler, her görsel dosyası var) ve güvenlik kuralları.
- **Güvenlik ve yapı kontrolleri:** Hiçbir JavaScript dosyasında `innerHTML`'e değer atanmadığı, HTML'de `onclick` gibi satır içi olay olmadığı ve her sayfanın scriptleri birlikte yüklendiğinde ad çakışması olmadığı otomatik denetlenir: `test/birim/guvenlik.test.js`, 16. satır. Bu son kontrol, geliştirme sırasında gerçekten yaşanan bir hatadan doğdu: `ortak.js`'e eklenen bir fonksiyon `kesfet.js`'teki aynı adlı bir sabitle çakışınca Dünya Mutfağı sayfası tamamen çalışmamıştı.
- **Uçtan uca testler (`test/uctan_uca.py`, 70 kontrol):** Site gerçek bir tarayıcıda (Playwright + Chromium) açılıp kullanıcı gibi denenir: arama, filtreler, porsiyon, zamanlayıcı, pişirme modu, menü, form, Dünya Mutfağı, yıldız puanı, rozetler, ana sayfa vitrini, karanlık mod, mobil menü, API'ye ulaşılamaması ve veri dosyasının bozuk olması.
- **GitHub Actions (`.github/workflows/testler.yml`):** Her push'ta GitHub'ın sunucusunda sırayla birim testleri, W3C HTML doğrulaması ve uçtan uca testler çalışır; sonuç README'nin başındaki rozette görünür. İş akışı daha ilk gününde işe yaradı: HTML'e eklenen `fetchpriority` niteliğini doğrulayıcının kullandığı sürüm tanımadığı için derleme kırmızıya döndü; nitelik JavaScript ile verilerek düzeltildi.

Yerelde çalıştırmak için:

```bash
node --test "test/birim/*.test.js"          # birim testleri
python -m http.server 8765 &                 # siteyi yerelde aç
pip install playwright && python -m playwright install chromium
python test/uctan_uca.py                     # uçtan uca testler
```

### 6. Erişilebilirlik ve performans ölçümü (Lighthouse)

Bütün sayfalar Google Lighthouse ile canlı sitede ölçüldü (`bash test/lighthouse.sh`, 14.12.2026). Ölçümde bulunan sorunlar düzeltildi:

- **Renk kontrastı:** Yeşil rozet yazısının kontrast oranı 4.2'ydi (küçük yazıda en az 4.5 gerekir); vurgu rengi koyulaştırılarak 5.4'e çıkarıldı.
- **Liste yapısı:** Liste içinde gösterilen "yükleniyor / sonuç yok" mesajı `<li role="status">` idi; `<li>`'nin rolü değiştirilemediği için `<li><div role="status">` yapısına geçildi: `js/ortak.js`, 265. satır.
- **Sayfa kayması (CLS):** İçerik JavaScript ile yüklenirken alt bilgi ilk ekranda görünüp sonra aşağı kayıyordu. Tarif sayfasında kayma puanı 0.93'tü (0.1'in altı iyi sayılır). `main` öğesine en az bir ekran yüksekliği verildi ve yüklenen listeler için önceden yer ayrıldı; kayma bütün sayfalarda 0.005'in altına indi: `css/style.css`, 115. satır. Masaüstü performans puanı tarif sayfasında 74'ten 98'e, tarif listesinde 78'den 97'ye çıktı.
- **Ana görselin önceliği:** Tarif sayfasının en büyük öğesi olan fotoğraf diğer isteklerden önce indirilir: `js/tarif.js`, 62. satır.

| Sayfa | Performans (mobil / masaüstü) | Erişilebilirlik | En iyi uygulamalar | SEO |
|---|---|---|---|---|
| Ana sayfa | 98 / 97 | 100 | 100 | 100 |
| Tarifler | 99 / 97 | 100 | 100 | 100 |
| Tarif sayfası | 88 / 98 | 100 | 100 | 100 |
| Haftalık menü | 98 / 100 | 100 | 100 | 100 |
| Dünya Mutfağı | 99 / 99 | 100 | 100 | 100 |
| Mutfak rehberi | 99 / 100 | 100 | 100 | 100 |
| İletişim | 92 / 100 | 100 | 100 | 100 |

Mobil performans ölçümü yavaş bir telefon ve ağ taklit edilerek yapılır; puan ölçümden ölçüme birkaç puan oynayabilir. Ana sayfa, geçişli vitrin eklendikten sonra 19.12.2026'da yeniden ölçüldü.

### 7. Ana sayfada geçişli tarif vitrini

Ana sayfanın girişindeki sabit üç fotoğrafın yerinde artık bir vitrin var: fotoğraflı tarifler arasından her açılışta rastgele seçilen 8 tarif, 5 saniyede bir yumuşakça yer değiştirir.

![Ana sayfadaki geçişli tarif vitrini](img/ekran/masaustu-vitrin.jpg)

- Her slaytta tarifin adı, toplam süresi ve zorluğu (dünya yemeklerinde ülkesi) yazar; slayta tıklanınca tarif sayfası açılır. Tarifler Fisher–Yates karıştırmasıyla seçilir: `js/anasayfa.js`, 49. satır; vitrinin kurulması `js/anasayfa.js`, 83. satır.
- **Geçiş CSS ile yapılır:** Slaytlar üst üste durur, yalnızca görünen slaytın `opacity` değeri 1'dir; görünen fotoğraf aynı anda yavaşça yakınlaşır (`transform: scale`). Altındaki noktalardan etkin olanın içi 5 saniyede dolar (`@keyframes`): `css/style.css`, 749. satır, `css/style.css`, 843. satır.
- **Bütün fotoğraflar birden indirilmez:** Görselin adresi önce `data-src`'de bekler; slayt gösterilmeden hemen önce yüklenir, sıradaki slaytın fotoğrafı da önceden indirilir: `js/anasayfa.js`, 75. satır. İlk slayt HTML'de hazır olduğu için sayfa açılır açılmaz görünür ve sayfa kayması (CLS) olmaz.
- **Erişilebilirlik:** Kendiliğinden hareket eden içeriğin durdurulabilmesi gerektiği için (WCAG 2.2.2) bir ⏸ düğmesi var. Fare ya da klavye odağı vitrinin üstündeyken ve sekme arka plandayken vitrin bekler; ← → tuşlarıyla gezilir; cihazda "hareketi azalt" ayarı açıksa kendiliğinden dönmez. Görünmeyen slaytlar `inert` olduğu için Tab tuşu onlara gitmez. Ekran okuyucu kendiliğinden olan geçişleri okumaz, elle geçişte yeni tarifi duyurur (`aria-live`): `js/anasayfa.js`, 118. satır, `js/anasayfa.js`, 142. satır.

## Kullanılan API ve veri kaynakları

| Kaynak | Kullanım |
|---|---|
| `data/tarifler.json` | 130 tarifin tamamı (malzemeler, adımlar, süreler, püf noktaları, mutfak bilgisi). Proje içindeki yerel veri dosyasıdır. |
| `data/ceviri.json` | Dünya Mutfağı'nın Türkçe sözlüğü: kategori, mutfak, malzeme ve yemek adları, Türk mutfağındaki 30 tarifin Türkçe yapılışı |
| `data/sozluk.json` | Mutfak sözlüğündeki 25 terim |
| [TheMealDB API](https://www.themealdb.com/api.php) | Dünya Mutfağı sayfasında canlı arama (`search.php`), filtre (`filter.php`), detay (`lookup.php`), rastgele (`random.php`), listeler (`list.php`). Anahtar gerektirmez; eğitim amaçlı test anahtarı `1` kullanılır. |
| TheMealDB görselleri | 95 tarifin fotoğrafı TheMealDB'den alınıp `img/tarifler/` klasörüne WebP olarak küçültülmüştür. Fotoğraflar temsilidir; fotoğraf başka bir ülkenin benzer yemeğine aitse (ör. menemen için shakshuka, karnıyarık için imam bayıldı) bu durum tarif sayfasında fotoğrafın altında belirtilmiştir (37 tarif). Fotoğrafı bulunamayan 35 tarifte kapak çizimi kullanılır. |
| [Chrome Translator API](https://developer.chrome.com/docs/ai/translator-api) | Dünya Mutfağı'nda hazır çevirisi olmayan tariflerin yapılışını tarayıcının kendi modeliyle cihazda çevirir (masaüstü Chrome 138+). |
| [MyMemory API](https://mymemory.translated.net/doc/spec.php) | Chrome çevirmeni yoksa kullanılan ücretsiz, anahtarsız çeviri servisi (`/get?q=...&langpair=en\|tr`). İstek başına 500 bayt sınırı ve günlük ücretsiz kullanım sınırı vardır. |
| Google Fonts | Fraunces (başlıklar) ve Nunito (metin) yazı tipleri |

## Klasör yapısı

```
yemekyapmayiogreniyorum/
├── index.html, tarifler.html, tarif.html, menu.html,
│   kesfet.html, rehber.html, iletisim.html, 404.html
├── .nojekyll              # GitHub Pages: dosyalar Jekyll'den geçmeden yayınlanır
├── css/
│   └── style.css          # tek stil dosyası
├── js/
│   ├── tema.js            # karanlık temayı sayfa çizilmeden uygular
│   ├── ortak.js           # bütün sayfaların ortak fonksiyonları
│   ├── anasayfa.js, tarifler.js, tarif.js, menu.js,
│   └── kesfet.js, rehber.js, iletisim.js
├── test/
│   ├── birim/             # birim testleri (node:test)
│   ├── uctan_uca.py       # tarayıcıda uçtan uca testler (Playwright)
│   └── lighthouse.sh      # Lighthouse ölçüm betiği
├── .github/workflows/
│   └── testler.yml        # GitHub Actions: her push'ta testler
├── data/
│   ├── tarifler.json      # 130 tarif (100 Türk, 30 dünya)
│   ├── ceviri.json        # Dünya Mutfağı Türkçe sözlüğü
│   └── sozluk.json        # mutfak sözlüğü
└── img/
    ├── logo.svg, favicon.svg, yer-tutucu.svg
    ├── tarifler/          # 95 fotoğraf (küçük ve büyük WebP) + 35 SVG kapak
    └── ekran/             # README ekran görüntüleri
```

## Yayına alma

Site **GitHub Pages**'te yayında: https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/

### Nasıl yayına aldım

1. Depo ayarlarında **Settings → Pages → Build and deployment** bölümünde kaynak olarak **Deploy from a branch**, dal olarak `main`, klasör olarak `/ (root)` seçildi. Sitenin derleme adımı yok; depodaki dosyalar olduğu gibi yayınlanır.
2. `main` dalına yapılan her push'ta GitHub kendi **pages build and deployment** iş akışını çalıştırıp siteyi yeniden yayınlar. Aynı push'ta projenin **Testler** iş akışı da çalışır; ikisi depodaki *Actions* sekmesinde yan yana görünür.
3. Kök klasörde boş bir `.nojekyll` dosyası var. GitHub Pages, daldan yayınlanan siteleri normalde Jekyll adlı site üreticisinden geçirir. Bu site düz HTML, CSS ve JavaScript olduğu için o adıma gerek yok; `.nojekyll` dosyaların olduğu gibi yayınlanmasını sağlar.
4. Var olmayan bir adres açılınca GitHub Pages kök klasördeki `404.html` dosyasını **404** durum koduyla gönderir; yanlış yazılmış bir bağlantıda da sitenin kendi "Sayfa bulunamadı" sayfası ve menüsü görünür. Bu sayfa her derinlikteki adreste gönderildiği için içindeki adresler göreli değil, kök klasörden başlar: `404.html`, 20. satır. İlk sürümde göreli adres (`css/style.css`) vardı; `…/tarifler/corba` gibi iki seviyeli bir adreste tarayıcı stil dosyasını `…/tarifler/css/style.css`'te arıyor ve sayfa tasarımsız açılıyordu. Bu hata canlı sitede yapılan kontrolde fark edilip düzeltildi.

### Alan adı ve barındırma

- **Barındırma:** GitHub Pages ücretsiz bir statik dosya barındırma hizmeti. Sitede sunucuda çalışan kod (PHP, Node.js, veritabanı) olmadığı için bu yeterli: sunucunun tek işi istenen dosyayı göndermek, sayfayı oluşturan bütün iş ziyaretçinin tarayıcısında JavaScript ile yapılıyor.
- **Alan adı:** Ödev yönergesine uygun olarak alan adı satın alınmadı. GitHub her kullanıcıya `kullaniciadi.github.io` biçiminde ücretsiz bir alt alan adı verir; depo adı adresin yolu olur: `muhammedeminsekerr.github.io` + `/yemekyapmayiogreniyorum/`. HTTPS sertifikasını da GitHub kendisi sağlar.
- **Kendi alan adım olsaydı** (ör. `ornek.com`):
  1. Alan adını aldığım firmanın DNS panelinde `www` için `muhammedeminsekerr.github.io` adresini gösteren bir **CNAME** kaydı, `ornek.com`'un kendisi için GitHub Pages'in dört IP adresine (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) **A** kayıtları eklenir.
  2. Depo ayarlarında *Pages → Custom domain* alanına alan adı yazılır (GitHub kök klasöre `CNAME` adlı bir dosya ekler) ve *Enforce HTTPS* açık tutulur.
  3. Site o zaman alt klasörde değil alan adının kökünde yayınlanacağı için `404.html`'deki `/yemekyapmayiogreniyorum/` ön eki `/` olur. Diğer sayfalardaki bütün adresler göreli olduğu için (`css/style.css`, `tarif.html?id=…`) başka hiçbir dosyada değişiklik gerekmez.

### Biri siteyi açtığında neler oluyor?

Ziyaretçinin tarayıcısı **istemci**, GitHub Pages ve TheMealDB **sunucu**dur. Ana sayfa açılırken:

```mermaid
sequenceDiagram
    autonumber
    participant T as Tarayıcı (istemci)
    participant D as DNS
    participant G as GitHub Pages (CDN)
    participant M as TheMealDB
    T->>D: muhammedeminsekerr.github.io hangi adreste?
    D-->>T: 185.199.108.153 (ve üç yedek adres)
    T->>G: GET /yemekyapmayiogreniyorum/ (HTTPS)
    G-->>T: 200 index.html
    T->>G: GET css/style.css, js/*.js, görseller
    G-->>T: 200 dosyalar (gzip ile sıkıştırılmış)
    Note over T: JavaScript çalışır ve sayfayı doldurur
    T->>G: fetch data/tarifler.json
    G-->>T: 200 JSON, 130 tarif
    Note over T,M: Yalnızca Dünya Mutfağı sayfasında
    T->>M: fetch search.php?s=...
    M-->>T: 200 JSON ve CORS izni
```

- Sitenin kendi dosyaları (HTML, CSS, JavaScript ve `data/tarifler.json`) aynı sunucudan gelir. Dünya Mutfağı sayfası ise başka bir sunucuya, TheMealDB'ye istek atar. Tarayıcı, sayfanın geldiği adresten farklı bir sunucuya yapılan `fetch` isteğinin yanıtını ancak o sunucu izin verirse sayfaya verir (**CORS**). TheMealDB'nin yanıtlarında `access-control-allow-origin: *` başlığı olduğu için istek çalışır.
- Ters yönde de bir sınır var: her sayfadaki İçerik Güvenlik Politikası (`connect-src`), sayfanın yalnızca kendi sunucusuna, TheMealDB'ye ve MyMemory'ye istek atabilmesine izin verir: `index.html`, 6. satır.
- Bu yapı yüzünden `index.html` dosyaya çift tıklanarak açılınca veri okunmaz: `file://` adresinde bir sunucu yoktur ve tarayıcı `fetch` ile yerel dosya okumaya izin vermez (bkz. [Yerelde çalıştırma](#yerelde-çalıştırma)).

### Canlı sitede yapılan ölçümler

19.12.2026'da canlı sitenin sunucu yanıtları komut satırından incelendi. Aynı ölçümler şu komutlarla tekrarlanabilir:

```bash
nslookup muhammedeminsekerr.github.io                                   # DNS
curl -I http://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/    # şifresiz istek
curl -I https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/   # yanıt başlıkları
```

| Ölçüm | Sonuç | Anlamı |
|---|---|---|
| DNS | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | Alan adı GitHub Pages'in dört sunucu adresine çözülüyor; biri yanıt vermezse diğerleri kullanılabilir. |
| `http://` ile istek | `301 Moved Permanently` → `https://…` | Şifresiz bağlantı kabul edilmiyor, HTTPS'e yönlendiriliyor. |
| `https://` ile istek | `HTTP/2 200`, `server: GitHub.com` | Sayfa HTTP/2 ile GitHub'ın sunucusundan geliyor. |
| `strict-transport-security` | `max-age=31556952` | Tarayıcı bu siteye bir yıl boyunca yalnızca HTTPS ile bağlanır (HSTS). |
| `via`, `x-cache` | `1.1 varnish`; ilk istekte `MISS`, sonrakilerde `HIT` | Dosyalar bir içerik dağıtım ağının (CDN) ziyaretçiye yakın önbellek sunucusundan gelir; `HIT`, dosyanın önbellekte hazır olduğunu gösterir. |
| `cache-control` | `max-age=600` | Tarayıcı dosyaları 10 dakika önbellekte tutar. Bu yüzden yeni bir push canlı sitede birkaç dakika gecikmeyle görünebilir. |
| `etag` ile koşullu istek | `304 Not Modified` | Süre dolunca tarayıcı "dosya değişti mi?" diye sorar; değişmediyse dosya yeniden gönderilmez. |
| `data/tarifler.json` | yaklaşık 340 KB, `content-encoding: gzip` ile 60 KB | Metin dosyaları sıkıştırılarak gönderiliyor; 130 tarifin verisi telefonda da hızlı iniyor. |
| Olmayan bir adres | `404` ve sitenin kendi `404.html` sayfası | Bkz. yukarıdaki 4. madde. |
| TheMealDB yanıtı | `access-control-allow-origin: *`, `server: cloudflare` | Başka bir sunucudan veri çekmeye izin var (CORS); TheMealDB de bir CDN arkasında çalışıyor. |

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

| Dünya Mutfağı: iki dilli tarif | API hata durumu | Mobil menü açık |
|---|---|---|
| ![](img/ekran/masaustu-kesfet-detay.jpg) | ![](img/ekran/masaustu-api-hata.jpg) | ![](img/ekran/mobil-menu-acik.jpg) |

## Test

- Testler her push'ta GitHub Actions'ta kendiliğinden çalışır (ayrıntılar: [Son eklenen özellikler](#5-otomatik-testler-ve-github-actions)). Rozet en üstte.
- W3C Nu HTML doğrulayıcısında 8 sayfanın hiçbirinde hata yok.
- Bütün sayfalar masaüstü (1366 px) ve telefon (390 px) genişliğinde konsol hatası olmadan açılıyor.
- Arama, filtreler, "Elimde ne var?", porsiyon hesabı, zamanlayıcı, pişirme modu, favoriler, menü planlayıcı, sürükle-bırak, alışveriş listesi, form doğrulama, taslak kaydı, API araması, Türkçe arama, Türkçe / English sekmesi, mutfak filtresi, yıldız puanı, rozetler, ana sayfa vitrini, karanlık mod ve mobil menü tarayıcıda otomatik testlerle tek tek denendi (70 kontrolün tamamı geçti). Ayrıca 23 birim testi var.
- 130 tarif sayfasının her biri tek tek açılıp başlığın, görselin ve adımların geldiği kontrol edildi.
- 404 sayfası, GitHub Pages gibi olmayan her adrese `404.html` gönderen yerel bir sunucuyla üç farklı derinlikte (`/olmayan-sayfa`, `/tarifler/corba`, `/a/b/c/d`) denendi; üçünde de stil ve script dosyaları yükleniyor. Düzeltme canlı sitede de doğrulandı.
- Hata durumları da denendi: API'ye ulaşılamadığında, veri dosyası okunamadığında ve site dosyadan açıldığında ekranda açıklayıcı mesaj ve "Tekrar dene" düğmesi çıkıyor. API'ye ulaşılamadığında Türkçe arama sözlükteki sonuçları göstermeye devam ediyor.
- Otomatik çeviri üç durumda denendi: gerçek MyMemory servisiyle çeviri, servis sınırı dolduğunda (HTTP 429) İngilizce aslı ve "Tekrar dene" düğmesi, sahte bir yanıtla HTML kodlarının düz metne çevrilmesi ve çevirinin localStorage'dan geri gelmesi.
- Güvenlik denemesi: Ad soyad ya da tarif adı alanına `<img src=x onerror=alert(1)>` yazıldığında kod çalışmıyor, ekranda düz metin olarak görünüyor.

## Yapay zekâ kullanımı

Ödev yönergesinin istediği şekilde açıkça belirtiyorum: Bu projeyi **Claude (Anthropic)** yapay zekâ asistanıyla birlikte hazırladım.

**Benim yaptıklarım ve kararlarım**

- Proje konusunu seçtim: yemek yapmayı öğrenmeye çalışan biri olarak kendim de kullanabileceğim bir tarif ve menü planlama sitesi.
- Sitenin nasıl olacağını belirledim: kolay yemeklerden başlaması, temel alınabilecek 50 yemek içermesi, her yemeğin "Pilav nasıl yapılır?" gibi kendi sayfasının ve görselinin olması, ödevdeki bütün gereksinimleri karşılaması.
- Siteyi kullanırken eksikleri buldum: "pilav" aramasında ilgisiz tariflerin çıktığını ve sade pilavın olmadığını fark ettim, Dünya Mutfağı'nın tamamen İngilizce olmasını eksik buldum. Bunun üzerine tarif sayısını önce 100'e çıkarmaya ve Dünya Mutfağı'nın Türkçe + İngilizce olmasına karar verdim.
- Sitenin son halinde 100 Türk yemeği ve 30 dünya yemeği olmasına karar verdim.
- Ödev yönergesindeki "asgari gereksinimlerin fazlası artı puan sağlar" maddesine göre eklenecek özellikleri bir öneri listesinden seçtim: zamanlayıcı bildirimi, paylaş düğmesi, tarife puan ve not, başarım rozetleri, otomatik testler ve GitHub Actions.
- GitHub deposunu oluşturdum, adını ve açıklamasını belirledim, siteyi GitHub Pages'te yayına aldım.
- Ana sayfaya geçişli yemek fotoğrafları konmasını önerdim.

**Yapay zekânın yaptıkları**

- HTML, CSS ve JavaScript kodunun yazılması.
- 130 tarifin metinleri: malzemeler, adımlar, püf noktaları, sık yapılan hatalar.
- Tarif fotoğraflarının TheMealDB'den seçilmesi ve web için küçültülmesi; fotoğrafı olmayan tarifler için kapak çizimleri.
- Dünya Mutfağı sözlüğü: 790 yemek adının, 450 malzemenin ve Türk mutfağındaki 30 tarifin yapılışının Türkçeye çevrilmesi.
- Son eklenen özelliklerin kodu, birim testleri, uçtan uca testler, GitHub Actions iş akışı ve Lighthouse ölçümüyle bulunan erişilebilirlik ve performans düzeltmeleri.
- Canlı sitenin sunucu yanıtlarının incelenmesi, 404 sayfasındaki adres hatasının bulunup düzeltilmesi ve "Yayına alma" bölümü.
- Ekran görüntüleri, bu README ve commit'lerin depoya yüklenmesi.

## Kaynaklar

- [MDN Web Docs](https://developer.mozilla.org/tr/) – HTML, CSS ve JavaScript başvuru kaynağı
- [TheMealDB API](https://www.themealdb.com/api.php) – Dünya Mutfağı sayfasındaki canlı veri ve tarif fotoğrafları
- [Chrome Translator API](https://developer.chrome.com/docs/ai/translator-api) ve [MDN: Translator and Language Detector APIs](https://developer.mozilla.org/en-US/docs/Web/API/Translator_and_Language_Detector_APIs) – tarayıcıda çeviri
- [MyMemory API](https://mymemory.translated.net/doc/spec.php) – ücretsiz çeviri servisi
- [Google Fonts](https://fonts.google.com) – Fraunces ve Nunito yazı tipleri
- [MDN: Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API) ve [MDN: Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API) – bildirim ve paylaşma
- [Node.js test çalıştırıcısı (node:test)](https://nodejs.org/api/test.html), [Playwright](https://playwright.dev/python/) ve [GitHub Actions](https://docs.github.com/actions) – otomatik testler
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) – erişilebilirlik ve performans ölçümü
- [GitHub Pages belgeleri](https://docs.github.com/en/pages): [yayın kaynağı](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [özel alan adı](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) ve [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) – yayına alma
- [MDN: HTTP önbelleği](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) ve [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) – sunucu yanıtlarının yorumlanması
