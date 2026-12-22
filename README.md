# Mühendislik Tasarım Yardımcısı (Conta_Analiz)

> ⚠️ Bu uygulama yapay zekâ yardımıyla hazırlanmıştır; değerlerde hata olabilir. Sonuçları kesin tasarım verisi olarak kullanmadan önce ilgili standart, üretici kataloğu ve deneyimli bir mühendisle doğrulayın.

Mühendislik tasarım yardımcısı. Açılışta bir **ana menü** gelir ve üç modül sunar:

| Modül | Durum | İçerik |
|---|---|---|
| **Conta** | Hazır | Aşağıda ayrıntılı anlatılan conta tasarım uygulaması (Kolay / Uzman mod) |
| **Malzeme seçimi ve kaplama/boya** | Geliştirme aşamasında | Alüminyum serileri (1xxx–7xxx) ve alaşımlar (1050A, 2024, 5083, 6060, 6061, 6082, 7075); çelikler (S235JR, S355J2, C45, 42CrMo4, 1.4301, 1.4404, 1.4305, 1.4542). Yoğunluk, akma/çekme, E, ısıl iletkenlik, sıcaklık; işlenebilirlik, kaynak, korozyon ve eloksal puanları; karşılaştırma grafiği; temper kodları; ağırlık hesabı. Kaplamalar: alodin (MIL-DTL-5541 Class 1A/3), eloksal ve sert eloksal (MIL-PRF-8625 Tip II/III), akımsız nikel, yaş ve toz boya, çinko, Zn-Ni, galvaniz, fosfat, brünür, pasivasyon. "Ne istiyorum?" ile sıralı öneri ve teknik resim notu oluşturucu |
| **Cıvatalar ve tork değerleri** | Geliştirme aşamasında | M4–M16; 8.8, 10.9, 12.9 ve paslanmaz (tahmini) sınıflar; sürtünme µ 0,08–0,14. Sıkma torku ve ön yük (VDI 2230 tablosu), tork anahtarı aralığı, diş boyu, uyarılar (hidrojen gevrekliği, sıvama), teknik resim notu |

Malzeme ve kaplama verileri `js/malzeme.js`, modül arayüzleri `js/moduller.js
js/tolerans.js     – delik/mil toleransları, geçmeler, ISO 2768
js/topluluk.js     – yorumlar ve kullanıcı tedarikçileri
js/dinamik.js      – dinamik O-ring hesabı
js/resim.js        – örnek GD&T teknik resim üretici
js/egitim.js       – eğitim sekmeleri
js/sizdirmazlik.js – genel sızdırmazlık modülü` dosyasındadır.

Statik conta (O-ring ve gasket) tasarımı için Türkçe, tarayıcıda çalışan yardımcı uygulama. Kurulum gerektirmez: `index.html` dosyasını tarayıcıda açmanız yeterli. GitHub Pages ile de yayınlanabilir (Settings → Pages → `main` / root).

## Kolay mod / Uzman mod

Sağ üstten seçilir. **Kolay mod** yeni başlayanlar içindir: yalnızca O-ring kalınlığı (isteğe bağlı iç çap) ya da kanal derinliği ve genişliği girilir. Uygulama açıklamalı bir kesit çizimi üzerinde kanal ölçüsünü veya uygun O-ring'i, 3 sıkıştırma seçeneğini, malzemeyi ve Shore A sertliğini sade bir dille verir. "Uzman moduna aktar" düğmesi ölçüleri ayrıntılı hesaba taşır.

Kolay moddaki **"İkisi de var – uyuyor mu?"** seçeneğine O-ring kalınlığı (veya gasket yüksekliği ve genişliği) ile kanal derinliği ve genişliği girilir. Uygulama sıkıştırma oranını ve kanal doluluğunu renkli göstergelerle verir, sonucu "Uygun / Dikkat / Uygun değil" diye değerlendirir. Çok sıkı, çok gevşek, kanala sığmıyor, kanal genişliği yetersiz gibi uyarılar gösterir ve uymayan durumda doğru kanal ölçüsünü önerir.

## Sayfalar

