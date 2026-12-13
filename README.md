# EdgE web sitesi

Şu anki adres: https://edgerobotik.github.io (GitHub Pages, ücretsiz)

EdgE web sitesinin kaynak dosyaları. Statik bir site: derleme, framework ya da paket kurulumu gerekmez.

## Klasör yapısı

```
index.html            Türkçe ana sayfa
en/index.html         İngilizce ana sayfa
kvkk.html             KVKK aydınlatma metni (TR, taslak)
en/privacy.html       Privacy notice (EN, taslak)
404.html              Bulunamadı sayfası
assets/css/style.css  Tüm stiller (renkler en üstte :root içinde)
assets/js/main.js     Mobil menü, kaydırma animasyonu, iletişim formu
assets/fonts/         Chakra Petch, Inter, JetBrains Mono (siteyle birlikte sunuluyor, Google'a bağlantı yok)
assets/img/           Logo, beyaz logo, favicon, sosyal medya paylaşım görseli
robots.txt, sitemap.xml
```

## Yerelde açmak

```
cd edge-site
python3 -m http.server 8000
```
Tarayıcıda http://localhost:8000 adresini açın.

## Yayından önce doldurulacaklar

1. **İletişim formu:** formspree.io'da ücretsiz hesap açıp bir form oluşturun. Verilen kodu `index.html` ve `en/index.html` içindeki `FORM_ID` yerine yazın.
2. **KVKK metni:** `kvkk.html` ve `en/privacy.html` içindeki [köşeli parantezleri] doldurun. Yayından önce bir hukukçuya kontrol ettirin.
3. **Görseller:** Sebasteia 3B animasyonu (`assets/video/sebasteia-3b.mp4`) ve TEKNOFEST 2026 ekip fotoğrafı (`assets/img/teknofest-2026-ekip.jpg`) eklendi. Gerçek robot fotoğrafı çekildiğinde Teknoloji bölümüne eklenebilir.
4. **Kurucu fotoğrafları (isteğe bağlı):** `.avatar` kutusunun içindeki baş harfleri `<img src="assets/img/ebrar.jpg" alt="">` ile değiştirin.
5. **Sosyal medya bağlantıları:** LinkedIn ve Instagram hesapları açıldıktan sonra adreslerin doğru olduğunu kontrol edin.

## Metin değiştirmek

Bütün metinler doğrudan HTML dosyalarında. Türkçe bir metni değiştirdiğinizde `en/index.html` içindeki karşılığını da güncelleyin.

## Alan adı alındığında (edgerobotik.com)

1. Bu klasörde `CNAME` adında bir dosya oluşturun, içine sadece `edgerobotik.com` yazın.
2. Tüm dosyalarda `https://edgerobotik.github.io` ifadesini `https://edgerobotik.com` ile değiştirin.
3. İletişim e-postasını `edgerobotik@gmail.com` yerine `info@edgerobotik.com` yapın.
4. DNS ve GitHub Pages ayarlarını yapın (A kayıtları + www CNAME), ardından "Enforce HTTPS".
