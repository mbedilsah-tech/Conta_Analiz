// Conta Analiz – Malzeme aileleri v2.1: döküm alüminyum, magnezyum, kompozit plakalar,
// CuSn12 döküm bronz, CuBe2 berilyumlu bakır, Ti Grade 23 (ELI), PA66-GF30.
// Değerler tipik veya standart minimum değerlerdir; kaynakları REF'te. "≈" ve "yaklaşık" ifadeleri doğrulanmamış tahmindir.
(function (g) {
  const V = g.MVERI;
  const MF = g.MFORM;
  const ara = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);

  Object.assign(V.REF2, {
    ac42100: { kisa: 'EN AC-42100 (EN 1706)', ad: 'EN AC-42100 [AlSi7Mg0,3] T6 kokil döküm (EN 1706): Rm 290, Rp0,2 210 MPa, A %4, 90 HBW. Si %6,5–7,5. A356.0 ile aynı ailedir.', url: 'https://alloys-handbook-new.pages.dev/alloys/en-ac-42100.html' },
    ac42100b: { kisa: 'MakeItFrom EN AC-42100-T6', ad: 'MakeItFrom – EN AC-42100-T6: Rm 290 MPa, en yüksek mekanik kullanım sıcaklığı ≈ 170 °C; Matmatch: E 73 GPa (EN 1706).', url: 'https://www.makeitfrom.com/material-properties/EN-AC-42100-T6-Cast-Aluminum' },
    mgAz: { kisa: 'AZ31B / AZ91D', ad: 'MakeItFrom – AZ31B-H24 ve AZ91D karşılaştırması: AZ31B-H24 Rm 270, Rp 180 MPa, A %8,3, E 45 GPa, ısıl iletkenlik 100 W/m·K; AZ91D Rm 160–220, Rp 80–130 MPa (yerleşik), 78 W/m·K; en yüksek kullanım 150 / 130 °C.', url: 'https://www.makeitfrom.com/compare/AZ31B-H24-Magnesium/AZ91D-M11916-Magnesium' },
    mgTms: { kisa: 'TMS – Magnezyum özellikleri', ad: 'TMS – Basınçlı döküm magnezyum (AZ91D) ile Al 380, A356-T6 ve PA-GF30 karşılaştırması: AZ91D Rm 230, Rp 150 MPa, A %3, E 45 GPa.', url: 'https://tms.org/Communities/FTAttachments/Material%20Properties%20of%20Magnesium.pdf' },
    cc483k: { kisa: 'CuSn12 CC483K', ad: 'Alumeco veri sayfası – CuSn12 (CC483K), EN 1982: sürekli döküm (GC) Rm ≥ 300, Rp0,2 ≥ 150 MPa, A ≥ %6, ≥ 90 HBW; santrifüj (GZ) Rm ≥ 280 MPa.', url: 'https://www.metalcentergroup.fi/media/2crp1tgl/cc483k-version1.pdf' },
    cube2: { kisa: 'CuBe2 CW101C', ad: 'CuBe2 veri sayfası: yaşlandırılmış hâl Rp0,2 1000–1250, Rm 1150–1370 MPa, A %4–10, 350–420 HV; E 125–130 GPa; genleşme 16,7·10⁻⁶/K. Yoğunluk 8,3 g/cm³, %23 IACS (Matmatch, EN 1652).', url: 'https://www.scribd.com/document/456717604/CuBe2' },
    cubeTox: { kisa: 'Berilyum toksisitesi', ad: 'Berilyumlu bakır: en yüksek dayanımlı bakır alaşımı (C17200); işlemede oluşan berilyum tozu/dumanı solunursa zararlıdır – yaş işleme ve toz emme gerekir.', url: 'https://en.wikipedia.org/wiki/Beryllium_copper' },
    tiGr23: { kisa: 'Ti Grade 23 (ASTM F136)', ad: 'ASTM F136 / ISO 5832-3 – Ti-6Al-4V ELI (UNS R56401, 3.7165): Rm ≥ 860, Rp0,2 ≥ 795 MPa, A ≥ %10. O ≤ 0,13, Fe ≤ 0,25, C ≤ 0,08, N ≤ 0,05, H ≤ 0,012 %.', url: 'https://www.fwmetals.com/materials/titanium/ti-6al-4v-eli' },
    tiGr23b: { kisa: 'Alloys Intl. Ti 6Al-4V ELI', ad: 'Ti 6Al-4V ELI: E 113,8 GPa; AMS 4907 (sac/levha), AMS 4930 (çubuk), ASTM F136; kriyojenik kaplarda ve implantlarda kullanılır.', url: 'https://alloysintl.com/?p=6260' },
    pa66gf: { kisa: 'Sustamid 66 GF30 (yarı mamul)', ad: 'Röchling Sustamid 66 GF30 (çubuk/levha): yoğunluk 1,32 g/cm³, akmada çekme 85 MPa, E 4500 MPa, ısıl iletkenlik 0,24 W/m·K, HDT 150 °C, kısa süre en çok 200 °C, su emme %1,7.', url: 'https://www.roechling.com/industrial/materials/thermoplastics/engineering-plastics/pa/pa-66/sustamid-66-gf-30-black-591030' },
    pa66gfE: { kisa: 'Zytel PA66-GF30 (enjeksiyon)', ad: 'DuPont Zytel 70G30HSLR (PA66-GF30, CAMPUS): kuru / koşullandırılmış – E 10000 / 7000 MPa, kopma 200 / 130 MPa, kopma uzaması %3 / 5 (ISO 527).', url: 'https://www.protolabs.com/media/talj10zw/zytel-70g30hslr-bk-30-glass-fibre-black.pdf' },
    acpKomp: { kisa: 'ACP – kompozit özellikleri', ad: 'ACP Composites – Karbon/cam elyaf epoksi laminat tablosu (0/90 dokuma, Vf %50, kuru, oda sıcaklığı): standart karbon dokuma E 70 GPa, çekme 600 MPa, yoğunluk 1,6; E-cam dokuma E 25 GPa, çekme 440 MPa, yoğunluk 1,9. ±45° yönünde değerler çok düşer.', url: 'https://acpcomposites.com/wp-content/uploads/2023/12/Mechanical-Properties-of-Carbon-Fiber-Composite-Materials.pdf' },
    iso3522: { kisa: 'ISO 3522 / EN 1706', ad: 'ISO 3522 – Alüminyum döküm alaşımları: bileşim ve mekanik özellikler (Avrupa karşılığı EN 1706).', url: ara('ISO 3522 aluminium castings chemical composition mechanical properties') },
    isoMg: { kisa: 'ISO 16220 / ISO 3116', ad: 'ISO 16220 – Magnezyum alaşımı ingot ve dökümler; ISO 3116 – dövme magnezyum alaşımları. Avrupa döküm standardı EN 1753 (EN-MC21120 = AZ91).', url: ara('ISO 16220 magnesium alloys castings EN 1753 MC21120') },
    astmMg: { kisa: 'ASTM B90 / B107 / B94', ad: 'ASTM B90 (Mg sac ve levha), ASTM B107 (Mg ekstrüzyon çubuk/profil), ASTM B94 (Mg basınçlı döküm).', url: ara('ASTM B90 B107 B94 magnesium AZ31B AZ91D') },
    en1982: { kisa: 'EN 1982 / ISO 1338', ad: 'EN 1982 – Bakır alaşımı dökümler (CC… numaraları); ISO 1338 – dökme bakır alaşımları.', url: ara('EN 1982 CC483K CuSn12 ISO 1338') },
    isoKomp: { kisa: 'ISO 527-4 / -5, ISO 14125', ad: 'Elyaf takviyeli kompozit deneyleri: çekme ISO 527-4 (dokuma/çok yönlü) ve ISO 527-5 (tek yönlü), eğilme ISO 14125; ABD’de ASTM D3039.', url: ara('ISO 527-4 ISO 527-5 ISO 14125 composite testing') },
    milMg: { kisa: 'MIL-DTL-3171 / AMS 2466', ad: 'Magnezyum yüzey işlemleri: MIL-DTL-3171 (kimyasal dönüşüm, korozyon önleme), AMS 2466 (sert anodik kaplama, HAE). Magnezyum her zaman kaplanıp boyanmalıdır.', url: ara('MIL-DTL-3171 magnesium conversion coating AMS 2466') }
  });

  // Aileler
  V.AILE.splice(1, 0, { id: 'dokumal', ad: 'Döküm alüminyum', ikon: '🔷', ozet: 'Kum / kokil döküm gövde, braket' });
  V.AILE.push(
    { id: 'magnezyum', ad: 'Magnezyum', ikon: '🟩', ozet: 'En hafif yapı metali (1,8 g/cm³)' },
    { id: 'kompozit', ad: 'Kompozit plakalar', ikon: '🟨', ozet: 'Karbon (CFRP) ve cam (GFRP) elyaf' }
  );
  V.CELIK_GRUP.push(
    { id: 'aldok', aile: 'dokumal', g: 'Al-Si döküm alaşımları', ozet: 'Isıl işlemli (T6) döküm: gövde, jant, braket, pompa gövdesi.', ornek: 'EN AC-42100 (A356)' },
    { id: 'cube', aile: 'bakir', g: 'Yüksek dayanımlı bakır', ozet: 'Yaşlandırma ile çeliğe yakın dayanım; yay ve kıvılcımsız alet.', ornek: 'CuBe2 (CW101C)' },
    { id: 'mgdov', aile: 'magnezyum', g: 'Dövme magnezyum (sac, çubuk)', ozet: 'Hafif sac ve profil; sıcak şekillendirilir.', ornek: 'AZ31B' },
    { id: 'mgdok', aile: 'magnezyum', g: 'Döküm magnezyum', ozet: 'Basınçlı döküm gövde ve kapaklar.', ornek: 'AZ91D' },
    { id: 'pdolgu', aile: 'plastik', g: 'Cam elyaf takviyeli plastikler', ozet: 'Daha rijit ve ölçü kararlı; kayma özelliği zayıf.', ornek: 'PA66-GF30' },
    { id: 'kfrp', aile: 'kompozit', g: 'Elyaf takviyeli plakalar', ozet: 'Çok hafif ve rijit plaka; delme/kesme ile işlenir.', ornek: 'CFRP, GFRP' }
  );

  const yeni = [
    { kod: 'EN AC-42100', ara: ['A356', 'A356.0', 'AlSi7Mg0,3', 'AlSi7Mg0.3', '42100', 'G-AlSi7Mg', 'döküm alüminyum', 'A13560'], wnr: 'AlSi7Mg0,3', aisi: 'A356.0 · UNS A13560', gid: 'aldok', grup: 'Al-Si-Mg döküm, T6', std: 'EN 1706', ref: 'ac42100', rho: 2.67, E: 73, Rm: 290, Rp: 210, A: 4, k: 150, cte: 21.5, tMax: 170,
      p: { isl: 3, kay: 3, kor: 4, ist: 4, sek: 1 }, bul: 4, mal: 2, manyetik: false,
      kullanim: 'Döküm gövde, braket, pompa ve vana gövdesi, jant, havacılık ve motor parçaları; karmaşık şekilli parçalar.', not: 'Değerler EN 1706 kokil (KM) T6 minimumlarıdır; kum dökümde (SM) daha düşüktür. Isıl iletkenlik yaklaşıktır. Si yüksek olduğu için eloksal gri ve düzensiz olur; kromat + boya tercih edilir. Döküm boşluğu (porozite) olabilir: sızdırmazlık yüzeyinde emprenye (vakumlu reçine) isteyin.' },
    { kod: 'AZ31B', ara: ['magnezyum', 'AZ31', 'M11311', '3.5312', 'MgAl3Zn1'], wnr: '3.5312', aisi: 'UNS M11311', gid: 'mgdov', grup: 'Mg-Al-Zn dövme, H24', std: 'ASTM B90 / B107', ref: 'mgAz', rho: 1.77, E: 45, Rm: 270, Rp: 180, A: 8, k: 100, cte: 26, tMax: 150,
      p: { isl: 5, kay: 3, kor: 1, ist: 1, sek: 2 }, bul: 2, mal: 3, manyetik: false,
      kullanim: 'Çok hafif kapak, gövde ve braket; elektronik muhafaza, taşınabilir cihaz, uçan sistemler.', not: 'H24 hâli (sac). Korozyona çok zayıftır ve galvanik serinin en ucundadır: mutlaka dönüşüm kaplama + boya, diğer metallerle temasta yalıtım gerekir. Talaşı yanıcıdır: keskin takım, ince talaş biriktirmeyin, su bazlı soğutucudan kaçının; yangında suyla söndürülmez (D sınıfı söndürücü).' },
    { kod: 'AZ91D', ara: ['magnezyum döküm', 'AZ91', 'M11916', 'MC21120', 'MgAl9Zn1'], wnr: 'EN-MC21120', aisi: 'UNS M11916', gid: 'mgdok', grup: 'Mg-Al-Zn basınçlı döküm', std: 'EN 1753 · ASTM B94', ref: 'mgTms', rho: 1.81, E: 45, Rm: 230, Rp: 150, A: 3, k: 78, cte: 27, tMax: 130,
      p: { isl: 5, kay: 1, kor: 2, ist: 1, sek: 1 }, bul: 2, mal: 3, manyetik: false,
      kullanim: 'Basınçlı döküm gövde, direksiyon iskeleti, dişli kutusu kapağı, elektronik kasa.', not: 'En yaygın Mg döküm alaşımı; ayrı dökülmüş numune değerleri tipiktir. 120–130 °C üzerinde sürünme başlar. Korozyon ve talaş yangını uyarıları AZ31B ile aynıdır.' },
    { kod: 'CuSn12', ara: ['döküm bronz', 'kalay bronzu', 'CC483K', 'G-CuSn12', 'C90800', 'burç bronzu'], wnr: 'CC483K', aisi: 'UNS C90800 (≈)', gid: 'bronz', grup: 'Döküm kalay bronzu', std: 'EN 1982', ref: 'cc483k', rho: 8.7, E: 100, Rm: 300, Rp: 150, A: 6, k: 55, cte: 18.5, tMax: 250,
      p: { isl: 3, kay: 1, kor: 4, ist: 1, sek: 1 }, bul: 4, mal: 4, manyetik: false,
      kullanim: 'Ağır yüklü kaymalı yatak ve burç, sonsuz vida dişlisi, somun (trapez mil somunu), valf yuvası.', not: 'Değerler EN 1982 sürekli döküm (GC) minimumları. Yoğunluk, E ve ısıl değerler yaklaşıktır. Sürekli döküm çubuk/boru olarak hazır bulunur; burç bu stoktan işlenir. Çelik mil ile iyi çalışır, yağlama ister.' },
    { kod: 'CuBe2', ara: ['berilyumlu bakır', 'berilyum bakır', 'CW101C', 'C17200', 'BeCu', 'CuBe'], wnr: 'CW101C', aisi: 'UNS C17200', gid: 'cube', grup: 'Berilyumlu bakır, yaşlandırılmış', std: 'EN 12163 / EN 1652', ref: 'cube2', rho: 8.3, E: 128, Rm: 1150, Rp: 1000, A: 4, k: 105, cte: 17, tMax: 200,
      p: { isl: 3, kay: 1, kor: 4, ist: 5, sek: 4 }, bul: 2, mal: 5, manyetik: false,
      kullanim: 'Yay, kontak ve konnektör yayı, kıvılcım çıkarmayan alet, kalıp insertleri, yüksek dayanımlı iletken parçalar.', not: 'Yumuşak (çözeltiye alınmış) hâlde şekillendirilir, sonra yaşlandırılır: değerler yaşlandırılmış hâl alt sınırları. Isıl iletkenlik ve kullanım sıcaklığı yaklaşıktır. İşlerken berilyum tozu/dumanı oluşur: yaş işleme ve toz emme şart; taşlama ve kaynak dumanı tehlikelidir.' },
    { kod: 'Ti Grade 23', ara: ['titanyum ELI', 'Ti6Al4V ELI', 'Ti-6Al-4V ELI', 'Grade 23', 'Gr23', 'R56401', 'F136'], wnr: '3.7165', aisi: 'UNS R56401 · Ti6Al4V ELI', gid: 'ti', grup: 'Titanyum alaşımı ELI (α-β)', std: 'ASTM F136 · ISO 5832-3', ref: 'tiGr23', rho: 4.43, E: 114, Rm: 860, Rp: 795, A: 10, k: 7.1, cte: 8.6, tMax: 350,
      p: { isl: 1, kay: 3, kor: 5, ist: 4, sek: 1 }, bul: 2, mal: 5, manyetik: false,
      kullanim: 'Medikal implant ve cerrahi alet, kriyojenik kap ve bağlantılar, yorulma kritik havacılık parçaları.', not: 'Grade 5’in düşük ara-element (O, Fe, C, N) sürümüdür: biraz daha düşük dayanım, daha yüksek tokluk ve düşük sıcaklıkta daha iyi süneklik. Değerler ASTM F136 tavlı minimumları; ısıl iletkenlik ve sıcaklık sınırı Grade 5’ten alınmış yaklaşık değerlerdir.' },
    { kod: 'PA66-GF30', ara: ['PA66 GF30', 'cam elyaflı naylon', 'cam takviyeli poliamid', 'Sustamid 66 GF30', 'TECAMID 66 GF30', 'GF30'], wnr: 'PA66-GF30', aisi: '—', gid: 'pdolgu', grup: 'Poliamid 66, %30 cam elyaf', std: 'EN 15860', ref: 'pa66gf', rho: 1.32, E: 4.5, Rm: 85, Rp: 85, A: 5, k: 0.24, cte: 30, tMax: 130,
      p: { isl: 3, kay: 1, kor: 3, ist: 3, sek: 4 }, bul: 3, mal: 3, manyetik: false,
      kullanim: 'Rijit ve ölçü kararlı braket, izolatör, dişli gövdesi, fikstür parçası; ısı altında yük taşıyan plastik parçalar.', not: 'Değerler talaşlı işleme yarı mamulü (çubuk/levha) içindir. Aynı malzeme enjeksiyon kalıplamada çok daha yüksek değer verir (kuru: 200 MPa, E 10 GPa; nemli: 130 MPa, 7 GPa – DuPont Zytel). Genleşme ve sürekli kullanım sıcaklığı yaklaşıktır. Cam elyaf takımı aşındırır: karbür/elmas takım kullanın.' },
    { kod: 'CFRP', ara: ['karbon fiber', 'karbon elyaf', 'carbon fiber', 'karbon plaka', 'CFK'], wnr: 'Karbon/epoksi', aisi: '—', gid: 'kfrp', grup: 'Karbon elyaf/epoksi, 0/90 dokuma', std: 'Standart yok (laminat tanımı ile)', ref: 'acpKomp', rho: 1.6, E: 70, Rm: 600, Rp: 600, A: 0.85, k: 5, cte: 2, tMax: 100,
      p: { isl: 2, kay: 3, kor: 5, ist: 4, sek: 1 }, bul: 3, mal: 5, manyetik: false,
      kullanim: 'Çok hafif ve rijit plaka: drone/roket gövde paneli, robot kolu, fikstür, spor ekipmanı.', not: 'Değerler 0/90 dokuma, Vf %50, 0° yönündedir; 45° yönünde E ve dayanım çok düşer. Akma yoktur: Rp yerine kopma dayanımı yazıldı (A = kopma uzaması). Isıl iletkenlik, genleşme ve sıcaklık sınırı (reçineye bağlı) yaklaşıktır. Alüminyumla doğrudan temas galvanik korozyon yapar (karbon soy uçtadır): araya cam elyaf kat veya yalıtım koyun.' },
    { kod: 'GFRP', ara: ['cam elyaf', 'fiberglas', 'cam fiber', 'FR4', 'GFK', 'glass fiber'], wnr: 'E-cam/epoksi', aisi: '—', gid: 'kfrp', grup: 'E-cam elyaf/epoksi, 0/90 dokuma', std: 'Standart yok (laminat tanımı ile)', ref: 'acpKomp', rho: 1.9, E: 25, Rm: 440, Rp: 440, A: 1.75, k: 0.3, cte: 12, tMax: 100,
      p: { isl: 3, kay: 3, kor: 5, ist: 3, sek: 1 }, bul: 4, mal: 2, manyetik: false,
      kullanim: 'Elektrik yalıtımlı plaka, anten kapağı (radyo dalgasını geçirir), hafif panel, izolasyon pulu, gövde kaplaması.', not: 'Değerler 0/90 dokuma, Vf %50, 0° yönündedir. Akma yoktur: Rp yerine kopma dayanımı yazıldı. Elektriği iletmez, radyo dalgasını geçirir. Isıl değerler yaklaşıktır. FR4 (elektronik kart) bu ailenin alev geciktiricili türüdür.' }
  ];
  yeni.forEach(m => { if (!V.CELIK.some(x => x.kod === m.kod)) V.CELIK.push(m); });
  const SIRA = V.CELIK_GRUP.map(x => x.id);
  V.CELIK.sort((a, b) => SIRA.indexOf(a.gid) - SIRA.indexOf(b.gid));

  const BK = {
    'EN AC-42100': [1, 'Bükülmez (döküm)', 'Döküm parça şekil verilerek değil, dökülerek elde edilir.'],
    'AZ31B': [2, '≈ 5–8 t oda sıcaklığında; genellikle 200–300 °C’de sıcak bükülür – yaklaşık', 'Magnezyum oda sıcaklığında zor şekillenir (sıkı paket kafes yapısı).'],
    'AZ91D': [1, 'Bükülmez (döküm)', ''],
    'CuSn12': [1, 'Bükülmez (döküm)', ''],
    'CuBe2': [4, 'Yumuşak hâlde ≈ 0–1 t; yaşlandırma sonrası bükülmez – yaklaşık', 'Önce bük, sonra yaşlandır.'],
    'Ti Grade 23': [1, '≈ 4,5–5 t; genelde sıcak şekillendirilir – yaklaşık', 'Grade 5 ile benzer.'],
    'PA66-GF30': [1, 'Bükülmez (talaşlı işlenir)', ''],
    'CFRP': [1, 'Bükülmez (kalıpta şekil verilir)', 'Kür olmuş plaka bükülmez; eğri parça kalıpta laminasyonla yapılır.'],
    'GFRP': [1, 'Bükülmez (kalıpta şekil verilir)', '']
  };
  V.CELIK.forEach(m => { if (!m.buk && BK[m.kod]) { const b = BK[m.kod]; m.buk = { p: b[0], r: b[1], n: b[2], ref: m.ref }; m.p.buk = b[0]; } });

  Object.assign(MF.CE_FORM, {
    'EN AC-42100': { var: 'dokum', dokum: ['EN 1706 (Al döküm) – kokil KM / kum SM, T6', 'ASTM B108 (kokil) / B26 (kum) A356.0-T6'] },
    'AZ31B': { var: 'buk dolu profil', buk: ['ASTM B90 (sac, levha)', 'ASTM B90 AZ31B'], dolu: ['ASTM B107 (ekstrüzyon çubuk) · levha B90', 'ASTM B107 AZ31B'], profil: ['ASTM B107 (ekstrüzyon profil)', 'ASTM B107 AZ31B'] },
    'AZ91D': { var: 'dokum', dokum: ['EN 1753 (EN-MC21120) basınçlı döküm', 'ASTM B94 AZ91D'] },
    'CuSn12': { var: 'dokum', dokum: ['EN 1982 (CC483K) – GC sürekli / GZ santrifüj döküm', 'ASTM B505 C90800 (≈, sürekli döküm)'] },
    'CuBe2': { var: 'buk dolu', buk: ['EN 1652 (levha) / EN 1654 (şerit)', 'ASTM B194 C17200'], dolu: ['EN 12163 (çubuk)', 'ASTM B196 C17200'] },
    'Ti Grade 23': { var: 'buk dolu', buk: ['ASTM F136 · AMS 4907 (sac, levha)', 'ASTM B265 Grade 23'], dolu: ['ASTM F136 · AMS 4930 (çubuk)', 'ASTM B348 Grade 23'] },
    'PA66-GF30': { var: 'dolu', dolu: ['EN 15860 (yarı mamul: çubuk, levha)', 'Ticari ad ile (ör. Sustamid / TECAMID 66 GF30)'] },
    'CFRP': { var: 'dolu', dolu: ['Plaka: elyaf, reçine, dizilim, kalınlık ve Vf ile tanımlanır', 'Deney: ASTM D3039 / ISO 527-4'] },
    'GFRP': { var: 'dolu', dolu: ['Plaka: elyaf, reçine, dizilim, kalınlık ve Vf ile tanımlanır (FR4: IEC 61249-2-7)', 'Deney: ASTM D3039 / ISO 527-4'] }
  });
  Object.assign(MF.CE_UNS, { 'EN AC-42100': 'A13560 (A356.0)', 'AZ31B': 'M11311', 'AZ91D': 'M11916', 'CuSn12': 'C90800 (≈)', 'CuBe2': 'C17200', 'Ti Grade 23': 'R56401' });

  // Kompozit ve döküm için teknik resim notu
  const eskiNot = MF.malzNot;
  MF.malzNot = function (m, al, form, en) {
    const a = (V.CELIK_GRUP.find(x => x.id === m.gid) || {}).aile;
    if (!al && a === 'kompozit') {
      const lif = m.kod === 'CFRP' ? (en ? 'CARBON FIBRE' : 'KARBON ELYAF') : (en ? 'E-GLASS FIBRE' : 'E-CAM ELYAF');
      return en ? `MATERIAL: ${m.kod} LAMINATE, ${lif}/EPOXY, [0/90] WOVEN, Vf ≈ 50 %, THICKNESS AS DRAWN.`
        : `MALZEME: ${m.kod} LAMİNAT, ${lif}/EPOKSİ, [0/90] DOKUMA, Vf ≈ %50, KALINLIK RESİMDEKİ GİBİ.`;
    }
    if (!al && m.kod === 'EN AC-42100') return en ? 'MATERIAL: EN AC-42100 T6 [AlSi7Mg0,3] PER EN 1706, PERMANENT MOULD (KM) (EQUIV. A356.0-T6, ASTM B108).' : 'MALZEME: EN AC-42100 T6 [AlSi7Mg0,3] – EN 1706, KOKİL DÖKÜM (KM) (EŞDEĞER A356.0-T6, ASTM B108).';
    if (!al && m.kod === 'CuSn12') return en ? 'MATERIAL: CuSn12-C-GC (CC483K) PER EN 1982.' : 'MALZEME: CuSn12-C-GC (CC483K) – EN 1982, SÜREKLİ DÖKÜM.';
    if (!al && m.kod === 'AZ91D') return en ? 'MATERIAL: MAGNESIUM ALLOY AZ91D (EN-MC21120) PER EN 1753 / ASTM B94.' : 'MALZEME: MAGNEZYUM AZ91D (EN-MC21120) – EN 1753 / ASTM B94.';
    return eskiNot(m, al, form, en);
  };

  V.AILE_KAP = Object.assign(V.AILE_KAP || {}, {
    dokumal: { metin: 'Döküm alüminyumda en yaygın yüzey işlemi kromat dönüşüm kaplama (MIL-DTL-5541 Tip II) ve üstüne boyadır. Si oranı yüksek olduğu için eloksal gri-siyah ve düzensiz olur, dekoratif eloksal önerilmez. Sızdırmazlık için emprenye (vakum reçine) eklenebilir.', not: 'YÜZEY İŞLEMİ: MIL-DTL-5541 TİP II CLASS 1A KİMYASAL DÖNÜŞÜM KAPLAMA + BOYA.' },
    magnezyum: { metin: 'Magnezyum kaplamasız kullanılmaz. Kimyasal dönüşüm (MIL-DTL-3171) + astar + boya en yaygın sistemdir; aşınma için sert anodik kaplama (AMS 2466). Çelik, paslanmaz, bakır ve karbon fiberle temasta mutlaka yalıtım (boya, conta, plastik pul) kullanın.', not: 'YÜZEY İŞLEMİ: MIL-DTL-3171 KİMYASAL DÖNÜŞÜM KAPLAMA + EPOKSİ ASTAR + SON KAT BOYA.' },
    kompozit: { metin: 'Kompozitler kaplanmaz; dış ortamda UV’ye karşı boya/vernik uygulanır. Kesilen ve delinen kenarlar reçine ile kapatılmalıdır (nem girişini önler). Karbon fiber–alüminyum temasında araya cam elyaf kat veya yalıtım konur.', not: '' }
  });

  // ISO karşılıkları
  if (g.KODLAR) Object.assign(g.KODLAR.ISO_CE, {
    'EN AC-42100': ['AlSi7Mg0,3', 'ISO 3522', 'iso3522'], 'AZ31B': ['MgAl3Zn1 (WD21151)', 'ISO 3116', 'isoMg'], 'AZ91D': ['MgAl9Zn1(A)', 'ISO 16220', 'isoMg'],
    'CuSn12': ['CuSn12', 'ISO 1338', 'en1982'], 'Ti Grade 23': ['Ti-6Al-4V ELI', 'ISO 5832-3', 'iso5832'], 'PA66-GF30': ['PA66-GF30', 'ISO 1043-1 / -2', 'iso1043'],
    'CFRP': ['CF/EP (karbon/epoksi)', 'ISO 1043-2 kısaltma · deney ISO 527-4', 'isoKomp'], 'GFRP': ['GF/EP (cam/epoksi)', 'ISO 1043-2 kısaltma · deney ISO 527-4', 'isoKomp']
  });

  if (g.DATA) Object.assign(g.DATA.REF, V.REF2);
})(window);