1. **Proje girdileri**: Statik/dinamik (dinamik sonraki sürümde), O-ring / gasket (dolu kordon, D-profil, tüp, düz, sünger), EMI var/yok, tasarım yönü, sıcaklık, basınç ve yönü, ortam, gövde malzemesi.
2. **Kanal & sıkıştırma**
   - *Contayı biliyorum → kanal öner*: Yalnızca O-ring kesiti girilir; 3 sıkıştırma oranı (düşük / nominal / yüksek) için kanal derinliği, genişliği, toleranslı en kötü durum sıkıştırması ve kanal doluluğu hesaplanır.
   - **Kanal yolu**: *Dairesel kanal* için eksen çapı Dm, *şekilli kanal* için A×B ölçüleri ve köşe radyüsü R girilir. Uygulama gerekli O-ring iç çapını hesaplar. R için 3d alt sınır, 6d öneri olarak verilir.
   - **Detaylar (opsiyonel)**: AS568 numarası veya belirli bir O-ring iç çapı, kesit/kanal toleransları, flanş boşluğu ve montaj gerilmesi bu bölümdedir. AS568 karşılığı yalnızca bilgi amaçlı gösterilir.
   - *Kanalı biliyorum → conta öner*: uygun O-ring kesitleri ve en yakın AS568 ölçüsü; gasket için gerekli kalınlık ve en yakın stok kalınlık.
   - Sıkıştırma limiti (compression limit): izin verilen en yüksek ve en düşük sıkıştırma, metal-metal temas veya stoper/burç önerisi.
3. **Malzeme & Shore A**: Sıcaklık ve ortam uyumuna göre filtreleme. Sıralama ölçütü seçilebilir: piyasada bulunurluk, ortam uyumu veya maliyet. Basınç ve kapak rijitliğine göre Shore A önerisi verilir. EMI seçiliyse iletken elastomerler (Ag/Al, Ni/C, Ni/Al, Ag/Cu) listelenir.
4. **Kanal çizim kuralları**: Cıvata deliği ile kanal arası et kalınlığı, kanal ekseni ile cıvata ekseni arası mesafe ve kenar mesafesi hesaplanır.
   - **Cıvata aralığı** kapak eğilmesine göre hesaplanır: C = [480·E·a·t³·ΔH / (13·q_min + 2·q_max)]^¼. Formülün kaynakları Engineers Edge, Krishnan & Nair ve Marks' Handbook'tur. Conta kuvveti q Lindley denklemiyle, Shore A → E dönüşümü Gent bağıntısıyla bulunur. Basınç yükü ve cıvata başına yük kontrolü de yapılır. Sonuç, pratik üst sınırla karşılaştırılarak önerilir.
   - Yerleşim ve cıvata aralığı kutuları tıklanınca çizim, hesap ayrıntısı ve kaynak açılır. Cıvata aralığı, kapak eğilmesi hesabı ile ASME VIII-1 Ek 2 / TEMA üst sınırının (B_maks = 2a + 6t/(m+0,5)) küçüğüdür. Alt sınır anahtar boşluğudur. Sıkma torku VDI 2230 tablosundan alınır (8.8, µ = 0,12); gövde malzemesine göre diş boyu da verilir.
   - **Çizim kontrol listesi**: Her madde tıklanınca sade bir teknik resim örneği açılır. Kaynak etiketine basınca kaynağın neyi desteklediği ve bağlantısı görünür.
5. **Conta yapıştırma**: Conta malzemesi, yüzey, sıcaklık ve iletkenlik ihtiyacına göre yapıştırıcı önerisi. Önerilen yapıştırıcı teknik resim notuna eklenebilir.
6. **Teknik resim notu**: ASTM D2000 kod oluşturucu ve TR/EN not metni (ISO 3601, ISO 3302-1, ISO 2230, MIL-DTL-83528, MIL-DTL-5541, yağlayıcı ve yapıştırma notları).
7. **Tedarikçiler**: Ankara, Türkiye (Ankara dahil) ve Dünya sekmeleri. Firmalar büyüklüğe göre sıralanır: önce çalışan sayısı, sonra kuruluş yılı. Her kartta bilgi kaynağı bağlantısı vardır.
8. **Referanslar**: Parker ORD 5700, Parker Chomerics el kitapları, ASTM D2000, AS568, ISO 3601, SAE ARP1231 ve diğer kaynaklar.

