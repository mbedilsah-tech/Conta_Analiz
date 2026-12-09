// Conta Analiz – Malzeme aileleri v1.9: titanyum, bakır alaşımları, nikel alaşımları,
// mühendislik plastikleri (kestamit / PA6G, POM-C, PE-UHMW, PTFE, PEEK).
// Yeni malzemeler çelik listesiyle aynı yapıda V.CELIK'e eklenir; aile bilgisi CELIK_GRUP'ta tutulur.
(function (g) {
  const V = g.MVERI;
  const MF = g.MFORM;

  Object.assign(V.REF2, {
    tiGr2: { kisa: 'Titanyum Grade 2', ad: 'Online Metals – Titanyum Grade 2 (UNS R50400): ASTM B265 / B348 / B338; tipik Rm 62,4 ksi, Rp 49,3 ksi.', url: 'https://www.onlinemetals.com/en/product-guide/alloy/Grade%202' },
    tiGr5: { kisa: 'voestalpine Ti Grade 5', ad: 'voestalpine – Titanyum Grade 5 (Ti6Al4V, 3.7165): yoğunluk 4,45 g/cm³, ısıl iletkenlik 7,1 W/m·K, genleşme 8,6·10⁻⁶/K, Rp0,2 830–1000 MPa, A ≥ %10; DIN 17851/17860/17862/17864, ASTM B265/B348/B381/F136, AMS 4911/4928.', url: 'https://www.voestalpine.com/specialtymetals/eu/en/titanium-grade-5-3-7165-3-7164/' },
    cw614: { kisa: 'EN 12164 pirinç çubuk', ad: 'EN 12164 – talaşlı işleme çubukları: CuZn39Pb3 / CuZn40Pb2 R430 durumunda Rm ≥ 430, Rp0,2 ≥ 220 MPa (Ø 2–60 mm).', url: 'https://color-metal.ro/en/mechanical-properties-copper-alloy-bars' },
    cw307: { kisa: 'CW307G alüminyum bronzu', ad: 'CuAl10Ni5Fe4 (CW307G, UNS C63000): R680 Rm ≥ 680, Rp0,2 ≥ 320 MPa, A ≥ %10 (EN 12163); yoğunluk 7,58 g/cm³, E 115 GPa, ısıl iletkenlik 37,7 W/m·K (Aalco); ASTM B150.', url: 'https://www.metalcentergroup.fi/media/p5npbvz4/cw307g_bars_rods.pdf' },
    cuUns: { kisa: 'Wieland malzeme eşdeğerleri', ad: 'Wieland – EN / UNS eşdeğer listesi: Cu-ETP CW004A = C11000, CuSn8 CW453K = C52100, CuSn6 CW452K = C51900.', url: 'https://www.wieland.com/en/resources/safety-data-sheets' },
    niHb: { kisa: 'Special Metals nikel alaşımları', ad: 'Special Metals – INCONEL 718 (UNS N07718, W.Nr 2.4668), INCONEL 625 (N06625, 2.4856), MONEL 400 (N04400, 2.4360) teknik bültenleri ve el kitabı; Monel 400 tavlı: Rm 517–620, Rp 172–345 MPa.', url: 'https://www.specialmetals.com/documents/nickel-alloy-handbook.pdf' },
    ni718: { kisa: 'INCONEL 718 bülteni', ad: 'Special Metals – INCONEL alloy 718: çözeltiye alma + yaşlandırma ile kullanılır, −253…705 °C; AMS 5596 (sac), AMS 5662/5663 (çubuk, dövme).', url: 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf' },
    niKey: { kisa: 'Corrotherm nikel alaşımları', ad: 'Corrotherm – tavlı hâl tipik değerleri: INCONEL 625 Rm 120–140 ksi, Rp 60–75 ksi; MONEL 400 Rm 75–85 ksi, Rp 25–45 ksi.', url: 'https://www.corrotherm.co.uk/grades/nilo' },
    pa6g: { kisa: 'Döküm naylon PA6G', ad: 'Smith Metal – Cast Nylon (PA6G) veri sayfası: yoğunluk 1,15 g/cm³, akmada çekme 75 MPa, sürekli −40…+110 °C, kısa süre 170 °C; Röchling Sustaglide PA6G: E 3400 MPa, ısıl iletkenlik 0,25 W/m·K, genleşme 80·10⁻⁶/K.', url: 'https://www.smithmetal.com/pdf/plastics/cast-nylon.pdf' },
    pa6gSu: { kisa: 'PA6G su emme', ad: 'Nylacast PA6 – doymuş su emme %7, ısıl iletkenlik 0,26 W/m·K, sürekli kullanım 100 / −40 °C.', url: 'https://www.knowde.com/stores/nylacast/products/nylacast-pa-6-natural' },
    pomC: { kisa: 'TECAFORM AH (POM-C)', ad: 'Ensinger TECAFORM AH (POM-C) veri sayfası – akmada çekme 67 MPa (DIN EN ISO 527-2).', url: 'https://es.slideshare.net/mandalika3/pom-properties-data-sheettecaformahblackensinger' },
    peek: { kisa: 'Ensinger PEEK', ad: 'Ensinger TECAPEEK – sürekli kullanım 250–260 °C, kısa süre 300 °C, çekme dayanımı 116 MPa.', url: 'https://www.ensingerplastics.com/en/thermoplastic-materials/peek-plastic' },
    apso: { kisa: 'APSOplast teknik rehber', ad: 'APSOplast TechGuide – mühendislik plastiklerinin özellik tabloları (PE-UHMW aşınma indeksi = %100 referans, PTFE, PA6G, POM-C, PEEK karşılaştırmaları).', url: 'https://www.apsoparts.com/media/downloads/asset//std.lang.all/e_/en/APSOplast TechGuide_EN.pdf' },
    en15860: { kisa: 'EN 15860', ad: 'EN 15860 – Termoplastik yarı mamuller (yuvarlak çubuk, boru çubuk, levha) talaşlı işleme için: şartlar ve deney yöntemleri.', url: 'https://knowledge.bsigroup.com/products/plastics-thermoplastic-semi-finished-products-for-machining-requirements-and-test-methods' }
  });

  // Aile tanımları
  V.AILE = [
    { id: 'al', ad: 'Alüminyum', ikon: '🟦', ozet: 'Hafif, iyi işlenir, eloksal alır' },
    { id: 'celik', ad: 'Çelik ve dökme demir', ikon: '⬛', ozet: 'Yapı, ıslah, takım, döküm' },
    { id: 'paslanmaz', ad: 'Paslanmaz çelik', ikon: '⬜', ozet: 'Ostenitik, martenzitik, dubleks' },
    { id: 'titanyum', ad: 'Titanyum', ikon: '🟪', ozet: 'Çok hafif-dayanıklı, korozyona dayanıklı' },
    { id: 'bakir', ad: 'Bakır alaşımları', ikon: '🟧', ozet: 'Bakır, pirinç, bronz' },
    { id: 'nikel', ad: 'Nikel alaşımları', ikon: '🟫', ozet: 'Inconel, Monel – sıcaklık ve korozyon' },
    { id: 'plastik', ad: 'Mühendislik plastikleri', ikon: '⚪', ozet: 'Kestamit, POM, PE, PTFE, PEEK' }
  ];
  const PAS = ['ostenitik', 'kolay', 'ferritik', 'martenzit', 'dubleks', 'cokelme'];
  V.CELIK_GRUP.forEach(x => { if (!x.aile) x.aile = PAS.includes(x.id) ? 'paslanmaz' : 'celik'; });
  V.CELIK_GRUP.push(
    { id: 'ti', aile: 'titanyum', g: 'Titanyum ve alaşımları', ozet: 'Grade 2 saf titanyum, Grade 5 Ti6Al4V.', ornek: 'Grade 2, Grade 5' },
    { id: 'cusaf', aile: 'bakir', g: 'Saf bakır', ozet: 'En yüksek elektrik ve ısı iletkenliği.', ornek: 'Cu-ETP (CW004A)' },
    { id: 'pirinc', aile: 'bakir', g: 'Pirinç (Cu-Zn)', ozet: 'Çok kolay işlenir; armatür, rakor, bağlantı.', ornek: 'CuZn39Pb3 (CW614N)' },
    { id: 'bronz', aile: 'bakir', g: 'Bronz (Cu-Sn, Cu-Al)', ozet: 'Burç, yatak, dişli; aşınma ve deniz suyu.', ornek: 'CuSn8, CuAl10Ni5Fe4' },
    { id: 'nialas', aile: 'nikel', g: 'Nikel süper alaşımları', ozet: 'Yüksek sıcaklık ve agresif korozyon.', ornek: 'Inconel 718, 625, Monel 400' },
    { id: 'pmuh', aile: 'plastik', g: 'Mühendislik plastikleri', ozet: 'Kayma, aşınma, hafiflik; ≈ 80–110 °C.', ornek: 'PA6G (kestamit), POM-C, PE-UHMW' },
    { id: 'pyuk', aile: 'plastik', g: 'Yüksek performans plastikleri', ozet: 'Kimyasal ve yüksek sıcaklık; 250 °C’ye kadar.', ornek: 'PTFE, PEEK' }
  );

  const yeni = [
    // ---- Titanyum ----
    { kod: 'Ti Grade 2', ara: ['titanyum', 'Grade 2', 'Gr2', 'CP2', 'R50400'], wnr: '3.7035', aisi: 'UNS R50400', gid: 'ti', grup: 'Saf titanyum (CP)', std: 'ASTM B265 / B348 · DIN 17850', ref: 'tiGr2', rho: 4.51, E: 105, Rm: 430, Rp: 340, A: 20, k: 17, cte: 8.6, tMax: 300,
      p: { isl: 2, kay: 4, kor: 5, ist: 1, sek: 4 }, bul: 3, mal: 4, manyetik: false,
      kullanim: 'Kimya ve deniz suyu ekipmanı, ısı değiştirici, kriyojenik kap, medikal olmayan hafif korozyon parçaları.', not: 'Saf (ticari saflıkta) titanyum. Korozyon dayanımı mükemmel, dayanım orta. Isıl iletkenlik değeri yaklaşıktır. İşlerken düşük devir, bol soğutma; talaş yangın riski vardır.' },
    { kod: 'Ti Grade 5', ara: ['titanyum', 'Ti6Al4V', 'Ti-6Al-4V', 'Grade 5', 'Gr5', 'R56400'], wnr: '3.7165', aisi: 'UNS R56400 · Ti6Al4V', gid: 'ti', grup: 'Titanyum alaşımı (α-β)', std: 'ASTM B265 / B348 · AMS 4911 / 4928', ref: 'tiGr5', rho: 4.45, E: 114, Rm: 900, Rp: 830, A: 10, k: 7.1, cte: 8.6, tMax: 400,
      p: { isl: 1, kay: 3, kor: 5, ist: 4, sek: 1 }, bul: 3, mal: 5, manyetik: false,
      kullanim: 'Havacılık ve roket yapı parçaları, yüksek dayanımlı hafif bağlantı elemanları, motor parçaları, implant (ELI = Grade 23).', not: 'En yaygın titanyum alaşımı; özgül dayanımı çok yüksek, ~400 °C’ye kadar kullanılır. Rm ve Rp tavlı hâl alt sınırlarıdır. İşlemesi zordur (düşük ısıl iletkenlik → takım ısınır). Kaynağı koruyucu gaz altında yapılmalı.' },
    // ---- Bakır alaşımları ----
    { kod: 'Cu-ETP', ara: ['bakır', 'bakir', 'C101', 'C11000', 'E-Cu'], wnr: 'CW004A', aisi: 'UNS C11000', gid: 'cusaf', grup: 'Elektrolitik bakır', std: 'EN 13601 / EN 1652 / EN 12163', ref: 'cuUns', rho: 8.93, E: 127, Rm: 260, Rp: 200, A: 15, k: 390, cte: 17.0, tMax: 150,
      p: { isl: 2, kay: 3, kor: 4, ist: 1, sek: 5 }, bul: 5, mal: 4, manyetik: false,
      kullanim: 'Elektrik baraları, topraklama, ısı yayıcı, kontak, soğutma blokları.', not: 'Rm/Rp yarı sert hâl için yaklaşıktır (sertlik derecesine göre 200–360 MPa). İşlenirken talaş sarar, yapışır. Hidrojen içeren ortamda kaynak/sert lehimde gevrekleşebilir: o durumda Cu-OF veya Cu-DHP seçilir.' },
    { kod: 'CuZn39Pb3', ara: ['pirinç', 'pirinc', 'Ms58', 'CZ121', 'C38500', 'C36000'], wnr: 'CW614N', aisi: 'UNS C38500 (≈ C36000)', gid: 'pirinc', grup: 'Otomat pirinci', std: 'EN 12164', ref: 'cw614', rho: 8.47, E: 97, Rm: 430, Rp: 220, A: 8, k: 113, cte: 20.9, tMax: 150,
      p: { isl: 5, kay: 1, kor: 3, ist: 1, sek: 2 }, bul: 5, mal: 3, manyetik: false,
      kullanim: 'Rakor, nipel, vana gövdesi, konnektör, seri torna parçaları, insert somun.', not: 'Talaşlı işlemede referans malzeme (işlenebilirlik indeksi en yüksek). Kurşun içerir: içme suyu ve RoHS kapsamında istisna/kurşunsuz alternatif kontrol edilmeli. Kaynaklanmaz; lehimlenebilir. Değerler R430 durumu alt sınırları.' },
    { kod: 'CuSn8', ara: ['fosfor bronzu', 'bronz', 'PB104', 'C52100'], wnr: 'CW453K', aisi: 'UNS C52100', gid: 'bronz', grup: 'Fosfor bronzu', std: 'EN 12163 / EN 1652', ref: 'cuUns', rho: 8.8, E: 115, Rm: 450, Rp: 300, A: 20, k: 67, cte: 18.5, tMax: 200,
      p: { isl: 3, kay: 2, kor: 4, ist: 1, sek: 3 }, bul: 4, mal: 4, manyetik: false,
      kullanim: 'Kaymalı yatak ve burç, yay ve kontak şeridi, aşınma plakası.', not: 'Aşınma ve yorulma dayanımı iyi bronz. Rm/Rp yarı sert çubuk için yaklaşık değerlerdir (doğrulanmamış, sertlik durumuna göre değişir). Döküm burçlarda çoğunlukla CuSn12 (CC483K) kullanılır.' },
    { kod: 'CuAl10Ni5Fe4', ara: ['alüminyum bronzu', 'bronz', 'CA104', 'C63000', 'NAB'], wnr: 'CW307G', aisi: 'UNS C63000', gid: 'bronz', grup: 'Nikel-alüminyum bronzu', std: 'EN 12163 / EN 12165', ref: 'cw307', rho: 7.58, E: 115, Rm: 680, Rp: 320, A: 10, k: 37.7, cte: 17.0, tMax: 300,
      p: { isl: 3, kay: 4, kor: 5, ist: 2, sek: 2 }, bul: 3, mal: 4, manyetik: false,
      kullanim: 'Ağır yüklü burç ve yatak, sonsuz vida dişlisi, pompa ve valf parçası, deniz suyu ekipmanı, kıvılcım çıkarmayan alet.', not: 'Bakır alaşımları içinde en dayanıklılardan; deniz suyunda ve aşınmada çok iyi, klorür gerilmeli korozyonuna bağışık. Değerler R680 (Ø 10–120 mm) alt sınırları.' },
    // ---- Nikel alaşımları ----
    { kod: 'Inconel 718', ara: ['Inconel', 'IN718', '718', 'N07718'], wnr: '2.4668', aisi: 'UNS N07718', gid: 'nialas', grup: 'Yaşlandırma sertleşmeli Ni-Cr', std: 'AMS 5662 / 5663 · AMS 5596', ref: 'ni718', rho: 8.19, E: 200, Rm: 1275, Rp: 1035, A: 12, k: 11.4, cte: 13.0, tMax: 650,
      p: { isl: 1, kay: 4, kor: 5, ist: 5, sek: 1 }, bul: 2, mal: 5, manyetik: false,
      kullanim: 'Roket motoru ve türbin parçaları, yüksek sıcaklık cıvataları, kriyojenik tank bağlantıları.', not: 'Çözeltiye alma + yaşlandırma ile kullanılır. Rm/Rp yaşlandırılmış çubuk için AMS 5663 alt sınırına yakın değerlerdir (yaklaşık). Çok zor işlenir; kaynakta sonradan çatlamaya dayanıklıdır.' },
    { kod: 'Inconel 625', ara: ['Inconel', 'IN625', '625', 'N06625'], wnr: '2.4856', aisi: 'UNS N06625', gid: 'nialas', grup: 'Katı eriyik Ni-Cr-Mo', std: 'ASTM B443 / B446 · AMS 5599 / 5666', ref: 'niKey', rho: 8.44, E: 205, Rm: 880, Rp: 460, A: 40, k: 9.8, cte: 12.8, tMax: 980,
      p: { isl: 1, kay: 5, kor: 5, ist: 1, sek: 3 }, bul: 2, mal: 5, manyetik: false,
      kullanim: 'Deniz suyu ve kimya ekipmanı, egzoz, körük, yüksek sıcaklıkta kaynaklı parçalar.', not: 'Tavlı hâlde bile yüksek dayanımlı; ısıl işlemle sertleşmez. Kaynak kabiliyeti ve korozyon dayanımı mükemmel.' },
    { kod: 'Monel 400', ara: ['Monel', 'N04400'], wnr: '2.4360', aisi: 'UNS N04400', gid: 'nialas', grup: 'Nikel-bakır', std: 'ASTM B127 / B164', ref: 'niHb', rho: 8.80, E: 179, Rm: 550, Rp: 240, A: 40, k: 21.8, cte: 13.9, tMax: 480,
      p: { isl: 2, kay: 4, kor: 5, ist: 1, sek: 4 }, bul: 2, mal: 5, manyetik: false,
      kullanim: 'Deniz suyu pompa milleri, valf, hidroflorik asit ekipmanı, deniz bağlantı elemanları.', not: 'Deniz suyunda ve hidroflorik asitte çok iyi. Değerler tavlı hâl aralığının ortası. Kolay işlenen sürümü Monel R-405.' },
    // ---- Plastikler (Rp: akmada çekme; E: GPa; tMax: sürekli kullanım) ----
    { kod: 'PA6G', ara: ['kestamit', 'kestamid', 'PA6', 'naylon', 'nylon', 'poliamid', 'döküm naylon'], wnr: 'Kestamit', aisi: '—', gid: 'pmuh', grup: 'Döküm poliamid 6 (kestamit)', std: 'EN 15860', ref: 'pa6g', rho: 1.15, E: 3.4, Rm: 80, Rp: 75, A: 25, k: 0.25, cte: 80, tMax: 100,
      p: { isl: 5, kay: 1, kor: 3, ist: 4, sek: 2 }, bul: 5, mal: 2, manyetik: false,
      kullanim: 'Dişli, makara, kayma plakası, burç, kılavuz, tampon; hafif ve sessiz çalışan makine parçaları.', not: 'Türkiye’de “kestamit” adıyla bilinir. Nem çeker (doyunca ~%7): ölçü ve dayanım değişir, hassas toleranslı parçada pay bırakın veya POM-C seçin. MoS₂ (siyah) ve yağ katkılı türleri daha iyi kayar. Yapıştırılması zordur.' },
    { kod: 'POM-C', ara: ['POM', 'delrin', 'asetal', 'poliasetal'], wnr: 'Poliasetal', aisi: '—', gid: 'pmuh', grup: 'Poliasetal kopolimer', std: 'EN 15860', ref: 'pomC', rho: 1.41, E: 2.8, Rm: 67, Rp: 67, A: 30, k: 0.31, cte: 110, tMax: 100,
      p: { isl: 5, kay: 1, kor: 3, ist: 4, sek: 5 }, bul: 5, mal: 2, manyetik: false,
      kullanim: 'Hassas ölçülü dişli, valf parçası, konnektör, fikstür, gıda makinesi parçaları.', not: 'Nem çekmez → ölçü kararlılığı kestamitten çok daha iyidir; çok iyi işlenir. Delrin bir POM-H (homopolimer) markasıdır. Asitlere dayanıksız. Akma dışındaki değerler tipik/yaklaşıktır.' },
    { kod: 'PE-UHMW', ara: ['PE1000', 'UHMW', 'polietilen', 'PE'], wnr: 'PE 1000', aisi: '—', gid: 'pmuh', grup: 'Ultra yüksek molekül ağırlıklı polietilen', std: 'EN 15860', ref: 'apso', rho: 0.93, E: 0.7, Rm: 40, Rp: 20, A: 300, k: 0.4, cte: 200, tMax: 80,
      p: { isl: 3, kay: 2, kor: 5, ist: 5, sek: 1 }, bul: 4, mal: 2, manyetik: false,
      kullanim: 'Konveyör kılavuz ve aşınma şeritleri, silo astarı, darbe tamponu, gıda kesme tahtası.', not: 'Aşınmaya en dayanıklı plastiklerden; çok kaygan, darbeye dayanıklı. Dayanımı ve rijitliği düşük, ısıl genleşmesi çok yüksek. Değerler tipik/yaklaşıktır.' },
    { kod: 'PTFE', ara: ['teflon', 'PTFE'], wnr: 'Teflon', aisi: '—', gid: 'pyuk', grup: 'Politetrafloroetilen', std: 'EN 15860', ref: 'apso', rho: 2.16, E: 0.6, Rm: 25, Rp: 12, A: 300, k: 0.25, cte: 120, tMax: 260,
      p: { isl: 3, kay: 1, kor: 5, ist: 2, sek: 1 }, bul: 4, mal: 4, manyetik: false,
      kullanim: 'Conta, sızdırmazlık halkası, kayma plakası, kimyasal hat parçaları, elektrik yalıtımı.', not: 'Neredeyse tüm kimyasallara dayanıklı, sürtünmesi en düşük plastik; −200…+260 °C. Yük altında akar (sürünme): sıkıştırılan contada gevşeme hesaba katılmalı. Cam/karbon/bronz dolgulu türleri daha dayanıklı. Değerler tipik/yaklaşıktır.' },
    { kod: 'PEEK', ara: ['PEEK', 'polietereterketon'], wnr: 'Polietereterketon', aisi: '—', gid: 'pyuk', grup: 'Yüksek performans termoplastik', std: 'EN 15860', ref: 'peek', rho: 1.31, E: 4.2, Rm: 116, Rp: 110, A: 20, k: 0.25, cte: 50, tMax: 250,
      p: { isl: 4, kay: 2, kor: 5, ist: 4, sek: 4 }, bul: 3, mal: 5, manyetik: false,
      kullanim: 'Yüksek sıcaklık burç ve yatak, havacılık ve medikal parça, metal yerine hafif yapı parçası, yalıtkan bağlantı.', not: 'Sürekli 250–260 °C, kısa süre 300 °C. Dayanımı ve rijitliği en yüksek doldurulmamış plastiklerden; pahalıdır. Yoğunluk ve E tipik değerdir.' }
  ];
  yeni.forEach(m => { if (!V.CELIK.some(x => x.kod === m.kod)) V.CELIK.push(m); });
  const SIRA = V.CELIK_GRUP.map(x => x.id);
  V.CELIK.sort((a, b) => SIRA.indexOf(a.gid) - SIRA.indexOf(b.gid));

  // Büküm bilgisi (yaklaşık; titanyumda kaynaklı genel kural)
  const BK = {
    'Ti Grade 2': [3, '≈ 2–2,5 t (tavlı sac, oda sıcaklığı) – yaklaşık', 'Geri yaylanma çeliğe göre büyüktür (düşük E). Kesin değeri ASTM B265 bükme deneyi şartından alın.'],
    'Ti Grade 5': [1, '≈ 4,5–5 t; genelde sıcak şekillendirilir – yaklaşık', 'Oda sıcaklığında bükmesi zordur; büyük yarıçap veya sıcak şekillendirme gerekir.'],
    'Cu-ETP': [5, '≈ 0–1 t (yumuşak / yarı sert)', 'Bara bükümü kolaydır; sert hâlde yarıçapı büyütün.'],
    'CuZn39Pb3': [1, 'Bükme için uygun değil', 'Kurşunlu otomat pirinci; soğuk şekillendirmede çatlar.'],
    'CuSn8': [4, '≈ 0,5–1 t (yumuşak / yarı sert şerit) – yaklaşık', 'Yay şeridi olarak bükülerek kullanılır.'],
    'CuAl10Ni5Fe4': [1, 'Soğuk bükme önerilmez', 'Soğuk şekillendirmesi elverişsizdir; sıcak şekillendirilir.'],
    'Inconel 718': [1, 'Yaşlandırılmış hâlde bükülmez', 'Çözeltiye alınmış hâlde bükülüp sonra yaşlandırılır.'],
    'Inconel 625': [3, '≈ 1–2 t (tavlı) – yaklaşık', 'Yüksek pekleşme; güçlü pres gerekir.'],
    'Monel 400': [4, '≈ 1 t (tavlı) – yaklaşık', 'Sünek; tavlı hâlde kolay bükülür.'],
    'PA6G': [1, 'Bükülmez (talaşlı işlenir)', 'Isıtılarak sınırlı şekil verilebilir.'], 'POM-C': [1, 'Bükülmez (talaşlı işlenir)', ''],
    'PE-UHMW': [2, 'İnce levha soğukta esnetilerek bükülebilir', 'Geri yaylanır; kalıcı şekil için ısıtılır.'], 'PTFE': [1, 'Bükülmez (talaşlı işlenir)', ''], 'PEEK': [1, 'Bükülmez (talaşlı işlenir)', '']
  };
  V.CELIK.forEach(m => { if (!m.buk && BK[m.kod]) { const b = BK[m.kod]; m.buk = { p: b[0], r: b[1], n: b[2], ref: m.ref }; m.p.buk = b[0]; } });

  // Ürün şekline göre EN ve ASTM
  Object.assign(MF.CE_FORM, {
    'Ti Grade 2': { var: 'buk dolu', buk: ['DIN 17860 (sac, levha) · DIN 17850 (bileşim)', 'ASTM B265 Grade 2'], dolu: ['DIN 17862 (çubuk) · plaka DIN 17860', 'ASTM B348 Grade 2 (çubuk) · B265 (plaka)'] },
    'Ti Grade 5': { var: 'buk dolu', buk: ['DIN 17860 · AMS 4911 (sac, levha)', 'ASTM B265 Grade 5'], dolu: ['DIN 17862 · AMS 4928 (çubuk) / AMS 4911 (plaka)', 'ASTM B348 Grade 5 (çubuk) · B265 (plaka)'] },
    'Cu-ETP': { var: 'buk dolu profil', buk: ['EN 1652 (levha, sac, şerit)', 'ASTM B152 C11000'], dolu: ['EN 12163 (genel amaçlı çubuk)', 'ASTM B187 C11000'], profil: ['EN 13601 (elektrik baraları)', 'ASTM B187 C11000'] },
    'CuZn39Pb3': { var: 'dolu', dolu: ['EN 12164 (talaşlı işleme çubuğu)', 'ASTM B16 C36000 (≈) / UNS C38500'] },
    'CuSn8': { var: 'buk dolu', buk: ['EN 1652 (levha, şerit)', 'ASTM B103 C52100'], dolu: ['EN 12163 (çubuk)', 'ASTM B139 C52100'] },
    'CuAl10Ni5Fe4': { var: 'dolu', dolu: ['EN 12163 (çubuk) · EN 12165 (dövme)', 'ASTM B150 C63000'] },
    'Inconel 718': { var: 'buk dolu', buk: ['AMS 5596 / 5597 (sac, levha)', 'ASTM B670 · UNS N07718'], dolu: ['AMS 5662 / 5663 (çubuk, dövme)', 'ASTM B637 · UNS N07718'] },
    'Inconel 625': { var: 'buk dolu', buk: ['AMS 5599 (sac, levha) · DIN 17750', 'ASTM B443 · UNS N06625'], dolu: ['AMS 5666 (çubuk) · DIN 17752', 'ASTM B446 · UNS N06625'] },
    'Monel 400': { var: 'buk dolu', buk: ['DIN 17750 (sac, levha)', 'ASTM B127 · UNS N04400'], dolu: ['DIN 17752 (çubuk)', 'ASTM B164 · UNS N04400'] },
    'PA6G': { var: 'dolu', dolu: ['EN 15860 (yarı mamul: çubuk, levha, boru çubuk)', 'Ticari ad ile sipariş edilir'] },
    'POM-C': { var: 'dolu', dolu: ['EN 15860', 'Ticari ad ile sipariş edilir'] },
    'PE-UHMW': { var: 'dolu buk', buk: ['EN 15860 (levha)', 'Ticari ad ile sipariş edilir'], dolu: ['EN 15860', 'Ticari ad ile sipariş edilir'] },
    'PTFE': { var: 'dolu', dolu: ['EN 15860', 'Ticari ad ile sipariş edilir'] },
    'PEEK': { var: 'dolu', dolu: ['EN 15860', 'Ticari ad ile sipariş edilir'] }
  });
  Object.assign(MF.CE_UNS, { 'Ti Grade 2': 'R50400', 'Ti Grade 5': 'R56400', 'Cu-ETP': 'C11000', 'CuZn39Pb3': 'C38500', 'CuSn8': 'C52100', 'CuAl10Ni5Fe4': 'C63000', 'Inconel 718': 'N07718', 'Inconel 625': 'N06625', 'Monel 400': 'N04400' });

  // Aileye göre yüzey işlemi önerileri (kaplama listesinde olmayan aileler için)
  V.AILE_KAP = {
    titanyum: { metin: 'Titanyum genellikle kaplamasız kullanılır. Aşınma ve tutukluğu (galling) önlemek, renk kodlamak veya yüzeyi korumak için titanyum anodizasyonu (AMS 2488 Tip 2 / renkli Tip 3) uygulanır. Kaynak sonrası renk değişimi oksitlenme belirtisidir.', not: 'YÜZEY İŞLEMİ: AMS 2488 TİP 2 TİTANYUM ANODİZASYONU.' },
    bakir: { metin: 'Bakır alaşımlarında elektrik teması için kalay (ASTM B545) veya gümüş (ASTM B700), korozyon ve aşınma için nikel (ASTM B689) kaplama yaygındır. Pirinç dekoratif parçalarda nikel + krom kaplanır.', not: 'YÜZEY İŞLEMİ: ASTM B545 KALAY KAPLAMA, MİN. 5 µm.' },
    nikel: { metin: 'Nikel alaşımları kendiliğinden korozyona dayanıklıdır; genellikle kaplanmaz. Diş tutukluğunu önlemek için gümüş kaplama veya kuru film yağlayıcı uygulanabilir.', not: '' },
    plastik: { metin: 'Plastikler genellikle kaplanmaz. Renk için boyalı (siyah) yarı mamul seçilir. Kayma için MoS₂ / yağ / PTFE katkılı türler tercih edilir.', not: '' }
  };
  if (g.DATA) Object.assign(g.DATA.REF, V.REF2);
})(window);
