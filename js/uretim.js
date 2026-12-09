// Conta Analiz – v2.1 Üretim bilgileri: sıcaklıkta dayanım + kriyojenik uyarı, talaşlı işleme (ISO 513),
// ısıl işlem rehberi + resim notu, ham stok ölçüsü / ağırlık / maliyet.
// Malzeme kartının altında "⑥ Üretim ve kullanım" kartı olarak gösterilir.
(function (g) {
  const V = g.MVERI;
  const U = () => window.UI;
  const ara = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);

  const REF = {
    en1993: { kisa: 'EN 1993-1-2 Tablo 3.1', ad: 'EN 1993-1-2 (Eurocode 3, yangın) – karbon çeliği akma dayanımı azaltma katsayısı ky,θ: 20–400 °C 1,00; 500 °C 0,78; 600 °C 0,47; 700 °C 0,23; 800 °C 0,11; 900 °C 0,06; 1000 °C 0,04; 1100 °C 0,02. Kısa süreli (yangın) ısınma içindir.', url: ara('EN 1993-1-2 Table 3.1 reduction factors ky,theta carbon steel') },
    en10028: { kisa: 'EN 10028-2', ad: 'EN 10028-2 – Basınçlı kap çelikleri, yüksek sıcaklık Rp0,2 minimumları (ör. P235GH: 100 °C 214, 200 °C 182, 400 °C 133 MPa). Uzun süreli sıcak çalışmada bu tür değerler kullanılır.', url: ara('EN 10028-2 P235GH elevated temperature proof strength table') },
    en1999: { kisa: 'EN 1999-1-2 Tablo 1b', ad: 'EN 1999-1-2 (Eurocode 9, yangın) – alüminyum alaşımları Rp0,2 azaltma katsayısı, en fazla 2 saat ısınma, alt sınır: 100 °C 0,90; 150 °C 0,75; 200 °C 0,50; 250 °C 0,23; 300 °C 0,11; 350 °C 0,06; 550 °C 0.', url: ara('EN 1999-1-2 Table 1b reduction factor k0.2 aluminium alloys') },
    in718s: { kisa: 'Inconel 718 sıcak dayanım', ad: 'Inconel 718: akma dayanımının ≈ %87’si 93 °C’den 649 °C’ye kadar korunur (ABD patent kaydı); 650 °C’de ölçülen Rp ≈ 925–958 MPa.', url: ara('Inconel 718 yield strength 649 C retention 87 percent') },
    en10025t: { kisa: 'EN 10025-2 darbe sınıfları', ad: 'EN 10025-2 – Çentik darbe kalite sınıfları: JR = +20 °C’de 27 J, J0 = 0 °C’de 27 J, J2 = −20 °C’de 27 J.', url: 'https://indico.cern.ch/event/391180/attachments/782899/1073276/Steel_Grades_2.pdf' },
    kriyo: { kisa: 'Düşük sıcaklık davranışı', ad: 'Genel metalurji bilgisi: hacim merkezli kübik (ferritik/martenzitik) çelikler düşük sıcaklıkta sünek-gevrek geçişi gösterir; yüzey merkezli kübik metaller (alüminyum, bakır, nikel, ostenitik paslanmaz) kriyojenik sıcaklıkta tokluğunu korur.', url: ara('ductile brittle transition BCC FCC cryogenic metals austenitic aluminium') },
    iso513: { kisa: 'ISO 513 malzeme grupları', ad: 'ISO 513 – Kesici takım malzemesi uygulama grupları: P çelik (mavi), M paslanmaz (sarı), K dökme demir (kırmızı), N demir dışı (yeşil), S süper alaşım ve titanyum (turuncu), H sertleştirilmiş çelik (gri).', url: ara('ISO 513 P M K N S H workpiece material groups Sandvik') },
    sandvik870: { kisa: 'Sandvik CoroDrill 870', ad: 'Sandvik Coromant CoroDrill 870 – değiştirilebilir uçlu karbür matkap kesme hızı önerileri (vc, m/dak, en az / önerilen / en çok) ISO 513 malzeme gruplarına göre; ilerleme 0,08–0,30 mm/dev.', url: ara('Sandvik CoroDrill 870 cutting data vc ISO P M K N S') },
    harvey: { kisa: 'Harvey Tool – frezeleme hızları', ad: 'Harvey Tool – karbür parmak freze yüzey hızı önerileri (SFM; bu uygulamada m/dak’ya çevrildi: × 0,3048).', url: ara('Harvey Tool speeds and feeds SFM material chart carbide end mill') },
    meus42: { kisa: '42CrMo4 ısıl işlem', ad: '42CrMo4 (1.7225) – sertleştirme 820–860 °C yağ/su, meneviş 540–680 °C, normalizasyon 840–880 °C, yumuşak tav 680–720 °C (≤ 217 HB); su verilmiş hâlde 53–61 HRC elde edilir (üretici veri sayfaları, Meusburger).', url: ara('42CrMo4 1.7225 hardening 820-860 tempering 540-680 datasheet') },
    meus16: { kisa: '16MnCr5 ısıl işlem', ad: '16MnCr5 (1.7131) – sementasyon 880–980 °C, çekirdek sertleştirme 860–900 °C, yüzey sertleştirme 780–820 °C, meneviş 150–200 °C.', url: ara('16MnCr5 1.7131 carburizing 880-980 hardening 780-820 tempering 150-200') },
    meus1730: { kisa: 'C45U (1.1730) ısıl işlem', ad: 'Meusburger 1.1730 (C45U) – sertleştirme 800–830 °C su, ≈ 58 HRC, sertleşme derinliği 3–5 mm, meneviş 180–300 °C, tav ≤ 190 HB.', url: ara('Meusburger 1.1730 C45U hardening 800-830 water 58 HRC') },
    meus2379: { kisa: '1.2379 ısıl işlem', ad: '1.2379 (X153CrMoV12) – yumuşak tav 800–850 °C (≤ 235 HB), sertleştirme 1020 °C (veya 1060–1080 °C) yağ/hava, su verilmiş 63–65 HRC, üç kez meneviş ile 60–62 HRC.', url: ara('1.2379 X153CrMoV12 hardening 1020 tempering 60-62 HRC datasheet') },
    meus2344: { kisa: '1.2344 ısıl işlem', ad: '1.2344 (X40CrMoV5-1, H13) – teslim ≤ 230 HB, sertleştirme 1000–1020 °C, su verilmiş 52–56 HRC, 550–600 °C’de en az 3 saat iki kez meneviş, kullanım sertliği 44–52 HRC.', url: ara('1.2344 H13 hardening 1000-1020 tempering 550-600 44-52 HRC') },
    ph174: { kisa: '17-4PH yaşlandırma', ad: '17-4PH (1.4542) – Koşul A: 1038 °C çözeltiye alma; H900: 482 °C 1 saat (≈ 44 HRC, Rm ≈ 1310 MPa); H1025: 551 °C 4 saat (≈ 38 HRC); H1150: 621 °C 4 saat (≈ 33 HRC); yaşlandırmada boyut %0,05–0,10 küçülür.', url: ara('17-4PH H900 482 C 1 hour H1025 551 C H1150 621 C condition A 1038') },
    leitf: { kisa: 'Sertleştirme rehberi', ad: 'Sertleştirme rehberi (Leitfaden Härten) – yüzey sertleştirmede elde edilebilir sertlik: 34CrNiMo6 50–54, 51CrV4 56–60, 100Cr6 60–66, 42CrMo4 52–56 HRC.', url: ara('Leitfaden Härten erreichbare Härte 42CrMo4 52-56 HRC 100Cr6') },
    asmAl: { kisa: 'Al ısıl işlem (ASM)', ad: 'ASM Handbook – alüminyum ısıl işlemi: çözeltiye alma 2014 496–507 °C, 2024 488–499 °C, 6061 ≈ 530 °C, 6063 ≈ 520 °C, 7075 ≈ 480 °C, A356 ≈ 540 °C; yaşlandırma 6061-T6 160 °C 18 saat, 7075-T6 120 °C 24 saat, 7075-T73 107 °C 6–8 saat + 163 °C 24–30 saat, A356-T6 155 °C 3–5 saat. T4 doğal yaşlanma ≈ 96 saatte kararlı hâle gelir (Bodycote).', url: ara('ASM aluminum heat treating solution heat treatment temperatures 6061 530 7075 480 aging') },
    iso18203: { kisa: 'ISO 18203', ad: 'ISO 18203 – Yüzeyi sertleştirilmiş tabakaların kalınlığının belirlenmesi (sementasyonda CHD, indüksiyonda SHD).', url: ara('ISO 18203 case hardening depth determination') },
    iso6508: { kisa: 'ISO 6508-1 / ISO 6506-1', ad: 'Sertlik deneyleri: Rockwell ISO 6508-1 (HRC), Brinell ISO 6506-1 (HBW).', url: ara('ISO 6508-1 Rockwell ISO 6506-1 Brinell') },
    en10060: { kisa: 'EN 10060', ad: 'EN 10060 – Sıcak haddelenmiş yuvarlak çelik çubuk: ölçü ve toleranslar (standart çaplar 10, 12, 13 … 200, 220, 250 mm).', url: ara('EN 10060 hot rolled round steel bar sizes table kg/m') },
    alPlaka: { kisa: 'Al plaka kalınlıkları', ad: 'Alüminyum plaka yaygın kalınlıkları (Chalco, Aalco stok listeleri): 2, 3, 5, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 100, 150, 200 mm; tedarikçiye göre değişir.', url: ara('aluminium plate stock thickness list 6082 T651 Aalco') }
  };
  Object.assign(g.DATA.REF, REF);

  const aileOf = m => g.aileOf(m);
  const grupOf = m => m.seri ? 'al' + m.seri : m.gid;
  const lin = (T, P) => {
    if (T <= P[0][0]) return P[0][1];
    for (let i = 1; i < P.length; i++) if (T <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return y0 + (y1 - y0) * (T - x0) / (x1 - x0); }
    return P[P.length - 1][1];
  };

  // ---------- 1) Sıcaklıkta dayanım ----------
  const EGRI = {
    celik: { P: [[20, 1], [400, 1], [500, 0.78], [600, 0.47], [700, 0.23], [800, 0.11], [900, 0.06], [1000, 0.04], [1100, 0.02], [1200, 0]], ref: 'en1993', ad: 'EN 1993-1-2 (yangın, kısa süreli)' },
    al: { P: [[20, 1], [100, 0.9], [150, 0.75], [200, 0.5], [250, 0.23], [300, 0.11], [350, 0.06], [550, 0]], ref: 'en1999', ad: 'EN 1999-1-2 Tablo 1b (≤ 2 saat, alt sınır)' },
    in718: { P: [[20, 1], [93, 1], [649, 0.87]], ref: 'in718s', ad: 'Inconel 718 (≈ %87 korunur, 649 °C’ye kadar)' }
  };
  function egriSec(m) {
    const a = aileOf(m);
    if (a === 'al' || a === 'dokumal') return EGRI.al;
    if (a === 'celik' && m.gid !== 'dokme' && m.gid !== 'takim') return EGRI.celik;
    if (m.kod === 'Inconel 718') return EGRI.in718;
    return null;
  }
  function kriyo(m) {
    const a = aileOf(m), gr = m.gid;
    if (a === 'celik') {
      if (gr === 'dokme') return ['bad', 'Dökme demir (özellikle lamel grafitli GJL) düşük sıcaklıkta gevrektir; darbe yükü olan kriyojenik uygulamada kullanmayın. Küresel grafitli için düşük sıcaklık türleri (ör. GJS-350-22-LT) vardır.'];
      return ['warn', 'Ferritik (karbon ve düşük alaşımlı) çelik sıfırın altında gevrekleşebilir (sünek-gevrek geçişi). Darbe garantili kalite seçin: S235JR yalnız +20 °C’de 27 J garanti eder; J0 = 0 °C, J2 = −20 °C. −40 °C altı için düşük sıcaklık çelikleri (ör. %3,5–9 Ni) veya ostenitik paslanmaz kullanın.'];
    }
    if (a === 'paslanmaz') return ['ostenitik', 'kolay'].includes(gr) ? ['ok', 'Ostenitik paslanmaz (304, 316) kriyojenik sıcaklıkta (−196 °C sıvı azot) tokluğunu korur; kriyojenik tanklarda yaygındır.']
      : ['warn', 'Ferritik, martenzitik ve dubleks paslanmazlar düşük sıcaklıkta gevrekleşir; dubleks için tipik alt sınır ≈ −40…−50 °C (yaklaşık). Kriyojenik için ostenitik seçin.'];
    if (a === 'al' || a === 'dokumal') return ['ok', 'Alüminyum düşük sıcaklıkta gevrekleşmez; dayanımı biraz artar. LNG ve kriyojenik tanklarda 5083 yaygındır.'];
    if (a === 'bakir' || a === 'nikel') return ['ok', 'Bakır ve nikel alaşımları kriyojenik sıcaklıkta tokluğunu korur.'];
    if (a === 'titanyum') return m.kod === 'Ti Grade 23' ? ['ok', 'Ti Grade 23 (ELI) düşük ara-element içeriği sayesinde kriyojenik kaplarda kullanılır.'] : ['warn', 'Titanyum alaşımlarında düşük sıcaklık tokluğu ara-element (O, Fe) miktarına bağlıdır; kriyojenik için ELI (Grade 23) türünü seçin.'];
    if (a === 'magnezyum') return ['warn', 'Magnezyumun düşük sıcaklıkta sünekliği sınırlıdır; darbe yüklü kriyojenik uygulamada önerilmez (yaklaşık bilgi – üretici verisi isteyin).'];
    if (a === 'plastik') return ['warn', 'Çoğu plastik soğukta sertleşir ve kırılganlaşır. PTFE ve PE-UHMW düşük sıcaklıkta görece tok kalır (yaklaşık – üretici verisine bakın). Isıl genleşmeleri metallere göre çok büyüktür: geçme ve boşlukları soğuk durum için de kontrol edin.'];
    if (a === 'kompozit') return ['warn', 'Kompozitlerde soğukta reçine kırılganlaşır ve elyaf-reçine genleşme farkı mikro çatlak oluşturabilir; kriyojenik tank uygulamaları özel reçine ve deney gerektirir.'];
    return ['warn', 'Düşük sıcaklık davranışı için üretici verisine bakın.'];
  }
  function sicaklikHtml(m, s) {
    const { f, esc } = U();
    const T = s.u_T ?? 200;
    const e = egriSec(m);
    const a = aileOf(m);
    let ic = '';
    if (T < 20) {
      const [tip, mt] = kriyo(m);
      ic = `<div class="${tip === 'ok' ? 'okbox' : 'warnbox'}" style="${tip === 'bad' ? 'background:var(--bad-soft);color:var(--bad)' : ''}">${T < -40 ? '❄ Kriyojenik / çok düşük sıcaklık: ' : '❄ Düşük sıcaklık: '}${esc(mt)}</div>`;
    } else if (e) {
      const k = lin(T, e.P);
      ic = `<div class="kv"><div style="background:var(--accent-soft)"><b>≈ ${f(k * m.Rp, 0)} MPa</b><span>${T} °C’de akma (Rp × ${f(k, 2)})</span></div><div><b>%${f(k * 100, 0)}</b><span>oda sıcaklığına göre</span></div><div><b>≈ ${m.tMax} °C</b><span>önerilen sürekli kullanım sınırı</span></div></div>
        <p class="small">Katsayı: ${esc(e.ad)}. ${e === EGRI.celik ? 'Yangın gibi kısa süreli ısınma içindir. Uzun süre sıcakta yük taşıyan parçada (sürünme) çok daha düşük değer kullanın: örneğin basınçlı kap çeliği P235GH için Rp0,2 minimumu 100 °C’de 214, 200 °C’de 182, 400 °C’de 133 MPa’dır (EN 10028-2).' : e === EGRI.al ? 'En fazla 2 saatlik ısınma içindir; uzun süreli sıcaklıkta yaşlandırılmış alaşımlar (T6) kalıcı olarak yumuşar. 100 °C üzerinde sürekli çalışan Al parça için üretici verisi isteyin.' : 'Yaklaşık değer.'}</p>
        ${T > m.tMax ? `<div class="warnbox">⚠ ${T} °C, bu malzeme için verilen yaklaşık sürekli kullanım sınırının (${m.tMax} °C) üzerinde.</div>` : ''}`;
    } else {
      const pl = a === 'plastik' || a === 'kompozit';
      ic = `<p>${esc(m.kod)} için standart bir azaltma eğrisi bu uygulamada yok. Yaklaşık sürekli kullanım sınırı <b>${m.tMax} °C</b>.${a === 'paslanmaz' ? ' Ostenitik paslanmazlar 300–600 °C aralığında dayanımlarını karbon çeliğinden daha iyi korur (EN 1993-1-2 Ek C); değer için o ekteki tabloya bakın.' : ''}${pl ? ' Plastik ve kompozitte dayanım ve E sıcaklıkla sürekli düşer; ısıl şekil değiştirme sıcaklığı (HDT) ve sürekli kullanım sıcaklığı üretici veri sayfasındadır.' : ''}</p>
        ${T > m.tMax ? `<div class="warnbox">⚠ ${T} °C, yaklaşık kullanım sınırının (${m.tMax} °C) üzerinde: bu malzeme uygun değil.</div>` : `<div class="okbox">✓ ${T} °C, yaklaşık kullanım sınırının altında.</div>`}`;
    }
    return `<div class="row4"><label>Çalışma sıcaklığı (°C)<input type="number" step="10" data-num="u_T" value="${T}"></label></div><div id="uSicSonuc" class="mt">${ic}</div>`;
  }

  // ---------- 2) Talaşlı işleme ----------
  const SFM = (a, b) => [Math.round(a * 0.3048), b ? Math.round(b * 0.3048) : null];
  function talasVeri(m) {
    const a = aileOf(m), gr = m.gid;
    if (a === 'al') return { iso: 'N', ad: 'Alüminyum (dövme)', del: [150, 200, 250], frez: SFM(800, 1500), not: 'Keskin, parlatılmış talaş yüzlü (Al için) takım; yapışmayı önlemek için bol soğutma. Yumuşak alaşımlarda (1xxx, 3xxx, 5xxx-O) talaş sarar.' };
    if (a === 'dokumal') return { iso: 'N', ad: 'Döküm Al-Si', del: [150, 200, 250], frez: SFM(500, 1000), not: 'Silisyum takımı aşındırır; Si %10’u geçerse elmas (PCD) takım düşünün.' };
    if (a === 'magnezyum') return { iso: 'N', ad: 'Magnezyum', del: null, frez: SFM(1000, null), not: 'Çok kolay işlenir. Talaş yanıcıdır: keskin takım kullanın, ince talaşı biriktirmeyin, su bazlı soğutucudan kaçının (mineral yağ veya kuru), D sınıfı yangın söndürücü bulundurun.' };
    if (a === 'bakir') {
      if (m.kod === 'CuZn39Pb3') return { iso: 'N', ad: 'Kurşunlu pirinç', del: null, frez: SFM(800, 1500), not: 'İşlenebilirlik referansı; talaş kırılır. Pozitif açılı, keskin takım.' };
      if (m.kod === 'CuBe2' || m.kod === 'Cu-ETP') return { iso: 'N', ad: m.kod === 'CuBe2' ? 'Berilyumlu bakır' : 'Saf bakır', del: null, frez: SFM(700, 1000), not: m.kod === 'CuBe2' ? 'Toz ve duman tehlikesi: yaş işleme ve emme şart.' : 'Talaş sarar ve yapışır; keskin takım, bol soğutma.' };
      return { iso: 'N', ad: 'Bronz', del: null, frez: SFM(800, 1000), not: 'Alüminyum bronzu sert ve aşındırıcıdır; hızı alt sınırda tutun.' };
    }
    if (a === 'plastik') return { iso: 'N', ad: 'Plastik', del: null, frez: SFM(200, 500), not: 'Isınma ve erimeyi önlemek için keskin, büyük talaş boşluklu takım; basınçlı hava ile soğutma. Cam elyaf katkılılarda karbür/elmas takım. Değerler polikarbonat/akrilik için verilen aralıktır; diğer plastiklerde yaklaşıktır.' };
    if (a === 'kompozit') return { iso: '—', ad: 'Elyaf takviyeli kompozit', del: null, frez: null, not: 'ISO 513 gruplarında doğrudan yer almaz; takım üreticileri ayrı grup tanımlar. Elmas kaplı (CVD) veya PCD takım, çıkışta destek plakası (delaminasyonu önler), toz emme (karbon tozu iletkendir, solunmamalı) kullanın. Kesme verisi için takım kataloğuna bakın.' };
    if (a === 'titanyum') return { iso: 'S', ad: 'Titanyum', del: [25, 40, 60], frez: SFM(50, 250), not: 'Isı takımda toplanır: düşük kesme hızı, yüksek ilerleme, bol ve basınçlı soğutma. Takım sürtünmesin (talaş kalınlığı korunmalı). İnce talaş yanıcıdır.' };
    if (a === 'nikel') return { iso: 'S', ad: 'Nikel süper alaşımı', del: [18, 20, 30], frez: m.kod === 'Inconel 718' ? SFM(40, 60) : SFM(45, 100), not: 'Çok hızlı pekleşir: duraksamadan, sabit ve yeterli ilerlemeyle kesin; körelmiş takımı hemen değiştirin.' };
    if (a === 'paslanmaz') {
      if (gr === 'kolay') return { iso: 'M', ad: 'Kolay işlenen ostenitik', del: [60, 75, 90], frez: SFM(100, 350), not: 'Kükürt katkısı talaşı kırar.' };
      if (gr === 'ostenitik') return { iso: 'M', ad: 'Ostenitik paslanmaz', del: [40, 50, 60], frez: SFM(100, 250), not: 'Pekleşir: takımı sürtmeden, sabit ilerlemeyle kesin; bol soğutma.' };
      if (gr === 'dubleks') return { iso: 'M', ad: 'Dubleks paslanmaz', del: [20, 40, 60], frez: SFM(100, 250), not: 'Ostenitikten daha zor işlenir; frezeleme aralığı ostenitik için verilen değerdir (yaklaşık).' };
      return { iso: 'M', ad: 'Ferritik / martenzitik paslanmaz', del: [30, 40, 50], frez: SFM(90, 250), not: 'Sertleştirilmiş martenzitik ve 17-4PH (H900) için hızı alt sınıra çekin.' };
    }
    if (gr === 'dokme') return { iso: 'K', ad: 'Dökme demir', del: [90, 130, 170], frez: SFM(100, 400), not: 'Talaş toz gibidir; kuru işlenebilir, toz emme önerilir. Küresel grafitli (GJS) dökümde hızı biraz düşürün.' };
    if (gr === 'takim') return { iso: 'P', ad: 'Takım çeliği (tavlı)', del: [60, 80, 100], frez: SFM(100, 250), not: 'Sertleştirilmiş takım çeliği (> 45 HRC) ISO H grubudur: CBN veya sert malzeme takımı gerekir.' };
    const alasimli = /Cr|Mo|Ni|V\d|^100/.test(m.kod) || ['islah', 'sement', 'yay', 'rulman'].includes(gr);
    if (alasimli) return { iso: 'P', ad: 'Düşük alaşımlı çelik', del: [80, 110, 140], delQT: [70, 100, 130], frez: SFM(50, 250), not: 'Islah edilmiş (+QT) hâlde matkap hızı 70 / 100 / 130 m/dak.' };
    return { iso: 'P', ad: 'Alaşımsız çelik', del: [80, 120, 160], frez: SFM(100, 300), not: m.kod === '11SMnPb30' ? 'Otomat çeliği: talaş kırılır, en kolay işlenen çelik.' : 'Yumuşak yapı çeliğinde talaş yapışabilir (sıvanma); kaplamalı karbür takım ve soğutma kullanın.' };
  }
  const ISO_RENK = { P: '#2563eb', M: '#d4a017', K: '#c0392b', N: '#2f9e44', S: '#e8740c', H: '#7a7f85', '—': '#7a7f85' };
  function talasHtml(m, s) {
    const { esc } = U();
    const t = talasVeri(m);
    const D = s.u_takD ?? 10;
    const dev = vc => Math.round(vc * 1000 / (Math.PI * D));
    const sat = (ad, r) => r ? `<tr><td>${ad}</td><td><b>${r[0]}${r[2] ? ' – ' + r[1] + ' – ' + r[2] : r[1] ? ' – ' + r[1] : '+'}</b> m/dak</td><td>${dev(r[0])}${r[2] ? ' – ' + dev(r[1]) + ' – ' + dev(r[2]) : r[1] ? ' – ' + dev(r[1]) : '+'} dev/dak</td></tr>` : `<tr><td>${ad}</td><td colspan="2" class="small">Veri yok – takım kataloğuna bakın</td></tr>`;
    return `<div class="row-inline"><span class="iso-harf" style="background:${ISO_RENK[t.iso]}">${t.iso}</span><div><b>ISO 513 grubu: ${t.iso === '—' ? 'ayrı grup' : t.iso}</b><br><span class="small">${esc(t.ad)}</span></div></div>
      <div class="row4 mt"><label>Takım çapı D (mm)<input type="number" step="1" data-num="u_takD" value="${D}"></label></div>
      <table class="mt"><tr><th>İşlem (karbür takım)</th><th>Kesme hızı vc</th><th>Devir (D = ${D} mm)</th></tr>
        ${sat('Delme (değiştirilebilir uçlu matkap)<br><span class="small">en az – önerilen – en çok</span>', t.del)}
        ${t.delQT ? sat('Delme, ıslah edilmiş (+QT)', t.delQT) : ''}
        ${sat('Frezeleme (karbür parmak freze)<br><span class="small">alt – üst</span>', t.frez)}
      </table>
      <p class="small">n = vc × 1000 / (π × D). Delmede ilerleme genelde 0,08–0,30 mm/dev. Bunlar başlangıç değerleridir; tezgâh rijitliği, bağlama ve takım üreticisinin kataloğu esastır.</p>
      <p><b>İpucu:</b> ${esc(t.not)}</p>`;
  }

  // ---------- 3) Isıl işlem ----------
  const ISIL = {
    '42CrMo4': { ref: 'meus42', satir: [['Islah (+QT)', 'Sertleştirme 820–860 °C → yağ (veya su); meneviş 540–680 °C (istenen dayanıma göre)'], ['Normalizasyon', '840–880 °C, havada soğuma'], ['Yumuşak tav', '680–720 °C → ≤ 217 HB (işleme için)'], ['Ulaşılabilir sertlik', 'Su verilmiş 53–61 HRC; yüzey sertleştirmede 52–56 HRC']],
      notTR: 'ISIL İŞLEM: ISLAH (+QT) – 820–860 °C’DEN YAĞDA SU VERME + MENEVİŞ; SERTLİK {H}.', notEN: 'HEAT TREATMENT: QUENCH AND TEMPER (+QT) – HARDEN 820–860 °C OIL, TEMPER; HARDNESS {H}.', hrc: [28, 32] },
    '34CrNiMo6': { ref: 'leitf', satir: [['Islah (+QT)', 'Yağda su verme + meneviş; genelde ıslahlı (+QT) hâlde satın alınır'], ['Yüzey sertleştirme', '50–54 HRC elde edilebilir']], notTR: 'ISIL İŞLEM: ISLAH (+QT); SERTLİK {H}.', notEN: 'HEAT TREATMENT: QUENCHED AND TEMPERED (+QT); HARDNESS {H}.', hrc: [30, 36] },
    '25CrMo4': { ref: 'meus42', satir: [['Islah (+QT)', 'Genelde ıslahlı (+QT) satın alınır; sıcaklıkları çelik üreticisinin veri sayfasından alın']], notTR: 'ISIL İŞLEM: ISLAH (+QT); SERTLİK {H}.', notEN: 'HEAT TREATMENT: QUENCHED AND TEMPERED (+QT); HARDNESS {H}.', hrc: [25, 30] },
    '51CrV4': { ref: 'leitf', satir: [['Sertleştirme + meneviş', 'Yay sertliğine (≈ 42–48 HRC) menevişlenir'], ['Yüzey sertleştirme', '56–60 HRC elde edilebilir']], notTR: 'ISIL İŞLEM: SERTLEŞTİRME + MENEVİŞ; SERTLİK {H}.', notEN: 'HEAT TREATMENT: HARDEN AND TEMPER; HARDNESS {H}.', hrc: [44, 48] },
    '100Cr6': { ref: 'leitf', satir: [['Sertleştirme + düşük meneviş', 'Rulman çeliği; 60–66 HRC elde edilebilir']], notTR: 'ISIL İŞLEM: SERTLEŞTİRME + MENEVİŞ; SERTLİK {H}.', notEN: 'HEAT TREATMENT: HARDEN AND TEMPER; HARDNESS {H}.', hrc: [60, 64] },
    'C45': { ref: 'meus1730', satir: [['Sertleştirme', '800–830 °C → su; ≈ 58 HRC, sertleşme derinliği 3–5 mm (sığ sertleşir)'], ['Meneviş', '180–300 °C'], ['Tav', '≤ 190 HB'], ['Not', 'Değerler C45U (1.1730) veri sayfasındandır; C45 için yakındır. Kalın kesitte çekirdek sertleşmez – indüksiyonla yüzey sertleştirme yaygındır.']],
      notTR: 'ISIL İŞLEM: İNDÜKSİYONLA YÜZEY SERTLEŞTİRME, SERTLİK {H}, SERTLEŞME DERİNLİĞİ SHD = __ mm (ISO 18203).', notEN: 'HEAT TREATMENT: INDUCTION HARDEN TO {H}, HARDENING DEPTH SHD = __ mm PER ISO 18203.', hrc: [52, 56] },
    '16MnCr5': { ref: 'meus16', satir: [['Sementasyon', '880–980 °C (karbon verme)'], ['Sertleştirme', 'Çekirdek için 860–900 °C, yüzey için 780–820 °C → yağ'], ['Meneviş', '150–200 °C'], ['Sonuç', 'Sert yüzey (≈ 58–62 HRC) + tok çekirdek']],
      notTR: 'ISIL İŞLEM: SEMENTASYON + SU VERME + MENEVİŞ; YÜZEY SERTLİĞİ {H}; EFEKTİF SERTLEŞME DERİNLİĞİ CHD (550 HV) = __ mm (ISO 18203).', notEN: 'HEAT TREATMENT: CASE CARBURIZE, HARDEN AND TEMPER; SURFACE HARDNESS {H}; EFFECTIVE CASE DEPTH CHD (550 HV) = __ mm PER ISO 18203.', hrc: [58, 62] },
    '1.2379': { ref: 'meus2379', satir: [['Yumuşak tav', '800–850 °C → ≤ 235 HB'], ['Sertleştirme', '1020 °C (veya 1060–1080 °C) → yağ / hava; 63–65 HRC'], ['Meneviş', 'En az üç kez → 60–62 HRC']],
      notTR: 'ISIL İŞLEM: 1020 °C SERTLEŞTİRME + 3 KEZ MENEVİŞ; SERTLİK {H}.', notEN: 'HEAT TREATMENT: HARDEN FROM 1020 °C, TRIPLE TEMPER; HARDNESS {H}.', hrc: [58, 60] },
    '1.2344': { ref: 'meus2344', satir: [['Teslim', '≤ 230 HB (tavlı)'], ['Sertleştirme', '1000–1020 °C; su verilmiş 52–56 HRC'], ['Meneviş', '550–600 °C, en az 3 saat, iki kez'], ['Kullanım sertliği', '44–52 HRC']],
      notTR: 'ISIL İŞLEM: 1000–1020 °C SERTLEŞTİRME + 2 KEZ MENEVİŞ (550–600 °C); SERTLİK {H}.', notEN: 'HEAT TREATMENT: HARDEN 1000–1020 °C, DOUBLE TEMPER 550–600 °C; HARDNESS {H}.', hrc: [46, 48] },
    '1.4542': { ref: 'ph174', satir: [['Koşul A', '1038 °C çözeltiye alma (teslim hâli)'], ['H900', '482 °C, 1 saat → ≈ 44 HRC, Rm ≈ 1310 MPa (en sert, en az tok)'], ['H1025', '551 °C, 4 saat → ≈ 38 HRC'], ['H1150', '621 °C, 4 saat → ≈ 33 HRC (en tok, gerilmeli korozyona en dayanıklı)'], ['Boyut', 'Yaşlandırmada %0,05–0,10 küçülür: hassas ölçüleri yaşlandırma sonrası verin']],
      notTR: 'ISIL İŞLEM: AMS 2759/3’E GÖRE H1025 YAŞLANDIRMA; SERTLİK {H}.', notEN: 'HEAT TREATMENT: AGE TO CONDITION H1025 PER AMS 2759/3; HARDNESS {H}.', hrc: [35, 40] },
    '6061': { ref: 'asmAl', al: true, satir: [['Çözeltiye alma', '≈ 530 °C → suda hızlı soğutma'], ['Yapay yaşlandırma (T6)', '160 °C, 18 saat'], ['Not', 'Hazır T6/T651 satın almak daha ekonomiktir; kaynak bölgesi T6 dayanımını kaybeder.']], notTR: 'ISIL İŞLEM: T6 (AMS 2770’E GÖRE).', notEN: 'HEAT TREAT TO T6 PER AMS 2770.' },
    '6063': { ref: 'asmAl', al: true, satir: [['Çözeltiye alma', '≈ 520 °C'], ['Yaşlandırma (T6)', '≈ 175 °C, 8 saat (yaklaşık)']], notTR: 'ISIL İŞLEM: T6 (AMS 2770’E GÖRE).', notEN: 'HEAT TREAT TO T6 PER AMS 2770.' },
    '6082': { ref: 'asmAl', al: true, satir: [['Not', 'Genelde T6 / T651 hâlinde satın alınır; ısıl işlem sıcaklıkları 6061’e yakındır (yaklaşık).']], notTR: '', notEN: '' },
    '7075': { ref: 'asmAl', al: true, satir: [['Çözeltiye alma', '≈ 480 °C'], ['T6', '120 °C, 24 saat'], ['T73 (iki kademe)', '107 °C 6–8 saat + 163 °C 24–30 saat → gerilmeli korozyon dayanımı çok daha iyi']], notTR: 'ISIL İŞLEM: T73 (AMS 2770’E GÖRE).', notEN: 'HEAT TREAT TO T73 PER AMS 2770.' },
    '2024': { ref: 'asmAl', al: true, satir: [['Çözeltiye alma', '488–499 °C'], ['Yaşlandırma', 'Doğal (T3/T4): ≈ 96 saatte kararlı']], notTR: '', notEN: '' },
    '2014': { ref: 'asmAl', al: true, satir: [['Çözeltiye alma', '496–507 °C'], ['Yaşlandırma', 'Yapay (T6)']], notTR: '', notEN: '' },
    'EN AC-42100': { ref: 'asmAl', al: true, satir: [['Çözeltiye alma', '≈ 540 °C'], ['Yapay yaşlandırma (T6)', '155 °C, 3–5 saat']], notTR: 'ISIL İŞLEM: T6.', notEN: 'HEAT TREAT TO T6.' }
  };
  function isilHtml(m, s) {
    const { esc, refs } = U();
    const a = aileOf(m);
    const d = ISIL[m.kod];
    if (!d) {
      let msg = 'Bu malzeme için ısıl işlem verisi bu uygulamada yok; çelik üreticisinin veri sayfasına bakın.';
      if (m.seri && [1, 3, 5].includes(m.seri)) msg = 'Bu alaşım ısıl işlemle sertleşmez; dayanımı soğuk işlemle (H temperleri) verilir. Yalnızca yumuşatma tavı (O) uygulanır.';
      else if (a === 'paslanmaz' && ['ostenitik', 'kolay'].includes(m.gid)) msg = 'Ostenitik paslanmaz ısıl işlemle sertleşmez (yalnızca çözeltiye alma tavı); soğuk işlemle sertleşir. Kaynak sonrası duyarlılaşmaya karşı L (düşük C) veya Ti’li (1.4541) türü seçin.';
      else if (a === 'celik' && ['S235JR', 'S275JR', 'S355J2', 'DC01'].includes(m.kod)) msg = 'Yapı çelikleri düşük karbonlu olduğundan su vermeyle anlamlı sertleşmez; gerektiğinde gerilim giderme tavı uygulanır.';
      else if (a === 'plastik' || a === 'kompozit') msg = 'Isıl işlem yok. Hassas plastik parçalarda talaşlı işleme öncesi/sonrası gerilim giderme tavı yarı mamul üreticisinin önerisine göre yapılır.';
      else if (m.kod === 'CuBe2') msg = 'Çözeltiye alınmış hâlde şekillendirilir, ardından yaşlandırma (çökelme sertleşmesi) yapılır; sıcaklık ve süreyi tedarikçinin veri sayfasından alın.';
      return `<p>${esc(msg)}</p>`;
    }
    const h1 = s.u_hrc1 ?? (d.hrc ? d.hrc[0] : null), h2 = s.u_hrc2 ?? (d.hrc ? d.hrc[1] : null);
    const H = d.hrc ? `${h1 ?? '__'}–${h2 ?? '__'} HRC` : '';
    const nt = (d.notTR || '').replace('{H}', H + ' (ISO 6508-1)'), ne = (d.notEN || '').replace('{H}', H + ' PER ISO 6508-1');
    return `<table>${d.satir.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>
      ${d.hrc ? `<div class="row4 mt"><label>Hedef sertlik en az (HRC)<input type="number" step="1" data-num="u_hrc1" value="${h1 ?? ''}"></label><label>en çok (HRC)<input type="number" step="1" data-num="u_hrc2" value="${h2 ?? ''}"></label></div>` : ''}
      ${nt ? `<p class="small mt"><b>Teknik resim notu – ısıl işlem:</b></p><pre class="notbox kisa" id="uIsilNot">${esc(nt)}</pre><pre class="notbox kisa small" id="uIsilNotEn">${esc(ne)}</pre>
      <div class="mt"><button class="mini" data-kopya="uIsilNot">Kopyala</button> <button class="mini" data-kopya="uIsilNotEn">İngilizcesini kopyala</button></div>` : ''}
      <p class="small">Sertlik aralığını en az 4 HRC genişlikte verin (dar aralık üretimde tutmaz). Sertlik ölçüm yerini resimde işaretleyin.</p>
      ${refs([[d.ref, 'Sıcaklık ve süreler.'], ...(d.al ? [] : [['iso6508', 'Sertlik deneyi.']]), ...(/CHD|SHD/.test(nt) ? [['iso18203', 'Sertleşme derinliği.']] : [])])}`;
  }

  // ---------- 4) Stok ölçüsü, ağırlık, maliyet ----------
  const EN10060 = [10, 12, 13, 14, 15, 16, 18, 19, 20, 22, 24, 25, 26, 27, 28, 30, 32, 35, 36, 38, 40, 42, 45, 48, 50, 52, 55, 60, 63, 65, 70, 73, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 190, 200, 220, 250];
  const ALPLAKA = [2, 3, 5, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 100, 150, 200];
  function stokHtml(m, s) {
    const sek = aileOf(m) === 'kompozit' ? 'plaka' : (s.y_stSekil || 'cubuk');
    const n = (k, l, v, st = 0.5) => `<label>${l}<input type="number" step="${st}" data-num="${k}" value="${s[k] ?? v}"></label>`;
    return `${aileOf(m) === 'kompozit' ? '<p class="small">Kompozit plaka olarak alınır ve kesilir.</p><div style="display:none">' : '<div>'}<div class="seg small" data-bind="y_stSekil"><button data-v="cubuk">Yuvarlak çubuktan</button><button data-v="plaka">Plakadan</button></div></div>
      <div class="row4 mt">${sek === 'cubuk' ? n('u_stD', 'Parça en büyük çapı (mm)', 38) + n('u_stL', 'Parça boyu (mm)', 80) + n('u_stPay', 'Çapta işleme payı (mm)', 3) : n('u_stA', 'Parça eni (mm)', 120) + n('u_stB', 'Parça boyu (mm)', 80) + n('u_stT', 'Parça kalınlığı (mm)', 14) + n('u_stPay', 'Kalınlıkta işleme payı (mm)', 2)}
        ${n('u_fiyat', 'Malzeme fiyatı (₺/kg)', 0, 1)}</div>
      <div id="uStokSonuc" class="sonuc mt"></div>`;
  }
  function stokSonuc() {
    const el = document.getElementById('uStokSonuc'); if (!el) return;
    const { f, S, esc } = U(); const s = S();
    const m = secili(); if (!m) return;
    const a = aileOf(m);
    const v = (k, d) => (s[k] ?? d);
    const sek = a === 'kompozit' ? 'plaka' : (s.y_stSekil || 'cubuk');
    const pay = v('u_stPay', sek === 'cubuk' ? 3 : 2), fiyat = v('u_fiyat', 0);
    let stokAd = '', stokHac = 0, parcaHac = 0, liste = '', uyar = '';
    if (sek === 'cubuk') {
      const D = v('u_stD', 38), L = v('u_stL', 80);
      if (!(D > 0 && L > 0)) { el.innerHTML = ''; return; }
      const ger = D + pay;
      const st = a === 'celik' || a === 'paslanmaz';
      const Ds = st ? (EN10060.find(x => x >= ger) || null) : Math.ceil(ger / 5) * 5;
      if (!Ds) { el.innerHTML = '<p class="small">EN 10060 listesi 250 mm’de biter: dövme veya kesilmiş blok kullanın.</p>'; return; }
      const Ls = L + 5;
      stokAd = `Ø${Ds} × ${Ls} mm`;
      stokHac = Math.PI / 4 * Ds * Ds * Ls; parcaHac = Math.PI / 4 * D * D * L;
      liste = st ? `Standart çap: EN 10060 (sıcak haddelenmiş). Kesme payı olarak boya 5 mm eklendi. Yakın çaplar: ${EN10060.filter(x => x >= ger - 6 && x <= ger + 12).map(x => x === Ds ? '<b>Ø' + x + '</b>' : 'Ø' + x).join(', ')}.` : `Bu ailede standart çap listesi uygulamada yok; 5 mm’ye yuvarlandı. Piyasadaki çapı tedarikçiden kontrol edin.`;
    } else {
      const A = v('u_stA', 120), B = v('u_stB', 80), T = v('u_stT', 14);
      if (!(A > 0 && B > 0 && T > 0)) { el.innerHTML = ''; return; }
      const ger = T + pay;
      const Ts = a === 'al' ? (ALPLAKA.find(x => x >= ger) || Math.ceil(ger / 10) * 10) : Math.ceil(ger);
      const As = A + 6, Bs = B + 6;
      stokAd = `${Ts} × ${As} × ${Bs} mm`;
      stokHac = Ts * As * Bs; parcaHac = T * A * B;
      liste = a === 'al' ? `Yaygın Al plaka kalınlıkları: ${ALPLAKA.map(x => x === Ts ? '<b>' + x + '</b>' : x).join(', ')} mm (tedarikçiye göre değişir). Testere kesimi için kenarlara 3’er mm eklendi.` : 'Bu ailede kalınlık listesi uygulamada yok; kalınlığı tedarikçinin stok listesinden seçin. Kenarlara 3’er mm kesme payı eklendi.';
      if (a === 'al' && Ts > 6 && m.temper && /T6/.test(m.temper)) uyar = 'Plakadan işlenen ısıl işlemli Al parçada çarpılmayı azaltmak için T651 (gerdirilmiş) plaka isteyin.';
    }
    const kg = stokHac * m.rho / 1e6, kgP = parcaHac * m.rho / 1e6;
    el.innerHTML = `<div class="kv">
        <div style="background:var(--accent-soft)"><b>${esc(stokAd)}</b><span>önerilen ham stok</span></div>
        <div><b>${f(kg, kg < 1 ? 3 : 2)} kg</b><span>ham stok ağırlığı (ρ = ${m.rho})</span></div>
        <div><b>%${f(Math.max(0, 100 * (1 - kgP / kg)), 0)}</b><span>en az talaşa giden (zarf hacmine göre)</span></div>
        ${fiyat > 0 ? `<div><b>${f(kg * fiyat, 0)} ₺</b><span>malzeme maliyeti</span></div>` : '<div><b>—</b><span>fiyat girin (₺/kg)</span></div>'}
      </div><p class="small">${liste} İşleme payı bir öneridir: sıcak haddelenmiş yüzeyde tufal (kabuk) için çapta 3–5 mm, çekme/taşlanmış çubukta daha az yeterlidir.</p>${uyar ? `<div class="warnbox">${esc(uyar)}</div>` : ''}`;
  }

  // ---------- Kart ----------
  function secili() {
    const s = U().S();
    if (s.mAile === 'al') return V.ALUMINYUM.find(x => x.kod === s.alSec) || V.ALUMINYUM[0];
    return V.CELIK.find(x => x.kod === s.celikSec) || null;
  }
  function det(id, baslik, ic, s) { return `<details class="ud" data-ud="${id}" ${s['ud_' + id] ? 'open' : ''}><summary>${baslik}</summary><div class="ud-ic">${ic}</div></details>`; }
  const VARS = { u_T: 200, u_takD: 10, u_stD: 38, u_stL: 80, u_stA: 120, u_stB: 80, u_stT: 14, u_fiyat: null };
  function kart(m, al, form) {
    const { S, refs } = U(); const s = S();
    Object.entries(VARS).forEach(([k, v]) => { if (s[k] === undefined) s[k] = v; });
    if (s.u_stPay == null) s.u_stPay = (s.y_stSekil || 'cubuk') === 'cubuk' ? 3 : 2;
    const d0 = ISIL[m.kod]; if (d0 && d0.hrc && s._hrcKod !== m.kod) { s.u_hrc1 = d0.hrc[0]; s.u_hrc2 = d0.hrc[1]; s._hrcKod = m.kod; }
    const e = egriSec(m);
    return `<div class="card" id="uUretimKart"><h3>⑥ Üretim ve kullanım bilgileri – ${U().esc(al ? 'AA ' + m.kod : m.kod)}</h3>
      <p class="small">Başlığa tıklayarak açın. Değerler başlangıç içindir; her bölümün kaynağı altındadır.</p>
      ${det('sic', '🌡 Sıcaklıkta dayanım ve soğukta davranış', `<div id="uSicAlan">${sicaklikHtml(m, s)}</div>${refs([...(e ? [[e.ref, 'Sıcaklık azaltma katsayıları.']] : []), ...(e === EGRI.celik ? [['en10028', 'Uzun süreli sıcaklık değerleri.']] : []), ['en10025t', 'Darbe kalite sınıfları.'], ['kriyo', 'Düşük sıcaklık davranışı.']])}`, s)}
      ${det('tal', '⚙ Talaşlı işleme (ISO 513 grubu, kesme hızı)', `<div id="uTalAlan">${talasHtml(m, s)}</div>${refs([['iso513', 'Malzeme grupları.'], ['sandvik870', 'Delme hızları.'], ['harvey', 'Frezeleme hızları.']])}`, s)}
      ${det('isil', '🔥 Isıl işlem rehberi ve resim notu', `<div id="uIsilAlan">${isilHtml(m, s)}</div>`, s)}
      ${det('stok', '📦 Ham stok ölçüsü, ağırlık ve maliyet', stokHtml(m, s) + refs([['en10060', 'Standart çubuk çapları.'], ['alPlaka', 'Al plaka kalınlıkları.']]), s)}
    </div>`;
  }
  function guncelle() {
    const m = secili(); if (!m) return;
    const s = U().S();
    const q = id => document.getElementById(id);
    const sic = q('uSicSonuc'); if (sic) { const tmp = document.createElement('div'); tmp.innerHTML = sicaklikHtml(m, s); sic.innerHTML = tmp.querySelector('#uSicSonuc').innerHTML; }
    const tal = q('uTalAlan'); if (tal && document.activeElement && document.activeElement.dataset.num === 'u_takD') {
      const tmp = document.createElement('div'); tmp.innerHTML = talasHtml(m, s); tal.querySelector('table').innerHTML = tmp.querySelector('table').innerHTML;
    }
    const isil = q('uIsilNot'); if (isil) {
      const tmp = document.createElement('div'); tmp.innerHTML = isilHtml(m, s);
      const a = tmp.querySelector('#uIsilNot'), b = tmp.querySelector('#uIsilNotEn');
      if (a) isil.textContent = a.textContent; if (b && q('uIsilNotEn')) q('uIsilNotEn').textContent = b.textContent;
    }
    stokSonuc();
  }
  document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.ud) { U().S()['ud_' + d.dataset.ud] = d.open; U().save(); } }, true);

  g.URETIM = { kart, guncelle, talasVeri, egriSec, kriyo, ISIL };
})(window);