## Geometrik toleranslandırma (geliştirme aşamasında)

- **Delik / mil toleransı** – çap + harf + kalite (ör. Ø5 H7 → 5,000 … 5,012 mm), ISO 286-1 hesaplı, tolerans bölgesi çizimi ve resim yazımı
- **Geçme hesabı** – H7/g6, H7/k6, H7/p6… hazır geçmeler; boşluk / ara / sıkı geçme ve min–maks boşluk/sıkılık
- **Genel toleranslar** – ISO 2768-1 f/m/c/v (ince/orta/kaba/çok kaba) ve ISO 2768-2 H/K/L, antet notu
- **İşleme yöntemi ve IT** – hangi işlemle hangi kaliteye ulaşılır
- **GD&T sembolleri** – ISO 1101 sembolleri ve anlamları

## v2.7.1

- Delik, mil ve geçme görselleri artık varsayılan olarak **kesit görünüş** (eksenden kesilmiş, yandan): taralı malzeme, renkli tolerans şeridi, en küçük / en büyük çap okları; geçmede mil deliğe takılı, boşluk mavi, sıkılık kırmızı şerit. “Uçtan görünüş” düğmesiyle eski dairesel görünüme geçilebilir.

## v2.7 – Delik / mil toleransı genişletildi ve görselleştirildi

- **ISO 286’nın tamamı:** tüm harfler (delik A…ZC, mil a…zc, j5–j7 dahil) ve IT1–IT18 kaliteleri, 0–500 mm; mil temel sapmaları ince ölçü aralıklarıyla (RoyMech tablosu), delikler ISO 286-1 kurallarıyla (EI = −es, ES = −ei + Δ). Örnek doğrulamalar: Ø40 H7 +25/0, G7 +34/+9, g6 −9/−25, u6 +86/+70, U7 −61/−86; 300 K7 +16/−36.
- **Abartılı kesit görseli:** seçilen tolerans bölgesi delikte / milde halka olarak çizilir, nominal çap kesikli; H7 → G7 seçilince delik görünür biçimde büyür (H/h ile karşılaştırma çizgisi). Ölçek her çap aralığında sabit, böylece sınıflar arası fark görünür.
- **Geçme görseli:** delik + mil birlikte; “en gevşek / ortalama / en sıkı” durum seçimi; boşluk mavi, sıkılık kırmızı halka.
- **Mastar ölçüleri:** tampon (delik) ve halka/çatal (mil) mastar için geçer / geçmez ölçüleri.

## v2.6.1

- Modüllerin üstteki sekme çubukları (ve “← Ana menü” düğmesi) geri geldi; soldaki menüyle birlikte çalışır, ikisi de aynı seçimi gösterir.

## v2.6 – Tema, ana ekran araması, adım göstergesi

- **Tema:** Açık / Koyu / Sistem (Ayarlar › Görünüm) ve üst çubukta 🌙/☀️ hızlı geçiş; seçim hatırlanır, sayfa açılırken titreme olmaz. Teknik resimler koyu temada da beyaz kâğıt üzerinde kalır.
- **Ana ekranda arama kutusu:** yazdıkça bölümleri ve malzemeleri/kodları (6061, 42CrMo4, A240 316L, S31603 …) listeler; Enter ile ilk sonuca gider. Ctrl+K araması da artık malzemeleri bulur.
- **Adım göstergesi (Malzeme seçimi):** ① Malzeme → ② Üretim şekli → ③ Özellikler → ④ Kaplama → ⑤ Kodlar → ⑥ Üretim bilgisi; her adımda seçilen değer, tamamlananlarda ✓, kaydırırken bulunulan adım vurgulanır, tıklayınca o karta gider.

## v2.5 – Ortak arayüz (kullanıcı deneyimi)

