// Conta Analiz – v2.0: ISO karşılıkları, kaplamalarda MIL / AMS / ISO / ASTM eşlemesi
// ve seçilen malzeme için "tüm kodlar" özet tablosu (her satırda doğrulama kaynağı).
(function (g) {
  const V = g.MVERI;

  Object.assign(V.REF2, {
    iso209: { kisa: 'ISO 209', ad: 'ISO 209 – Dövme alüminyum ve alaşımları: kimyasal bileşim ve gösterim (ör. AW-6061 = AW-Al Mg1SiCu). Güncel baskı ISO 209:2024.', url: 'https://cdn.standards.iteh.ai/samples/35310/2ce8a9c5795c49c58a839b397d3ed85c/ISO-209-2007.pdf' },
    iso6361: { kisa: 'ISO 6361 / 6362', ad: 'ISO 6361 (sac, şerit, plaka: -2 mekanik, -4 tolerans) ve ISO 6362 (ekstrüzyon çubuk, boru, profil: -2 mekanik); temper gösterimi ISO 2107.', url: 'https://standards.iteh.ai/catalog/tc/iso/93403372-f7e0-46a3-9c21-65cb88a61ef3/iso-tc-79-sc-6' },
    alCapraz: { kisa: 'Al çapraz tablo', ad: 'Xometry – alüminyum alaşımları çapraz referansı (W.Nr, EN AW, ISO, AA, UNS, JIS).', url: 'https://xometry.eu/en/?p=1222' },
    iso630: { kisa: 'ISO 630-2', ad: 'ISO 630-2:2021 – Genel amaçlı yapı çelikleri: S235, S275, S355, S460 (Ek A) ve 4 kalite sınıfı.', url: 'https://www.iso.org/standard/73842.html' },
    iso683: { kisa: 'ISO 683', ad: 'ISO 683 – Isıl işlem çelikleri: -1 alaşımsız ıslah (C45), -2 alaşımlı ıslah (42CrMo4, 51CrV4…), -3 sementasyon (16MnCr5), -4 otomat (11SMnPb30), -17 rulman (100Cr6). EN ISO olarak Avrupa’da aynen geçerli.', url: 'https://www.google.com/search?q=ISO+683-2+42CrMo4' },
    iso15510: { kisa: 'ISO 15510', ad: 'ISO 15510 – Paslanmaz çelikler: kimyasal bileşim. ISO adı (ör. X5CrNiCuNb16-4) ve ISO numarası (ör. 4542-174-00-I) ile EN, UNS, AISI, JIS, GB karşılıkları.', url: 'https://standards.iteh.ai/catalog/standards/iso/e89e05f6-54ba-467d-a8af-59d9815fdc16/iso-15510-2010' },
    iso16143: { kisa: 'ISO 16143', ad: 'ISO 16143 – Genel amaçlı paslanmaz çelikler: -1 yassı ürünler, -2 yarı mamul, çubuk ve profiller, -3 tel.', url: 'https://psqca.com.pk/cs/MECHANICAL12/PS-ISO%2016143/PS-ISO%2016143%20PART%202.pdf' },
    iso4957: { kisa: 'ISO 4957', ad: 'ISO 4957 – Takım çelikleri (EN ISO 4957 olarak Avrupa’da aynen geçerli).', url: 'https://www.google.com/search?q=ISO+4957+tool+steels' },
    isoDokme: { kisa: 'ISO 185 / ISO 1083', ad: 'ISO 185 – lamel grafitli dökme demir (ISO 185/JL/250); ISO 1083 – küresel grafitli dökme demir (ISO 1083/JS/400-15).', url: 'https://www.google.com/search?q=ISO+1083+ISO+185+cast+iron' },
    iso5832: { kisa: 'ISO 5832-2 / -3', ad: 'ISO 5832-2 (saf titanyum) ve ISO 5832-3 (Ti-6Al-4V dövme) – cerrahi implant malzemeleri. Endüstride titanyum genellikle ASTM B265/B348 veya AMS ile sipariş edilir.', url: 'https://www.google.com/search?q=ISO+5832-3+Ti-6Al-4V' },
    isoCu: { kisa: 'ISO bakır alaşımları', ad: 'Bakır alaşımı ISO bileşim standartları: ISO 426-2 (kurşunlu pirinç), ISO 427 (Cu-Sn), ISO 428 (Cu-Al); gösterim sistemi ISO 1190-1.', url: 'https://www.google.com/search?q=ISO+426-2+ISO+427+ISO+428+copper+alloys' },
    iso9722: { kisa: 'ISO 9722', ad: 'ISO 9722 – Nikel ve nikel alaşımları: kimyasal bileşim ve ürün şekilleri; sac/levha ISO 6208, çubuk ISO 9723.', url: 'https://www.google.com/search?q=ISO+9722+nickel+alloys+chemical+composition' },
    iso1043: { kisa: 'ISO 1043-1', ad: 'ISO 1043-1 – Plastikler: kısaltmalar ve semboller (PA6, POM, PE-UHMW, PTFE, PEEK).', url: 'https://www.google.com/search?q=ISO+1043-1+plastics+symbols' },
    iso6892: { kisa: 'ISO 6892-1 / ISO 527', ad: 'Değerlerin ölçüldüğü deney standartları: metallerde çekme deneyi ISO 6892-1, plastiklerde ISO 527-1/-2.', url: 'https://www.google.com/search?q=ISO+6892-1+tensile+testing' },
    jis: { kisa: 'JIS karşılıkları', ad: 'ISO 15510 tablosu ve çelik eşdeğer tabloları – JIS karşılıkları (SUS304, SUS630, SCM440 …); alüminyumda JIS A + 4 hane (A6061).', url: 'https://xometry.eu/en/?p=1222' },
    everyspec: { kisa: 'EverySpec (MIL / federal)', ad: 'EverySpec – MIL ve federal kaplama spesifikasyonları ve yerine geçenleri: QQ-Z-325 → ASTM B633, MIL-C-26074 → MIL-DTL-32119 / AMS-C-26074, TT-C-490, MIL-DTL-16232 …', url: 'https://everyspec.com/categories/anodizing-electroplating/' },
    amsEnp: { kisa: 'AMS-C-26074', ad: 'AMS-C-26074 Elektrosuz nikel – stabilize edildi (2013); yeni tasarımda AMS 2404 ve AMS 2433 kullanılır.', url: 'https://Www.Document-Center.com/standards/fsc/MFFP' },
    mil16232: { kisa: 'MIL-DTL-16232', ad: 'MIL-DTL-16232 – Ağır fosfat kaplama, Tip M (manganez) ve Tip Z (çinko), Class 1–4 (son işlem).', url: 'https://host.engineersedge.com/materials/DOD-P-16232F.pdf' },
    iso7599: { kisa: 'ISO 7599', ad: 'ISO 7599:2018 – Dekoratif ve koruyucu anodik oksit kaplamaların belirtilmesi (sert eloksal için ISO 10074).', url: 'https://www.iso.org/standard/70156.html' },
    iso10074: { kisa: 'ISO 10074', ad: 'ISO 10074 – Alüminyum ve alaşımlarında sert anodik oksit kaplama: şartlar ve deneyler.', url: 'https://knowledge.bsigroup.com/products/anodizing-of-aluminium-and-its-alloys-specification-for-hard-anodic-oxidation-coatings-on-aluminium-and-its-alloys-2' },
    isoKonv: { kisa: 'ISO TC107/SC8', ad: 'Kimyasal dönüşüm kaplama ISO standartları: ISO 10546 (Al kromat – geri çekildi), ISO 11408 (siyah oksit), ISO 9717 (fosfat), ISO 15730 (elektro-parlatma ve pasivasyon).', url: 'https://store.accuristech.com/asa/subgroups/28583' }
  });

  // ---------- ISO karşılıkları ----------
  const ISO_CE = {
    'S235JR': ['S235 (kalite B…)', 'ISO 630-2', 'iso630'], 'S275JR': ['S275', 'ISO 630-2', 'iso630'], 'S355J2': ['S355 (kalite D ≈ J2)', 'ISO 630-2', 'iso630'],
    'DC01': ['CR1 (≈)', 'ISO 3574', 'iso630'],
    'C45': ['C45 / C45E', 'ISO 683-1', 'iso683'], '42CrMo4': ['42CrMo4', 'ISO 683-2', 'iso683'], '34CrNiMo6': ['34CrNiMo6', 'ISO 683-2', 'iso683'], '25CrMo4': ['25CrMo4', 'ISO 683-2', 'iso683'],
    '51CrV4': ['51CrV4', 'ISO 683-2', 'iso683'], '16MnCr5': ['16MnCr5', 'ISO 683-3', 'iso683'], '11SMnPb30': ['11SMnPb30', 'ISO 683-4', 'iso683'], '100Cr6': ['100Cr6', 'ISO 683-17', 'iso683'],
    '1.2312': ['40CrMnMoS8-6', 'ISO 4957', 'iso4957'], '1.2379': ['X153CrMoV12', 'ISO 4957', 'iso4957'], '1.2344': ['X40CrMoV5-1', 'ISO 4957', 'iso4957'],
    'EN-GJL-250': ['ISO 185/JL/250', 'ISO 185', 'isoDokme'], 'EN-GJS-400-15': ['ISO 1083/JS/400-15', 'ISO 1083', 'isoDokme'], 'EN-GJS-500-7': ['ISO 1083/JS/500-7', 'ISO 1083', 'isoDokme'],
    'Ti Grade 2': ['Ti (saf, Grade 2’ye karşılık)', 'ISO 5832-2 (implant)', 'iso5832'], 'Ti Grade 5': ['Ti-6Al-4V', 'ISO 5832-3 (implant)', 'iso5832'],
    'Cu-ETP': ['Cu-ETP', 'ISO 1190-1 gösterimi', 'isoCu'], 'CuZn39Pb3': ['CuZn39Pb3', 'ISO 426-2', 'isoCu'], 'CuSn8': ['CuSn8', 'ISO 427', 'isoCu'], 'CuAl10Ni5Fe4': ['CuAl10Ni5Fe4', 'ISO 428', 'isoCu'],
    'Inconel 718': ['NiCr19Fe19Nb5Mo3 (≈)', 'ISO 9722', 'iso9722'], 'Inconel 625': ['NiCr22Mo9Nb (≈)', 'ISO 9722', 'iso9722'], 'Monel 400': ['NiCu30 (≈)', 'ISO 9722', 'iso9722'],
    'PA6G': ['PA6 (döküm)', 'ISO 1043-1', 'iso1043'], 'POM-C': ['POM (kopolimer)', 'ISO 1043-1', 'iso1043'], 'PE-UHMW': ['PE-UHMW', 'ISO 1043-1', 'iso1043'], 'PTFE': ['PTFE', 'ISO 1043-1', 'iso1043'], 'PEEK': ['PEEK', 'ISO 1043-1', 'iso1043']
  };
  const ISO15510_NO = { '1.4542': '4542-174-00-I' };
  const JIS = {
    'S235JR': 'SS400 (≈)', 'S275JR': 'SS400 (≈)', 'S355J2': 'SM490 (≈)', 'DC01': 'SPCC', 'C45': 'S45C', '42CrMo4': 'SCM440', '25CrMo4': 'SCM430 (≈)', '34CrNiMo6': 'SNCM439 (≈)',
    '100Cr6': 'SUJ2', '1.2379': 'SKD11 (≈)', '1.2344': 'SKD61', '1.4301': 'SUS304', '1.4307': 'SUS304L', '1.4401': 'SUS316', '1.4404': 'SUS316L', '1.4541': 'SUS321', '1.4305': 'SUS303',
    '1.4016': 'SUS430', '1.4021': 'SUS420J1 (≈)', '1.4462': 'SUS329J3L', '1.4542': 'SUS630', 'Cu-ETP': 'C1100', 'CuZn39Pb3': 'C3604 (≈)'
  };
  const JIS_AL = ['1050', '1100', '2011', '2014', '2017', '2024', '3003', '3004', '5005', '5052', '5083', '5086', '5154', '5454', '6061', '6063', '6101', '6262', '7075'];

  function aileOf(m) { return m.seri ? 'al' : ((V.CELIK_GRUP.find(x => x.id === m.gid) || {}).aile || 'celik'); }

  function isoBilgi(m, al, form) {
    if (al) {
      const ad = 'AW-' + m.kod + ' = AW-' + m.sembol.replace(/^Al/, 'Al ');
      const urun = form === 'buk' ? 'ISO 6361-2 (mekanik) · ISO 6361-4 (tolerans)' : form === 'profil' ? 'ISO 6362-2 (mekanik) · tolerans ISO 6362-3…' : 'Plaka ISO 6361-2 · çubuk ISO 6362-2';
      return { ad, std: 'ISO 209', urun: urun + ' · temper ISO 2107', ref: 'iso209', ref2: 'iso6361' };
    }
    const a = aileOf(m);
    const r = ISO_CE[m.kod];
    if (a === 'paslanmaz') return { ad: m.wnr + (ISO15510_NO[m.kod] ? ' · ' + ISO15510_NO[m.kod] : ''), std: 'ISO 15510', urun: form === 'buk' ? 'ISO 16143-1 (yassı ürün) · tolerans ISO 9445' : 'ISO 16143-2 (çubuk, profil)', ref: 'iso15510', ref2: 'iso16143' };
    if (!r) return { ad: '—', std: '—', urun: '', ref: null };
    return { ad: r[0], std: r[1], urun: '', ref: r[2] };
  }

  // ---------- Kaplama standart eşlemesi ----------
  // [sistem, kod, açıklama, ref]
  const KAP_STD = {
    kromat3: [['MIL', 'MIL-DTL-5541 Type II, Class 3', 'Cr6’sız, düşük elektrik direnci', 'mil5541b'], ['AMS', 'AMS 2473', 'Al için kimyasal film (genel amaçlı)', 'amsEnp'], ['ISO', 'ISO 10546 (geri çekildi)', 'Al kromat dönüşüm kaplama', 'isoKonv']],
    kromat1a: [['MIL', 'MIL-DTL-5541 Type II, Class 1A', 'Cr6’sız, en yüksek korozyon / boya altı', 'mil5541b'], ['AMS', 'AMS 2473', 'Al için kimyasal film (genel amaçlı)', 'amsEnp'], ['ISO', 'ISO 10546 (geri çekildi)', 'Al kromat dönüşüm kaplama', 'isoKonv']],
    eloksal: [['MIL', 'MIL-PRF-8625 Type II (Class 1 / 2)', 'Sülfürik asit eloksal', 'mil8625'], ['ISO', 'ISO 7599', 'Dekoratif ve koruyucu anodik oksit', 'iso7599']],
    serteloksal: [['MIL', 'MIL-PRF-8625 Type III', 'Sert eloksal', 'mil8625'], ['ISO', 'ISO 10074', 'Sert anodik oksit kaplama', 'iso10074']],
    enp: [['MIL', 'MIL-DTL-32119 (eski MIL-C-26074)', 'Akımsız nikel', 'everyspec'], ['AMS', 'AMS 2404 (AMS-C-26074 yerine)', 'Akımsız nikel – yeni tasarım', 'amsEnp'], ['ISO', 'ISO 4527', 'Akımsız Ni-P alaşım kaplama', 'isoKonv'], ['ASTM', 'ASTM B733', 'Type / SC / Class', 'b733']],
    yasboya: [['MIL', 'MIL-PRF-23377 (epoksi astar) + MIL-PRF-85285 (PU son kat)', 'Askeri boya sistemi', 'mil23377'], ['MIL', 'TT-C-490', 'Çelikte boya öncesi ön işlem (fosfat)', 'everyspec'], ['ISO', 'ISO 12944', 'Çelik yapıların boya ile korozyon koruması', 'iso12944']],
    tozboya: [['ISO', 'ISO 12944', 'Korozyon koruma boya sistemleri', 'iso12944'], ['MIL', 'TT-C-490', 'Çelikte ön işlem', 'everyspec']],
    cinko: [['MIL / federal', 'QQ-Z-325 → ASTM B633', 'QQ-Z-325 iptal; yerine ASTM B633', 'everyspec'], ['ASTM', 'ASTM B633 SC1–SC4, Type I–VI', '', 'b633'], ['ISO', 'ISO 2081 (bağlantı elemanı ISO 4042)', 'Elektrolitik çinko', 'iso2081']],
    cinkonikel: [['AMS', 'AMS 2417', 'Zn-Ni kaplama (havacılık)', 'amsEnp'], ['ASTM', 'ASTM B841', 'Elektrolitik Zn-Ni', 'everyspec'], ['ISO', 'ISO 19598', 'Zn ve Zn alaşım kaplama, Cr6’sız son işlem', 'iso19598']],
    galvaniz: [['ASTM', 'ASTM A123 (parça) / A153 (küçük parça, bağlantı)', 'Sıcak daldırma galvaniz', 'galv'], ['ISO', 'ISO 1461 (bağlantı elemanı ISO 10684)', 'Sıcak daldırma galvaniz', 'iso1461'], ['MIL', 'MIL karşılığı yok', 'Askeri çizimlerde ASTM A123 çağrılır', 'everyspec']],
    fosfat: [['MIL', 'MIL-DTL-16232 Type M / Type Z', 'Ağır manganez / çinko fosfat', 'mil16232'], ['MIL', 'TT-C-490', 'Boya altı fosfat / ön işlem', 'everyspec'], ['ISO', 'ISO 9717', 'Metallerde fosfat dönüşüm kaplama', 'isoKonv']],
    brunur: [['MIL', 'MIL-DTL-13924 Class 1–4', 'Siyah oksit', 'mil13924s'], ['ISO', 'ISO 11408', 'Demir ve çelikte siyah oksit', 'isoKonv']],
    pasivasyon: [['AMS', 'AMS 2700 (QQ-P-35 yerine)', 'Method 1 / 2, Type', 'ams2700'], ['ASTM', 'ASTM A967 (Nitric / Citric)', '', 'a967'], ['ISO', 'ISO 15730', 'Elektro-parlatma ile düzgünleştirme ve pasivasyon', 'isoKonv']],
    pasToz: [['ISO', 'ISO 12944', 'Korozyon koruma boya sistemleri', 'iso12944']]
  };
  Object.assign(V.REF2, {
    mil23377: { kisa: 'MIL-PRF-23377 / 85285', ad: 'MIL-PRF-23377 epoksi astar ve MIL-PRF-85285 poliüretan son kat – askeri boya sistemi.', url: 'https://www.google.com/search?q=MIL-PRF-23377+MIL-PRF-85285+everyspec' },
    iso12944: { kisa: 'ISO 12944', ad: 'ISO 12944 – Boyalar ve vernikler: çelik yapıların koruyucu boya sistemleriyle korozyon koruması (C1–CX ortam sınıfları).', url: 'https://www.google.com/search?q=ISO+12944+corrosion+protection+paint+systems' },
    iso2081: { kisa: 'ISO 2081', ad: 'ISO 2081 – Demir veya çelik üzerine son işlemli elektrolitik çinko kaplama.', url: 'https://shop.standards.ie/en-ie/standards/iso-2080-2008-610207_saig_iso_iso_1399204' },
    iso19598: { kisa: 'ISO 19598', ad: 'ISO 19598 – Demir veya çelik üzerine Cr6’sız son işlemli elektrolitik çinko ve çinko alaşım kaplamalar.', url: 'https://www.google.com/search?q=ISO+19598+zinc+alloy+coatings' },
    iso1461: { kisa: 'ISO 1461', ad: 'ISO 1461 – Demir ve çelik parçalarda sıcak daldırma galvaniz: şartlar ve deneyler.', url: 'https://www.google.com/search?q=ISO+1461+hot+dip+galvanized' },
    galv: { kisa: 'ASTM A123 / A153', ad: 'ASTM A123 (demir/çelik ürünlerde sıcak daldırma çinko) ve ASTM A153 (bağlantı elemanı ve küçük parçalar).', url: 'https://www.google.com/search?q=ASTM+A123+ASTM+A153+hot-dip+galvanizing' },
    milGenel: { kisa: 'MIL-STD-889 / 171', ad: 'MIL-STD-889 – farklı metallerin galvanik uyumluluğu; MIL-STD-171 – metal ve ahşap yüzeylerin son işlemleri (kaplama kod sistemi).', url: 'https://www.google.com/search?q=MIL-STD-889+dissimilar+metals' }
  });

  function kapStdHtml(kap) {
    const L = KAP_STD[kap.id]; if (!L) return '';
    const { esc } = g.UI;
    const R = g.DATA.REF;
    return `<table class="kod-tab mt small"><thead><tr><th>Sistem</th><th>Karşılık</th><th>Açıklama</th><th>Doğrula</th></tr></thead><tbody>${L.map(([s, k, a, r]) => `<tr><td><b>${esc(s)}</b></td><td>${esc(k)}</td><td>${esc(a)}</td><td>${R[r] && R[r].url ? `<a href="${esc(R[r].url)}" target="_blank" rel="noopener">${esc(R[r].kisa)} ↗</a>` : '—'}</td></tr>`).join('')}</tbody></table>`;
  }

  // ---------- Tüm kodlar tablosu ----------
  function kodTablo(m, al, form, kap) {
    const { esc } = g.UI;
    const R = g.DATA.REF;
    const MF = g.MFORM;
    const u = MF.urun(m, al, form);
    const iso = isoBilgi(m, al, form);
    const a = aileOf(m);
    const rows = [];
    const ekle = (sistem, kod, std, ref) => { if (kod && kod !== '—') rows.push([sistem, kod, std, ref]); };
    if (al) {
      ekle('AA (Aluminum Association)', m.kod + ' ' + m.temper, 'Teal Sheets', 'alCapraz');
      ekle('EN', m.en + ' [' + m.sembol + ']', 'EN 573-3 · ' + u.en, 'en573');
      ekle('ISO', iso.ad, iso.std + ' · ' + iso.urun, iso.ref);
      ekle('W.Nr (DIN)', m.wnr, 'DIN 1712 / 1725 (eski)', 'alCapraz');
      ekle('UNS', 'A9' + m.kod.replace(/\D/g, ''), 'SAE / ASTM UNS', 'alCapraz');
      ekle('ASTM', u.astm, 'Ürün şekline göre', 'astmB209');
      if (JIS_AL.includes(m.kod.replace(/\D/g, ''))) ekle('JIS', 'A' + m.kod.replace(/\D/g, ''), 'JIS H 4000 / H 4040', 'jis');
      ekle('Temper', u.temper || m.temper, 'EN 515 / ISO 2107', 'iso6361');
    } else {
      ekle('EN / ad', m.kod + (m.wnr && m.wnr !== m.kod ? ' (' + m.wnr + ')' : ''), m.std, m.ref);
      ekle(['titanyum', 'nikel', 'magnezyum', 'kompozit'].includes(a) ? 'Ürün standardı' : 'EN ürün', u.en, '', u.ref);
      ekle('ISO', iso.ad, iso.std + (iso.urun ? ' · ' + iso.urun : ''), iso.ref);
      if (a === 'celik' || a === 'paslanmaz') ekle('AISI / SAE / ASTM', m.aisi, '', a === 'paslanmaz' ? 'astmListe' : 'salzQT');
      ekle('UNS', (MF.CE_UNS[m.kod] || '').replace(/^—$/, ''), 'SAE / ASTM UNS', a === 'celik' || a === 'paslanmaz' ? 'astmListe' : m.ref);
      ekle('ASTM / AMS', u.astm, 'Ürün şekline göre', a === 'celik' || a === 'paslanmaz' ? 'astmListe' : m.ref);
      ekle('JIS', JIS[m.kod], '', 'jis');
    }
    ekle('Deney', a === 'plastik' ? 'ISO 527-1 / -2 (çekme)' : 'ISO 6892-1 (çekme) · ISO 6506 (Brinell)', 'Değerlerin ölçüldüğü yöntem', 'iso6892');
    if (kap && KAP_STD[kap.id]) KAP_STD[kap.id].forEach(([s, k, aa, r]) => ekle('Kaplama – ' + s, k, aa, r));
    return `<table class="kod-tab kod-tum"><thead><tr><th>Sistem</th><th>Kod / ad</th><th>Standart / not</th><th>Doğrula</th></tr></thead><tbody>
      ${rows.map(([s, k, st, r]) => `<tr><td><b>${esc(s)}</b></td><td>${esc(k)}</td><td class="small">${esc(st || '')}</td><td class="small">${r && R[r] && R[r].url ? `<a href="${esc(R[r].url)}" target="_blank" rel="noopener">${esc(R[r].kisa)} ↗</a>` : '—'}</td></tr>`).join('')}
    </tbody></table>`;
  }

  // Arama için ek anahtarlar (ISO adı, JIS)
  function aramaAnahtar(m, al) {
    if (al) { const k = m.kod.replace(/\D/g, ''); return ['AW-' + m.kod, 'AW-' + m.sembol, m.sembol.replace(/^Al/, 'Al '), JIS_AL.includes(k) ? 'A' + k : ''].filter(Boolean); }
    const r = ISO_CE[m.kod];
    return [r ? r[0].replace(/\s*\(.*\)/, '') : '', JIS[m.kod] ? JIS[m.kod].replace(/\s*\(.*\)/, '') : '', ISO15510_NO[m.kod] || ''].filter(Boolean);
  }

  g.KODLAR = { isoBilgi, kapStdHtml, kodTablo, aramaAnahtar, KAP_STD, ISO_CE, JIS };
  if (g.DATA) Object.assign(g.DATA.REF, V.REF2);
})(window);
