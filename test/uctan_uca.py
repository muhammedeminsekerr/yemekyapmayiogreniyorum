# Uçtan uca testler: siteyi gerçek bir tarayıcıda (Playwright + Chromium) açıp kullanıcı gibi dener.
# Kullanım:  python -m http.server 8765 &   sonra   python test/uctan_uca.py
# Canlı siteyi denemek için:  SITE_ADRESI=https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/ python test/uctan_uca.py
import os
import sys
import asyncio
from playwright.async_api import async_playwright

T = os.environ.get('SITE_ADRESI', 'http://127.0.0.1:8765/')
DEPO_KOKU = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # deponun kök klasörü
VEKIL = os.environ.get('HTTPS_PROXY')  # varsa internet erişimi bu vekil sunucu üzerinden
# Sesli okuma testi için sahte konuşma motoru: okunması istenen her cümle ve dili kaydedilir
SAHTE_KONUSMA = """
window.__okunanlar = []; window.__iptal = 0;
Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
  cancel() { window.__iptal++; },
  speak(soz) { window.__okunanlar.push({ metin: soz.text, dil: soz.lang }); },
  getVoices() { return [{ lang: 'tr-TR', name: 'Sahte Türkçe ses' }]; },
  addEventListener() {}
} });
window.SpeechSynthesisUtterance = function (metin) { this.text = metin; };
"""
sonuclar = []
def kontrol(ad, kosul, ek=''):
    sonuclar.append((ad, bool(kosul), ek)); print(('✓' if kosul else '✗'), ad, ek)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(proxy={'server': VEKIL, 'bypass': '127.0.0.1,localhost'} if VEKIL else None)
        # Service worker bu oturumda kapalı: Playwright, service worker'ın yönettiği istekleri yolda yakalayamaz
        # (aşağıdaki API ve veri dosyası hata testleri istekleri yolda keser). PWA en sonda ayrı oturumda denenir.
        ctx = await b.new_context(viewport={'width': 1366, 'height': 900}, service_workers='block')
        hatalar = []
        async def yeni_sayfa():
            s = await ctx.new_page()
            s.on('console', lambda m: hatalar.append(f'{m.type}: {m.text}') if m.type == 'error' else None)
            s.on('pageerror', lambda e: hatalar.append(f'PAGEERROR {e}'))
            return s
        s = await yeni_sayfa()

        # ---- Tarifler sayfası ----
        await s.goto(T + 'tarifler.html', wait_until='networkidle')
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        kontrol('130 kart çizildi', n == 130, str(n))
        await s.fill('#arama', 'corba')  # Türkçe karakter olmadan
        await s.wait_for_timeout(400)
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        kontrol('"corba" araması çorbaları buluyor', n >= 5, f'{n} sonuç')
        kontrol('adres çubuğu güncellendi', 'q=corba' in s.url, s.url)
        await s.fill('#arama', '')
        await s.click('#kategori-cipleri [data-kategori="Tatlı"]')
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        kontrol('Tatlı kategorisi 18 tarif', n == 18, str(n))
        await s.click('button[type=reset]')
        await s.select_option('#zorluk', '4')
        await s.wait_for_timeout(200)
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        zor = await s.locator('#tarif-listesi .tarif-karti').first.text_content()
        kontrol('Zor filtresi 3 tarif, kartta "Zor" yazıyor', n == 3 and 'Zor' in zor and 'zorluk=4' in s.url, f'{n} {s.url}')
        await s.click('button[type=reset]')
        await s.wait_for_timeout(100)
        kontrol('Filtreleri temizle → 130', await s.locator('#tarif-listesi .tarif-karti').count() == 130)
        # Mutfak filtresi: Türk 100, dünya 30, adres çubuğuna yazılır
        await s.click('#mutfak-cipleri [data-mutfak="dunya"]')
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        kontrol('Dünya mutfağı filtresi (30)', n == 30 and 'mutfak=dunya' in s.url, f'{n} {s.url}')
        await s.click('#mutfak-cipleri [data-mutfak="turk"]')
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        kontrol('Türk mutfağı filtresi (100)', n == 100, str(n))
        await s.click('#mutfak-cipleri [data-mutfak="hepsi"]')
        await s.click('#elimdekiler summary')
        await s.click('#malzeme-cipleri [data-malzeme="yumurta"]')
        await s.click('#malzeme-cipleri [data-malzeme="domates"]')
        ilk = await s.locator('#tarif-listesi .tarif-karti h3').first.text_content()
        es = await s.locator('.tarif-karti__eslesme').first.text_content()
        kontrol('Elimdekiler: yumurta+domates', ilk is not None, f'ilk: {ilk} / {es}')
        await s.click('button[type=reset]')
        await s.fill('#arama', 'zzzzqqq')
        await s.wait_for_timeout(400)
        kontrol('boş sonuç durumu', await s.locator('#tarif-listesi .durum--bos').count() == 1)
        await s.fill('#arama', '')
        await s.wait_for_timeout(400)
        # favori
        await s.locator('#tarif-listesi [data-favori]').first.click()
        await s.check('#sadece-favori')
        kontrol('favori filtresi', await s.locator('#tarif-listesi .tarif-karti').count() == 1)
        await s.uncheck('#sadece-favori')
        # adresten filtre
        await s.goto(T + 'tarifler.html?kategori=%C3%87orba', wait_until='networkidle')
        n = await s.locator('#tarif-listesi .tarif-karti').count()
        kontrol('adresten kategori okundu (14 çorba)', n == 14, str(n))

        # ---- Tarif sayfası ----
        await s.goto(T + 'tarif.html?id=mercimek-corbasi', wait_until='networkidle')
        kontrol('başlık', 'Mercimek Çorbası Nasıl Yapılır?' in await s.title(), await s.title())
        ilk_malzeme = await s.locator('#malzeme-listesi li').first.text_content()
        await s.click('#porsiyon-artir'); await s.click('#porsiyon-artir')
        yeni_malzeme = await s.locator('#malzeme-listesi li').first.text_content()
        kontrol('porsiyon 4→6 ölçekleme', '1½ su bardağı' in yeni_malzeme, f'{ilk_malzeme.strip()} → {yeni_malzeme.strip()}')
        await s.locator('#malzeme-listesi input').nth(1).check()
        await s.reload(wait_until='networkidle')
        kontrol('malzeme tiki kalıcı', await s.locator('#malzeme-listesi input').nth(1).is_checked())
        # zamanlayıcı
        await s.locator('[data-islem="baslat"]').first.click()
        await s.wait_for_timeout(2300)
        ekran = await s.locator('.zamanlayici__ekran').first.text_content()
        kontrol('zamanlayıcı geri sayıyor', ekran in ('03:58', '03:57', '03:59'), ekran)
        await s.locator('[data-islem="baslat"]').first.click()  # duraklat
        etiket = await s.locator('[data-islem="baslat"]').first.text_content()
        kontrol('duraklat → devam et', 'Devam' in etiket, etiket)
        # pişirme modu
        await s.click('#pisirme-modu-ac')
        kontrol('pişirme modu açıldı', await s.locator('#pisirme-modu').evaluate('d => d.open'))
        await s.keyboard.press('ArrowRight'); await s.keyboard.press('ArrowRight')
        kontrol('ok tuşu ile ilerleme', (await s.text_content('#pm-numara')).startswith('Adım 3'), await s.text_content('#pm-numara'))
        pm_zaman = await s.locator('#pm-zamanlayici .zamanlayici__ekran').count()
        await s.keyboard.press('ArrowRight')
        pm_ekran = await s.locator('#pm-zamanlayici .zamanlayici__ekran').text_content()
        kontrol('pişirme modunda zamanlayıcı (adım 4 = 2 dk)', pm_ekran == '02:00', pm_ekran)
        await s.keyboard.press('Escape')
        kontrol('Esc kapatır', not await s.locator('#pisirme-modu').evaluate('d => d.open'))
        # sesli okuma (sahte konuşma motoruyla)
        sp = await yeni_sayfa()
        await sp.add_init_script(SAHTE_KONUSMA)
        await sp.goto(T + 'tarif.html?id=menemen', wait_until='networkidle')
        await sp.click('#pisirme-modu-ac')
        await sp.click('#pm-sesli')
        okunan = await sp.evaluate('window.__okunanlar')
        kontrol('sesli okuma: 1. adım Türkçe okunuyor', okunan and okunan[0]['metin'].startswith('Adım 1. Biberleri') and all(o['dil'] == 'tr-TR' for o in okunan), str([o['metin'] for o in okunan])[:90])
        await sp.keyboard.press('ArrowRight')
        okunan = await sp.evaluate('window.__okunanlar')
        kontrol('sesli okuma: sonraki adım okunuyor', any(o['metin'].startswith('Adım 2. ') for o in okunan))
        await sp.click('#pm-zamanlayici [data-islem="baslat"]')
        await sp.evaluate('zamanlayicilar.get(1).bitis = Date.now()')   # süreyi beklemeden bitir
        await sp.wait_for_timeout(700)
        okunan = await sp.evaluate('window.__okunanlar')
        kontrol('sesli okuma: süre dolunca söyleniyor', any(o['metin'] == '2. adımın süresi doldu.' for o in okunan), okunan[-1]['metin'] if okunan else '')
        iptal = await sp.evaluate('window.__iptal')
        await sp.keyboard.press('Escape')
        await sp.wait_for_timeout(300)   # dialog'un "close" olayı bir sonraki adımda gelir
        kontrol('sesli okuma: kapanınca susuyor', await sp.evaluate('window.__iptal') > iptal)
        await sp.click('#pisirme-modu-ac'); await sp.click('#pm-sesli')   # tercihi geri kapat
        kontrol('sesli okuma: kapatılabiliyor', await sp.get_attribute('#pm-sesli', 'aria-pressed') == 'false')
        await sp.keyboard.press('Escape')
        await sp.close()
        # favori / yaptım / menüye ekle / not
        await s.click('#favori-dugmesi')
        kontrol('favori düğmesi', await s.get_attribute('#favori-dugmesi', 'aria-pressed') == 'true')
        await s.click('#yapildi-dugmesi')
        kontrol('yaptım düğmesi', await s.get_attribute('#yapildi-dugmesi', 'aria-pressed') == 'true')
        await s.click('#menuye-ekle-ac')
        await s.select_option('#menu-gun', 'Salı'); await s.select_option('#menu-ogun', 'Öğle')
        await s.click('#menuye-ekle-formu button[type=submit]')
        menu = await s.evaluate("JSON.parse(localStorage.getItem('mc-haftalik-menu'))")
        kontrol('menüye eklendi', menu.get('Salı', {}).get('Öğle') == 'mercimek-corbasi', str(menu))
        await s.fill('#kisisel-not', 'Tuzu az koy <b>deneme</b>')
        await s.wait_for_timeout(900)
        notlar = await s.evaluate("JSON.parse(localStorage.getItem('mc-notlar'))")
        kontrol('not kaydedildi', notlar.get('mercimek-corbasi', '').startswith('Tuzu az'), str(notlar))
        # yıldız puanı ve paylaş düğmesi
        await s.click('label[for="puan-4"]')
        puanlar = await s.evaluate("JSON.parse(localStorage.getItem('mc-puanlar'))")
        kontrol('yıldız puanı kaydedildi', puanlar.get('mercimek-corbasi') == 4 and await s.locator('#yildizlar label.dolu').count() == 4, str(puanlar))
        kontrol('paylaş düğmesi var', await s.locator('#paylas-dugmesi').is_visible())
        # olmayan tarif
        await s.goto(T + 'tarif.html?id=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E', wait_until='networkidle')
        metin = await s.text_content('#tarif-durum')
        kontrol('olmayan tarif güvenli hata', '<img' in metin and await s.locator('#tarif-durum img').count() == 0, metin.strip()[:80])

        # ---- Ana sayfa ----
        await s.goto(T + 'index.html', wait_until='networkidle')
        kontrol('ilerleme 1/130', '1/130' in await s.text_content('#seviye-adi'), await s.text_content('#seviye-adi'))
        kontrol('son bakılanlar görünür', not await s.locator('#son-bakilanlar-bolumu').evaluate("e => e.classList.contains('gizli')"))
        rozetler = await s.locator('#basarim-listesi .basarim-karti').count()
        kazanilan = await s.locator('#basarim-listesi .basarim-karti--kazanildi').count()
        kontrol('12 rozet, "İlk adım" kazanıldı', rozetler == 12 and kazanilan >= 1, f'{kazanilan}/{rozetler}')
        kontrol('başlangıç 8 tarif', await s.locator('#baslangic-tarifleri .tarif-karti').count() == 8)
        # geçişli tarif vitrini
        slayt = await s.locator('#vitrin-sahne .vitrin__slayt').count()
        acik = await s.evaluate("[...document.querySelectorAll('.vitrin__slayt')].filter(x => !x.inert).length")
        kontrol('vitrin: 8 slayt, yalnızca biri odaklanabilir', slayt == 8 and acik == 1, f'{slayt} slayt, {acik} açık')
        once = await s.locator('.vitrin__slayt--aktif strong').text_content()
        await s.click('#vitrin-sonraki')
        sonra = await s.locator('.vitrin__slayt--aktif strong').text_content()
        kontrol('vitrin: sonraki düğmesi', once != sonra and await s.locator('#vitrin-noktalar [data-sira="1"]').get_attribute('aria-current') == 'true', f'{once} → {sonra}')
        await s.click('#vitrin-oynat')
        kontrol('vitrin: durdur düğmesi', await s.get_attribute('#vitrin-oynat', 'aria-label') == 'Vitrini oynat')
        href = await s.locator('.vitrin__slayt--aktif').get_attribute('href')
        kontrol('vitrin: slayt tarife bağlanıyor', href.startswith('tarif.html?id='), href)
        await s.click('#oneri-dugmesi')
        kontrol('öneri kartı', await s.locator('.oneri-karti h3').count() == 1, await s.locator('.oneri-karti h3').text_content())
        # tema
        await s.click('.tema-dugme')
        kontrol('karanlık tema sınıfı', await s.evaluate("document.documentElement.classList.contains('koyu')"))
        await s.reload(wait_until='networkidle')
        kontrol('tema kalıcı', await s.evaluate("document.documentElement.classList.contains('koyu')"))
        await s.click('.tema-dugme')

        # ---- Menü ----
        await s.goto(T + 'menu.html', wait_until='networkidle')
        kontrol('menü: Salı öğle seçili', await s.input_value('#secim-1-1') == 'mercimek-corbasi')
        await s.click('#rastgele-doldur')
        kontrol('21 öğün doldu', await s.text_content('#ozet-ogun') == '21')
        n1 = await s.locator('#alisveris-listesi li').count()
        satir = await s.locator('#alisveris-listesi li').first.text_content()
        await s.fill('#kisi-sayisi', '4')
        satir4 = await s.locator('#alisveris-listesi li').first.text_content()
        kontrol('alışveriş listesi + kişi ölçekleme', n1 > 10 and satir != satir4, f'{n1} kalem | {satir.strip()[:50]} → {satir4.strip()[:50]}')
        # sürükle-bırak
        await s.click('#menuyu-temizle'); await s.click('#menuyu-temizle')
        kontrol('menü temizlendi', await s.text_content('#ozet-ogun') == '0')
        await s.drag_and_drop('#surukle-listesi [data-id="menemen"]', '.ogun[data-gun="Pazartesi"][data-ogun="Kahvaltı"]')
        kontrol('sürükle-bırak', await s.input_value('#secim-0-0') == 'menemen')

        # ---- Rehber ----
        await s.goto(T + 'rehber.html', wait_until='networkidle')
        kontrol('çevirici', '110 gram' in await s.text_content('#cevir-sonuc'), await s.text_content('#cevir-sonuc'))
        terim = await s.locator('.sozluk-ogesi').count()
        await s.locator('.sss summary', has_text='dibine tuttu').click()
        kontrol('rehber: 63 terim, 19 soru, soru açılıyor', terim == 63 and await s.locator('.sss details').count() == 19
                and await s.locator('.sss details[open]').count() == 1, f'{terim} terim')
        await s.fill('#sozluk-ara', 'demle')
        await s.wait_for_timeout(350)
        kontrol('sözlük arama', await s.locator('.sozluk-ogesi').count() >= 1, await s.text_content('#sozluk-sayisi'))

        # ---- İletişim ----
        await s.goto(T + 'iletisim.html', wait_until='networkidle')
        await s.click('#iletisim-formu button[type=submit]')
        kontrol('boş gönderimde 5 hata', await s.locator('.form-alan.gecersiz').count() == 5, str(await s.locator('.form-alan.gecersiz').count()))
        kontrol('odak ilk hatalı alanda', await s.evaluate('document.activeElement.id') == 'adSoyad')
        await s.fill('#adSoyad', 'Ayşe Yılmaz')
        await s.fill('#eposta', 'ayse@')
        await s.locator('#eposta').blur()
        kontrol('e-posta hata mesajı alan yanında', 'Geçerli' in await s.text_content('#eposta-hata'))
        await s.fill('#eposta', 'ayse@ornek.com')
        await s.select_option('#konu', 'Tarif önerisi')
        await s.click('#iletisim-formu button[type=submit]')
        kontrol('tarif önerisinde tarif adı zorunlu', 'tarifin adını' in await s.text_content('#tarifAdi-hata'))
        await s.fill('#tarifAdi', '<img src=x onerror=alert(1)>')
        await s.fill('#mesaj', 'Fırında karnabahar tarifi eklenirse çok sevinirim, teşekkürler.')
        await s.wait_for_timeout(500)
        taslak = await s.evaluate("localStorage.getItem('mc-iletisim-taslagi')")
        kontrol('taslak kaydedildi', taslak and 'Ayşe' in taslak)
        await s.reload(wait_until='networkidle')
        kontrol('taslak geri yüklendi', await s.input_value('#adSoyad') == 'Ayşe Yılmaz')
        await s.check('#onay')
        await s.click('#iletisim-formu button[type=submit]')
        await s.wait_for_timeout(200)
        kontrol('başarı mesajı', 'Teşekkürler, Ayşe Yılmaz' in await s.text_content('#basari-alani'))
        kontrol('kullanıcı girdisi düz metin (img yok)', await s.locator('#gonderilenler img').count() == 0 and '<img' in await s.text_content('#gonderilenler'))
        kontrol('form sıfırlandı + taslak silindi', await s.input_value('#adSoyad') == '' and await s.evaluate("localStorage.getItem('mc-iletisim-taslagi')") is None)

        # ---- Keşfet (API) ----
        await s.goto(T + 'kesfet.html', wait_until='networkidle')
        kontrol('API ilk liste', await s.locator('#api-sonuclar .api-karti').count() > 10, await s.text_content('#api-durum-metni'))
        kontrol('kategori seçenekleri', await s.locator('#api-kategori option').count() > 5)
        await s.fill('#api-arama', 'soup'); await s.press('#api-arama', 'Enter')
        await s.wait_for_timeout(2500)
        kontrol('soup araması', await s.locator('#api-sonuclar .api-karti').count() > 0, await s.text_content('#api-durum-metni'))
        await s.locator('#api-sonuclar .api-karti').first.click()
        await s.wait_for_timeout(2500)
        kontrol('detay penceresi', await s.locator('#api-detay-icerik li').count() > 2, await s.text_content('#api-detay-baslik'))
        # İki dilli içerik: Türkçe / English sekmesi
        await s.click('#api-detay-icerik [data-dil="en"]')
        kontrol('English sekmesi', await s.locator('#api-detay-dil h3').first.text_content() == 'Ingredients')
        await s.click('#api-detay-icerik [data-dil="tr"]')
        kontrol('Türkçe sekmesi', await s.locator('#api-detay-dil h3').first.text_content() == 'Malzemeler')
        await s.click('#api-detay-kapat')
        # Türkçe arama ve kartlarda iki dil
        await s.fill('#api-arama', 'pilav'); await s.press('#api-arama', 'Enter')
        await s.wait_for_timeout(2500)
        adlar = await s.locator('#api-sonuclar .api-karti__ad').all_text_contents()
        kontrol('Türkçe arama (pilav)', len(adlar) > 5 and all('pilav' in a.lower() or 'pilaf' in a.lower() or 'rice' in a.lower() for a in adlar[:5]), f'{len(adlar)} sonuç')
        kontrol('kartta İngilizce asıl ad', await s.locator('#api-sonuclar .api-karti__ingilizce').count() > 0)
        # hata durumu: API'yi engelle
        await s.route('https://www.themealdb.com/**', lambda r: r.abort())
        # Arama API'ye ulaşamazsa yerel Türkçe sözlükteki sonuçlar gösterilir
        await s.fill('#api-arama', 'kuzu'); await s.press('#api-arama', 'Enter')
        await s.wait_for_timeout(1200)
        durum = await s.text_content('#api-durum-metni')
        kontrol('API yokken yerel arama sonuçları', await s.locator('#api-sonuclar .api-karti').count() > 0 and 'ulaşılamadı' in durum, durum)
        # Kategori listesi yalnızca API'den gelir: hata kutusu ve "Tekrar dene" görünmeli
        await s.select_option('#api-kategori', 'Goat')
        await s.wait_for_timeout(1200)
        kontrol('API hata durumu + tekrar dene', await s.locator('#api-sonuclar .durum--hata button').count() == 1, (await s.text_content('#api-sonuclar')).strip()[:90])
        await s.unroute('https://www.themealdb.com/**')

        # ---- Veri dosyası hatası ----
        s2 = await yeni_sayfa()
        await s2.route('**/data/tarifler.json', lambda r: r.fulfill(status=500, body='x'))
        await s2.goto(T + 'tarifler.html', wait_until='networkidle')
        kontrol('JSON hata durumu', await s2.locator('#tarif-listesi .durum--hata').count() == 1, (await s2.text_content('#tarif-listesi')).strip()[:80])
        # yükleniyor durumu: yanıtı geciktir
        s3 = await yeni_sayfa()
        async def yavas(r):
            await asyncio.sleep(1.5); await r.continue_()
        await s3.route('**/data/tarifler.json', yavas)
        await s3.goto(T + 'tarifler.html', wait_until='domcontentloaded')
        await s3.wait_for_timeout(300)
        kontrol('yükleniyor durumu görünüyor', await s3.locator('#tarif-listesi .durum--yukleniyor').count() == 1)

        await ctx.close()
        # ---- Mobil menü ----
        mctx = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, service_workers='block')
        m = await mctx.new_page()
        await m.goto(T + 'index.html', wait_until='networkidle')
        kontrol('mobil menü başta gizli', not await m.locator('#ana-menu a').first.is_visible())
        await m.click('.menu-dugme')
        await m.wait_for_timeout(300)
        kontrol('mobil menü açıldı', await m.locator('#ana-menu a').first.is_visible() and await m.get_attribute('.menu-dugme', 'aria-expanded') == 'true')
        await m.keyboard.press('Escape'); await m.wait_for_timeout(300)
        kontrol('Esc ile kapandı', await m.get_attribute('.menu-dugme', 'aria-expanded') == 'false')
        await m.goto(T + 'tarifler.html', wait_until='networkidle')
        kontrol('mobilde filtreler katlı', not await m.locator('#filtre-detay').evaluate('d => d.open'))
        await m.goto(T + 'kesfet.html', wait_until='networkidle')
        await mctx.close()

        # ---- Kendi tarifini ekleme (ayrı oturum: diğer testlerin verisine dokunmaz) ----
        ectx = await b.new_context(viewport={'width': 1366, 'height': 900}, service_workers='block')
        e = await ectx.new_page()
        e.on('console', lambda m: hatalar.append(f'{m.type}: {m.text}') if m.type == 'error' else None)
        e.on('pageerror', lambda h: hatalar.append(f'PAGEERROR {h}'))
        await e.goto(T + 'tarif-ekle.html', wait_until='networkidle')
        await e.click('#kaydet-dugmesi')
        kontrol('tarif ekle: boş formda hatalar', await e.locator('.form-alan.gecersiz').count() == 4 and 'En az 2' in await e.text_content('#malzemeler-hata')
                and await e.evaluate('document.activeElement.id') == 'ad', await e.text_content('#adimlar-hata'))
        await e.fill('#ad', 'Annemin Fırın Makarnası')
        await e.select_option('#kategori', 'Pilav & Makarna')
        await e.fill('#hazirlik', '15'); await e.fill('#pisirme', '30')
        m = e.locator('#malzeme-satirlari li')
        await m.nth(0).locator('[name=miktar]').fill('500'); await m.nth(0).locator('[name=birim]').select_option('gram'); await m.nth(0).locator('[name=malzeme]').fill('makarna')
        await m.nth(1).locator('[name=miktar]').fill('abc'); await m.nth(1).locator('[name=malzeme]').fill('kaşar')
        a = e.locator('#adim-satirlari li')
        await a.nth(0).locator('[name=adim]').fill('Makarnayı tuzlu suda haşla ve süz.'); await a.nth(0).locator('[name=sure]').fill('8')
        await a.nth(1).locator('[name=adim]').fill('Beşamel ve kaşarla karıştırıp fırında pişir.')
        await e.click('#kaydet-dugmesi')
        kontrol('tarif ekle: hatalı miktar satırında gösteriliyor', 'sayı olmalı' in await m.nth(1).locator('.alan-hata').text_content())
        await m.nth(1).locator('[name=miktar]').fill('1 1/2'); await m.nth(1).locator('[name=birim]').select_option('su bardağı')
        await e.click('#adim-ekle')
        await a.nth(2).locator('[name=adim]').fill('Fazladan adım, silinecek.')
        await a.nth(2).locator('[data-satir-sil]').click()
        kontrol('tarif ekle: satır eklenip silinebiliyor', await a.count() == 2)
        await e.set_input_files('#gorsel-dosyasi', os.path.join(DEPO_KOKU, 'img/simge/simge-512.png'))
        await e.wait_for_selector('#gorsel-onizleme-kutusu:not(.gizli)')
        boyut = await e.evaluate("[document.getElementById('gorsel-onizleme').naturalWidth, document.getElementById('gorsel-onizleme').src.slice(0, 23)]")
        kontrol('tarif ekle: fotoğraf 600 px JPEG\'e küçültülüyor', boyut == [600, 'data:image/jpeg;base64,'], str(boyut))
        await e.click('#kaydet-dugmesi')
        await e.wait_for_selector('#ekle-basari .basari-mesaji')
        kontrol('tarif ekle: kaydedildi, form sıfırlandı', await e.input_value('#ad') == '' and await e.locator('#kendi-tarif-listesi .kendi-tarif').count() == 1)
        kimlik = await e.evaluate("JSON.parse(localStorage.getItem('mc-kendi-tarifler'))[0].id")
        await e.goto(T + 'tarifler.html?kendi=1', wait_until='networkidle')
        kart = e.locator('#tarif-listesi .tarif-karti')
        kontrol('tarif ekle: listede rozetiyle', await kart.count() == 1 and 'Senin tarifin' in await kart.first.text_content())
        await e.goto(T + f'tarif.html?id={kimlik}', wait_until='networkidle')
        malzemeler = [x.strip() for x in await e.locator('#malzeme-listesi li').all_text_contents()]
        kontrol('tarif ekle: tarif sayfası, kesirli miktar ve zamanlayıcı', 'Annemin Fırın Makarnası' in await e.title() and '1½ su bardağı kaşar' in malzemeler
                and await e.locator('#adim-listesi .zamanlayici').count() == 1 and 'senin fotoğrafın' in await e.text_content('#gorsel-kaynak'), str(malzemeler))
        await e.goto(T + 'menu.html', wait_until='networkidle')
        kontrol('tarif ekle: haftalık menüde seçilebiliyor', await e.locator(f'#secim-0-0 option[value="{kimlik}"]').count() == 1)
        await e.goto(T + f'tarif.html?id={kimlik}', wait_until='networkidle')
        await e.click('#tarif-kendi'); await e.wait_for_load_state('networkidle')
        dolu = await e.input_value('#ad') == 'Annemin Fırın Makarnası' and await e.locator('#malzeme-satirlari li').count() == 2
        await e.fill('#ad', 'Annemin Kaşarlı Makarnası'); await e.click('#kaydet-dugmesi')
        await e.wait_for_selector('#ekle-basari .basari-mesaji')
        await e.goto(T + f'tarif.html?id={kimlik}', wait_until='networkidle')
        kontrol('tarif ekle: düzenleme', dolu and await e.text_content('#tarif-adi') == 'Annemin Kaşarlı Makarnası')
        await e.click('#favori-dugmesi')
        await e.goto(T + 'tarif-ekle.html', wait_until='networkidle')
        await e.click(f'[data-sil="{kimlik}"]')
        onay = await e.text_content(f'[data-sil="{kimlik}"]')
        await e.click(f'[data-sil="{kimlik}"]')
        favoriler = await e.evaluate("localStorage.getItem('mc-favoriler')")
        kontrol('tarif ekle: onaylı silme, favoriden de çıkıyor', 'Emin' in onay and await e.locator('#kendi-tarif-listesi .kendi-tarif').count() == 0 and kimlik not in favoriler)
        await e.goto(T + 'tarifler.html', wait_until='networkidle')
        kontrol('tarif ekle: silinince 130 tarif', await e.locator('#tarif-listesi .tarif-karti').count() == 130)
        await ectx.close()

        # ---- Türkiye yemek haritası ----
        hctx = await b.new_context(viewport={'width': 1366, 'height': 900}, service_workers='block')
        h = await hctx.new_page()
        h.on('pageerror', lambda e: hatalar.append(f'PAGEERROR {e}'))
        h.on('console', lambda m: hatalar.append(m.text) if m.type == 'error' else None)
        secili = "document.querySelector('.harita-cip[aria-pressed=true]').textContent"
        await h.goto(T + 'harita.html?bolge=ege', wait_until='networkidle')
        await h.wait_for_timeout(1800)  # bölgelerin düşme animasyonu bitsin
        # Dönüşümü olmayan bölge Firefox'ta koyu tabanın altında kalır; yedisinin de dönüşümü olmalı
        donusumsuz = await h.evaluate("[...document.querySelectorAll('svg.harita-bolge')].filter(e => getComputedStyle(e).transform === 'none').length")
        kontrol('harita: 7 bölge, 7 tabak, adresteki bölge açık',
                donusumsuz == 0 and await h.locator('.harita-bolge .harita-ust').count() == 7 and await h.locator('.harita-tabak').count() == 7
                and await h.evaluate(secili) == 'Ege' and await h.locator('.yore-yemegi').count() == 5)
        await h.locator('.harita-cip', has_text='Karadeniz').click()
        kontrol('harita: düğmeyle bölge seçimi', 'Mıhlama' in await h.text_content('#harita-detay') and 'bolge=karadeniz' in h.url
                and await h.locator('#parca-karadeniz.secili').count() == 1)
        # Haritanın üstünden tıklama: Güneydoğu Anadolu'nun yüzeyindeki bir nokta
        kutu = await h.locator('.harita-ust[data-bolge=guneydogu-anadolu]').bounding_box()
        await h.mouse.click(kutu['x'] + kutu['width'] * 0.62, kutu['y'] + kutu['height'] * 0.6)
        await h.wait_for_timeout(500)
        kontrol('harita: haritaya tıklayınca bölge seçiliyor', await h.evaluate(secili) == 'Güneydoğu Anadolu')
        sahne = await h.locator('#harita-sahne').bounding_box()
        ox, oy = sahne['x'] + sahne['width'] / 2, sahne['y'] + sahne['height'] / 2
        await h.mouse.move(ox, oy)
        await h.mouse.down()
        await h.mouse.move(ox + 120, oy, steps=6)
        await h.mouse.up()
        donus = await h.evaluate("parseFloat(document.getElementById('harita-tabla').style.getPropertyValue('--donus'))")
        kontrol('harita: sürükleyince dönüyor, seçim değişmiyor', donus > 10 and await h.evaluate(secili) == 'Güneydoğu Anadolu', f'{donus}°')
        await h.click('#harita-boyut')
        kontrol('harita: 2D görünüm', await h.evaluate("document.getElementById('harita-tabla').style.getPropertyValue('--egim')") == '0deg')
        await h.click('#harita-boyut')
        await h.click('#harita-tur')
        ilk = await h.evaluate(secili)
        await h.wait_for_timeout(5600)
        ikinci = await h.evaluate(secili)
        await h.click('#harita-tur')
        kontrol('harita: yemek turu ilerliyor ve durduruluyor', (ilk, ikinci) == ('Marmara', 'Ege')
                and 'Yemek turuna çık' in await h.text_content('#harita-tur'), f'{ilk} → {ikinci}')

        # ---- Mutfak yarışması ----
        # Doğru cevap sayfada yazmaz; test onu sitenin kendi "oyun" değişkeninden okur
        await h.goto(T + 'yarisma.html', wait_until='networkidle')
        await h.click('#yarisma-formu button')
        await h.wait_for_selector('.yarisma-sik')
        kontrol('yarışma: 4 şık, arka yüz kapalı', await h.locator('.yarisma-sik').count() == 4 and await h.evaluate("document.getElementById('kart-arka').inert")
                and not await h.locator('#kart-arka').is_visible() and await h.locator('#kart-on').is_visible())
        for i in range(10):
            dogru = await h.evaluate('oyun.sorular[oyun.sira].dogru')
            siklar = await h.locator('.yarisma-sik').all_text_contents()
            hedef = dogru if i != 4 else next(x for x in siklar if x != dogru)  # beşinci soru bilerek yanlış
            await h.locator('.yarisma-sik').nth(siklar.index(hedef)).click()
            if i == 0:
                arka = await h.text_content('#kart-arka')
                kontrol('yarışma: doğru cevapta kart dönüyor', 'Doğru!' in arka and dogru in arka and 'null' not in arka
                        and await h.locator('.yarisma-kart.dondu').count() == 1)
            if i == 4:
                kontrol('yarışma: yanlış cevapta doğrusu gösteriliyor', dogru in await h.text_content('#kart-arka') and hedef in await h.text_content('#kart-arka'))
            await h.locator('#kart-arka .dugme').first.click()
        kontrol('yarışma: 10 soruda 9 doğru, rekor saklandı', '9 doğru' in await h.text_content('.yarisma-sonuc h2')
                and await h.evaluate("localStorage.getItem('mc-yarisma-rekoru')") == '9' and await h.locator('.yarisma-yanlislar li').count() == 1)
        await hctx.close()

        # ---- Telefona yüklenebilir site (PWA): service worker ve internetsiz açılma ----
        pctx = await b.new_context(viewport={'width': 1366, 'height': 900})
        w = await pctx.new_page()
        w.on('pageerror', lambda e: hatalar.append(f'PAGEERROR {e}'))
        await w.goto(T + 'index.html', wait_until='networkidle')
        man = await w.evaluate("fetch(document.querySelector('link[rel=manifest]').href).then(r => r.json())")
        simgeler = [await w.evaluate(f"fetch('{i['src']}').then(r => r.status)") for i in man['icons']]
        kontrol('manifest ve simgeler', man['display'] == 'standalone' and simgeler == [200] * len(simgeler), f"{man['short_name']} {simgeler}")
        # wait_for_function burada kullanılmaz: sayfanın CSP'si 'unsafe-eval'e izin vermediği için koşul sayfada
        # tekrar tekrar değerlendirilemez. Bunun yerine Python tarafında 15 saniyeye kadar bakılır.
        for _ in range(60):
            if await w.evaluate('navigator.serviceWorker.controller !== null'):
                break
            await w.wait_for_timeout(250)
        dosya = await w.evaluate("caches.keys().then(a => caches.open(a[0])).then(c => c.keys()).then(k => k.length)")
        kontrol('service worker etkin, temel dosyalar önbellekte', dosya >= 20, f'{dosya} dosya')
        await w.goto(T + 'tarif.html?id=menemen', wait_until='networkidle')
        await pctx.set_offline(True)
        await w.goto(T + 'tarif.html?id=pirinc-pilavi', wait_until='networkidle')
        kontrol('internetsiz: hiç açılmamış tarif açılıyor', 'Pirinç Pilavı' in await w.title() and await w.locator('#adim-listesi li').count() > 0, await w.title())
        await w.goto(T + 'tarif.html?id=menemen', wait_until='networkidle')
        kontrol('internetsiz: bakılan tarifin fotoğrafı önbellekten', await w.evaluate("document.getElementById('tarif-gorseli').naturalWidth") > 0)
        await w.goto(T + 'index.html', wait_until='networkidle')
        kontrol('internetsiz: ana sayfa verisi geliyor', await w.locator('#kategori-listesi a').count() == 7)
        await pctx.set_offline(False)
        await w.evaluate("""() => { const o = new Event('beforeinstallprompt'); o.prompt = () => { window.__yukle = true; };
                            o.userChoice = Promise.resolve({ outcome: 'accepted' }); window.dispatchEvent(o); }""")
        gorunur = await w.locator('#uygulamayi-yukle').is_visible()
        await w.click('#uygulamayi-yukle')
        kontrol('"Uygulama olarak yükle" düğmesi', gorunur and await w.evaluate('window.__yukle === true'))
        await pctx.close()
        await b.close()
    print('\nKonsol hataları:', hatalar if hatalar else 'yok')
    basarisiz = [x for x in sonuclar if not x[1]]
    print(f'\n{len(sonuclar) - len(basarisiz)}/{len(sonuclar)} kontrol geçti')
    if basarisiz or hatalar_var(hatalar):
        sys.exit(1)

def hatalar_var(hatalar):
    # API ve veri dosyası hata testleri bilerek istek engeller; o kasıtlı hatalar sayılmaz
    beklenen = ('Failed to load resource', 'net::ERR_FAILED', 'status of 500', 'ERR_INTERNET_DISCONNECTED')
    return any(not any(b in h for b in beklenen) for h in hatalar)

asyncio.run(main())