- **Her modülde soldan menü:** Malzeme, Tolerans, Sızdırmazlık ve Cıvata modülleri de Conta gibi sol menüyle çalışır; bölümler işe göre gruplu (Seç · Kontrol et · Resme yaz · Bilgi / Hesapla · Çiz · Tablolar · Öğren).
- **Modüller arası geçiş:** menünün üstündeki simgelerle ana menüye dönmeden başka modüle geçilir (Conta modülünde de).
- **Konum çubuğu:** içeriğin üstünde “Modül › Bölüm – kısa açıklama”.
- **Hızlı arama (Ctrl+K):** tüm modüllerdeki her bölüm aranır (“galvanik”, “H7”, “desikant”, “kanal” …); ok tuşları ve Enter ile gidilir.
- **Yeni ana ekran:** arama kutusu, modül kartları ve en çok kullanılan bölümlere kısa yollar.
- **Telefon:** sol menü “☰ Bölümler” düğmesiyle açılan çekmece olur; dışına dokununca kapanır.

## v2.4 – Örnek teknik resim (GD&T) güçlendirildi

- **Yeni parça tipi – Mil (iki rulman yataklı):** A-B ortak ekseni; rulman yatakları için SKF toleransları (Normal: toplam radyal salgı IT5/2, omuz eksenel salgı IT5; P6: IT4/2–IT4; P5: IT3/2–IT3), yatak geçmesi js/k/m, uç çapı h6…h11 ve dairesel salgı, DIN 6885-1 kama kanalı (N9, derinlik, simetri) ve kesit A–A.
- **Yeni GD&T sembolleri ve tabloları:** dairesel/toplam salgı, dairesellik, silindiriklik, eş eksenlilik, simetri, doğrusallık, profil, eğiklik; GB/T 1184 Ek B salgı ve dairesellik/silindiriklik tabloları. Silindirik parçada dış çap salgısı ve delik silindirikliği.
- **Seviyeye göre toleranslar görünür:** genel toleranslar (ISO 2768-1 f/m/c) her ölçünün yanında gri olarak gösterilir (kapatılabilir); karşılaştırma tablosunda uzunluk/genişlik/boy toleransları.
- **Resim notları ve antet:** ISO 8015, ISO 2768, ISO 21920-1 yüzey, ISO 13715 kenar, ISO 965-1 diş, DIN 6885-1, ISO 6411 merkez deliği ve Malzeme modülünden gelen malzeme notu; antette malzeme ve 1. açı izdüşüm (ISO 5456-2).

## v2.3 – Not taslaklarım

- Malzeme modülünde **📋 Not taslaklarım** sekmesi: teknik resim notu şablonunu bir kez yazarsınız; `{MALZEME_TAM}`, `{KIMYASAL_STD}`, `{URUN_STD}`, `{TOLERANS_STD}`, `{KAPLAMA_NOTU}`, `{ISIL_ISLEM_NOTU}`, `{SERTIFIKA}` … gibi alanlar seçilen malzemeye (Al, çelik, titanyum …), ürün şekline ve kaplamaya göre otomatik dolar. `{?Kalınlık}` gibi alanlar kullanıcıya sorulur.
- Taslaklar tarayıcıda (internetsiz) saklanır; kaynak kod değişmeden eklenir, düzenlenir, çoğaltılır, silinir. JSON dosyasına yedeklenip başka bilgisayara yüklenebilir.

## v2.2 – Desikant hesaplayıcı ve malzeme standartları

- **Desikant hesabı (Sızdırmazlık modülü) artık uygulamanın içinde, internetsiz çalışır.** Utku Bayram'ın DESIC aracından (utkubayram.com/desic) izinle uyarlandı. İki yöntem: *Hedef nem ve süre* (başlangıç havası + WVTR × alan × gün + sızıntı + malzeme nemi, emniyet katsayısı, MIL-D-3464 / DIN 55473 ünite kapasitesi) ve *Askerî ambalaj* (MIL-STD-2073-1 Method 50, Formül I: U = 1,6·A(ft²) + ΣX·D, Formül II rijit metal kap: U = 1,2·V(ft³) + ΣX·D). Torba sayısı, kuru desikant kütlesi ve ünite karşılaştırması.
- **Malzeme tanımında kullanılan standartlar:** "⑤ Tüm kodlar" kartının altında, seçilen malzeme ve ürün şekli için gösterim, bileşim (EN 573-3, EN 10088-1 …), temper (EN 515, EN 1173), ürün (EN 485-2, EN 755-2, EN 10088-3 …), tolerans (EN 485-3/-4, EN 755-9, EN 10060, EN 10029 …), deney ve sertifika standartlarının ne işe yaradığı tablosu ve standart zincirli uzun resim notu (TR/EN).

