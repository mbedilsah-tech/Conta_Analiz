// Conta Analiz – Malzeme seçimi v1.8: ek alüminyum alaşımları, ürün şekline göre
// EN / ASTM ürün standartları ve ters arama (ASTM / UNS / W.Nr → malzeme).
(function (g) {
  const V = g.MVERI;
  const U = () => g.UI;

  Object.assign(V.REF2, {
    asmTip: { kisa: 'ASM tipik değerler', ad: 'ASM International / Aluminum Association – “Typical mechanical properties of wrought aluminum alloys” (Rm, Rp0,2, uzama, HB; ksi). Yeni eklenen alaşımların dayanım değerleri bu tablodan MPa’ya çevrildi.', url: 'https://materialsdata.nist.gov/bitstream/handle/11115/186/Understanding%20Temper%20Designation.pdf?sequence=3' },
    enAlUrun: { kisa: 'EN alüminyum ürün standartları', ad: 'EN 485-1/-2/-3/-4 (sac, şerit, plaka), EN 754 (soğuk çekilmiş çubuk ve boru), EN 755 (ekstrüzyon çubuk, boru, profil), EN 586 (dövme); kimyasal bileşim EN 573-3, temper EN 515.', url: 'https://european-aluminium.eu/wp-content/uploads/2022/08/2021-catalogue-of-european-standards-in-the-aluminium-and-aluminium-alloys-field-1.pdf' },
    en485: { kisa: 'EN 485-2', ad: 'EN 485-2 – Alüminyum sac, şerit ve plaka: mekanik özellikler (EN 485-1 teslim şartları, EN 485-3 sıcak haddelenmiş tolerans, EN 485-4 soğuk haddelenmiş tolerans).', url: 'https://www.evs.ee/en/evs-en-485-2-2016-a1-2018-consolidated' },
    en755: { kisa: 'EN 755-2', ad: 'EN 755 – Ekstrüzyon çubuk, boru ve profil: Bölüm 1 teslim şartları, Bölüm 2 mekanik özellikler, Bölüm 3–9 ölçü ve şekil toleransları (Bölüm 9: profiller).', url: 'https://knowledge.bsigroup.com/products/aluminium-and-aluminium-alloys-extruded-rod-bar-tube-and-profiles-mechanical-properties-4' },
    enCelikUrun: { kisa: 'EN çelik ürün standartları', ad: 'Çelik ürün ölçü/teslim standartları: EN 10029 (≥ 3 mm sıcak haddelenmiş levha toleransı), EN 10051 (sıcak haddelenmiş sac/şerit), EN 10131 (soğuk haddelenmiş sac), EN 10060 (sıcak haddelenmiş yuvarlak çubuk), EN 10277 (parlak çelik teslim şartları), EN 10278 (parlak çubuk toleransı), EN 10365 (I/H/U profiller), EN ISO 9445 (paslanmaz soğuk haddelenmiş toleranslar).', url: 'https://www.steelnumber.com/en/' }
  });

  // ---------- Ek alüminyum alaşımları (dayanım: ASM tipik değerleri) ----------
  const ksi = x => Math.round(x * 6.895);
  const yeni = [
    ['1100', 'H14', 'EN AW-1100', 'Al99,0Cu', '—', 1, 2.71, 69, 18, 17, 9, 222, 23.6, 150, { isl: 1, kay: 5, kor: 5, elk: 5, sek: 5 }, 3, 1, 'Sac, şerit',
      'Sac işleri, ısı değiştirici kanatçığı, tabela, derin çekme, kimya ve gıda kapları.', 'Ticari saf alüminyum (%99,0); 1050A’ya göre biraz daha dayanıklı. Talaşlı işlemeye uygun değil. Türkiye’de 1050A daha kolay bulunur.'],
    ['1350', 'H14', 'EN AW-1350', 'EAl99,5', '3.0257', 1, 2.70, 69, 16, 14, 6, 234, 23.8, 150, { isl: 1, kay: 5, kor: 5, elk: 4, sek: 5 }, 3, 2, 'Bara, tel, şerit',
      'Elektrik iletkeni: bara, iletken tel, trafo sargı şeridi.', 'Elektrik iletimi için özel saflık kontrollü “EC” kalitesi; iletkenlik en yüksek Al kalitelerinden. Dayanım çok düşük.'],
    ['2219', 'T87', 'EN AW-2219', 'AlCu6Mn', '—', 2, 2.84, 73, 69, 57, 10, 121, 22.3, 250, { isl: 4, kay: 3, kor: 2, elk: 2, sek: 2 }, 1, 4, 'Plaka, dövme',
      'Kriyojenik yakıt tankları, roket ve uzay yapıları, yüksek sıcaklıkta çalışan kaynaklı parçalar.', '2xxx içinde kaynağa en uygun alaşım; sıcaklıkta dayanımını diğer Al’lerden iyi korur. Koruyucu kaplama ister. Türkiye’de stokta nadir.'],
    ['3004', 'H32', 'EN AW-3004', 'AlMn1Mg1', '—', 3, 2.72, 69, 31, 25, 10, 162, 23.9, 150, { isl: 2, kay: 5, kor: 5, elk: 3, sek: 4 }, 3, 1, 'Sac, şerit',
      'İçecek kutusu gövdesi, çatı ve cephe sacı, depolama tankı.', '3003’e magnezyum eklenmiş hâli: biraz daha dayanıklı, şekillendirme ve korozyon dayanımı iyi.'],
    ['3105', 'H14', 'EN AW-3105', 'AlMn0,5Mg0,5', '—', 3, 2.72, 69, 25, 22, 5, 173, 23.6, 150, { isl: 2, kay: 5, kor: 5, elk: 3, sek: 4 }, 3, 1, 'Sac, şerit (boyalı rulo)',
      'Boyalı cephe ve çatı sacı, panjur, oluk, kapak.', 'Genellikle fabrikada boyanmış rulo olarak satılır. Dayanım düşük, şekillendirme iyi.'],
    ['5086', 'H32 / H116', 'EN AW-5086', 'AlMg4', '3.3545', 5, 2.66, 71, 42, 30, 12, 127, 23.8, 65, { isl: 2, kay: 5, kor: 5, elk: 4, sek: 3 }, 3, 3, 'Sac, plaka',
      'Tekne gövdesi, deniz yapıları, basınçlı kap, tank kamyonu.', '5083’e yakın, biraz daha düşük dayanımlı denizcilik alaşımı. H116 deniz ortamında katmanlı korozyona karşı test edilmiş temperdir.'],
    ['5154A', 'H32', 'EN AW-5154A', 'AlMg3,5(A)', '—', 5, 2.66, 70, 39, 30, 15, 125, 23.9, 65, { isl: 2, kay: 5, kor: 5, elk: 4, sek: 4 }, 2, 3, 'Sac, kaynak teli',
      'Kaynaklı tank ve basınçlı kap, tekne üst yapısı; ayrıca 5xxx kaynak teli (ER5154).', 'Mg oranı 5052 ile 5083 arasında. Dayanım değerleri ASM tablosundaki 5154-H32 içindir.'],
    ['5454', 'H32', 'EN AW-5454', 'AlMg3Mn', '3.3537', 5, 2.69, 70, 40, 30, 10, 134, 23.6, 150, { isl: 2, kay: 5, kor: 5, elk: 4, sek: 4 }, 2, 3, 'Sac, plaka',
      'Tank kamyonu, kimyasal tank, 65 °C üstünde çalışan kaynaklı kaplar, jant.', '65 °C üstünde de kullanılabilen 5xxx alaşımı (Mg < %3, hassasiyet riski düşük).'],
    ['6101', 'T6', 'EN AW-6101', 'EAlMgSi', '3.3207', 6, 2.70, 69, 32, 28, 15, 218, 23.4, 150, { isl: 3, kay: 4, kor: 4, elk: 4, sek: 3 }, 3, 2, 'Profil, bara',
      'Elektrik baraları ve iletken profiller (dayanım + iletkenlik).', 'Saf alüminyuma yakın iletkenlik, 1350’den çok daha yüksek dayanım.'],
    ['6262', 'T9', 'EN AW-6262', 'AlMg1SiPb', '—', 6, 2.72, 69, 58, 55, 10, 172, 23.4, 150, { isl: 5, kay: 2, kor: 4, elk: 4, sek: 2 }, 2, 3, 'Çekme çubuk',
      'Seri torna parçaları: bağlantı elemanı, fren pistonu, valf gövdesi, eloksallı küçük parçalar.', 'Otomat (kolay talaş kıran) 6xxx: 2011 kadar kolay işlenir ama eloksal ve korozyon dayanımı çok daha iyidir. Kurşun içerir (RoHS istisnası); kurşunsuz muadili 6026.'],
    ['6351', 'T6', 'EN AW-6351', 'AlSi1Mg0,5Mn', '—', 6, 2.71, 69, 45, 41, 14, 176, 23.4, 150, { isl: 4, kay: 4, kor: 4, elk: 3, sek: 3 }, 2, 2, 'Profil, çubuk, boru',
      'Yapısal profil ve boru, kamyon kasası, basınçlı hat.', '6082’ye çok yakın yapısal alaşım (Kuzey Amerika kaynaklı).'],
    ['7175', 'T74', 'EN AW-7175', 'AlZn5,5MgCu(B)', '—', 7, 2.80, 72, 76, 66, 11, 155, 23.4, 120, { isl: 4, kay: 1, kor: 3, elk: 2, sek: 1 }, 1, 5, 'Dövme, çubuk',
      'Havacılık dövme parçaları (iniş takımı, bağlantı parçaları).', '7075’in daha temiz (düşük Fe/Si) sürümü; tokluk ve gerilmeli korozyon dayanımı daha iyidir. Kaynaklanmaz.'],
    ['7475', 'T7351', 'EN AW-7475', 'AlZn5,5MgCu(A)', '—', 7, 2.81, 70, 72, 61, 13, 163, 23.2, 120, { isl: 4, kay: 1, kor: 3, elk: 2, sek: 1 }, 1, 5, 'Plaka, sac',
      'Uçak gövde ve kanat kaplaması, kırılma tokluğu kritik yapılar.', 'Yüksek kırılma tokluğu için geliştirilmiş 7075 türevi. Türkiye’de genelde yalnız havacılık tedarikçilerinde bulunur.']
  ];
  for (const r of yeni) {
    const [kod, temper, en, sembol, wnr, seri, rho, E, RmK, RpK, A, k, cte, tMax, p, bul, mal, urun, kullanim, not] = r;
    if (V.ALUMINYUM.some(x => x.kod === kod)) continue;
    V.ALUMINYUM.push({ kod, temper, en, sembol, wnr, seri, rho, E, Rm: ksi(RmK), Rp: ksi(RpK), A, k, cte, tMax, p, bul, mal, urun, kullanim, not, refDeger: 'asmTip' });
  }
  V.ALUMINYUM.sort((a, b) => a.seri - b.seri || a.kod.localeCompare(b.kod));

  // Bükülebilirlik (yenilerde) – United Aluminum tablosuna göre yaklaşık
  const YB = {
    '1100': [4, '0 (≤ 1,6 mm) · 1 t (3,2 mm) – 90°', 'H14 tablo değeri.'], '1350': [5, '≈ 0–1 t', 'Çok sünek; 1100 değerine yakın (yaklaşık).'],
    '2219': [2, '≈ 2024-T3 gibi 4–5 t (yaklaşık)', 'Yüksek dayanımlı 2xxx; O hâlinde bükülüp ısıl işlem önerilir.'],
    '3004': [4, '≈ 1 t (yaklaşık)', '3003 değerine yakın.'], '3105': [4, '≈ 1 t (yaklaşık)', 'Boyalı rulo sac; büküm için üretilir.'],
    '5086': [3, '≈ 5052-H32 gibi 1–1,5 t (yaklaşık)', 'Tabloda yok.'], '5154A': [3, '≈ 5052-H32 gibi 1–1,5 t (yaklaşık)', 'Tabloda yok.'], '5454': [3, '≈ 5052-H32 gibi 1–1,5 t (yaklaşık)', 'Tabloda yok.'],
    '6101': [3, '≈ 6061-T6 gibi 1,5–2,5 t (yaklaşık)', 'Bara bükümünde T4/O tercih edilir.'], '6262': [1, 'Bükme için uygun değil (T9)', 'Otomat çubuk alaşımı.'],
    '6351': [3, '≈ 6061-T6 gibi 1,5–2,5 t (yaklaşık)', 'Tabloda yok.'], '7175': [1, 'Bükme için uygun değil', 'Dövme alaşımı.'], '7475': [1, '≈ 7075-T6 gibi 5–6 t', 'T7351’de bükme pratik değildir.']
  };
  V.ALUMINYUM.forEach(m => { if (!m.buk && YB[m.kod]) { const b = YB[m.kod]; m.buk = { p: b[0], r: b[1], n: b[2], ref: 'ua' }; m.p.buk = b[0]; } });

  // ---------- Ürün şekilleri ----------
  // buk: büküm (sac/levha) · dolu: doludan işleme (plaka/blok/çubuk) · profil: ekstrüzyon / hadde profil
  const FORM = [
    ['buk', '🪚 Büküm – sac / levha', 'Sac keserek ve bükerek şekil verilecek (braket, kutu, kapak).'],
    ['dolu', '⚙️ Doludan işleme – plaka / çubuk', 'CNC frezede veya tornada dolu malzemeden boşaltılacak.'],
    ['profil', '📏 Profil – ekstrüzyon / hadde profil', 'Hazır profil (L, U, kutu, boru, özel kesit) kesilip birleştirilecek.']
  ];
  // Alüminyum: hangi ürün şekilleri piyasada var (EN 573-3 ürün şekilleri ve yaygın stok)
  const AL_VAR = {
    '1050A': 'buk dolu', '1100': 'buk', '1350': 'buk profil', '2011': 'dolu', '2014': 'dolu', '2017A': 'dolu', '2024': 'buk dolu', '2219': 'dolu',
    '3003': 'buk', '3004': 'buk', '3105': 'buk', '4032': 'dolu', '5005': 'buk', '5052': 'buk dolu', '5083': 'buk dolu profil', '5086': 'buk dolu', '5154A': 'buk',
    '5454': 'buk dolu', '5754': 'buk dolu profil', '6005A': 'profil', '6060': 'profil dolu', '6061': 'buk dolu profil', '6063': 'profil', '6082': 'dolu profil buk',
    '6101': 'profil', '6262': 'dolu', '6351': 'profil dolu', '7020': 'profil dolu', '7050': 'dolu', '7075': 'dolu buk', '7175': 'dolu', '7475': 'dolu buk'
  };
  // Temper önerisi (ürün şekline göre)
  const AL_TEMPER = {
    buk: { '1050A': 'H24 / H14', '1100': 'H14', '2024': 'O veya T3 (alclad sac)', '3003': 'H14', '5005': 'H24 / H34', '5052': 'H32', '5083': 'H111', '5086': 'H32', '5454': 'H32', '5754': 'H22 / H111', '6061': 'T4 (büküp T6’ya yaşlandırın) veya T6', '6082': 'T4 veya T6 (büyük yarıçap)', '7075': 'O (büküp ısıl işlem)', '7475': 'T761 sac' },
    dolu: { '2024': 'T351 plaka / T3511 çubuk', '5083': 'H111 / H112 plaka (döküm plaka 5083 de var)', '6061': 'T651 plaka / T6511 çubuk', '6082': 'T651 plaka / T6 çubuk', '7075': 'T651 plaka (gerilmeli korozyon riski varsa T7351)', '7050': 'T7451 plaka', '2011': 'T3 / T8 çekme çubuk', '2017A': 'T4 / T451', '2014': 'T651 / T6511', '6262': 'T9 / T6 çekme çubuk', '1050A': 'H112 (kalın plaka)', '5754': 'H111', '5052': 'H32 / H112' },
    profil: { '6060': 'T5 / T66', '6063': 'T5 / T6', '6005A': 'T6', '6082': 'T6', '6061': 'T6', '7020': 'T6', '6101': 'T6', '6351': 'T6', '5083': 'H112', '5754': 'H112', '1350': 'H112' }
  };
  function alStd(m, form) {
    const A9 = 'A9' + m.kod.replace(/[^0-9]/g, '');
    if (form === 'buk') return { en: 'EN 485-1 / EN 485-2 (sac, şerit, levha) · tolerans EN 485-4 (soğuk haddelenmiş)', enKisa: 'EN 485-2', astm: 'ASTM B209 (sac ve plaka)', uns: 'UNS ' + A9, ref: 'en485' };
    if (form === 'dolu') return { en: 'Plaka: EN 485-2 (tolerans EN 485-3 sıcak haddelenmiş) · Çubuk: EN 754-2 soğuk çekilmiş (tolerans EN 754-3) veya EN 755-2 ekstrüzyon (tolerans EN 755-3)', enKisa: m.urun.match(/^(Plaka|Levha)/i) ? 'EN 485-2' : 'EN 754-2 / EN 755-2', astm: 'Plaka: ASTM B209 · Çubuk: ASTM B211 (soğuk çekilmiş) / B221 (ekstrüzyon)', uns: 'UNS ' + A9, ref: 'enAlUrun' };
    return { en: 'EN 755-1 / EN 755-2 (ekstrüzyon profil, boru, çubuk) · tolerans EN 755-9 (profil); 6060/6063 hassas profil EN 12020-2', enKisa: 'EN 755-2', astm: 'ASTM B221 (ekstrüzyon) · boru B241 (dikişsiz)', uns: 'UNS ' + A9, ref: 'en755' };
  }

  // Çelik: ürün şekline göre EN ve ASTM
  const YAPI = { buk: ['EN 10025-2 · tolerans EN 10051 (sac < 3 mm) / EN 10029 (levha ≥ 3 mm)'], dolu: ['EN 10025-2 · yuvarlak EN 10060, lama EN 10058; parlak çubuk EN 10277 / EN 10278'], profil: ['EN 10025-2 · I/H/U profiller EN 10365, köşebent EN 10056-1'] };
  const ISLAH = { buk: ['EN ISO 683-1/-2 · levha toleransı EN 10029'], dolu: ['EN ISO 683-1/-2 · yuvarlak EN 10060 (sıcak haddelenmiş) veya EN 10277 / EN 10278 (parlak, soğuk çekilmiş/soyulmuş)'] };
  const PAS = { buk: ['EN 10088-2 · tolerans EN ISO 9445 (soğuk haddelenmiş) / EN 10029 (sıcak haddelenmiş levha)'], dolu: ['EN 10088-3 · parlak çubuk EN 10278, sıcak haddelenmiş yuvarlak EN 10060'], profil: ['EN 10088-3 · köşebent / lama / U (sıcak haddelenmiş veya lazer kaynaklı)'] };
  const CE_FORM = {
    'DC01': { var: 'buk', buk: ['EN 10130 · tolerans EN 10131', 'ASTM A1008 CS (≈)'] },
    'S235JR': { var: 'buk dolu profil', buk: [YAPI.buk[0], 'ASTM A36 (levha) / A1011 SS Gr 33 (ince sac) (≈)'], dolu: [YAPI.dolu[0], 'ASTM A36 (çubuk) · parlak çubukta AISI 1018 / A108 (≈)'], profil: [YAPI.profil[0], 'ASTM A36 (≈) – geniş başlıklı profilde A992'] },
    'S275JR': { var: 'buk dolu profil', buk: [YAPI.buk[0], 'ASTM A36 / A283 Gr C (≈)'], dolu: [YAPI.dolu[0], 'ASTM A36 (≈)'], profil: [YAPI.profil[0], 'ASTM A36 (≈)'] },
    'S355J2': { var: 'buk dolu profil', buk: [YAPI.buk[0], 'ASTM A572 Gr 50 (≈)'], dolu: [YAPI.dolu[0], 'ASTM A572 Gr 50 (≈)'], profil: [YAPI.profil[0], 'ASTM A572 Gr 50 / A992 (≈)'] },
    'C45': { var: 'dolu buk', buk: [ISLAH.buk[0], 'AISI 1045 levha (ASTM A830) (≈)'], dolu: [ISLAH.dolu[0], 'AISI 1045 – ASTM A29 (sıcak) / A108 (soğuk çekilmiş)'] },
    '25CrMo4': { var: 'dolu buk', buk: [ISLAH.buk[0], 'AISI 4130 levha – ASTM A829 (≈)'], dolu: [ISLAH.dolu[0] + ' · boru EN 10297-1', 'AISI 4130 – ASTM A29 / A322 · boru A519'] },
    '42CrMo4': { var: 'dolu buk', buk: [ISLAH.buk[0], 'AISI 4140 levha – ASTM A829'], dolu: [ISLAH.dolu[0], 'AISI 4140 – ASTM A29 / A322 · saplama A193 B7'] },
    '34CrNiMo6': { var: 'dolu', dolu: [ISLAH.dolu[0], 'AISI 4340 – ASTM A29 / A322 (≈)'] },
    '16MnCr5': { var: 'dolu', dolu: ['EN ISO 683-3 · yuvarlak EN 10060 / parlak EN 10277', 'AISI 5115 – ASTM A29 (≈)'] },
    '11SMnPb30': { var: 'dolu', dolu: ['EN ISO 683-4 (eski EN 10087) · parlak çubuk EN 10277 / EN 10278', 'AISI 12L14 – ASTM A108 (≈)'] },
    '51CrV4': { var: 'dolu buk', buk: ['EN 10132-4 (soğuk haddelenmiş yay şeridi) / EN ISO 683-2', 'SAE 6150 – ASTM A29 (≈)'], dolu: ['EN ISO 683-2 · yay çubuğu EN 10089', 'SAE 6150 – ASTM A29 / A322'] },
    '100Cr6': { var: 'dolu', dolu: ['ISO 683-17 · yuvarlak EN 10060 / parlak EN 10278', 'AISI 52100 – ASTM A295'] },
    '1.2312': { var: 'dolu', dolu: ['ISO 4957 (blok, lama) – kalıp çeliği', 'AISI P20+S – ASTM A681 (≈)'] },
    '1.2379': { var: 'dolu', dolu: ['ISO 4957 (blok, lama, yuvarlak)', 'AISI D2 – ASTM A681'] },
    '1.2344': { var: 'dolu', dolu: ['ISO 4957 (blok, lama, yuvarlak)', 'AISI H13 – ASTM A681'] },
    '1.4301': { var: 'buk dolu profil', buk: [PAS.buk[0], 'ASTM A240 Type 304'], dolu: [PAS.dolu[0], 'ASTM A276 / A479 Type 304'], profil: [PAS.profil[0], 'ASTM A276 Type 304'] },
    '1.4307': { var: 'buk dolu profil', buk: [PAS.buk[0], 'ASTM A240 Type 304L'], dolu: [PAS.dolu[0], 'ASTM A276 / A479 Type 304L'], profil: [PAS.profil[0], 'ASTM A276 Type 304L'] },
    '1.4401': { var: 'buk dolu', buk: [PAS.buk[0], 'ASTM A240 Type 316'], dolu: [PAS.dolu[0], 'ASTM A276 / A479 Type 316'] },
    '1.4404': { var: 'buk dolu profil', buk: [PAS.buk[0], 'ASTM A240 Type 316L'], dolu: [PAS.dolu[0], 'ASTM A276 / A479 Type 316L'], profil: [PAS.profil[0], 'ASTM A276 Type 316L'] },
    '1.4541': { var: 'buk dolu', buk: [PAS.buk[0], 'ASTM A240 Type 321'], dolu: [PAS.dolu[0], 'ASTM A276 / A479 Type 321'] },
    '1.4305': { var: 'dolu', dolu: [PAS.dolu[0], 'ASTM A582 Type 303'] },
    '1.4016': { var: 'buk dolu', buk: [PAS.buk[0], 'ASTM A240 Type 430'], dolu: [PAS.dolu[0], 'ASTM A276 Type 430'] },
    '1.4021': { var: 'dolu buk', buk: [PAS.buk[0], 'ASTM A240 Type 420'], dolu: [PAS.dolu[0], 'ASTM A276 Type 420'] },
    '1.4462': { var: 'buk dolu', buk: [PAS.buk[0], 'ASTM A240 UNS S32205'], dolu: [PAS.dolu[0], 'ASTM A276 / A479 UNS S32205'] },
    '1.4542': { var: 'dolu buk', buk: [PAS.buk[0], 'ASTM A693 Type 630'], dolu: [PAS.dolu[0], 'ASTM A564 Type 630 (17-4PH)'] },
    'EN-GJS-400-15': { var: 'dokum', dokum: ['EN 1563 (küresel grafitli döküm)', 'ASTM A536 60-40-18 (≈)'] },
    'EN-GJS-500-7': { var: 'dokum', dokum: ['EN 1563', 'ASTM A536 80-55-06 (≈)'] },
    'EN-GJL-250': { var: 'dokum', dokum: ['EN 1561 (lamel grafitli döküm)', 'ASTM A48 Class 35 (≈)'] }
  };
  // UNS numaraları (çelik)
  const CE_UNS = { 'S235JR': 'K02600 (A36)', 'S355J2': '—', 'DC01': 'G10080 (≈)', 'C45': 'G10450', '25CrMo4': 'G41300', '42CrMo4': 'G41400', '34CrNiMo6': 'G43400 (≈)', '16MnCr5': 'G51150 (≈)', '11SMnPb30': 'G12144',
    '51CrV4': 'G61500', '100Cr6': 'G52986', '1.2312': 'T51620 (≈)', '1.2379': 'T30402', '1.2344': 'T20813', '1.4301': 'S30400', '1.4307': 'S30403', '1.4401': 'S31600', '1.4404': 'S31603', '1.4541': 'S32100',
    '1.4305': 'S30300', '1.4016': 'S43000', '1.4021': 'S42000', '1.4462': 'S32205 / S31803', '1.4542': 'S17400', 'EN-GJS-400-15': 'F32800 (≈)', 'EN-GJS-500-7': 'F34800 (≈)', 'EN-GJL-250': 'F12801 (≈)' };

  function varMi(m, al, form) {
    if (al) return (AL_VAR[m.kod] || 'buk dolu profil').split(' ').includes(form);
    const f = CE_FORM[m.kod]; return !!(f && f.var.split(' ').includes(form));
  }
  function formlar(m, al) {
    if (!al && CE_FORM[m.kod] && CE_FORM[m.kod].var === 'dokum') return ['dokum'];
    return FORM.map(x => x[0]).filter(f => varMi(m, al, f));
  }
  // Seçilen malzeme + şekil → standartlar
  function urun(m, al, form) {
    if (al) {
      const s = alStd(m, form);
      return { ...s, temper: (AL_TEMPER[form] || {})[m.kod] || m.temper, varMi: varMi(m, al, form) };
    }
    const f = CE_FORM[m.kod] || {};
    const d = f[form] || f.dokum || f[(f.var || 'dolu').split(' ')[0]] || [m.std, (m.aisi ? 'AISI/ASTM ' + m.aisi : '—')];
    const ai = (V.CELIK_GRUP.find(x => x.id === m.gid) || {}).aile;
    const ref = ai === 'plastik' ? 'en15860' : ai === 'celik' || ai === 'paslanmaz' || !ai ? 'enCelikUrun' : m.ref;
    return { en: d[0], enKisa: m.std, astm: d[1], uns: 'UNS ' + (CE_UNS[m.kod] || '—'), ref, temper: '', varMi: varMi(m, al, form) || f.var === 'dokum' };
  }

  // Teknik resim notu: malzeme + ürün standardı
  function malzNot(m, al, form, en) {
    const u = urun(m, al, form);
    if (al) {
      const tmp = (u.temper || m.temper).split(/[ /]/)[0];
      const st = form === 'buk' ? 'EN 485-2' : form === 'profil' ? 'EN 755-2' : (u.enKisa || 'EN 755-2');
      return en ? `MATERIAL: ${m.en}-${tmp} [${m.sembol}] PER EN 573-3, ${st} (EQUIV. AA ${m.kod}-${tmp}, ${u.astm.replace(/^.*?(ASTM B\d+).*$/, '$1')}).`
        : `MALZEME: ${m.en}-${tmp} [${m.sembol}] – EN 573-3, ${st} (EŞDEĞER AA ${m.kod}-${tmp}, ${u.astm.replace(/^.*?(ASTM B\d+).*$/, '$1')}).`;
    }
    const grp = (V.CELIK_GRUP.find(x => x.id === m.gid) || {}).aile;
    if (grp && grp !== 'celik' && grp !== 'paslanmaz') {
      const u2 = urun(m, al, form);
      if (grp === 'plastik') return en ? `MATERIAL: ${m.kod} SEMI-FINISHED PRODUCT PER EN 15860.` : `MALZEME: ${m.kod} (${m.grup.replace(' (', ', ').replace(')', '').toLocaleUpperCase('tr')}) – EN 15860 YARI MAMUL.`;
      const ast = (u2.astm || '').split(' · ')[0].replace(/\s*\(.*?\)/g, '').trim();
      const uns = (CE_UNS[m.kod] || '');
      const enS = grp === 'bakir' ? (u2.en || '').split(' (')[0] : '';
      return en ? `MATERIAL: ${m.kod.toUpperCase()} (${m.wnr}${uns ? ', UNS ' + uns : ''}) PER ${[enS, ast].filter(Boolean).join(' / ')}.`
        : `MALZEME: ${m.kod.toUpperCase()} (${m.wnr}${uns ? ', UNS ' + uns : ''}) – ${[enS, ast].filter(Boolean).join(' / ')}.`;
    }
    const pas = /^1\.4/.test(m.kod);
    const ad = pas ? `${m.wnr} (${m.kod})` : `${m.kod} (${m.wnr})`;
    const durum = m.kod === '42CrMo4' || m.kod === '25CrMo4' || m.kod === '34CrNiMo6' || m.kod === '51CrV4' ? '+QT' : m.kod === 'C45' ? '+N' : m.kod === '1.4542' ? '+P800' : '';
    const astmK = (u.astm || '').split(/ · | \/ /)[0].replace(/\s*\(≈\)/, '');
    return en ? `MATERIAL: ${ad}${durum ? ' ' + durum : ''} PER ${m.std}${astmK && astmK !== '—' ? ` (EQUIV. ${astmK})` : ''}.`
      : `MALZEME: ${ad}${durum ? ' ' + durum : ''} – ${m.std}${astmK && astmK !== '—' ? ` (EŞDEĞER ${astmK})` : ''}.`;
  }

  // ---------- Ters arama: ASTM / UNS / W.Nr / AISI → malzeme ----------
  const n = t => String(t || '').toUpperCase().replace(/[\s\-\.\/_,()≈]/g, '');
  function ara(q) {
    const Q = n(q); if (Q.length < 2) return [];
    const out = [];
    const ekle = (m, al, neden) => { if (!out.some(x => x.m === m)) out.push({ m, al, neden }); };
    for (const m of V.ALUMINYUM) {
      const anah = [m.kod, 'AA' + m.kod, m.en, m.sembol, m.wnr, 'A9' + m.kod.replace(/\D/g, ''), 'UNSA9' + m.kod.replace(/\D/g, ''), ...(g.KODLAR ? g.KODLAR.aramaAnahtar(m, true) : [])];
      const h = anah.find(a => a && a !== '—' && n(a) === Q) || anah.find(a => a && a !== '—' && n(a).length > 3 && Q.length > 3 && n(a).startsWith(Q));
      if (h) ekle(m, true, h === m.kod ? 'AA ' + m.kod : h);
    }
    if (/^(ASTM)?B(209|211|221|241)/.test(Q)) {
      const b = Q.match(/B(209|211|221|241)/)[1];
      const form = b === '209' ? 'buk' : b === '221' || b === '241' ? 'profil' : 'dolu';
      V.ALUMINYUM.filter(m => varMi(m, true, form) || (b === '209' && varMi(m, true, 'dolu'))).forEach(m => ekle(m, true, 'ASTM B' + b + ' kapsamında'));
    }
    for (const m of V.CELIK) {
      const f = CE_FORM[m.kod] || {};
      const astmMetin = ['buk', 'dolu', 'profil', 'dokum'].map(k => f[k] ? f[k][1] : '').join(' ');
      const anah = [m.kod, m.wnr, m.aisi, ...String(m.aisi || '').split(' · '), (CE_UNS[m.kod] || '').split(' ')[0], ...(m.ara || []), ...(g.KODLAR ? g.KODLAR.aramaAnahtar(m, false) : [])];
      const Q2 = Q.replace(/^UNS/, '');
      let h = anah.find(a => a && a !== '—' && (n(a) === Q || n(a) === Q2 || n(a).replace(/^UNS/, '') === Q2))
        || (Q.length > 3 ? anah.find(a => a && a !== '—' && n(a).length > 3 && n(a).startsWith(Q)) : null);
      if (!h && g.KSPEC) {
        const k = g.KSPEC.KALITE.find(x => x.kart === m.kod && [x.ad, x.uns, ...x.a].some(a => a && n(a) === Q));
        if (k) h = k.ad + ' (UNS ' + k.uns + ')';
      }
      if (!h) {
        const ham = String(q).toUpperCase().match(/^\s*(?:ASTM|ASME)?\s*(S?A|B)\s*-?\s*(\d{2,4})(?:\s*\/\s*S?[AB]?\s*\d{2,4}M)?M?(?:\s*-\s*\d{2}[A-Z]?)?\b\s*(.*)$/);
        const sp = ham ? [null, ham[1].replace(/^SA/, 'A') + ham[2], n(ham[3])] : null;
        if (sp && new RegExp('\\b' + sp[1] + '\\b').test(astmMetin.toUpperCase().replace(/ASTM /g, ''))) {
          const tip = sp[2].replace(/^(TYPE|TP|GR|GRADE)/, '');
          if (!tip || n(astmMetin).includes(tip) || n(m.aisi || '').includes(tip) || n(m.kod) === tip) h = 'ASTM ' + sp[1] + (tip ? ' ' + tip : '');
        }
      }
      if (h) ekle(m, false, h);
    }
    return out.slice(0, 12);
  }

  g.MFORM = { FORM, AL_VAR, AL_TEMPER, CE_FORM, CE_UNS, varMi, formlar, urun, malzNot, ara };
  if (g.DATA) Object.assign(g.DATA.REF, V.REF2);
})(window);
