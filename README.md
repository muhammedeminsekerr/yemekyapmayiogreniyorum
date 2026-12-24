<div align="center">

<img src="img/logo.svg" width="84" alt="Mutfak Çırağı logosu">

# Mutfak Çırağı

**Yemek yapmayı öğrenenler için 100 Türk yemeği ve 30 dünya yemeğiyle çok kolaydan zora 130 tarif, adım adım pişirme modu, haftalık menü planlayıcı ve Türkçe + İngilizce dünya mutfağı**

**Canlı site:** https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/<br>
**GitHub deposu:** https://github.com/muhammedeminsekerr/yemekyapmayiogreniyorum

[**🌐 Siteyi aç**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/) · [**📖 Tarifler**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/tarifler.html) · [**🍚 Örnek tarif: Pilav nasıl yapılır?**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/tarif.html?id=pirinc-pilavi) · [**📅 Haftalık menü**](https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/menu.html)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Kütüphane](https://img.shields.io/badge/k%C3%BCt%C3%BCphane-yok-3f7d4e)
![Tarif](https://img.shields.io/badge/tarif-130-11603f)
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

- 🍳 **130 tarif:** 100'ü Türk mutfağından, 30'u dünya mutfağından; zorluk dört seviyede: 44'ü "çok kolay", 61'i "kolay", 22'si "orta", 3'ü "zor". Her yemeğin "… nasıl yapılır?" başlıklı kendi sayfası var; sade pirinç pilavından hünkar beğendiye, mıhlamadan ev pizzasına.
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
- ⭐ **Puan, rozet ve bildirim:** Tariflere yıldız ve not, 13 başarım rozeti, zamanlayıcı bitince bildirim, tek tıkla paylaşma.
- 📝 **Kendi tarifini ekle:** Formla kendi tarifini (isteğe bağlı fotoğrafıyla) yazarsın; tarif listesinde, menüde ve pişirme modunda diğer tarifler gibi kullanılır, sonra düzenlenip silinebilir.
- 🔊 **Adımları sesli okuma:** Pişirme modunda adımlar Türkçe sesle okunur; eller hamurdayken ekrana bakmak gerekmez.
- 📲 **Telefona yüklenebilir:** Site telefonun ana ekranına uygulama gibi eklenir ve bir kez açıldıktan sonra internet yokken de çalışır (PWA).
- 🗺️ **81 illik 3D Türkiye yemek haritası:** Bölgeye dokununca harita yaklaşıyor ve yörenin halk oyunuyla canlanıyor; ile dokununca yalnızca o ilin yemekleri çıkıyor. 81 ilde kaynağı gösterilen 326 yemek var; gezilen il renkleniyor, sayaç 81/81'e kadar sayıyor, "81 il turu" düğmesi hepsini sırayla geziyor. Kütüphane yok, yalnızca CSS ve JavaScript.
- 🏆 **Mutfak yarışması:** Sitenin kendi verisinden üretilen on soru, cevaptan sonra 3D dönen kartlar, sonunda yanlışların listesi ve rekor.
- ✅ **Otomatik testler:** JavaScript ile yazılmış 64 birim testi her push'ta GitHub Actions'ta çalışır; Lighthouse erişilebilirlik puanı bütün sayfalarda 100.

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
- **Giriş:** "Mutfakta yeni misin? Kolay tariflerle başla." başlığı, tariflere ve menü planlayıcıya giden düğmeler, kısa bir özet (tarif sayısı, kategori sayısı, denenen tarif sayısı) ve fotoğraflı tariflerin 5 saniyede bir yumuşakça değiştiği bir vitrin. Vitrindeki tarife tıklanınca tarif sayfası açılır; vitrin durdurulabilir ve ← → tuşlarıyla gezilebilir.
- **Bugün ne pişirsem?:** Düğmeye basınca rastgele bir tarif önerilir. "Sadece çok kolay tarifler" ve "Henüz denemediklerim" seçenekleri vardır; aynı tarif art arda önerilmez.
- **Mutfak yolculuğun:** Denenen tarif sayısına göre dolan bir ilerleme çubuğu ve seviye adı (Çırak adayı → Mutfak çırağı → Kalfa adayı → Mutfak kalfası → Kıdemli kalfa → Usta yolunda → Mutfak ustası; son basamaklar 100 tarifte Mutfak ustası, 130 tarifin hepsinde Dünya şefi).
- **Kategoriler:** 7 kategori ve her birindeki tarif sayısı. Tıklanınca tarifler sayfası o kategoriyle açılır.
- **Buradan başla:** Her kategoriden en kısa sürede pişen "çok kolay" tariflerden seçilmiş 8 tarif.
- **Son baktıkların:** En son açılan 3 tarif.

### Tarifler (`tarifler.html`)
- 130 tarifin kart listesi.
- **Mutfak seçimi:** "Hepsi (130)", "Türk mutfağı (100)", "Dünya mutfağı (30)" düğmeleri. Seçim adres çubuğuna yazılır (`tarifler.html?mutfak=dunya`); "italyan" ya da "fransız" diye aramak da o ülkenin tariflerini getirir. Her kartta fotoğraf, kategori, kısa açıklama, toplam süre, zorluk, kişi sayısı ve favori düğmesi var; denenen tariflerde "✓ Yaptın" rozeti çıkar.
- **Arama:** Tarif adında, ana malzemelerinde ve kategorisinde arar; adında geçen sonuçlar öne alınır (ör. "pilav" yazınca yalnızca pilavlar gelir). Türkçe karakter yazmadan da bulur ("corba" → "Çorba").
- **Filtreler:** Kategori, zorluk (çok kolay, kolay, orta, zor), en fazla süre (kaydırıcı), sadece favoriler, vejetaryen, henüz denenmemiş. Telefonda filtreler sonuçları aşağı itmesin diye katlanır bir panelin içindedir.
- **Elimde ne var?:** Evdeki malzemeler seçilir; tarifler, malzemelerinin ne kadarının elde olduğuna göre sıralanır ve eksik malzemeler kartta yazar. En sık kullanılan 20 malzeme görünür, kalanlar "+N malzeme daha" düğmesiyle açılır.
- **Kendi eklediğim tarifler:** Filtrelerdeki bu kutu yalnızca senin eklediğin tarifleri gösterir (`tarifler.html?kendi=1`). Sayfanın başında "Kendi tarifini ekle" bağlantısı var.
- **Sıralama:** Önerilen (kolaydan zora), süre, ad, zorluk (zordan kolaya).
- Sonuç sayısı canlı güncellenir; sonuç yoksa "Filtreleri temizle" düğmesi çıkar. Filtreler adres çubuğuna da yazılır (ör. `tarifler.html?kategori=Çorba`).

### Tarif sayfası (`tarif.html?id=...`)
- Her yemeğin kendi adresi vardır: `tarif.html?id=pirinc-pilavi` sayfası "Şehriyeli Pirinç Pilavı Nasıl Yapılır?" başlığıyla açılır. 130 tarifin hepsi aynı şablon sayfayı kullanır.
- Fotoğraf ve kaynağı (fotoğrafı henüz olmayan 35 tarifte kategori renginde bir kapak çizimi), kategori, mutfak rozeti ("Türk mutfağı" ya da "🌍 İtalyan mutfağı"; tıklanınca aynı mutfaktaki tarifler listelenir), vejetaryen rozeti, kısa açıklama; hazırlık, pişirme ve toplam süre ile zorluk.
- Ön hazırlık gerektiren tariflerde uyarı kutusu (ör. "Fasulyeleri bir gece önceden ıslatman gerekir").
- **Malzemeler:** Kişi sayısı 1 ile 12 arasında değiştirilebilir; bütün miktarlar yeniden hesaplanır ve ½, ¼, ¾ gibi kesirlerle yazılır. Hazırlanan malzemeler işaretlenir, işaretler sayfa kapansa da hatırlanır. Altında gerekli ekipman listesi var.
- **Yapılışı:** Numaralı adımlar. Bitirilen adımın numarasına tıklanınca adım işaretlenir. Süreli adımlarda zamanlayıcı vardır (başlat / duraklat / sıfırla); süre dolunca bip sesi çalar, telefonda titreşir ve ekranda bildirim çıkar.
- **Pişirme modu:** Tam ekran, büyük yazılı, adım adım görünüm. Klavyedeki ← → tuşlarıyla gezilir, Esc ile kapanır; açıkken ekran kararmaz. **Sesli oku** düğmesi açılırsa her adım Türkçe okunur, süre dolunca da sesli haber verilir.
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

### Yemek Haritası (`harita.html`)
- Sayfanın tam genişliğinde, 81 illik 3D Türkiye haritası. Fareyle bir bölgenin üstüne gelince bölge yükselir ve yörenin halk oyunu canlanır (ör. Karadeniz'de horon, hamsi ve mısır ekmeği).
- **Bölge → il:** Bölgeye dokununca harita yaklaşır, bölgenin illeri seçilebilir olur. İle dokununca yalnızca o ilin 3-5 yemeği çıkar: adı, bir cümlelik açıklaması, kaynağı ve sitede tarifi varsa bağlantısı; yoksa "Tarifi yakında" yazar. Panel masaüstünde sağdan, telefonda haritanın altından açılır.
- **İl il gezme:** Paneldeki "önceki il / sonraki il" düğmeleri ya da ← → tuşları komşudan komşuya bütün illeri gezdirir. İl arama kutusu ("corum", "19") ve haritanın altındaki "İl il yemekler" listesi de aynı ili açar.
- **Gezi defteri:** Açılan il gezilmiş sayılır ve haritada asıl rengine kavuşur. "12/81 il gezdin" sayacı ve her bölgenin ilerlemesi bu tarayıcıda saklanır, istenirse sıfırlanır. 81 il bitince konfeti ve "Türkiye gezgini" rozeti gelir.
- **81 il turu:** Motor bütün illeri sırayla gezer; tur duraklatılıp kaldığı ilden sürdürülebilir.
- Harita sürüklenerek ya da ↺ ↻ düğmeleriyle döndürülür, "3D görünüm" düğmesiyle düz haritaya geçilir. `harita.html?bolge=ege` ve `harita.html?il=19` gibi adresler doğrudan orayı açar.

### Mutfak Yarışması (`yarisma.html`)
- On soru; konu karışık, mutfak terimleri ya da yemek fotoğrafları olarak seçilir.
- Cevaptan sonra kart döner; doğru cevap, açıklaması ve ilgili tarife, sözlüğe ya da haritaya bağlantı görünür.
- Sonunda puan, yanlış cevapların listesi ve bu tarayıcıda saklanan en iyi sonuç.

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
- **Mutfak sözlüğü:** "Kavurmak", "demlendirmek", "göz göz olmak", "suyunu çekmek", "silme / tepeleme ölçü" gibi tariflerde geçen 63 terim; Türk alfabesine göre sıralı ve aranabilir ("goz" yazınca "Göz kararı" bulunur).
- **Mutfak güvenliği** kuralları.
- **Sık sorulanlar:** Açılıp kapanan 19 soru, üç başlık altında: *Pişirirken* ("Pilavım neden lapa oldu?", "Yemek dibine tuttu, ne yapmalıyım?", "Etim neden sert oldu?"…), *Ölçü ve saklama* ("Donmuş eti nasıl çözdürmeliyim?", "Pişmiş yemeği kaç gün saklayabilirim?"…) ve *Siteyi kullanırken* (zorluk seviyelerinin neye göre belirlendiği, tek kişilik pişirme, kendi tarifini ekleme, internetsiz kullanma).

### İletişim (`iletisim.html`)
- Ad soyad, e-posta, konu, tarif adı, mesaj, isteğe bağlı değerlendirme ve onay kutusundan oluşan form.
- Hatalar ilgili alanın hemen altında yazar; konu "Tarif önerisi" seçilirse tarif adı zorunlu hale gelir. Mesaj alanında karakter sayacı var.
- Yazılanlar taslak olarak saklanır, sayfa yenilense de geri gelir. Başarılı gönderimde teşekkür mesajı çıkar ve mesaj "Gönderdiklerin" listesine eklenir.

### Kendi Tarifini Ekle (`tarif-ekle.html`)
- Tarifin adı, kısa açıklaması, kategorisi, mutfağı, hazırlık ve pişirme süresi, kişi sayısı, zorluğu ve vejetaryen olup olmadığı.
- **Malzemeler ve adımlar:** "+ Malzeme ekle" / "+ Adım ekle" düğmeleriyle istenildiği kadar satır eklenir, ✕ ile silinir. Miktar boş bırakılabilir ya da kesirle yazılabilir (1/2, 1,5). Süresi yazılan adımda tarif sayfasında zamanlayıcı çıkar.
- **Fotoğraf (isteğe bağlı):** Telefonda kamerayla da çekilebilir; tarayıcıda kare kırpılıp küçültülür. Fotoğraf eklenmezse kategorinin kapak çizimi kullanılır.
- Hatalar ilgili alanın, satırın ya da grubun altında yazar. Kaydedilen tarif tarif listesinde ("📝 Senin tarifin" rozetiyle), aramada, tarif sayfasında, haftalık menüde, alışveriş listesinde ve pişirme modunda diğer tarifler gibi kullanılır.
- **Eklediğin tarifler** listesinden her tarif düzenlenebilir ya da silinebilir (silmeden önce onay istenir). Tarif sayfasındaki "Senin tarifin · Düzenle" bağlantısı da düzenleme formunu açar.

### Tüm sayfalarda ortak
- Üstte menü (Ana Sayfa, Tarifler, Haftalık Menü, Yemek Haritası, Dünya Mutfağı, Mutfak Rehberi, Yarışma, İletişim); telefonda açılıp kapanan bir menüye dönüşür.
- Karanlık / açık tema düğmesi; seçim hatırlanır, ilk açılışta cihazın tema tercihine uyulur.
- Ekranın altında birkaç saniye görünen kısa bildirimler (ör. "Favorilerine eklendi ♥").
- Site bir kez açıldıktan sonra internet yokken de açılır; tarayıcı izin veriyorsa alt bilgide **📲 Uygulama olarak yükle** düğmesi görünür.
- Klavye kullanıcıları için "İçeriğe geç" bağlantısı ve görünür odak çerçeveleri.
- Altta sayfa bağlantıları ve kaynaklar.

## Site nasıl oluşturuldu?

### Genel yapı

Site, sunucu tarafı kodu olmayan statik bir sitedir. HTML dosyaları sayfanın iskeletini (başlıklar, boş listeler, düğmeler) içerir; içerik JavaScript ile `data/tarifler.json` dosyasından okunup yerleştirilir. Kullanıcının eklediği tarifler localStorage'dan okunup bu listeye katılır. Dünya Mutfağı sayfası ise içeriği TheMealDB API'sinden, Türkçe karşılıkları `data/ceviri.json` sözlüğünden alır. Bir tarif sayfası açıldığında olanlar:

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

- 11 sayfanın hepsi aynı üst bölüm (`<header>` + `<nav>`) ve alt bölümü (`<footer>`) paylaşır; içerik `<main>` içindedir. Bölümler `<section>`, kendi başına anlamlı içerikler (tarif kartı, tarifin kendisi) `<article>`, fotoğraf ve kaynağı `<figure>` / `<figcaption>` ile işaretlenmiştir.
- JavaScript'in dolduracağı yerler HTML'de boş kaplar olarak durur, ör. `<ul class="kart-izgarasi" id="tarif-listesi"></ul>`. Böylece sayfanın yapısı HTML'den okunabilir.
- Pişirme modu ve API detay penceresi tarayıcının yerleşik `<dialog>` öğesiyle yapıldı; arka planı karartma, odağı içeride tutma ve Esc ile kapanma hazır gelir.
- Erişilebilirlik için `aria-expanded` (menü açık mı), `aria-pressed` (favori basılı mı), `aria-live` (değişen sonuç sayısı ekran okuyucuda okunsun), `aria-describedby` (form alanı ↔ hata mesajı) kullanıldı.
- Her sayfanın başında bir İçerik Güvenlik Politikası (`Content-Security-Policy`) etiketi var; yalnızca sitenin kendi dosyalarından script çalışabilir, veri isteği de yalnızca siteye, TheMealDB'ye ve MyMemory çeviri servisine gidebilir.

### CSS (`css/style.css`)

Bütün stil tek dosyada, başta bir içindekiler listesiyle 20 bölüm halinde (değişkenler, temel stiller, üst bölüm, düğmeler, kartlar, her sayfanın kendi bölümü, durumlar, animasyonlar, medya sorguları, yazdırma).

**Tasarım fikri: esnaf lokantası.** Sitenin görünümü Türkiye'deki esnaf lokantalarından alındı: beyaz fayans duvar (açık gri zemin ve alt bilgideki kare desen), şişe yeşili tabela (üst şerit), domates kırmızısı fiyat etiketleri (dünya mutfağı rozetleri), yemek tepsileri (kartların üstündeki yeşil şerit) ve vitrindeki harfli menü panosu (ana sayfa başlığı). Ayrıntılar: [Son eklenen özellikler → Tasarım](#11-tasarım-esnaf-lokantası).

**Renkler ve ölçüler değişkenlerde.** Bütün renkler `:root` içinde tanımlı, bileşenler yalnızca bu değişkenleri kullanır. Karanlık tema için JS `<html>` etiketine `koyu` sınıfını ekler; bu sınıf aynı değişkenleri koyu renklerle değiştirir ve bütün site tek satırla renk değiştirir:

```css
:root {
  --renk-zemin: #f4f6f5;       /* fayans duvarı */
  --renk-ust-zemin: #11603f;   /* üst şerit: şişe yeşili tabela */
  --renk-metin: #16211b;
  --renk-ana: #11603f;         /* şişe yeşili */
  --renk-domates: #c8301f;     /* fiyat etiketi kırmızısı */
  --renk-sari: #e2a516;        /* hardal */
  --yaricap: 4px;
  --gecis: 200ms ease;
}

.koyu {
  --renk-zemin: #0f1512;
  --renk-metin: #e8efeb;
  --renk-ana: #5cc48f;
}

body {
  background: var(--renk-zemin);
  color: var(--renk-metin);
}
```

**Yazı tipleri:** Başlıklarda lokanta tabelalarını andıran dar ve kalın Oswald, metinde okunaklı Barlow (Google Fonts; ikisinde de Türkçe harfler var). HTML'de yalnızca tek bir stil dosyası bağlı kalsın diye fontlar `style.css`'in başında `@import` ile alındı.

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
| `tarif-ekle.js` | Kendi tarifini ekleme formu: dinamik malzeme ve adım satırları, doğrulama, kaydetme, düzenleme, silme, fotoğrafı küçültme. |
| `harita.js` | Yemek haritası: illerin SVG çizimi, bölgeye ve ile yaklaşma, panel, il arama, sayaç, sürükleyerek döndürme, 81 il turu. |
| `iller-ziyaret.js` | Gezilen iller, bölge ilerlemesi, gezi rotası ve il araması. Sayfaya dokunmayan, birim testleriyle denenen fonksiyonlar. |
| `harita-sahneleri.js` | Yedi yörenin halk oyunu sahneleri: SVG ile çizilmiş kişiler, kıyafetler ve yemekler. |
| `yarisma.js` | Yarışma: verilerden soru üretimi, kart döndürme, puan ve rekor. |
| `sw.js` (kök klasörde) | Service worker: siteyi internetsiz açılabilir yapar. Service worker yalnızca kendi klasörü ve altındaki sayfaları yönetebildiği için `js/` yerine kök klasördedir. |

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
| `mc-kendi-tarifler` | Kullanıcının eklediği tarifler (fotoğraflar küçültülmüş JPEG verisi olarak) |
| `mc-sesli-okuma` | Pişirme modunda sesli okumanın açık olup olmadığı |
| `mc-yarisma-rekoru` | Mutfak yarışmasındaki en iyi sonuç |
| `mc-il-ziyaretleri` | Yemek haritasında gezilen illerin plaka kodları |

**Form doğrulama.** HTML'deki `required`, `type="email"`, `minlength` nitelikleri korundu; forma `novalidate` eklendiği için mesajları tarayıcı yerine JavaScript gösterir. `submit` olayında `preventDefault()` ile sayfa yenilenmesi durdurulur ve her alan `KURALLAR` nesnesindeki kendi fonksiyonuyla kontrol edilir. Kullanıcı bir alandan çıkınca (`focusout`) o alan doğrulanır, sonra yazdıkça (`input`) mesaj anlık güncellenir. Hata varsa ilk hatalı alana odaklanılır.

**Güvenlik.** Projede `innerHTML` hiç kullanılmadı; kullanıcıdan, adres çubuğundan ya da API'den gelen her metin `textContent` ile yazılır. Böylece forma `<img src=x onerror=alert(1)>` yazılsa bile kod çalışmaz, düz metin olarak görünür. API'den gelen bağlantılarda yalnızca `http`/`https` adresleri, görsellerde yalnızca TheMealDB'nin kendi adresi kabul edilir. Çeviri servisinden gelen metinler de `textContent` ile yazılır; içindeki `&#39;` gibi HTML kodları `innerHTML` kullanılmadan, düzenli ifadeyle düz metne çevrilir.

### Veri dosyası (`data/tarifler.json`)

Her tarif aşağıdaki biçimdedir (kısaltılmış). Miktarların sayı olması porsiyon hesabını, `sure` alanı adımlara otomatik zamanlayıcı eklenmesini, `ana` alanı da "Elimde ne var?" eşleştirmesini sağlar.

```json
{
  "id": "menemen",
  "ad": "Menemen",
  "kategori": "Kahvaltı",
  "zorluk": 2,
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
| En az 3 ayrı sayfa | 11 sayfa: `index.html`, `tarifler.html`, `tarif.html`, `menu.html`, `harita.html`, `kesfet.html`, `rehber.html`, `yarisma.html`, `iletisim.html`, `tarif-ekle.html`, `404.html` |
| Tüm sayfalarda ortak gezinme menüsü | Her sayfada aynı `<nav>`, ör. `index.html`, 41. satır |
| Anlamsal etiketler | `<header>` `index.html`, 30. satır, `<nav>` `index.html`, 41. satır, `<main>` `index.html`, 57. satır, `<section>` `index.html`, 58. satır, `<article>` `index.html`, 111. satır, `<footer>` `index.html`, 197. satır; tarif sayfasında `<article>`, `<figure>`, `<figcaption>` `tarif.html`, 69. satır |
| meta viewport | `index.html`, 5. satır (her sayfada) |
| Doğrulama nitelikleri olan form | `required minlength maxlength` `iletisim.html`, 76. satır, `type="email"` `iletisim.html`, 81. satır, `minlength="20"` `iletisim.html`, 108. satır; ikinci form, tarif ekleme: `required minlength` `tarif-ekle.html`, 71. satır, `type="number" min max` `tarif-ekle.html`, 119. satır, `type="file" accept="image/*"` `tarif-ekle.html`, 178. satır |
| Görsellerde anlamlı alt metni | `index.html`, 76. satır; dinamik kartlarda `js/ortak.js`, 176. satır; Dünya Mutfağı kartlarında `js/kesfet.js`, 228. satır; tarif sayfasında `js/tarif.js`, 72. satır |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek bir harici stil dosyası | `css/style.css`, ör. `index.html`, 22. satır |
| Flexbox | Üst menü `css/style.css`, 269. satır, düğme grupları `css/style.css`, 495. satır, kart içeriği `css/style.css`, 608. satır |
| CSS Grid | Kart ızgarası `css/style.css`, 593. satır, menü planlayıcı `css/style.css`, 1851. satır, ana sayfa girişi `css/style.css`, 748. satır ve vitrini `css/style.css`, 787. satır |
| En az iki kırılma noktalı medya sorgusu | Tablet `css/style.css`, 1189. satır, masaüstü `css/style.css`, 4412. satır (mobil öncelikli tasarım) |
| Mobilde açılıp kapanan menü | CSS `css/style.css`, 377. satır, JS `js/ortak.js`, 531. satır |
| CSS değişkenleri (:root) | `css/style.css`, 33. satır, karanlık tema `css/style.css`, 71. satır |
| Geçiş / animasyon | `transition` `css/style.css`, 430. satır, `@keyframes` `css/style.css`, 4269. satır ve sonrası; ana sayfa vitrininde yumuşak geçiş `css/style.css`, 806. satır |
| :hover ve :focus durumları | `css/style.css`, 176. satır, `css/style.css`, 622. satır, `css/style.css`, 2388. satır |

### JavaScript: DOM ve olaylar

| Gereksinim | Nerede |
|---|---|
| Harici .js dosyası, satır içi olay yok | `js/` klasöründe 12 dosya ve kök klasörde service worker (`sw.js`), ör. `index.html`, 24. satır; HTML'de hiç `onclick` yoktur |
| addEventListener ile en az 3 farklı olay | `click` `js/tarifler.js`, 219. satır, `input` `js/tarifler.js`, 182. satır, `change` `js/tarifler.js`, 195. satır, `submit` `js/iletisim.js`, 89. satır, `reset` `js/tarifler.js`, 255. satır, `keydown` `js/ortak.js`, 547. satır, `focusout` `js/iletisim.js`, 81. satır, `dragstart`/`drop` `js/menu.js`, 272. satır, `visibilitychange` `js/tarif.js`, 322. satır, `mouseenter`/`focusin` `js/anasayfa.js`, 124. satır, `beforeinstallprompt` `js/ortak.js`, 586. satır, dosya seçimi `change` `js/tarif-ekle.js`, 56. satır |
| JSON'dan createElement ile dinamik öğe | Yardımcı fonksiyon `js/ortak.js`, 142. satır, tarif kartı `js/ortak.js`, 347. satır, malzeme listesi `js/tarif.js`, 159. satır, tarif ekleme formunun satırları `js/tarif-ekle.js`, 446. satır |
| Arama veya filtreleme | `js/tarifler.js`, 303. satır, puanlama `js/tarifler.js`, 287. satır, mutfak filtresi `js/tarifler.js`, 80. satır; sözlük araması `js/rehber.js`, 91. satır; Dünya Mutfağı'nda Türkçe arama `js/kesfet.js`, 168. satır |
| classList ile görünüm değiştirme | Karanlık mod `js/ortak.js`, 525. satır, mobil menü `js/ortak.js`, 537. satır, tamamlanan adım `js/tarif.js`, 535. satır, vitrinde görünen slayt `js/anasayfa.js`, 164. satır |

### JavaScript: veri

| Gereksinim | Nerede |
|---|---|
| fetch ve async/await ile veri çekme | Yerel `data/tarifler.json`: `js/ortak.js`, 240. satır; yerel `data/sozluk.json`: `js/rehber.js`, 74. satır; herkese açık API: `js/kesfet.js`, 48. satır; Türkçe sözlük `data/ceviri.json`: `js/kesfet.js`, 24. satır; çeviri API'si: `js/kesfet.js`, 491. satır |
| Yükleniyor ve hata durumlarının ekranda gösterilmesi | `js/ortak.js`, 310. satır; kullanım: `js/tarifler.js`, 33. satır, `js/tarifler.js`, 49. satır; "Tekrar dene" düğmesi vardır. Ekran görüntüsü: `img/ekran/masaustu-api-hata.jpg` |
| localStorage ile bilgi saklama | Okuma/yazma `js/ortak.js`, 80. satır. Saklananlar: tema, favoriler, denenen tarifler, son bakılanlar, malzeme tikleri, kişisel notlar, haftalık menü, kişi sayısı, alışveriş tikleri, form taslağı, gönderilen mesajlar, Dünya Mutfağı dil seçimi, otomatik çeviriler, sesli okuma tercihi, haritada gezilen iller ve kullanıcının eklediği tarifler (`js/ortak.js`, 17. satır) |

### JavaScript: form

| Gereksinim | Nerede |
|---|---|
| Gönderimde JS ile doğrulama (preventDefault) | İletişim formu `js/iletisim.js`, 89. satır, kurallar `js/iletisim.js`, 18. satır; tarif ekleme formu `js/tarif-ekle.js`, 92. satır, kurallar `js/tarif-ekle.js`, 157. satır |
| Hata mesajlarının ilgili alanın yanında gösterilmesi | Her alanın altında `<p class="alan-hata">` `iletisim.html`, 77. satır, JS `js/iletisim.js`, 115. satır; tarif ekleme formunda her alanın, her malzeme ve adım satırının altında `js/tarif-ekle.js`, 294. satır |
| Başarılı gönderimde geri bildirim | `js/iletisim.js`, 176. satır (teşekkür mesajı + bildirim + gönderilenler listesi); tarif ekleme `js/tarif-ekle.js`, 335. satır |

### Güvenli kodlama

| Gereksinim | Nerede |
|---|---|
| Kullanıcı girdisi textContent ile yazılır, innerHTML kullanılmaz | Projede **hiç** `innerHTML` yoktur. Bütün metinler `js/ortak.js`, 149. satır üzerinden yazılır. Form: `js/iletisim.js`, 194. satır; adresten gelen id: `js/tarif.js`, 39. satır |
| API anahtarı | Anahtar gerektiren servis kullanılmadı. TheMealDB adresindeki `1`, sitenin eğitim amaçlı herkese açık yayımladığı test anahtarıdır, gizli değildir: `js/kesfet.js`, 12. satır. MyMemory çeviri servisi de anahtarsız kullanılır: `js/kesfet.js`, 395. satır |
| Ek önlemler | İçerik Güvenlik Politikası (CSP) `index.html`, 6. satır; API'den gelen bağlantılarda yalnızca http/https kabul edilir `js/kesfet.js`, 74. satır; sürükle-bırakta yalnızca bilinen tarif kimlikleri kabul edilir `js/menu.js`, 303. satır; localStorage'daki kullanıcı tarifleri okunurken denetlenir, bozuk kayıtlar atlanır ve görsel yalnızca formda üretilen JPEG verisi olabilir `js/ortak.js`, 263. satır; dış bağlantılarda `rel="noopener noreferrer"` |

### Kod yönetimi

| Gereksinim | Nerede |
|---|---|
| Düzenli klasör yapısı | `css/`, `js/`, `img/`, `data/` (aşağıda) |
| Açıklayıcı değişken ve fonksiyon adları | Türkçe ve anlamlı adlar: `tarifleriGetir`, `filtreleVeSirala`, `alisverisListesiOlustur`, `zamanlayiciIslemi`… |
| GitHub deposu ve commit geçmişi | Depo bağlantısı en üstte |
| Otomatik testler (ekstra) | JavaScript birim testleri `test/birim/`, her push'ta çalıştıran iş akışı `.github/workflows/testler.yml` |
| Yalnızca HTML, CSS ve JavaScript | Projede başka dilde kod ve hazır kütüphane yok; bunu bir test de denetler: `test/birim/guvenlik.test.js`, 52. satır |

## Fazladan eklenen özellikler

- **Porsiyon hesaplayıcı:** Malzeme miktarları kişi sayısına göre yeniden hesaplanır ve ½, ¼ gibi kesirlerle gösterilir (`js/ortak.js`, 209. satır).
- **Adım zamanlayıcıları:** Bitiş anı saklandığı için sekme arka plandayken de doğru sayar; süre dolunca Web Audio API ile bip sesi çalar (`js/tarif.js`, 338. satır).
- **Pişirme modu:** Native `<dialog>` ile tam ekran adım adım görünüm; ← → tuşlarıyla gezilir, Screen Wake Lock API ile ekran kararmaz (`js/tarif.js`, 451. satır).
- **"Elimde ne var?":** Seçilen malzemelere göre tarifler eşleşme oranıyla sıralanır, eksik malzemeler gösterilir.
- **Haftalık menü ve alışveriş listesi:** Sürükle-bırak, rastgele doldurma, kişi sayısına göre toplanan malzemeler, panoya kopyalama (Clipboard API).
- **Olay delegasyonu:** Kart listelerinde her karta ayrı dinleyici yerine kapsayıcıya tek dinleyici eklenir (`js/ortak.js`, 417. satır).
- **İki dilli Dünya Mutfağı:** 790 yemek adı, 450 malzeme, 37 mutfak ve 14 kategoriyi kapsayan Türkçe sözlük; Türkçe arama; ölçü çevirisi; Türkçe / English sekmesi (`js/kesfet.js`, 569. satır).
- **Otomatik çeviri zinciri:** Chrome Translator API → MyMemory → İngilizce aslı; zaman sınırları, model indirme yüzdesi ve localStorage önbelleği (`js/kesfet.js`, 507. satır).
- **Kapak çizimleri:** Fotoğrafı olmayan 35 tarif için kategori renginde, simgeli SVG kapaklar; tarif sayfasında bunun bir çizim olduğu yazar (`js/ortak.js`, 176. satır).
- **İstek iptali ve önbellek:** Hızlı arka arkaya yapılan aramalarda eski API isteği `AbortController` ile iptal edilir (`js/kesfet.js`, 52. satır).
- **Erişilebilirlik:** "İçeriğe geç" bağlantısı, `aria-expanded`, `aria-pressed`, `aria-live` bölgeleri, klavye ile tam kullanım, `prefers-reduced-motion` desteği.
- **Yazdırma stili:** Tarif ve alışveriş listesi temiz şekilde yazdırılır (`css/style.css`, 4619. satır).
- **Adres çubuğuyla filtre paylaşımı:** `tarifler.html?kategori=Çorba` gibi adresler filtreyi açar.
- **Türkçe karakterden bağımsız arama:** "corba" yazınca "Çorba" bulunur (`js/ortak.js`, 197. satır).
- **Karanlık mod:** Sistem tercihine uyar, seçim kaydedilir; sayfa açılırken beyaz parlama olmaz (`js/tema.js`).

## Son eklenen özellikler

Ödev yönergesinde asgari gereksinimlerin bir alt sınır olduğu, fazlasının değerlendirmede artı puan sağladığı yazıyor. Siteyi teslime hazırladıktan sonra aşağıdaki özellikleri ayrıca ekledim. Hepsi bu bölümde bir arada; her biri ayrı commit'lerle depoda.

### 1. Tarife yıldız puanı ve not

- Tarif sayfasındaki **Puanın ve notların** bölümünde tarife 1-5 yıldız verilir. Yıldızlar aslında gizlenmiş radyo düğmeleridir; bu sayede fareyle olduğu kadar klavyedeki ok tuşlarıyla ve ekran okuyucuyla da kullanılır. Fareyle üzerine gelince o yıldıza kadar olanlar sarı görünür (CSS `~` kardeş seçicisiyle önizleme). Puan `mc-puanlar` anahtarıyla localStorage'da saklanır: `js/tarif.js`, 485. satır, CSS `css/style.css`, 1666. satır.
- Puan verilen ya da not alınan tariflerin kartında "★ 4/5" ve "📝 Notun var" yazar: `js/ortak.js`, 360. satır. Tarif listesinde **Puanıma göre** sıralama var: `js/tarifler.js`, 363. satır.

### 2. Zamanlayıcı bitince bildirim

- Adım zamanlayıcısının süresi dolduğunda başka bir sekmedeysen bilgisayarın ya da telefonun bildirimi gelir (**Notification API**). İzin, yalnızca ilk zamanlayıcı başlatılırken bir kez sorulur: `js/tarif.js`, 293. satır.
- Sekme görünmüyorsa bildirim gönderilir ve sekme başlığı "⏰ Süre doldu! – Tarif adı" olur; sekmeye dönünce `visibilitychange` olayıyla eski başlık geri gelir: `js/tarif.js`, 300. satır.
- Android'deki Chrome bu şekilde (sayfanın içinden) bildirim oluşturmaya izin vermiyor; orada mevcut sesli uyarı ve titreşim çalışmaya devam eder.

### 3. Paylaş düğmesi

- Tarif sayfasındaki **🔗 Paylaş** düğmesi telefonda paylaşım menüsünü açar (**Web Share API**), tarif WhatsApp gibi bir uygulamayla gönderilebilir. Paylaşım menüsü olmayan tarayıcılarda tarifin bağlantısı panoya kopyalanır (Clipboard API): `js/tarif.js`, 461. satır.
- Haftalık menüde alışveriş listesi de aynı yolla gönderilebilir; bu düğme yalnızca paylaşım menüsü olan cihazlarda görünür: `js/menu.js`, 372. satır.

### 4. Başarım rozetleri

Ana sayfadaki **Rozetlerin** bölümünde 13 rozet ve her birinin ilerlemesi (ör. "2/3") görünür.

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
| 🧭 Türkiye gezgini | Yemek haritasında 81 ili gez | | |

- Rozet tanımları (her rozetin hedefi ve ilerlemeyi ölçen fonksiyonu): `js/ortak.js`, 460. satır; ilerleme hesabı `js/ortak.js`, 477. satır; ana sayfada çizim `js/anasayfa.js`, 225. satır; yeni rozet bildirimi `js/ortak.js`, 499. satır. Sayfa ilk açıldığında daha önce kazanılmış rozetler sessizce kaydedilir; böylece bildirim yalnızca gerçekten yeni kazanılan rozet için çıkar.

### 5. Otomatik testler ve GitHub Actions

Sitede de testlerde de hiçbir kütüphane yok. Testler JavaScript ile yazıldı, yalnızca geliştirme sırasında kullanılır ve ayrı `test/` klasöründe durur.

- **Birim testleri (`test/birim/`, 64 test):** Node.js'in kendi test çalıştırıcısıyla (`node:test`) yazıldı. Tarayıcı için yazılmış dosyalar Node'un `vm` modülüyle, sahte bir `document` ve `localStorage` ile yüklenir: `test/birim/yardimci.js`, 21. satır. Denenenler: Türkçe karakter sadeleştirme, kesirli miktarlar, süre yazımı, seviye ve rozet hesabı, ölçü çevirisi (`2 cups` → `2 su bardağı (480 ml)`), Türkçe arama kökleri, çeviri metninin parçalara bölünmesi, veri dosyalarının bütünlüğü (130 tarif, benzersiz kimlikler, her görsel dosyası var, sözlük terimleri benzersiz ve Türk alfabesine göre sıralı), güvenlik kuralları ve tarif ekleme formu (kesirli miktar, doğrulama, tarife çevirme, bozuk kayıtların ayıklanması, silinen tarifin izlerinin temizlenmesi): `test/birim/tarif-ekle.test.js`, 48. satır.
- **Güvenlik ve yapı kontrolleri:** Hiçbir JavaScript dosyasında `innerHTML`'e değer atanmadığı, HTML'de `onclick` gibi satır içi olay olmadığı ve her sayfanın scriptleri birlikte yüklendiğinde ad çakışması olmadığı otomatik denetlenir: `test/birim/guvenlik.test.js`, 17. satır. Bu son kontrol, geliştirme sırasında gerçekten yaşanan bir hatadan doğdu: `ortak.js`'e eklenen bir fonksiyon `kesfet.js`'teki aynı adlı bir sabitle çakışınca Dünya Mutfağı sayfası tamamen çalışmamıştı.
- **81 il testleri:** 81 ilin hepsinin verisi var mı, her ilin 3-5 yemeği ve her yemeğin kaynağı var mı, bir yemek iki ilde birden görünüyor mu, her il kendi bölgesinin sınırları içinde mi, "81 il turu" her ilden bir kez geçiyor mu, ziyaret sayacı 0'dan 81'e doğru sayıyor mu: `test/birim/iller.test.js`, 89. satır.
- **GitHub Actions (`.github/workflows/testler.yml`):** Her push'ta birim testleri GitHub'ın sunucusunda, hiçbir paket kurulmadan çalışır; sonuç README'nin başındaki rozette görünür.

Yerelde çalıştırmak için:

```bash
node --test "test/birim/*.test.js"
```

### 6. Erişilebilirlik ve performans ölçümü (Lighthouse)

Bütün sayfalar Google Lighthouse ile canlı sitede ölçüldü (14.12.2026). Ölçümde bulunan sorunlar düzeltildi:

- **Renk kontrastı:** Yeşil rozet yazısının kontrast oranı 4.2'ydi (küçük yazıda en az 4.5 gerekir); vurgu rengi koyulaştırılarak 5.4'e çıkarıldı.
- **Liste yapısı:** Liste içinde gösterilen "yükleniyor / sonuç yok" mesajı `<li role="status">` idi; `<li>`'nin rolü değiştirilemediği için `<li><div role="status">` yapısına geçildi: `js/ortak.js`, 325. satır.
- **Sayfa kayması (CLS):** İçerik JavaScript ile yüklenirken alt bilgi ilk ekranda görünüp sonra aşağı kayıyordu. Tarif sayfasında kayma puanı 0.93'tü (0.1'in altı iyi sayılır). `main` öğesine en az bir ekran yüksekliği verildi ve yüklenen listeler için önceden yer ayrıldı; kayma bütün sayfalarda 0.005'in altına indi: `css/style.css`, 125. satır. Masaüstü performans puanı tarif sayfasında 74'ten 98'e, tarif listesinde 78'den 97'ye çıktı.
- **Ana görselin önceliği:** Tarif sayfasının en büyük öğesi olan fotoğraf diğer isteklerden önce indirilir: `js/tarif.js`, 64. satır.

| Sayfa | Performans (mobil / masaüstü) | Erişilebilirlik | En iyi uygulamalar | SEO |
|---|---|---|---|---|
| Ana sayfa | 92 / 98 | 100 | 100 | 100 |
| Tarifler | 98 / 98 | 100 | 100 | 100 |
| Tarif sayfası | 86 / 98 | 100 | 100 | 100 |
| Haftalık menü | 97 / 98 | 100 | 100 | 100 |
| Dünya Mutfağı | 98 / 99 | 100 | 100 | 100 |
| Mutfak rehberi | 97 / 97 | 100 | 100 | 100 |
| İletişim | 97 / 100 | 100 | 100 | 100 |
| Kendi tarifini ekle | 98 / 99 | 100 | 100 | 100 |
| Yemek haritası (81 il) | 97 / 96 | 100 | 100 | 100 |
| Mutfak yarışması | 97 / 99 | 100 | 100 | 100 |

Mobil performans ölçümü yavaş bir telefon ve ağ taklit edilerek yapılır; puan ölçümden ölçüme birkaç puan oynayabilir. Bütün sayfalar, yeni tasarım (esnaf lokantası) yayına alındıktan sonra 19.12.2026'da canlı sitede yeniden ölçüldü; ana sayfa, 81 illik yemek haritası ve yarışma ise 24.12.2026'da (ana sayfa ve haritada üç ölçümün ortancası).

### 7. Ana sayfada geçişli tarif vitrini

Ana sayfanın girişindeki sabit üç fotoğrafın yerinde artık bir vitrin var: fotoğraflı tarifler arasından her açılışta rastgele seçilen 8 tarif, 5 saniyede bir yumuşakça yer değiştirir.

![Ana sayfadaki geçişli tarif vitrini](img/ekran/masaustu-vitrin.jpg)

- Her slaytta tarifin adı, toplam süresi ve zorluğu (dünya yemeklerinde ülkesi) yazar; slayta tıklanınca tarif sayfası açılır. Tarifler Fisher–Yates karıştırmasıyla seçilir: `js/anasayfa.js`, 49. satır; vitrinin kurulması `js/anasayfa.js`, 83. satır.
- **Geçiş CSS ile yapılır:** Slaytlar üst üste durur, yalnızca görünen slaytın `opacity` değeri 1'dir; görünen fotoğraf aynı anda yavaşça yakınlaşır (`transform: scale`). Altındaki noktalardan etkin olanın içi 5 saniyede dolar (`@keyframes`): `css/style.css`, 800. satır, `css/style.css`, 897. satır.
- **Bütün fotoğraflar birden indirilmez:** Görselin adresi önce `data-src`'de bekler; slayt gösterilmeden hemen önce yüklenir, sıradaki slaytın fotoğrafı da önceden indirilir: `js/anasayfa.js`, 75. satır. İlk slayt HTML'de hazır olduğu için sayfa açılır açılmaz görünür ve sayfa kayması (CLS) olmaz.
- **Erişilebilirlik:** Kendiliğinden hareket eden içeriğin durdurulabilmesi gerektiği için (WCAG 2.2.2) bir ⏸ düğmesi var. Fare ya da klavye odağı vitrinin üstündeyken ve sekme arka plandayken vitrin bekler; ← → tuşlarıyla gezilir; cihazda "hareketi azalt" ayarı açıksa kendiliğinden dönmez. Görünmeyen slaytlar `inert` olduğu için Tab tuşu onlara gitmez. Ekran okuyucu kendiliğinden olan geçişleri okumaz, elle geçişte yeni tarifi duyurur (`aria-live`): `js/anasayfa.js`, 118. satır, `js/anasayfa.js`, 142. satır.

### 8. Pişirme modunda adımları sesli okuma

![Sesli oku düğmeli pişirme modu](img/ekran/masaustu-pisirme-modu.jpg)

- Pişirme modunun üstündeki **🔈 Sesli oku** düğmesi açılınca o anki adım Türkçe okunur; ← → ile geçilen her yeni adım da okunur. Süreli bir adımın zamanlayıcısı bitince "3. adımın süresi doldu." denir. Pencere kapanınca okuma susar. Tarayıcının kendi konuşma motoru kullanılır (**Web Speech API**, `speechSynthesis`), dosya ya da internet gerekmez: `js/tarif.js`, 404. satır.
- Cihazdaki Türkçe ses aranır; ses listesi bazı tarayıcılarda sonradan yüklendiği için `voiceschanged` olayında tekrar bakılır: `js/tarif.js`, 398. satır. Türkçe ses yoksa kullanıcıya söylenir ve cihazın varsayılan sesi kullanılır.
- Chrome uzun metinleri yarıda kesebildiği için adım cümlelere bölünüp sırayla okunur. Bölücü rakamdan sonraki noktayı cümle sonu saymaz; "2. adımın süresi doldu" tek parça okunur.
- Düğme yalnızca destekleyen tarayıcılarda görünür; açık / kapalı tercihi `mc-sesli-okuma` anahtarıyla hatırlanır: `js/tarif.js`, 441. satır. Telefonda başlığa yer kalsın diye düğme yazısı kısa tutuldu; açık olduğu yeşil renk ve `aria-pressed` ile anlaşılır.

### 9. Telefona yüklenebilir site (PWA)

Site artık telefonun ana ekranına uygulama gibi eklenebilir ve bir kez açıldıktan sonra internet yokken de çalışır.

- **Web uygulaması bildirimi (`manifest.webmanifest`):** Uygulamanın adı, simgeleri, rengi, tam ekran açılması (`"display": "standalone"`) ve kısayolları (Tarifler, Haftalık Menü, Tarif ekle) bu dosyada: `manifest.webmanifest`, 10. satır. Simgeler logodaki iki şef çiziminden üretildi (`img/simge/`); Android'in kendi şekline kırptığı "maskable" simgede şeflerin başları ortadaki güvenli alanın içindedir.
- **Service worker (`sw.js`):** İlk ziyarette sayfalar, CSS, JavaScript ve tarif verisi önbelleğe alınır: `sw.js`, 44. satır. Sayfa, CSS, JS ve JSON istekleri **önce ağdan** gelir; internet varken her zaman en güncel dosya görünür, yoksa son kaydedilen kopya açılır: `sw.js`, 74. satır. Fotoğraflar **önce önbellekten** gelir; bir kez bakılan tarifin fotoğrafı tekrar indirilmez: `sw.js`, 95. satır. Başka sitelere giden istekler (TheMealDB, Google Fonts) service worker'a uğramaz. İnternet yokken Dünya Mutfağı "İnternet bağlantın yok gibi görünüyor" der, diğer sayfalar çalışır.
- Önbelleğin bir sürüm adı var (`mutfak-ciragi-v6`); önbelleğe alınan dosya listesi değişince sürüm artırılır ve yeni service worker etkinleşince eskisi silinir: `sw.js`, 23. satır.
- **Kayıt:** Service worker sayfa tamamen yüklendikten sonra kaydedilir, ilk açılışı yavaşlatmaz. Adresi sayfanın değil `ortak.js`'in adresine göre çözülür; böylece alt klasörlerde açılan 404 sayfasında da doğru dosya bulunur: `js/ortak.js`, 573. satır.
- **Yükle düğmesi:** Chrome, Edge ve Android site yüklenebilir olduğunda `beforeinstallprompt` olayını gönderir; olay saklanır ve alt bilgideki **📲 Uygulama olarak yükle** düğmesi görünür. Düğmeye basılınca tarayıcının yükleme penceresi açılır: `js/ortak.js`, 583. satır. iPhone'da Safari'nin Paylaş menüsündeki "Ana Ekrana Ekle" kullanılır.
- **Deneme:** Ana sayfa bir kez açılıp internet kesildikten sonra hiç açılmamış bir tarifin, yemek haritasının ve yarışmanın da açıldığı tarayıcıda denendi.

### 10. Kendi tarifini ekleme

| Tarif ekleme formu | Eklenen tarifin sayfası |
|---|---|
| ![](img/ekran/masaustu-tarif-ekle.jpg) | ![](img/ekran/masaustu-kendi-tarif.jpg) |

- **Dinamik satırlar:** Malzeme ve adım satırları `createElement` ile oluşturulur; satır silme düğmelerinin hepsi için forma tek bir dinleyici eklenir (olay delegasyonu). Silinen satırın yerine odak komşu satıra geçer: `js/tarif-ekle.js`, 446. satır. Adım etiketleri CSS sayacıyla "1. adım", "2. adım" diye numaralanır; bir adım silinince numaralar kendiliğinden kayar: `css/style.css`, 2538. satır.
- **Doğrulama:** Form `novalidate`; kurallar ekrandan bağımsız tek bir fonksiyonda toplandı, bu sayede birim testleriyle de denenir: `js/tarif-ekle.js`, 157. satır. Boş satırlar yok sayılır; en az 2 malzeme ve 2 adım gerekir; miktar "2", "1,5", "1/2" ya da "1 1/2" diye yazılabilir: `js/tarif-ekle.js`, 142. satır. Hatalar alanın, satırın ya da grubun altında yazar; ilk kaydetme denemesinden sonra yazdıkça güncellenir; odak ilk hataya gider.
- **Kaydetme:** Form verisi sitenin tarif biçimine (`data/tarifler.json`'daki gibi) çevrilip `mc-kendi-tarifler` anahtarıyla saklanır: `js/tarif-ekle.js`, 193. satır. `ortak.js`, JSON'daki tarifleri yükledikten sonra kullanıcının tariflerini listeye katar: `js/ortak.js`, 249. satır. Bu yüzden arama, filtreler, tarif sayfası, porsiyon hesabı, zamanlayıcılar, pişirme modu, haftalık menü, alışveriş listesi ve rozetler eklenen tariflerle de hiçbir değişiklik gerektirmeden çalışır. Tarif listesinde **Kendi eklediğim tarifler** filtresi var: `js/tarifler.js`, 319. satır.
- **Fotoğraf:** Seçilen fotoğraf `FileReader` ile okunur, **Canvas API** ile ortadan kare kırpılıp 600×600'e küçültülür ve JPEG verisine çevrilir; birkaç MB'lık bir telefon fotoğrafı böylece localStorage'a sığacak kadar küçülür: `js/tarif-ekle.js`, 376. satır. Fotoğraf eklenmezse kategorinin kapak çizimi kullanılır: `js/ortak.js`, 256. satır.
- **Düzenleme ve silme:** `tarif-ekle.html?duzenle=<kimlik>` formu tarifin bilgileriyle doldurur: `js/tarif-ekle.js`, 349. satır. Silme düğmesi önce "Emin misin?" diye sorar; silinen tarifin favori, menü, not ve puan kayıtları da temizlenir, böylece haftalık menü silinmiş bir tarife işaret etmez: `js/tarif-ekle.js`, 223. satır.
- **Güvenlik:** Kullanıcının yazdığı her şey ekrana `textContent` ile yazılır. localStorage elle değiştirilmiş olsa bile sayfa çökmez: okunan her tarif denetlenir, bozuk kayıtlar atlanır, görsel olarak yalnızca formun ürettiği JPEG verisi kabul edilir: `js/ortak.js`, 263. satır.

### 11. Tasarım: esnaf lokantası

İlk tasarım (krem zemin, kiremit rengi, tırnaklı başlık yazı tipi, her yerde yumuşak gölgeli yuvarlak kartlar) bugün yapay zekâ araçlarının çok sık ürettiği, şablon gibi duran bir görünümdü. Siteye kendine ait bir kimlik vermek için konunun kendi dünyasından üç tasarım yönü hazırlandı ve sitenin gerçek sayfaları üzerinde önizlendi: *çırak defteri* (kareli defter, el yazısı başlıklar), *esnaf lokantası* ve *semt pazarı*. Esnaf lokantası seçildi.

| Ana sayfa | Tarif listesi |
|---|---|
| ![](img/ekran/masaustu-index.jpg) | ![](img/ekran/masaustu-tarifler.jpg) |

- **Renkler:** Fayans grisi zemin, şişe yeşili ana renk, domates kırmızısı fiyat etiketleri, hardal vurgular (yıldızlar, seçili sayfa): `css/style.css`, 35. satır. Koyu tema "gece lokantası": koyu yeşil-siyah zemin, açık yeşil vurgular.
- **Yazı tipleri:** Başlıklarda Oswald (dar, kalın, tabela gibi), metinde Barlow.
- **Şekil dili:** Hap biçimli düğmeler yerine az yuvarlatılmış köşeler; yumuşak gölgeler yok; kartların ve panellerin üstünde yemek tepsisi gibi yeşil bir şerit. Kartlar fareyle üstüne gelince zıplamıyor, yalnızca çerçevesi renkleniyor.
- **Üst şerit:** Şişe yeşili tabela; logo beyaz halkalı yeşil bir rozet; seçili sayfa masaüstünde hardal alt çizgiyle, telefonda açılan yeşil menüde hardal sol şeritle gösteriliyor. Yeşil şeritte odak çerçevesi de hardal, çünkü yeşil üstünde yeşil görünmez: `css/style.css`, 265. satır.
- **Akılda kalan tek öğe:** Ana sayfa başlığı, esnaf lokantalarının vitrinindeki harfli menü panosu gibi: koyu keçe zemin, harflerin takıldığı ince yatay oluklar (`repeating-linear-gradient`), alüminyum çerçeve, beyaz büyük harfler. Büyük harfe çevirme `<html lang="tr">` sayesinde Türkçe kurallarla yapılıyor ("yeni" → "YENİ"): `css/style.css`, 772. satır.
- **Alt bilgi:** Lokanta duvarındaki beyaz fayanslar gibi hafif bir kare desen: `css/style.css`, 4207. satır.
- **Logo ve simgeler: iki şef.** İlk logo, yemek sitelerinde çok sık görülen buharlı bir tencereydi. Onun yerine siteye kimin öğrettiğini anlatan iki şef kondu: bir kadın ve bir erkek, beyaz kep ve ceketle; erkeğin fuları hardal, kadınınki domates kırmızısı, yani sitenin kendi renkleri. Logo, üst şeritte beyaz halkalı yeşil bir rozet: `css/style.css`, 295. satır. Tarayıcı sekmesinde simge 16 piksele kadar küçüldüğü için orada halka yok ve şeflerin başları büyütüldü; telefon simgesinde de şefler bütün kareyi kaplıyor ki 48 pikselde yüzleri seçilsin. Simgeler değiştiği için service worker önbelleği `v4`'e geçti; telefona yüklenmiş site de yeni simgeleri alıyor.

| Telefon simgesi | Sekme simgesi (favicon) | Üst şeritteki rozet |
|---|---|---|
| ![](img/simge/simge-192.png) | <img src="img/favicon.svg" width="96" alt="Sekme simgesi"> | <img src="img/logo.svg" width="96" alt="Logo"> |

- **Okunurluk:** Bütün renk çiftleri WCAG eşiğinin (normal metin için 4.5:1) üstünde; en düşük oran açık temadaki vejetaryen rozeti (4.6:1). Lighthouse erişilebilirlik puanı yeni tasarımda da bütün sayfalarda 100. Rehber sayfasında, uzun sık sorulanlar listesi yanındaki paneli boşuna uzatıyordu; paneller artık içerikleri kadar uzun.
- Tasarım yedi ayrı commit'le uygulandı (renkler ve yazı tipleri, şekil dili, üst şerit, menü panosu, rozetler ve alt bilgi, rötuşlar, simgeler); iki şefli logo, sekme simgesi ve uygulama simgeleri sonradan üç ayrı commit'le geldi.

### 12. Zorluk seviyeleri

İlk sürümde tarifler yalnızca "çok kolay" ve "kolay" diye ikiye ayrılmıştı. Bu gerçekçi değildi: tavada yumurta ile karnıyarık aynı sınıfta olamaz. Zorluk dört seviyeye çıkarıldı ve 130 tarif, adımlarına bakılarak yeniden değerlendirildi; 71 tarifin seviyesi değişti.

| Seviye | Ölçüt | Örnekler | Tarif |
|---|---|---|---|
| Çok kolay | Doğrayıp karıştırmak ya da tek adımda pişirmek yeter | Cacık, sahanda yumurta, kumpir, fırında tavuk baget | 44 |
| Kolay | Kavurma, haşlama, fırınlama gibi temel teknikler; küçük bir hata yemeği bozmaz. Çiğ et, tavuk ve balığın piştiğini anlamak da bu seviyede | Mercimek çorbası, menemen, kek, kuru fasulye | 61 |
| Orta | Deneyim isteyen ve kolay bozulan bir teknik var: pirinç pilavı, yoğurtlu terbiye, mayalı hamur, yağda kızartma, poşe yumurta, sarma ve dolma | Pirinç pilavı, yayla çorbası, pişi, mıhlama, patlıcan musakka, karbonara | 22 |
| Zor | Birkaç ayrı hazırlık bir araya gelir ve el becerisi ister | Karnıyarık, hünkar beğendi, yaprak sarması | 3 |

- Bir tarifin seviyesine malzeme sayısı ya da süre değil, **yanlış gitme ihtimali** karar verdi. Fırın türlüsü uzun sürer ama çok kolaydır; çılbır 10 dakikada biter ama poşe yumurta ilk denemede kolay tutmadığı için ortadır. Patlıcan yemeklerinde patlıcanı yağda kızartmak (musakka, şakşuka, karnıyarık) seviyeyi yükseltir; közlenmiş patlıcan salatası bu yüzden kolay kaldı.
- Seviye adları tek yerde: `js/ortak.js`, 54. satır. Tarif listesinde dört seviyeyle filtrelenir ve adres çubuğuna yazılır (`tarifler.html?zorluk=4`): `js/tarifler.js`, 59. satır; "Zorluğa göre" sıralama zordan kolaya gider.
- Kendi tarifini eklerken de dört seviye seçilebilir; tarayıcıda bozulmuş bir kayıttaki bilinmeyen değer "çok kolay" sayılır: `js/ortak.js`, 280. satır.
- Rehberde "Zorluk seviyeleri neye göre belirlendi?" sorusu ölçütleri anlatır. Birim testi dört seviyenin de kullanıldığını ve örnek tariflerin doğru seviyede olduğunu kontrol eder: `test/birim/veri.test.js`, 62. satır.

### 13. Türkiye yemek haritası (81 il, 3D)

| Bütün Türkiye | Bölge: Karadeniz |
|---|---|
| ![Gezilen illeri renklenmiş, 81 illik 3D Türkiye haritası](img/ekran/masaustu-harita.jpg) | ![Karadeniz'e yaklaşmış harita ve paneldeki horon sahnesi](img/ekran/masaustu-harita-bolge.jpg) |

| İl: Çorum | 81 il turu |
|---|---|
| ![Çorum seçiliyken haritada kalkan il ve panelde yalnızca Çorum'un yemekleri](img/ekran/masaustu-harita-il.jpg) | ![Tur sırasında Edirne'de duran motor ve ilin yemekleri](img/ekran/masaustu-harita-tur.jpg) |

- **3D nasıl oluyor?** Three.js gibi bir kütüphane yok. Sahneye `perspective` verildi, harita `rotateX` ve `rotateZ` ile masa gibi yatırılıyor: `css/style.css`, 2742. satır. Açılar ve yakınlık CSS değişkenlerinde (`--egim`, `--donus`, `--olcek`); JavaScript yalnızca bu değişkenleri yazar, dönüşümü CSS yapar: `js/harita.js`, 213. satır.
- **Bölgeler ve iller:** Bölge sınırları `data/harita.json`'da, il sınırları ve yemekler `data/iller.json`'da durur; ikisi de sayfada `createElementNS` ile SVG olarak çizilir: `js/harita-sahneleri.js`, 18. satır. Kalınlık hissi, bölge şeklinin 12 kopyasının birer birim aşağı kaydırılmasından gelir: `js/harita.js`, 137. satır. İller tek katmandır; 81 ilin hepsine 12 katman çizmek telefonu yorardı.
- **Yaklaşma:** Seçilen bölgenin çevreleyen kutusundan, ekrana sığacağı büyüklük hesaplanır: `js/harita.js`, 80. satır. `scale` ile büyütülen parçayı tarayıcı bulanık çizdiği için yaklaşma bitince aynı büyüklük gerçek genişlikle verilir, yazılar ve çizgiler netleşir: `js/harita.js`, 257. satır.
- **Yalnızca o ilin yemekleri:** Panel, seçilen ilin kaydındaki listeyi çizer: `js/harita.js`, 469. satır. Bir yemeğin iki ilde birden görünmediğini ve 81 ilin hepsinde 3-5 yemek olduğunu birim testleri denetler: `test/birim/iller.test.js`, 58. satır.
- **Canlanan yöreler:** Marmara'da hora, Ege'de zeybek, Akdeniz'de Çukurova halayı, İç Anadolu'da kaşık oyunu, Karadeniz'de horon, Doğu Anadolu'da bar, Güneydoğu Anadolu'da halay sahnesi var: `js/harita-sahneleri.js`, 292. satır. Çizimler bu site için SVG ile yapıldı, hareketleri CSS `@keyframes` verir. İl panelinde oyun yalnızca kaynağı bulunan 32 ilde yazar; ör. Çorum'da horon gösterilmez.
- **Gezi defteri:** Açılan ilin plaka kodu `mc-il-ziyaretleri` anahtarıyla saklanır: `js/iller-ziyaret.js`, 11. satır; toplam ve bölge ilerlemesi `js/iller-ziyaret.js`, 23. satır. Bozulmuş bir kayıt sayfayı bozmaz, geçersiz kodlar atlanır.
- **Rota ve tur:** Sıra plaka koduna göre değil, haritada en yakın komşuya gidecek biçimde hesaplanır ve bölgeleri bölmez: `js/iller-ziyaret.js`, 41. satır. Tur `async/await` ile ilerler (`js/harita.js`, 809. satır); motor iki il arasında `requestAnimationFrame` ile bir Bézier eğrisi üzerinde gider: `js/harita.js`, 60. satır.
- **Sürükleme:** Fare, parmak ve kalem tek yerden, Pointer Events ile dinlenir: `js/harita.js`, 739. satır. 6 pikselden kısa hareket tıklama sayılır. Telefonda dikey hareket sayfayı kaydırmaya devam eder (`touch-action: pan-y`).
- **Erişilebilirlik:** Harita görsel bir kısayoldur; aynı seçim il aramasıyla (`js/harita.js`, 579. satır), bölge ve il düğmeleriyle klavyeden de yapılır. İl açılınca odak ilin adına geçer, `Esc` bir adım geri gider, seçilen il ekran okuyucuya duyurulur. Cihazda "hareketi azalt" açıksa sahneler ve motor hareketsiz kalır.
- **Tarayıcı farkı:** Firefox, 3D sahnede kendi dönüşümü olmayan parçayı en altta çiziyor; bu yüzden seçili olmayan bölgeler koyu tabanın altında kalıyordu. Her bölgeye çok küçük bir `translateZ` verilerek düzeltildi: `css/style.css`, 2798. satır.
- **Yemekler nereden?** Her yemeğin altında kaynağının bağlantısı var. Bilgiler Türk Patent ve Marka Kurumu'nun coğrafi işaret sicilinden, tescilli ürünleri il il listeleyen DergiPark makalelerinden, valilik, belediye ve il kültür müdürlüğü sayfalarından, Kültür Portalı'ndan ve kalkınma ajanslarının kataloglarından alındı. Yemeklerin çoğu bugün her yerde pişer; harita en çok hangi ille anıldıklarını gösterir. Sitede tarifi olan 11 yemek kendi tarifine bağlanır, diğerlerinde "Tarifi yakında" yazar.

### 14. Mutfak yarışması

| Soru | Kart dönünce |
|---|---|
| ![](img/ekran/masaustu-yarisma.jpg) | ![](img/ekran/masaustu-yarisma-cevap.jpg) |

- **Sorular elle yazılmadı, veriden üretilir:** Terim soruları `data/sozluk.json`'dan (`js/yarisma.js`, 46. satır), fotoğraf soruları tariflerden (`js/yarisma.js`, 55. satır), yöre soruları `data/harita.json`'dan (`js/yarisma.js`, 64. satır). Karışık yarışmada 5 terim, 3 fotoğraf ve 2 yöre sorusu gelir.
- **Adil sorular:** Açıklamasında kendi adı geçen terim sorulmaz (`js/yarisma.js`, 34. satır). Fotoğraf sorularında yalnızca yemeğin kendisini gösteren 28 fotoğraf kullanılır; temsili fotoğraflar listede yoktur.
- **Karıştırma:** Sorular ve şıklar Fisher-Yates yöntemiyle karıştırılır: `js/yarisma.js`, 24. satır.
- **Dönen kart:** Kartın iki yüzü aynı yerde durur, arka yüz baştan 180° çevrilidir; `backface-visibility: hidden` arkası dönük yüzü gizler. JavaScript yalnızca `dondu` sınıfını ekler: `js/yarisma.js`, 221. satır, dönüşü CSS yapar: `css/style.css`, 3935. satır.
- **Erişilebilirlik:** Görünmeyen yüz `inert` olur; ne klavyeyle gezilir ne ekran okuyucu okur. Kart dönünce odak "Sıradaki soru" düğmesine geçer.
- En iyi sonuç `mc-yarisma-rekoru` anahtarıyla localStorage'da saklanır.

## Kullanılan API ve veri kaynakları

| Kaynak | Kullanım |
|---|---|
| `data/tarifler.json` | 130 tarifin tamamı (malzemeler, adımlar, süreler, püf noktaları, mutfak bilgisi). Proje içindeki yerel veri dosyasıdır. |
| `data/ceviri.json` | Dünya Mutfağı'nın Türkçe sözlüğü: kategori, mutfak, malzeme ve yemek adları, Türk mutfağındaki 30 tarifin Türkçe yapılışı |
| `data/sozluk.json` | Mutfak sözlüğündeki 63 terim |
| `data/iller.json` | Yemek haritası: 81 ilin sınırları, 326 yöresel yemek (açıklaması ve kaynak adresiyle) ve kaynağı bulunan illerin halk oyunu. Sınırlar [Natural Earth](https://www.naturalearthdata.com/)'ün kamu malı verisinden sadeleştirildi. |
| `data/harita.json` | Yemek haritası ve yarışma: yedi bölgenin sınırları, tanıtımı ve sitede tarifi olan 22 yöresel yemek. Sınırlar [Natural Earth](https://www.naturalearthdata.com/)'ün kamu malı il sınırlarından birleştirilip sadeleştirildi. |
| `data/yarisma.json` | Yarışmanın fotoğraf sorularında kullanılan 28 tarif |
| [TheMealDB API](https://www.themealdb.com/api.php) | Dünya Mutfağı sayfasında canlı arama (`search.php`), filtre (`filter.php`), detay (`lookup.php`), rastgele (`random.php`), listeler (`list.php`). Anahtar gerektirmez; eğitim amaçlı test anahtarı `1` kullanılır. |
| TheMealDB görselleri | 95 tarifin fotoğrafı TheMealDB'den alınıp `img/tarifler/` klasörüne WebP olarak küçültülmüştür. Fotoğraflar temsilidir; fotoğraf başka bir ülkenin benzer yemeğine aitse (ör. menemen için shakshuka, karnıyarık için imam bayıldı) bu durum tarif sayfasında fotoğrafın altında belirtilmiştir (37 tarif). Fotoğrafı bulunamayan 35 tarifte kapak çizimi kullanılır. |
| [Chrome Translator API](https://developer.chrome.com/docs/ai/translator-api) | Dünya Mutfağı'nda hazır çevirisi olmayan tariflerin yapılışını tarayıcının kendi modeliyle cihazda çevirir (masaüstü Chrome 138+). |
| [MyMemory API](https://mymemory.translated.net/doc/spec.php) | Chrome çevirmeni yoksa kullanılan ücretsiz, anahtarsız çeviri servisi (`/get?q=...&langpair=en\|tr`). İstek başına 500 bayt sınırı ve günlük ücretsiz kullanım sınırı vardır. |
| Google Fonts | Oswald (başlıklar) ve Barlow (metin) yazı tipleri |
| Tarayıcının kendi API'leri | Web Speech API (sesli okuma), Service Worker ve Cache API (internetsiz çalışma), Canvas ve FileReader API (fotoğraf küçültme), Notification, Web Share, Clipboard, Screen Wake Lock ve Web Audio API. Hepsi tarayıcıda yerleşik; kütüphane ya da anahtar gerekmez. |

## Klasör yapısı

> **Not:** Projedeki bütün kod HTML, CSS ve JavaScript ile yazıldı. Diğer dosyalar kod değildir: `.json` ve `.webmanifest` veri, `.svg`, `.webp`, `.jpg` ve `.png` görsel, `.yml` ise GitHub'daki testlerin ayarıdır.

```
yemekyapmayiogreniyorum/
├── index.html, tarifler.html, tarif.html, menu.html,
│   harita.html, kesfet.html, rehber.html, yarisma.html,
│   iletisim.html, tarif-ekle.html, 404.html
├── sw.js                  # service worker: internetsiz çalışma (kök klasörde olmalı)
├── manifest.webmanifest   # telefona yüklenebilir uygulama bilgileri
├── .nojekyll              # GitHub Pages: dosyalar Jekyll'den geçmeden yayınlanır
├── css/
│   └── style.css          # tek stil dosyası
├── js/
│   ├── tema.js            # karanlık temayı sayfa çizilmeden uygular
│   ├── ortak.js           # bütün sayfaların ortak fonksiyonları
│   ├── anasayfa.js, tarifler.js, tarif.js, menu.js,
│   ├── kesfet.js, rehber.js, iletisim.js, tarif-ekle.js, yarisma.js
│   └── harita.js, iller-ziyaret.js, harita-sahneleri.js   # yemek haritası
├── test/
│   └── birim/             # JavaScript birim testleri (node:test)
├── .github/workflows/
│   └── testler.yml        # GitHub Actions: her push'ta testler
├── data/
│   ├── tarifler.json      # 130 tarif (100 Türk, 30 dünya)
│   ├── ceviri.json        # Dünya Mutfağı Türkçe sözlüğü
│   ├── sozluk.json        # mutfak sözlüğü
│   ├── iller.json         # yemek haritası: 81 ilin sınırları, yemekleri ve kaynakları
│   ├── harita.json        # yemek haritası: bölge sınırları ve yöresel tarifler
│   └── yarisma.json       # yarışmanın fotoğraf soruları
└── img/
    ├── logo.svg, favicon.svg, yer-tutucu.svg, harita.svg
    ├── tarifler/          # 95 fotoğraf (küçük ve büyük WebP), 35 SVG kapak ve eklenen tarifler için 7 kategori kapağı
    ├── simge/             # uygulama simgeleri (192, 512, maskable, iPhone)
    └── ekran/             # README ekran görüntüleri
```

## Yayına alma

Site **GitHub Pages**'te yayında: https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/

### Nasıl yayına aldım

1. Depo ayarlarında **Settings → Pages → Build and deployment** bölümünde kaynak olarak **Deploy from a branch**, dal olarak `main`, klasör olarak `/ (root)` seçildi. Sitenin derleme adımı yok; depodaki dosyalar olduğu gibi yayınlanır.
2. `main` dalına yapılan her push'ta GitHub kendi **pages build and deployment** iş akışını çalıştırıp siteyi yeniden yayınlar. Aynı push'ta projenin **Testler** iş akışı da çalışır; ikisi depodaki *Actions* sekmesinde yan yana görünür.
3. Kök klasörde boş bir `.nojekyll` dosyası var. GitHub Pages, daldan yayınlanan siteleri normalde Jekyll adlı site üreticisinden geçirir. Bu site düz HTML, CSS ve JavaScript olduğu için o adıma gerek yok; `.nojekyll` dosyaların olduğu gibi yayınlanmasını sağlar.
4. Var olmayan bir adres açılınca GitHub Pages kök klasördeki `404.html` dosyasını **404** durum koduyla gönderir; yanlış yazılmış bir bağlantıda da sitenin kendi "Sayfa bulunamadı" sayfası ve menüsü görünür. Bu sayfa her derinlikteki adreste gönderildiği için içindeki adresler göreli değil, kök klasörden başlar: `404.html`, 22. satır. İlk sürümde göreli adres (`css/style.css`) vardı; `…/tarifler/corba` gibi iki seviyeli bir adreste tarayıcı stil dosyasını `…/tarifler/css/style.css`'te arıyor ve sayfa tasarımsız açılıyordu. Bu hata canlı sitede yapılan kontrolde fark edilip düzeltildi.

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
| Kendi tarifini ekle | ![](img/ekran/masaustu-tarif-ekle.jpg) | ![](img/ekran/mobil-tarif-ekle.jpg) |
| Yemek Haritası | ![](img/ekran/masaustu-harita.jpg) | ![](img/ekran/mobil-harita.jpg) |
| Yemek Haritası: bir ilin yemekleri | ![](img/ekran/masaustu-harita-il.jpg) | ![](img/ekran/mobil-harita-il.jpg) |
| Mutfak Yarışması | ![](img/ekran/masaustu-yarisma.jpg) | ![](img/ekran/mobil-yarisma.jpg) |

| Pişirme modu | Form hataları | Karanlık mod |
|---|---|---|
| ![](img/ekran/masaustu-pisirme-modu.jpg) | ![](img/ekran/masaustu-form-hatalari.jpg) | ![](img/ekran/masaustu-karanlik-mod.jpg) |

| Dünya Mutfağı: iki dilli tarif | API hata durumu | Mobil menü açık |
|---|---|---|
| ![](img/ekran/masaustu-kesfet-detay.jpg) | ![](img/ekran/masaustu-api-hata.jpg) | ![](img/ekran/mobil-menu-acik.jpg) |

## Test

- Testler her push'ta GitHub Actions'ta kendiliğinden çalışır (ayrıntılar: [Son eklenen özellikler](#5-otomatik-testler-ve-github-actions)). Rozet en üstte.
- W3C Nu HTML doğrulayıcısında 11 sayfanın hiçbirinde hata yok.
- Bütün sayfalar Chrome'un yanında Firefox'ta ve Safari'nin motoru WebKit'te de açıldı; harita, yarışma, form, pişirme modu ve menü üçünde de JavaScript hatası vermeden çalışıyor. Denenen WebKit sürümü (Linux) 3D çizemediği için 3D görünüm gerçek bir iPhone'da ayrıca denenmedi.
- Bütün sayfalar masaüstü (1366 px) ve telefon (390 px) genişliğinde konsol hatası olmadan açılıyor; 320 ve 360 piksellik dar telefonlarda da hiçbir sayfa yatay taşmıyor.
- Arama, filtreler, "Elimde ne var?", porsiyon hesabı, zamanlayıcı, pişirme modu, favoriler, menü planlayıcı, sürükle-bırak, alışveriş listesi, form doğrulama, taslak kaydı, API araması, Türkçe arama, Türkçe / English sekmesi, mutfak filtresi, yıldız puanı, rozetler, ana sayfa vitrini, sesli okuma, kendi tarifini ekleme, düzenleme ve silme, internetsiz açılma, mutfak sözlüğü ve sık sorulanlar, karanlık mod ve mobil menü tarayıcıda otomatik denemelerle tek tek denendi. Bu tarayıcı denemeleri geliştirme sırasında yapıldı, araçları projenin parçası değildir; projede duran testler 64 JavaScript birim testidir.
- 130 tarif sayfasının her biri tek tek açılıp başlığın, görselin ve adımların geldiği kontrol edildi.
- Yemek haritasında 81 ilin 81'i hem haritaya dokunarak hem "sonraki il" düğmesiyle Chrome, Firefox ve WebKit'te açıldı; her birinde yalnızca kendi yemekleri çıktı. Sayaç 0/81'den 81/81'e saydı, sayfa yenilenince korundu, sıfırlanınca 0/81'e döndü.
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
- Son olarak eklenecek üç özelliği bir öneri listesinden seçtim: kendi tarifini ekleme, adımları sesli okuma ve telefona yüklenebilir site.
- Mutfak sözlüğünün ve sık sorulanlar bölümünün genişletilmesini istedim.
- İlk tasarımın yapay zekâ yapmış gibi durduğunu fark edip değiştirilmesini istedim; önizlenen üç tasarım yönü arasından "esnaf lokantası"nı seçtim ve uygulanmadan önce son halini onayladım.
- Logonun tencere yerine, sitenin renklerinde bir kadın ve bir erkek şef olmasını ben önerdim; tencereyle yan yana gerçek boyutlarda karşılaştırıp onayladım.
- Bütün tariflerin "çok kolay" ya da "kolay" sayılmasının gerçekçi olmadığını fark ettim (patlıcan yemekleri, mıhlama) ve zorluğun çok kolay, kolay, orta, zor olarak dört seviyede, gerçek pişirme deneyimine göre yeniden değerlendirilmesini istedim.
- Sitenin kapsamını genişletmeyi istedim; öneri listesinden Türkiye yemek haritasını ve mutfak yarışmasını seçtim, haritanın animasyonlu olmasını ben önerdim. İkisini de yayına alınmadan önce önizleyip onayladım.
- Haritanın 81 ile çıkarılmasını ben istedim ve nasıl çalışacağını ben belirledim: bölgenin yörenin halk oyunuyla canlanması, ile dokununca yalnızca o ilin yemeklerinin çıkması, gezilen ilin renklenmesi, sayaç ve 81/81 kutlaması, il il gezme, haritanın altında bütün illerin yemekleri, her yemeğe kaynak gösterilmesi.
- Projenin yalnızca HTML, CSS ve JavaScript dosyalarından oluşmasını istedim.

**Yapay zekânın yaptıkları**

- HTML, CSS ve JavaScript kodunun yazılması.
- 130 tarifin metinleri: malzemeler, adımlar, püf noktaları, sık yapılan hatalar.
- Tarif fotoğraflarının TheMealDB'den seçilmesi ve web için küçültülmesi; fotoğrafı olmayan tarifler için kapak çizimleri.
- Dünya Mutfağı sözlüğü: 790 yemek adının, 450 malzemenin ve Türk mutfağındaki 30 tarifin yapılışının Türkçeye çevrilmesi.
- Son eklenen özelliklerin kodu, birim testleri, tarayıcı denemeleri, GitHub Actions iş akışı ve Lighthouse ölçümüyle bulunan erişilebilirlik ve performans düzeltmeleri.
- Canlı sitenin sunucu yanıtlarının incelenmesi, 404 sayfasındaki adres hatasının bulunup düzeltilmesi ve "Yayına alma" bölümü.
- Kendi tarifini ekleme, sesli okuma ve PWA özelliklerinin kodu, uygulama simgeleri, bu özelliklerin testleri ve dar telefonlardaki taşmanın düzeltilmesi.
- Mutfak sözlüğüne eklenen 38 terimin ve sık sorulanlara eklenen 14 soru ile cevabın yazılması.
- Üç tasarım önizlemesinin hazırlanması, seçilen esnaf lokantası tasarımının CSS'e uygulanması, kontrast ölçümleri ve yeni uygulama simgeleri.
- İki şef çiziminin SVG olarak hazırlanması, küçük boyutlar (sekme ve telefon simgesi) için sadeleştirilmesi ve simgelerin üretilmesi.
- Zorluk ölçütlerinin yazılması, 130 tarifin adımlarına bakılarak seviyelerinin önerilmesi, bunun koda, teste ve rehbere işlenmesi.
- 3D yemek haritası ve mutfak yarışmasının tasarımı, kodu ve testleri; bölge sınırlarının hazırlanması; yöresel yemek bilgilerinin internetteki kaynaklardan araştırılması.
- 81 illik haritanın kodu, SVG halk oyunu çizimleri ve testleri; 326 yemeğin kaynaklardan bulunması ve kısa açıklamalarının yazılması. Açıklamaların bir kısmı kaynaktan, bir kısmı yapay zekânın genel bilgisinden yazıldı.
- Sitenin üç tarayıcıda ve farklı ekran genişliklerinde otomatik olarak denenmesi.
- Ekran görüntüleri, bu README ve commit'lerin depoya yüklenmesi.

## Kaynaklar

- [MDN Web Docs](https://developer.mozilla.org/tr/) – HTML, CSS ve JavaScript başvuru kaynağı
- [TheMealDB API](https://www.themealdb.com/api.php) – Dünya Mutfağı sayfasındaki canlı veri ve tarif fotoğrafları
- [Chrome Translator API](https://developer.chrome.com/docs/ai/translator-api) ve [MDN: Translator and Language Detector APIs](https://developer.mozilla.org/en-US/docs/Web/API/Translator_and_Language_Detector_APIs) – tarayıcıda çeviri
- [MyMemory API](https://mymemory.translated.net/doc/spec.php) – ücretsiz çeviri servisi
- [Google Fonts](https://fonts.google.com) – Oswald ve Barlow yazı tipleri
- [MDN: Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API) ve [MDN: Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API) – bildirim ve paylaşma
- [Node.js test çalıştırıcısı (node:test)](https://nodejs.org/api/test.html) ve [GitHub Actions](https://docs.github.com/actions) – otomatik testler
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) – erişilebilirlik ve performans ölçümü
- [GitHub Pages belgeleri](https://docs.github.com/en/pages): [yayın kaynağı](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [özel alan adı](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) ve [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) – yayına alma
- [MDN: Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) – adımları sesli okuma
- [MDN: Progressive web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps), [MDN: Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) ve [MDN: Web app manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest) – telefona yüklenebilir site
- [MDN: Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) ve [MDN: FileReader](https://developer.mozilla.org/en-US/docs/Web/API/FileReader) – fotoğrafı küçültme
- [MDN: HTTP önbelleği](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) ve [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) – sunucu yanıtlarının yorumlanması
- [Natural Earth](https://www.naturalearthdata.com/) – haritadaki il sınırları (kamu malı)
- [Türk Patent ve Marka Kurumu, Coğrafi İşaretler](https://ci.turkpatent.gov.tr/), [Kültür Portalı](https://www.kulturportali.gov.tr/), [Kalkınma Kütüphanesi](https://www.kalkinmakutuphanesi.gov.tr/) ve [DergiPark](https://dergipark.org.tr/) – yöresel yemekler; her yemeğin tam kaynak adresi haritada altında ve `data/iller.json` dosyasındadır
- [MDN: CSS transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transforms) ve [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) – 3D harita, dönen kart ve sürükleme