## v2.1 – Malzeme araçları ve üretim bilgileri

- **Yeni sekme düzeni:** Malzeme modülünün üstünde "Ne yapmak istiyorsunuz?" kartları: Malzeme bul · Malzeme seçimi · Karşılaştır · Galvanik uyum · Sertifika kontrol · Kaplama ve boya · Teknik resim notu · Kod çözücü · Eğitim.
- **🧭 Malzeme bul:** ihtiyaçları (hafif, dayanım, korozyon, işleme, kaynak, büküm, aşınma, iletkenlik, yalıtkanlık, manyetik olmama, maliyet, bulunurluk), sıcaklık aralığı, en az akma ve ortamı seçin; tüm ailelerdeki malzemeler puanlanır, elenenler nedeniyle gösterilir.
- **📊 Karşılaştır:** yoğunluk–dayanım / yoğunluk–E log-log grafiği (Ashby yöntemi), görev seçimi (çekme çubuğu, kiriş, rijit plaka …), indeks sıralaması ve seçili malzemeye göre ağırlık.
- **⚡ Galvanik uyum:** iki malzeme/kaplama ve ortam seçilir; anodik indeks farkı (MIL-STD-889 tablosu, sınır 0,15 / 0,25 / 0,50 V), anot taraf ve önlemler.
- **📄 Sertifika kontrol:** EN 10204 belge türleri; 3.1 sertifikasındaki bileşim ve mekanik değerler standart sınırlarıyla karşılaştırılır (6061, 6082, S235JR, S275JR, S355J2, 42CrMo4, 1.4301, 1.4307, 1.4401, 1.4404, 1.4541, Ti Grade 23), CEV ve Ti ≥ 5×C hesapları, kontrol listesi.
- **⑥ Üretim ve kullanım bilgileri** (malzeme kartının altında, açılır bölümler): sıcaklıkta akma tahmini (EN 1993-1-2, EN 1999-1-2) ve soğukta gevrekleşme uyarısı; ISO 513 grubu ve kesme hızları/devir; ısıl işlem rehberi ve resim notu (42CrMo4, 16MnCr5, C45, 1.2379, 1.2344, 17-4PH, Al alaşımları …); ham stok ölçüsü (EN 10060 çapları, Al plaka kalınlıkları), ağırlık ve maliyet.
- **Yeni malzemeler:** döküm alüminyum EN AC-42100 (A356) T6, magnezyum AZ31B ve AZ91D, CuSn12 (CC483K) döküm bronz, CuBe2 berilyumlu bakır, Ti Grade 23 (ELI), PA66-GF30, CFRP ve GFRP plakalar.

## v2.0 – ISO, MIL ve tüm kodlar
- Her malzemede **ISO karşılığı**: Al – ISO 209 (AW-6061 = AW-Al Mg1SiCu), ISO 6361 / 6362, temper ISO 2107; yapı çeliği ISO 630-2; ıslah/sementasyon/otomat/rulman ISO 683-1/-2/-3/-4/-17; takım ISO 4957; paslanmaz ISO 15510 + ISO 16143; dökme demir ISO 185 / ISO 1083; titanyum ISO 5832; bakır ISO 426-2/427/428; nikel ISO 9722; plastik ISO 1043-1. Deney yöntemi: ISO 6892-1 / ISO 527.
- **Kaplamalarda MIL / AMS / ISO / ASTM tablosu** (ör. eloksal MIL-PRF-8625 / ISO 7599, sert eloksal ISO 10074, fosfat MIL-DTL-16232 / TT-C-490 / ISO 9717, brünür MIL-DTL-13924 / ISO 11408, akımsız nikel AMS 2404 / MIL-DTL-32119 / ISO 4527, çinko QQ-Z-325 → ASTM B633 / ISO 2081).
- **⑤ Tüm kodlar ve eşdeğerler**: seçilen malzeme için AA/EN/ISO/W.Nr/UNS/ASTM/JIS/temper/deney ve kaplama kodları; her satırda “Doğrula” bağlantısı.
- Arama ISO adı, ISO 15510 numarası ve JIS ile de çalışır (SUS304, A6061, SCM440, S45C, AW-Al Mg1SiCu, ISO 1083/JS/400-15).

## v1.9 – Malzeme aileleri
- Malzeme seçimi tek sekmede üç sütun: **aile → seri/grup → malzeme**. Aileler: Alüminyum, Çelik ve dökme demir, Paslanmaz, **Titanyum** (Grade 2, Grade 5), **Bakır alaşımları** (Cu-ETP, CuZn39Pb3/Ms58, CuSn8, CuAl10Ni5Fe4), **Nikel alaşımları** (Inconel 718, 625, Monel 400), **Mühendislik plastikleri** (PA6G/kestamit, POM-C, PE-UHMW, PTFE, PEEK).
- Her yeni malzemede ürün şekline göre standart (DIN 17860/17862, AMS, EN 1652/12163/12164, EN 15860) ve ASTM (B265/B348, B150, B16, B164, B443/B446, B637 …), UNS, büküm bilgisi ve kaynak.
- Ailelere uygun yüzey işlemi önerisi (titanyum anodizasyonu AMS 2488, bakırda kalay/gümüş/nikel kaplama).
- Koddan arama: “kestamit”, “delrin”, “teflon”, “Ms58”, “Ti6Al4V”, “B348”, “N07718” gibi adlarla da bulur.

## v1.8 – Adım adım malzeme seçimi
- **① Seri / grup → alaşım:** Solda seriler (1xxx…7xxx) veya çelik grupları, sağda o serinin tüm malzemeleri; her satırda bulunurluk, kaynak, işleme, büküm puanı ve Rp.
- **② Üretim şekli:** Büküm (sac/levha), doludan işleme (plaka/çubuk) veya profil. Seçime göre EN ürün standardı (EN 485, EN 754, EN 755, EN 10025-2 + EN 10029/10051/10060/10277, EN 10088-2/-3 …), önerilen temper ve ASTM standardı (B209/B211/B221, A240/A276/A479 …) çıkar. Malzeme o şekilde yaygın değilse uyarır.
- **③ Malzeme kartı:** EN / ASTM / UNS / W.Nr şeridi, mekanik değerler, bulunurluk, kaynak, işleme, korozyon, eloksal, büküm puanları; Türkçe ve İngilizce çizim notu.
- **④ Kaplama ve boya:** Malzemeye uygun yüzey işlemleri, Tip/Class seçimi ve birleşik teknik resim notu.
- **Koddan malzeme bul:** ASTM (A240 316L, B209, A564 630), UNS (S31603, A96061), W.Nr (1.4404, 3.3211), AISI (4140) ile ters arama.
- 13 yeni alüminyum alaşımı (1100, 1350, 2219, 3004, 3105, 5086, 5154A, 5454, 6101, 6262, 6351, 7175, 7475); değerler ASM tipik özellik tablosundan.

## v1.7 – Uygulama olarak kurma (PWA)
Site artık yüklenebilir bir uygulama (PWA): kendi simgesiyle açılır, internetsiz de çalışır, siteye yapılan her güncelleme internet varken otomatik gelir.
- **Android (Chrome):** https://mbedilsah-tech.github.io/Conta_Analiz/ → sağ alttaki “📲 Uygulamayı yükle” ya da ⋮ menü → “Uygulamayı yükle / Ana ekrana ekle”.
- **Windows / Mac (Chrome veya Edge):** adres çubuğundaki yükle simgesi (⊕) veya menü → “Uygulamayı yükle”. Başlat menüsünde / masaüstünde ayrı pencere olarak açılır.
- **iPhone (Safari):** Paylaş → “Ana Ekrana Ekle”.
- **APK dosyası gerekirse:** https://www.pwabuilder.com/ adresine site adresini girip Android paketini indirin (aynı siteyi saran bir APK üretir).
Not: Notlar, yorumlar ve eklenen tedarikçiler her cihazda o cihazın tarayıcısında ayrı saklanır.

## v1.6
- **Daha fazla çelik (28):** DC01 (sac), 25CrMo4 (AISI 4130), 51CrV4 (6150), 100Cr6 (52100), 1.2344 (H13), 1.4401 (316), 1.4541 (321), 1.4016 (430), EN-GJL-250, EN-GJS-500-7. Yeni gruplar: Yay ve rulman çelikleri, Ferritik paslanmaz. Seçim düğmelerinde ve kart başlığında AISI/ASTM karşılığı yazıyor.
- **Bükülebilirlik:** Her alüminyum ve çelik kartında 1–5 puan, minimum iç bükme yarıçapı (t cinsinden) ve not; her biri kaynaklı (United Aluminum tablosu, thyssenkrupp S235JR, SSAB S355J2+N, EN 10130 DC01, The Fabricator, Datsko–Yang). “Karşılaştır”da bükülebilirlik seçilebilir.
- **Bükme yarıçapı hesabı:** Kesit daralmasından (Z) Datsko–Yang formülüyle minimum iç yarıçap tahmini.
- Kod çözücüde 52100, 6150, 1008 eklendi; “4041” gibi hatalı yazımlarda öneri verir.

## v1.5
- **Kaplama spesifikasyonu sınıflandırması:** Kaplama kartlarında Tip / Class / Method / SC seçimi; çizim notu seçime göre oluşur ve hatalı çağrılarda uyarı verir.
  - AMS 2700 Method 1 (Type 1–8) / Method 2 (sitrik, Type yok), ASTM A967 Nitric 1–5 / Citric 1–5
  - MIL-PRF-8625 Tip I, IB, IC, II, IIB, III · Class 1/2 · seal; MIL-DTL-5541 Tip I/II · Class 1A/3
  - ASTM B733 Tip I–V · SC0–SC4 · Class 1–6; ASTM B633 SC1–SC4 · Tip I–VI; MIL-DTL-13924 Class 1–4
- **ASTM / UNS kod çözücü:** “ASTM A645/A645M-10”, “A240 316L”, “S31603”, “1.4404”, “A193 B7” gibi kodları çözer; kod yapısını (M, revizyon yılı, yeniden onay) açıklar, EN / W.Nr karşılığını verir ve ilgili malzeme kartına bağlar. 40 ASTM standardı ve ~35 kalite listelenir.
- Çelik kartlarına ASTM / UNS karşılığı satırı eklendi.

## v1.4

- **Sızdırmazlık modülü (yeni katalog)** – genel kurallar (sızıntı yolları, basınç dengeleme, yoğuşma, yüzey hazırlığı…), ürün seçimi (RTV silikon, sıvı conta, diş sızdırmazlık, konformal kaplama, dolgu, vent membranı, MIL astar/boya – kullanım ve sıcaklığa göre), IP kodu seçici (IEC 60529), desikant hesabı için DESIC hesaplayıcısına yönlendirme (https://utkubayram.com/desic/), tedarikçiler (+ ekleme) ve eğitim
- Her sayfanın üstünde yapay zekâ / doğrulama uyarısı (v1.3)

## v1.2

- **Eğitim sekmeleri** – her modülde şematik görselli temel dersler: conta (sızdırmazlık prensibi, sıkıştırma oranı, doluluk, gerilme, ekstrüzyon, Shore A, statik/dinamik, cıvata aralığı, EMI), malzeme (alaşım kodu, akma/çekme, ağırlık, eloksal/alodin, paslanmaz türleri, hidrojen gevrekliği), cıvata (tork dağılımı, VDI 2230 formülü, sürtünme etkisi, 8.8 anlamı, sıkma sırası, vida sabitleyici), tolerans (sapma, harf/sayı, geçmeler, ISO 2768, datum 3-2-1, tolerans çerçevesi, MMC, form ≤ yönelim ≤ konum)

## v1.1

- Örnek teknik resim değerleri GB/T 1184-1996 Ek B kalite tablolarına (ISO 2768-2 eşdeğeri) bağlandı: çok hassas 5, hassas 7, standart 9, kaba 11. Datum formu < yönelim, paralellik ≤ kalınlık toleransı ve genel tolerans kontrolleri; delik işlevi (geçiş / dişli + Ⓟ) seçilebilir; doğrulanamayan salgı ve silindiriklik çıkarıldı.

## v1.0

- **Örnek teknik resim (GD&T)** – Tolerans modülünde yeni sekme: prizmatik (L×W×H) veya silindirik (dış çap, iç çap, kalınlık) parça için çok hassas / hassas / standart / kaba işlemede datumlu (A-B-C) örnek resim; rastgele delik düzeni, konum (ASME Y14.5 bağlantı formülleri + ISO 273), düzlemsellik, diklik, paralellik, salgı, silindiriklik, antet notları ve dört seviyenin karşılaştırma tablosu

## v0.9

- **Dinamik conta (yalnız uzman mod)** – Proje girdilerinde "Dinamik" seçilince 2. sayfa: öteleme (mil/piston) ve döner mil; Parker ORD 5700 Design Chart 5-2 kanal ölçüleri, destek halkasına göre genişlik, FST ekstrüzyon kontrolü, döner hız–kesit sınırı, AS568 halka önerisi, dinamik malzeme tablosu, yüzey ve montaj kuralları
- **Malzeme** – 19 alüminyum ve 18 çelik; seri / grup kartına tıklayınca altında o serinin malzemeleri
- **Tolerans** – ince / orta / kaba işleme sütunlarında tıklanabilir tolerans sınıfları

## Topluluk (v0.8)

- **Mühendis yorumları** – her modülün altında: isim yazıp tecrübe paylaşma, "Faydalı" beğenisi, en yeni / en faydalı sıralama
- **Tedarikçi ekleme** – Tedarikçiler sayfasında "＋ Tedarikçi ekle": listede olmayan firmayı ekleme, düzenleme, silme
- Şimdilik veriler tarayıcıda (localStorage) saklanır; "Verilerimi indir / Dosyadan yükle" ile paylaşılabilir. Ortak veritabanına geçiş için `js/topluluk.js` içindeki `DEPO` değiştirilir.

## Ayarlar

Sağ üstteki ⚙ **Ayarlar** panelinden:
- Değer değiştirildiğinde ölçüler yenilenirken dönen halka animasyonu açılıp kapatılabilir; süresi de seçilebilir.
- "Detaylar" bölümlerinin her zaman açık gelmesi sağlanabilir.

## Dosya yapısı

```
index.html      arayüz iskeleti
css/style.css   stil
js/as568.js     AS568 ölçü tablosu (001–475)
js/data.js      malzeme, sıkıştırma bandı, yapıştırıcı, tedarikçi ve referans verisi
js/calc.js      hesap motoru (DOM'dan bağımsız, Node ile test edilebilir)
js/app.js       arayüz mantığı (durum tarayıcıda localStorage'da saklanır)
```

Değerleri revize etmek için genellikle yalnızca `js/data.js` dosyasını düzenlemek yeterlidir. Sıkıştırma bantları `SIKISTIRMA`, malzemeler `MALZEMELER`, yapıştırıcılar `YAPISTIRICILAR`, tedarikçiler ise `TEDARIKCILER` altındadır.

## Önemli not

Değerler el kitaplarından derlenmiş **başlangıç değerleridir**. Kesin tasarım için tedarikçinin malzeme veri sayfası, ilgili standart ve sızdırmazlık/EMI testi esas alınmalıdır. Tedarikçi iletişim bilgileri Kasım 2026 tarihlidir; aramadan önce güncel olup olmadığını kontrol edin.
