// Mühendislik Tasarım Yardımcısı – Toleranslandırma modülü (ISO 286, ISO 2768)
(function (g) {
  const U = () => g.UI;

  // ---------- ISO 286-1 verisi ----------
  // Ana ölçü aralıkları (mm): "üstü … dahil"
  const ARALIK = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500];
  const ARALIK_AD = ['≤ 3', '3–6', '6–10', '10–18', '18–30', '30–50', '50–80', '80–120', '120–180', '180–250', '250–315', '315–400', '400–500'];
  // Standart tolerans değerleri IT1–IT18 (µm) – ISO 286-1 Tablo 1
  const IT = {
    1: [0.8, 1, 1, 1.2, 1.5, 1.5, 2, 2.5, 3.5, 4.5, 6, 7, 8],
    2: [1.2, 1.5, 1.5, 2, 2.5, 2.5, 3, 4, 5, 7, 8, 9, 10],
    3: [2, 2.5, 2.5, 3, 4, 4, 5, 6, 8, 10, 12, 13, 15],
    4: [3, 4, 4, 5, 6, 7, 8, 10, 12, 14, 16, 18, 20],
    5: [4, 5, 6, 8, 9, 11, 13, 15, 18, 20, 23, 25, 27],
    6: [6, 8, 9, 11, 13, 16, 19, 22, 25, 29, 32, 36, 40],
    7: [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63],
    8: [14, 18, 22, 27, 33, 39, 46, 54, 63, 72, 81, 89, 97],
    9: [25, 30, 36, 43, 52, 62, 74, 87, 100, 115, 130, 140, 155],
    10: [40, 48, 58, 70, 84, 100, 120, 140, 160, 185, 210, 230, 250],
    11: [60, 75, 90, 110, 130, 160, 190, 220, 250, 290, 320, 360, 400],
    12: [100, 120, 150, 180, 210, 250, 300, 350, 400, 460, 520, 570, 630],
    13: [140, 180, 220, 270, 330, 390, 460, 540, 630, 720, 810, 890, 970],
    14: [250, 300, 360, 430, 520, 620, 740, 870, 1000, 1150, 1300, 1400, 1550],
    15: [400, 480, 580, 700, 840, 1000, 1200, 1400, 1600, 1850, 2100, 2300, 2500],
    16: [600, 750, 900, 1100, 1300, 1600, 1900, 2200, 2500, 2900, 3200, 3600, 4000],
    17: [1000, 1200, 1500, 1800, 2100, 2500, 3000, 3500, 4000, 4600, 5200, 5700, 6300],
    18: [1400, 1800, 2200, 2700, 3300, 3900, 4600, 5400, 6300, 7200, 8100, 8900, 9700]
  };
  // Mil temel sapmaları (µm) – ISO 286-1 Tablo 2/3, ince ölçü aralıkları (RoyMech tablosu)
  const INCE = [3, 6, 10, 14, 18, 24, 30, 40, 50, 65, 80, 100, 120, 140, 160, 180, 200, 225, 250, 280, 315, 355, 400, 450, 500];
  // Üst sapma es (a … h) ve j5/j6/j7 alt sapma ei
  const ES = {
    a: [-270, -270, -280, -290, -290, -300, -300, -310, -320, -340, -360, -380, -410, -460, -520, -580, -660, -740, -820, -920, -1050, -1200, -1350, -1500, -1650],
    b: [-140, -140, -150, -150, -150, -160, -160, -170, -180, -190, -200, -220, -240, -260, -280, -310, -340, -380, -420, -480, -540, -600, -680, -760, -840],
    c: [-60, -70, -80, -95, -95, -110, -110, -120, -130, -140, -150, -170, -180, -200, -210, -230, -240, -260, -280, -300, -330, -360, -400, -440, -480],
    cd: [-34, -46, -56], d: [-20, -30, -40, -50, -50, -65, -65, -80, -80, -100, -100, -120, -120, -145, -145, -145, -170, -170, -170, -190, -190, -210, -210, -230, -230],
    e: [-14, -20, -25, -32, -32, -40, -40, -50, -50, -60, -60, -72, -72, -85, -85, -85, -100, -100, -100, -110, -110, -125, -125, -135, -135],
    ef: [-10, -14, -18], f: [-6, -10, -13, -16, -16, -20, -20, -25, -25, -30, -30, -36, -36, -43, -43, -43, -50, -50, -50, -56, -56, -62, -62, -68, -68],
    fg: [-4, -6, -8], g: [-2, -4, -5, -6, -6, -7, -7, -9, -9, -10, -10, -12, -12, -14, -14, -14, -15, -15, -15, -17, -17, -18, -18, -20, -20],
    h: Array(25).fill(0)
  };
  const J = { 5: [-2, -2, -2, -3, -3, -4, -4, -5, -5, -7, -7, -9, -9, -11, -11, -11, -13, -13, -13, -16, -16, -18, -18, -20, -20], 6: [-2, -2, -2, -3, -3, -4, -4, -5, -5, -7, -7, -9, -9, -11, -11, -11, -13, -13, -13, -16, -16, -18, -18, -20, -20], 7: [-4, -4, -5, -6, -6, -8, -8, -10, -10, -12, -12, -15, -15, -18, -18, -18, -21, -21, -21, -26, -26, -28, -28, -32, -32] };
  // Alt sapma ei (k … zc); null = bu ölçüde tanımlı değil
  const _ = null;
  const EI = {
    k: [0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 5, 5], // IT4–IT7; diğer kalitelerde 0
    m: [2, 4, 6, 7, 7, 8, 8, 9, 9, 11, 11, 13, 13, 15, 15, 15, 17, 17, 17, 20, 20, 21, 21, 23, 23],
    n: [4, 8, 10, 12, 12, 15, 15, 17, 17, 20, 20, 23, 23, 27, 27, 27, 31, 31, 31, 34, 34, 37, 37, 40, 40],
    p: [6, 12, 15, 18, 18, 22, 22, 26, 26, 32, 32, 37, 37, 43, 43, 43, 50, 50, 50, 56, 56, 62, 62, 68, 68],
    r: [10, 15, 19, 23, 23, 28, 28, 34, 34, 41, 43, 51, 54, 63, 65, 68, 77, 80, 84, 94, 98, 108, 114, 126, 132],
    s: [14, 19, 23, 28, 28, 35, 35, 43, 43, 53, 59, 71, 79, 92, 100, 108, 122, 130, 140, 158, 170, 190, 208, 232, 252],
    t: [_, _, _, _, _, _, 41, 48, 54, 66, 75, 91, 104, 122, 134, 146, 166, 180, 196, 218, 240, 268, 294, 330, 360],
    u: [18, 23, 28, 33, 33, 41, 48, 60, 70, 87, 102, 124, 144, 170, 190, 210, 236, 258, 284, 315, 350, 390, 435, 490, 540],
    v: [_, _, _, _, 39, 47, 55, 68, 81, 102, 120, 146, 172, 202, 228, 252, 284, 310, 340, 385, 425, 475, 530, 595, 660],
    x: [20, 28, 34, 40, 45, 54, 64, 80, 97, 122, 146, 178, 210, 248, 280, 310, 350, 385, 425, 475, 525, 590, 660, 740, 820],
    y: [_, _, _, _, _, 63, 75, 94, 114, 144, 174, 214, 254, 300, 340, 380, 425, 470, 520, 580, 650, 730, 820, 920, 1000],
    z: [26, 35, 42, 50, 60, 73, 88, 112, 136, 172, 210, 258, 310, 365, 415, 465, 520, 575, 640, 710, 790, 900, 1000, 1100, 1250],
    za: [32, 42, 52, 64, 77, 98, 118, 148, 180, 226, 274, 335, 400, 470, 535, 600, 670, 740, 820, 920, 1000, 1150, 1300, 1450, 1600],
    zb: [40, 50, 67, 90, 108, 136, 160, 200, 242, 300, 360, 445, 525, 620, 700, 780, 880, 960, 1050, 1200, 1300, 1500, 1650, 1850, 2100],
    zc: [60, 80, 97, 130, 150, 188, 218, 274, 325, 405, 480, 585, 690, 800, 900, 1000, 1150, 1250, 1350, 1550, 1700, 1900, 2100, 2400, 2600]
  };
  const DELIK_HARF = ['A', 'B', 'C', 'CD', 'D', 'E', 'EF', 'F', 'FG', 'G', 'H', 'JS', 'K', 'M', 'N', 'P', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z', 'ZA', 'ZB', 'ZC'];
  const MIL_HARF = ['a', 'b', 'c', 'cd', 'd', 'e', 'ef', 'f', 'fg', 'g', 'h', 'j', 'js', 'k', 'm', 'n', 'p', 'r', 's', 't', 'u', 'v', 'x', 'y', 'z', 'za', 'zb', 'zc'];
  const KALITE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

  const ind = d => ARALIK.findIndex(u => d <= u);
  const indInce = d => INCE.findIndex(u => d <= u);

  // Tolerans sınıfı → { ust, alt } (µm) veya { hata }
  function sapma(cap, harf, kalite) {
    const i = ind(cap), j = indInce(cap);
    if (!(cap > 0) || i < 0) return { hata: 'Çap 0–500 mm aralığında olmalı.' };
    const it = IT[kalite] && IT[kalite][i];
    if (!it) return { hata: 'Kalite 1–18 arasında olmalı.' };
    const delik = harf === harf.toUpperCase();
    const h = harf.toLowerCase();
    if (['a', 'b'].includes(h) && cap <= 1) return { hata: `${harf} sınıfı 1 mm’den küçük ölçülerde kullanılmaz.` };
    if (['cd', 'ef', 'fg'].includes(h) && j > 2) return { hata: `${harf} sınıfı yalnız 10 mm’ye kadar tanımlıdır.` };
    const esM = () => ES[h][j];
    const eiM = () => {
      if (h === 'k') return (kalite >= 4 && kalite <= 7) ? EI.k[j] : 0;
      return EI[h][j];
    };
    if (EI[h] && EI[h][j] == null) return { hata: `${harf} sınıfı Ø${cap} mm için ISO 286’da tanımlı değil (${h === 't' ? '24 mm’den büyük' : h === 'v' ? '14 mm’den büyük' : '18 mm’den büyük'} ölçülerde vardır).` };
    if (!delik) {
      if (h === 'js') return { ust: it / 2, alt: -it / 2, it };
      if (h === 'j') { if (!J[kalite]) return { hata: 'j sınıfı yalnız 5, 6 ve 7 kalitelerinde tanımlıdır.' }; const ei = J[kalite][j]; return { ust: ei + it, alt: ei, it }; }
      if (ES[h]) { const es = esM(); return { ust: es, alt: es - it, it }; }
      if (EI[h]) { const ei = eiM(); return { ust: ei + it, alt: ei, it }; }
      return { hata: 'Desteklenmeyen sınıf.' };
    }
    // Delikler
    if (h === 'js') return { ust: it / 2, alt: -it / 2, it };
    if (ES[h]) { const EIh = -esM(); return { ust: EIh + it, alt: EIh, it }; }
    // K … ZC: ES = −ei + Δ (Δ = ITn − IT(n−1), yalnız K/M/N ≤ IT8 ve P…ZC ≤ IT7; ≤ 3 mm’de Δ = 0)
    const delta = (i === 0 || kalite < 3) ? 0 : it - IT[kalite - 1][i];
    let ESh;
    if (h === 'k') ESh = kalite <= 8 ? -EI.k[j] + delta : 0;
    else if (h === 'm') ESh = kalite <= 8 ? -EI.m[j] + delta : -EI.m[j];
    else if (h === 'n') ESh = kalite <= 8 ? -EI.n[j] + delta : (cap <= 3 ? -EI.n[j] : 0);
    else if (EI[h]) ESh = -EI[h][j] + (kalite <= 7 ? delta : 0);
    else return { hata: 'Desteklenmeyen sınıf.' };
    return { ust: ESh, alt: ESh - it, it };
  }

  // İşleme yöntemi ↔ IT (tipik, yaklaşık)
  const ISLEM = [
    { ad: 'Honlama, lepleme', a: 4, b: 6, sinif: 'Çok hassas' },
    { ad: 'Taşlama', a: 5, b: 7, sinif: 'İnce işleme' },
    { ad: 'Raybalama, hassas tornalama/delik işleme', a: 6, b: 8, sinif: 'İnce işleme' },
    { ad: 'Tornalama, frezeleme (normal)', a: 8, b: 11, sinif: 'Orta işleme' },
    { ad: 'Delme (matkap)', a: 10, b: 13, sinif: 'Kaba işleme' },
    { ad: 'Sac kesme, büküm, zımbalama', a: 11, b: 13, sinif: 'Kaba işleme' },
    { ad: 'Lazer / plazma kesim', a: 12, b: 14, sinif: 'Kaba' },
    { ad: 'Kum döküm, dövme', a: 14, b: 16, sinif: 'Çok kaba' }
  ];
  const islemIcin = k => ISLEM.filter(x => k >= x.a && k <= x.b).map(x => x.ad);

  // Yaygın geçmeler (delik esası)
  const GECME = [
    { d: 'H11', m: 'c11', tip: 'Boşluklu', ad: 'Çok serbest', ne: 'Kaba mafsallar, menteşeler, büyük boşluk kabul eden parçalar' },
    { d: 'H9', m: 'd9', tip: 'Boşluklu', ad: 'Serbest dönen', ne: 'Genel makine, yüksek hız/sıcaklık farkı olan yataklar' },
    { d: 'H8', m: 'f7', tip: 'Boşluklu', ad: 'Rahat dönen', ne: 'Kaymalı yataklar, millerin rahat dönmesi' },
    { d: 'H7', m: 'g6', tip: 'Boşluklu', ad: 'Hassas kayar', ne: 'Kılavuz, piston, elle takılıp hassas konumlanan parçalar' },
    { d: 'H7', m: 'h6', tip: 'Boşluklu', ad: 'Konumlama (en az boşluk)', ne: 'Merkezleme, elle takılan hassas konum parçaları' },
    { d: 'H7', m: 'k6', tip: 'Geçiş', ad: 'Hafif geçiş', ne: 'Rulman iç bileziği, kasnak/dişli göbeği, hafif tokmakla takma' },
    { d: 'H7', m: 'n6', tip: 'Geçiş / sıkı', ad: 'Sıkı geçiş', ne: 'Daha sıkı merkezleme; pres ile takma' },
    { d: 'H7', m: 'p6', tip: 'Sıkı', ad: 'Hafif pres', ne: 'Pimler, burçlar; preste takılır, sökülebilir' },
    { d: 'H7', m: 's6', tip: 'Sıkı', ad: 'Pres / sıcak geçirme', ne: 'Kalıcı tork aktarımı; ısıtarak veya presle takma' }
  ];

  // ---------- ISO 2768 ----------
  const G1_ARALIK = [[0.5, 3], [3, 6], [6, 30], [30, 120], [120, 400], [400, 1000], [1000, 2000], [2000, 4000]];
  const G1 = { f: [0.05, 0.05, 0.1, 0.15, 0.2, 0.3, 0.5, null], m: [0.1, 0.1, 0.2, 0.3, 0.5, 0.8, 1.2, 2], c: [0.2, 0.3, 0.5, 0.8, 1.2, 2, 3, 4], v: [null, 0.5, 1, 1.5, 2.5, 4, 6, 8] };
  const G1_RADYUS = { aralik: ['0,5–3', '3–6', '> 6'], fm: [0.2, 0.5, 1], cv: [0.4, 1, 2] };
  const G1_ACI = { aralik: ['≤ 10', '10–50', '50–120', '120–400', '> 400'], f: ['±1°', '±0°30′', '±0°20′', '±0°10′', '±0°5′'], m: ['±1°', '±0°30′', '±0°20′', '±0°10′', '±0°5′'], c: ['±1°30′', '±1°', '±0°30′', '±0°15′', '±0°10′'], v: ['±3°', '±2°', '±1°', '±0°30′', '±0°20′'] };
  const G2_DUZ = { aralik: ['≤ 10', '10–30', '30–100', '100–300', '300–1000', '1000–3000'], H: [0.02, 0.05, 0.1, 0.2, 0.3, 0.4], K: [0.05, 0.1, 0.2, 0.4, 0.6, 0.8], L: [0.1, 0.2, 0.4, 0.8, 1.2, 1.6] };
  const G2_DIK = { aralik: ['≤ 100', '100–300', '300–1000', '1000–3000'], H: [0.2, 0.3, 0.4, 0.5], K: [0.4, 0.6, 0.8, 1], L: [0.6, 1, 1.5, 2] };
  const G2_SIM = { H: [0.5, 0.5, 0.5, 0.5], K: [0.6, 0.6, 0.8, 1], L: [0.6, 1, 1.5, 2] };
  const G2_SALGI = { H: 0.1, K: 0.2, L: 0.5 };
  const SINIF_AD = { f: 'f – ince', m: 'm – orta', c: 'c – kaba', v: 'v – çok kaba' };
  const SINIF_NE = { f: 'Hassas talaşlı işleme, taşlama; hassas mekanizma parçaları.', m: 'Genel talaşlı işleme (tornalama, frezeleme) – en yaygın seçim.', c: 'Kaba işleme, kaynaklı konstrüksiyon, sac parçalar.', v: 'Döküm, dövme, oksijen/plazma kesim gibi çok kaba yöntemler.' };

  // ---------- GD&T sembolleri (ISO 1101) ----------
  const SEMBOL = [
    ['⏤', 'Doğrusallık', 'Form', 'Bir çizginin ne kadar düz olduğu'], ['⏥', 'Düzlemsellik', 'Form', 'Bir yüzeyin iki paralel düzlem arasında kalması'],
    ['○', 'Dairesellik', 'Form', 'Kesitin iki eş merkezli daire arasında kalması'], ['⌭', 'Silindiriklik', 'Form', 'Yüzeyin iki eş eksenli silindir arasında kalması'],
    ['⌒', 'Çizgi profili', 'Profil', 'Bir eğri çizginin teorik profilden sapması'], ['⌓', 'Yüzey profili', 'Profil', 'Bir yüzeyin teorik profilden sapması'],
    ['∥', 'Paralellik', 'Yönelim', 'Referansa paralel iki düzlem/çizgi arasında kalma'], ['⟂', 'Diklik', 'Yönelim', 'Referansa dik olma toleransı'],
    ['∠', 'Açısallık', 'Yönelim', 'Referansa belirli açıda olma'], ['⌖', 'Konum', 'Konum', 'Delik/eksenin teorik konumdan sapması (en çok kullanılan)'],
    ['◎', 'Eş eksenlilik', 'Konum', 'Eksenin referans eksenle çakışması'], ['⌯', 'Simetri', 'Konum', 'Orta düzlemin referansa göre simetrisi'],
    ['↗', 'Dairesel salgı', 'Salgı', 'Döndürülen parçada tek kesitteki salgı'], ['⌰', 'Toplam salgı', 'Salgı', 'Döndürülen parçada tüm yüzey boyunca salgı']
  ];

  // ---------- Görseller ----------
  function zonSvg(zonlar, baslik) {
    // zonlar: [{ad, ust, alt, renk}] µm
    const W = 560, H = 230, y0 = 120;
    const maks = Math.max(5, ...zonlar.flatMap(z => [Math.abs(z.ust), Math.abs(z.alt)]));
    const k = 80 / maks;
    const Y = v => y0 - v * k;
    const g2 = zonlar.map((z, i) => {
      const x = 170 + i * 150;
      return `<rect x="${x}" y="${Y(z.ust)}" width="110" height="${Math.max(2, (z.ust - z.alt) * k)}" fill="${z.renk}" opacity=".85" stroke="#1d2326"/>
        <text x="${x + 55}" y="${Y(z.ust) - 8}" font-size="12" text-anchor="middle" fill="#1d2326" font-weight="700">${z.ad}</text>
        <text x="${x + 118}" y="${Y(z.ust) + 4}" font-size="11" fill="#1f5f99">${z.ust > 0 ? '+' : ''}${z.ust} µm</text>
        <text x="${x + 118}" y="${Y(z.alt) + (z.alt === 0 ? 14 : 4)}" font-size="11" fill="#1f5f99">${z.alt > 0 ? '+' : ''}${z.alt} µm</text>`;
    }).join('');
    return `<svg class="cizim" viewBox="0 0 ${W} ${H}" role="img" aria-label="${baslik}">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#c9cec7"/>
      <line x1="20" y1="${y0}" x2="${W - 20}" y2="${y0}" stroke="#1d2326" stroke-width="1.5" stroke-dasharray="8 4"/>
      <text x="24" y="${y0 - 6}" font-size="11" fill="#5d676c">Sıfır çizgisi (nominal ölçü)</text>
      <text x="24" y="28" font-size="11" fill="#5d676c">+ büyük</text><text x="24" y="${H - 14}" font-size="11" fill="#5d676c">− küçük</text>
      ${g2}
    </svg>`;
  }
  function parcaSvg(cap, sinif, ust, alt, delik) {
    const W = 560, H = 180;
    const t = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + U().f(Math.abs(v) / 1000, 3);
    const etiket = `Ø${U().f(cap, cap % 1 ? 2 : 0)} ${sinif}`;
    const govde = delik
      ? `<rect x="120" y="40" width="320" height="100" fill="#eef1ee" stroke="#1d2326"/><rect x="220" y="40" width="120" height="100" fill="#fff" stroke="#1d2326"/><line x1="280" y1="30" x2="280" y2="150" stroke="#5d676c" stroke-dasharray="10 3 2 3"/>`
      : `<rect x="120" y="60" width="320" height="60" fill="#e7ebe9" stroke="#1d2326"/><line x1="110" y1="90" x2="450" y2="90" stroke="#5d676c" stroke-dasharray="10 3 2 3"/>`;
    const y1 = delik ? 40 : 60, y2 = delik ? 140 : 120, xd = delik ? 300 : 470;
    return `<svg class="cizim" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ölçülendirme">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#c9cec7"/>
      ${govde}
      <line x1="${xd}" y1="${y1}" x2="${xd}" y2="${y2}" stroke="#1f5f99" marker-start="url(#tl-a)" marker-end="url(#tl-a)"/>
      <defs><marker id="tl-a" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#1f5f99"/></marker></defs>
      <text x="${xd + 8}" y="${(y1 + y2) / 2}" font-size="14" fill="#1f5f99" font-weight="700">${etiket}</text>
      <text x="${xd + 8 + etiket.length * 8.2}" y="${(y1 + y2) / 2 - 8}" font-size="10.5" fill="#1f5f99">${t(ust)}</text>
      <text x="${xd + 8 + etiket.length * 8.2}" y="${(y1 + y2) / 2 + 6}" font-size="10.5" fill="#1f5f99">${t(alt)}</text>
      <text x="20" y="${H - 12}" font-size="10.5" fill="#5d676c">${delik ? 'Delik (iç çap)' : 'Mil (dış çap)'} – teknik resimde gösterim</text>
    </svg>`;
  }

  // ---------- Abartılı kesit görselleri (tolerans değiştikçe değişir) ----------
  // Ölçek her çap aralığında sabittir (IT9 ≈ 46 px), böylece H7 → G7 geçişi gerçekten görünür.
  const olcekK = (cap, maks) => Math.min(46 / itDeger(cap, 9), 75 / Math.max(1, maks));
  const DELIK_RENK = '#5fb27e', MIL_RENK = '#e2894f', BOS_RENK = '#3d8fd6', SIKI_RENK = '#d64545';
  function tekGorsel(cap, sinif, r, delik, ref) {
    // ref: karşılaştırma için H/h sınıfı (aynı kalite)
    const W = 560, H = 340, cx = 165, cy = 160, R0 = 92;
    const maks = Math.max(Math.abs(r.ust), Math.abs(r.alt), ref ? Math.max(Math.abs(ref.ust), Math.abs(ref.alt)) : 0);
    const k = olcekK(cap, maks);
    const Rx = v => R0 + v * k; // sapma (µm) → yarıçap (px)
    const rMin = Rx(r.alt), rMax = Rx(r.ust);
    const f3 = v => U().f(cap + v / 1000, 3);
    let o = `<svg class="cizim tolgor" viewBox="0 0 ${W} ${H}" role="img" aria-label="${delik ? 'Delik' : 'Mil'} ${sinif} abartılı kesit">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#c9cec7"/>
      <defs><pattern id="tgTar" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#9aa39e" stroke-width="1"/></pattern></defs>`;
    if (delik) {
      o += `<rect x="${cx - 140}" y="${cy - 140}" width="280" height="280" fill="url(#tgTar)" stroke="#1d2326" stroke-width="1.5"/>`;
      o += `<circle cx="${cx}" cy="${cy}" r="${rMax}" fill="${DELIK_RENK}" fill-opacity=".35" stroke="${DELIK_RENK}" stroke-width="1.5"/>`;
      o += `<circle cx="${cx}" cy="${cy}" r="${rMin}" fill="#fff" stroke="${DELIK_RENK}" stroke-width="1.5"/>`;
    } else {
      o += `<circle cx="${cx}" cy="${cy}" r="${rMax}" fill="${MIL_RENK}" fill-opacity=".35" stroke="${MIL_RENK}" stroke-width="1.5"/>`;
      o += `<circle cx="${cx}" cy="${cy}" r="${rMin}" fill="url(#tgTar)" stroke="${MIL_RENK}" stroke-width="1.5"/>`;
    }
    if (ref) o += `<circle cx="${cx}" cy="${cy}" r="${Rx(ref.ust)}" fill="none" stroke="#7d8b8f" stroke-width="1.2" stroke-dasharray="2 3"/><circle cx="${cx}" cy="${cy}" r="${Rx(ref.alt)}" fill="none" stroke="#7d8b8f" stroke-width="1.2" stroke-dasharray="2 3"/>`;
    o += `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="#1d2326" stroke-width="1.4" stroke-dasharray="9 4"/>`;
    o += `<path d="M${cx - 150} ${cy} H${cx + 150} M${cx} ${cy - 150} V${cy + 150}" stroke="#7d8b8f" stroke-width=".7" stroke-dasharray="10 3 2 3"/>`;
    // açıklamalar (sağda)
    const lx = 335;
    const sat = (y, renk, kesik, a, b) => `<line x1="${lx}" y1="${y - 4}" x2="${lx + 26}" y2="${y - 4}" stroke="${renk}" stroke-width="${kesik ? 1.4 : 6}" ${kesik ? `stroke-dasharray="${kesik}"` : 'stroke-opacity=".55"'}/><text x="${lx + 34}" y="${y}" font-size="12.5" fill="#1d2326"><tspan font-weight="700">${a}</tspan></text><text x="${lx + 34}" y="${y + 15}" font-size="11.5" fill="#5d676c">${b}</text>`;
    o += sat(70, delik ? DELIK_RENK : MIL_RENK, 0, `${sinif} bölgesi`, `Ø${f3(r.alt)} … Ø${f3(r.ust)}`);
    o += sat(112, '#1d2326', '9 4', 'Nominal ölçü', `Ø${U().f(cap, cap % 1 ? 2 : 0)}`);
    if (ref) o += sat(154, '#7d8b8f', '2 3', `Karşılaştırma: ${ref.ad}`, `Ø${f3(ref.alt)} … Ø${f3(ref.ust)}`);
    const yon = (r.alt + r.ust) / 2;
    const yonMetin = delik ? (r.alt === 0 ? 'Alt sınır tam nominal (H)' : r.alt > 0 ? 'Delik nominalden BÜYÜK' : r.ust <= 0 ? 'Delik nominalden KÜÇÜK' : 'Delik nominalin iki yanında')
      : (r.ust === 0 ? 'Üst sınır tam nominal (h)' : r.ust < 0 ? 'Mil nominalden KÜÇÜK' : r.alt >= 0 ? 'Mil nominalden BÜYÜK' : 'Mil nominalin iki yanında');
    o += `<text x="${lx}" y="${ref ? 205 : 165}" font-size="12.5" font-weight="700" fill="${yon === 0 ? '#1d2326' : (delik ? yon > 0 : yon < 0) ? BOS_RENK : SIKI_RENK}">${yonMetin}</text>`;
    o += `<text x="${lx}" y="${ref ? 222 : 182}" font-size="11.5" fill="#5d676c">${delik ? (r.alt > 0 ? 'Aynı mille boşluk H’ye göre artar.' : r.ust <= 0 ? 'Aynı mille daha sıkı olur.' : r.alt === 0 ? 'Delik esası sisteminin temel deliği.' : 'Geçiş: hafif boşluk veya sıkılık.') : (r.ust < 0 ? 'Aynı delikte boşluk h’ye göre artar.' : r.alt > 0 ? 'Aynı delikte daha sıkı olur.' : r.ust === 0 ? 'Mil esası sisteminin temel mili.' : 'Geçiş: hafif boşluk veya sıkılık.')}</text>`;
    o += `<text x="12" y="${H - 10}" font-size="10.5" fill="#5d676c">Abartılı ölçek: sapmalar büyütülmüş, çap değil (1 µm ≈ ${U().f(k, k < 1 ? 2 : 1)} px). Taralı alan: malzeme.</text>`;
    return o + '</svg>';
  }
  function gecmeGorsel(cap, rd, rm, dAd, mAd, durum) {
    // durum: 'gevsek' (en büyük delik + en küçük mil), 'orta', 'siki' (en küçük delik + en büyük mil)
    const W = 560, H = 340, cx = 165, cy = 160, R0 = 100;
    const maks = Math.max(Math.abs(rd.ust), Math.abs(rd.alt), Math.abs(rm.ust), Math.abs(rm.alt));
    const k = olcekK(cap, maks);
    const dv = durum === 'gevsek' ? rd.ust : durum === 'siki' ? rd.alt : (rd.ust + rd.alt) / 2;
    const mv = durum === 'gevsek' ? rm.alt : durum === 'siki' ? rm.ust : (rm.ust + rm.alt) / 2;
    const rD = R0 + dv * k, rM = R0 + mv * k;
    const fark = dv - mv; // + boşluk, − sıkılık (µm, çapta)
    let o = `<svg class="cizim tolgor" viewBox="0 0 ${W} ${H}" role="img" aria-label="Geçme ${dAd}/${mAd} abartılı kesit">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#c9cec7"/>
      <defs><pattern id="tgTar2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#9aa39e"/></pattern>
      <pattern id="tgTar3" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#c98a5e"/></pattern></defs>
      <rect x="${cx - 145}" y="${cy - 145}" width="290" height="290" fill="url(#tgTar2)" stroke="#1d2326" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy}" r="${rD}" fill="#fff" stroke="${DELIK_RENK}" stroke-width="2.2"/>`;
    if (fark >= 0) o += `<circle cx="${cx}" cy="${cy}" r="${rD}" fill="${BOS_RENK}" fill-opacity=".28"/>`;
    o += `<circle cx="${cx}" cy="${cy}" r="${rM}" fill="#fbe7da" stroke="${MIL_RENK}" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="${rM}" fill="url(#tgTar3)"/>`;
    if (fark < 0) o += `<circle cx="${cx}" cy="${cy}" r="${(rM + rD) / 2}" fill="none" stroke="${SIKI_RENK}" stroke-opacity=".6" stroke-width="${Math.max(2, rM - rD)}"/>`;
    o += `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="#1d2326" stroke-width="1.2" stroke-dasharray="9 4"/>`;
    o += `<path d="M${cx - 155} ${cy} H${cx + 155} M${cx} ${cy - 155} V${cy + 155}" stroke="#7d8b8f" stroke-width=".7" stroke-dasharray="10 3 2 3"/>`;
    // büyüteç: radyal aralık oku (sağ tarafta)
    if (Math.abs(rD - rM) >= 3) o += `<path d="M${cx + Math.min(rD, rM)} ${cy - 18} H${cx + Math.max(rD, rM)}" stroke="${fark >= 0 ? BOS_RENK : SIKI_RENK}" stroke-width="2"/>`;
    const lx = 335;
    const t = (y, a, b, renk) => `<text x="${lx}" y="${y}" font-size="12.5" font-weight="700" fill="${renk || '#1d2326'}">${a}</text><text x="${lx}" y="${y + 15}" font-size="11.5" fill="#5d676c">${b}</text>`;
    const f3 = v => U().f(cap + v / 1000, 3);
    o += t(52, `Delik ${dAd}: Ø${f3(dv)}`, durum === 'gevsek' ? 'en büyük delik' : durum === 'siki' ? 'en küçük delik' : 'ortalama delik', DELIK_RENK);
    o += t(92, `Mil ${mAd}: Ø${f3(mv)}`, durum === 'gevsek' ? 'en küçük mil' : durum === 'siki' ? 'en büyük mil' : 'ortalama mil', MIL_RENK);
    o += t(140, fark >= 0 ? `Boşluk: ${U().f(fark / 1000, 3)} mm` : `Sıkılık: ${U().f(-fark / 1000, 3)} mm`, fark >= 0 ? 'çapta (yarıçapta yarısı)' : 'mil, deliğe zorla girer', fark >= 0 ? BOS_RENK : SIKI_RENK);
    o += `<text x="${lx}" y="190" font-size="11.5" fill="#5d676c">${fark >= 0 ? 'Mavi halka: aradaki boşluk.' : 'Kırmızı halka: çakışan malzeme.'}</text>`;
    o += `<text x="12" y="${H - 10}" font-size="10.5" fill="#5d676c">Abartılı ölçek: 1 µm ≈ ${U().f(k, k < 1 ? 2 : 1)} px. Kesikli daire: nominal Ø${U().f(cap, cap % 1 ? 2 : 0)}.</text>`;
    return o + '</svg>';
  }

  // ---------- Kesit görünüş (eksenden kesilmiş, yandan) ----------
  function kesitTek(cap, sinif, r, delik, ref) {
    const W = 560, H = 340, cy = 165, R0 = 78, x1 = 40, x2 = 300;
    const maks = Math.max(Math.abs(r.ust), Math.abs(r.alt), ref ? Math.max(Math.abs(ref.ust), Math.abs(ref.alt)) : 0);
    const k = Math.min(46 / itDeger(cap, 9), 60 / Math.max(1, maks));
    const Rx = v => R0 + v * k;
    const rMin = Rx(r.alt), rMax = Rx(r.ust), renk = delik ? DELIK_RENK : MIL_RENK;
    const f3 = v => U().f(cap + v / 1000, 3);
    let o = `<svg class="cizim tolgor" viewBox="0 0 ${W} ${H}" role="img" aria-label="${delik ? 'Delik' : 'Mil'} ${sinif} kesit görünüş">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#c9cec7"/>
      <defs><pattern id="ksT" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#8d9691" stroke-width="1"/></pattern></defs>`;
    if (delik) {
      // Gövde: üst ve alt duvar taralı, ortada delik boşluğu (en küçük delik çizgisine kadar malzeme)
      o += `<rect x="${x1}" y="25" width="${x2 - x1}" height="${cy - rMin - 25}" fill="url(#ksT)" stroke="#1d2326" stroke-width="1.6"/>
        <rect x="${x1}" y="${cy + rMin}" width="${x2 - x1}" height="${H - 35 - cy - rMin}" fill="url(#ksT)" stroke="#1d2326" stroke-width="1.6"/>`;
      o += `<rect x="${x1}" y="${cy - rMax}" width="${x2 - x1}" height="${rMax - rMin}" fill="${renk}" fill-opacity=".45"/><rect x="${x1}" y="${cy + rMin}" width="${x2 - x1}" height="${rMax - rMin}" fill="${renk}" fill-opacity=".45"/>`;
    } else {
      o += `<rect x="${x1}" y="${cy - rMin}" width="${x2 - x1}" height="${2 * rMin}" fill="url(#ksT)" stroke="#1d2326" stroke-width="1.6"/>`;
      o += `<rect x="${x1}" y="${cy - rMax}" width="${x2 - x1}" height="${rMax - rMin}" fill="${renk}" fill-opacity=".45"/><rect x="${x1}" y="${cy + rMin}" width="${x2 - x1}" height="${rMax - rMin}" fill="${renk}" fill-opacity=".45"/>`;
    }
    [rMin, rMax].forEach(rr => { o += `<path d="M${x1} ${cy - rr} H${x2} M${x1} ${cy + rr} H${x2}" stroke="${renk}" stroke-width="1.6"/>`; });
    if (ref) [ref.ust, ref.alt].forEach(v => { const rr = Rx(v); o += `<path d="M${x1 - 8} ${cy - rr} H${x2 + 8} M${x1 - 8} ${cy + rr} H${x2 + 8}" stroke="#7d8b8f" stroke-width="1.2" stroke-dasharray="2 3"/>`; });
    o += `<path d="M${x1 - 14} ${cy - R0} H${x2 + 14} M${x1 - 14} ${cy + R0} H${x2 + 14}" stroke="#1d2326" stroke-width="1.3" stroke-dasharray="9 4"/>`;
    o += `<path d="M${x1 - 20} ${cy} H${x2 + 20}" stroke="#7d8b8f" stroke-width=".8" stroke-dasharray="14 3 2 3"/>`;
    // çap ölçü okları (sağda): en büyük / en küçük
    const ok = (x, rr, c) => `<line x1="${x}" y1="${cy - rr}" x2="${x}" y2="${cy + rr}" stroke="${c}" stroke-width="1.2" marker-start="url(#ksO)" marker-end="url(#ksO)"/>`;
    o += `<defs><marker id="ksO" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#1f5f99"/></marker></defs>`;
    o += ok(x2 - 40, rMax, '#1f5f99') + ok(x2 - 80, rMin, '#1f5f99');
    o += `<text x="${x2 - 36}" y="${cy - 6}" font-size="10.5" fill="#1f5f99" font-weight="700">maks</text><text x="${x2 - 76}" y="${cy + 14}" font-size="10.5" fill="#1f5f99" font-weight="700">min</text>`;
    o += `<text x="${(x1 + x2) / 2}" y="18" font-size="11" fill="#5d676c" text-anchor="middle">${delik ? 'Gövdedeki delik – eksenden kesit' : 'Mil – eksenden kesit'}</text>`;
    const lx = 335;
    const sat = (y, c, kesik, a, b) => `<line x1="${lx}" y1="${y - 4}" x2="${lx + 26}" y2="${y - 4}" stroke="${c}" stroke-width="${kesik ? 1.4 : 6}" ${kesik ? `stroke-dasharray="${kesik}"` : 'stroke-opacity=".55"'}/><text x="${lx + 34}" y="${y}" font-size="12.5" fill="#1d2326" font-weight="700">${a}</text><text x="${lx + 34}" y="${y + 15}" font-size="11.5" fill="#5d676c">${b}</text>`;
    o += sat(60, renk, 0, `${sinif} bölgesi`, `Ø${f3(r.alt)} … Ø${f3(r.ust)}`);
    o += sat(102, '#1d2326', '9 4', 'Nominal ölçü', `Ø${U().f(cap, cap % 1 ? 2 : 0)}`);
    if (ref) o += sat(144, '#7d8b8f', '2 3', `Karşılaştırma: ${ref.ad}`, `Ø${f3(ref.alt)} … Ø${f3(ref.ust)}`);
    const yon = (r.alt + r.ust) / 2;
    const ba = delik ? (r.alt === 0 ? 'Alt sınır tam nominal (H)' : r.alt > 0 ? 'Delik nominalden BÜYÜK' : r.ust <= 0 ? 'Delik nominalden KÜÇÜK' : 'Delik nominalin iki yanında')
      : (r.ust === 0 ? 'Üst sınır tam nominal (h)' : r.ust < 0 ? 'Mil nominalden KÜÇÜK' : r.alt >= 0 ? 'Mil nominalden BÜYÜK' : 'Mil nominalin iki yanında');
    const ac = delik ? (r.alt > 0 ? 'Aynı mille boşluk H’ye göre artar.' : r.ust <= 0 ? 'Aynı mille daha sıkı olur.' : r.alt === 0 ? 'Delik esası sisteminin temel deliği.' : 'Geçiş: hafif boşluk veya sıkılık.')
      : (r.ust < 0 ? 'Aynı delikte boşluk h’ye göre artar.' : r.alt > 0 ? 'Aynı delikte daha sıkı olur.' : r.ust === 0 ? 'Mil esası sisteminin temel mili.' : 'Geçiş: hafif boşluk veya sıkılık.');
    o += `<text x="${lx}" y="${ref ? 195 : 155}" font-size="12.5" font-weight="700" fill="${yon === 0 ? '#1d2326' : (delik ? yon > 0 : yon < 0) ? BOS_RENK : SIKI_RENK}">${ba}</text><text x="${lx}" y="${ref ? 212 : 172}" font-size="11.5" fill="#5d676c">${ac}</text>`;
    o += `<text x="12" y="${H - 10}" font-size="10.5" fill="#5d676c">Sapmalar büyütülmüş (1 µm ≈ ${U().f(k, k < 1 ? 2 : 1)} px), çap değil. Taralı alan: kesilen malzeme. Renkli şerit: tolerans bölgesi.</text>`;
    return o + '</svg>';
  }
  function kesitGecme(cap, rd, rm, dAd, mAd, durum) {
    const W = 560, H = 340, cy = 165, R0 = 80, bx1 = 70, bx2 = 310, mx1 = 20, mx2 = 280;
    const maks = Math.max(Math.abs(rd.ust), Math.abs(rd.alt), Math.abs(rm.ust), Math.abs(rm.alt));
    const k = Math.min(46 / itDeger(cap, 9), 60 / Math.max(1, maks));
    const dv = durum === 'gevsek' ? rd.ust : durum === 'siki' ? rd.alt : (rd.ust + rd.alt) / 2;
    const mv = durum === 'gevsek' ? rm.alt : durum === 'siki' ? rm.ust : (rm.ust + rm.alt) / 2;
    const rD = R0 + dv * k, rM = R0 + mv * k, fark = dv - mv;
    const f3 = v => U().f(cap + v / 1000, 3);
    let o = `<svg class="cizim tolgor" viewBox="0 0 ${W} ${H}" role="img" aria-label="Geçme ${dAd}/${mAd} kesit görünüş">
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#c9cec7"/>
      <defs><pattern id="ksG1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#8d9691"/></pattern>
      <pattern id="ksG2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#c98a5e"/></pattern></defs>
      <rect x="${bx1}" y="25" width="${bx2 - bx1}" height="${cy - rD - 25}" fill="url(#ksG1)" stroke="#1d2326" stroke-width="1.6"/>
      <rect x="${bx1}" y="${cy + rD}" width="${bx2 - bx1}" height="${H - 35 - cy - rD}" fill="url(#ksG1)" stroke="#1d2326" stroke-width="1.6"/>
      <path d="M${bx1} ${cy - rD} H${bx2} M${bx1} ${cy + rD} H${bx2}" stroke="${DELIK_RENK}" stroke-width="2.2"/>`;
    if (fark > 0) o += `<rect x="${bx1}" y="${cy - rD}" width="${mx2 - bx1}" height="${rD - rM}" fill="${BOS_RENK}" fill-opacity=".35"/><rect x="${bx1}" y="${cy + rM}" width="${mx2 - bx1}" height="${rD - rM}" fill="${BOS_RENK}" fill-opacity=".35"/>`;
    o += `<rect x="${mx1}" y="${cy - rM}" width="${mx2 - mx1}" height="${2 * rM}" fill="#fbe7da" stroke="${MIL_RENK}" stroke-width="2.2"/><rect x="${mx1}" y="${cy - rM}" width="${mx2 - mx1}" height="${2 * rM}" fill="url(#ksG2)"/>`;
    if (fark < 0) o += `<rect x="${bx1}" y="${cy - rM}" width="${mx2 - bx1}" height="${rM - rD}" fill="${SIKI_RENK}" fill-opacity=".55"/><rect x="${bx1}" y="${cy + rD}" width="${mx2 - bx1}" height="${rM - rD}" fill="${SIKI_RENK}" fill-opacity=".55"/>`;
    o += `<path d="M${mx1 - 6} ${cy} H${bx2 + 14}" stroke="#7d8b8f" stroke-width=".8" stroke-dasharray="14 3 2 3"/>`;
    o += `<path d="M${mx1 - 6} ${cy - R0} H${bx2 + 14} M${mx1 - 6} ${cy + R0} H${bx2 + 14}" stroke="#1d2326" stroke-width="1" stroke-dasharray="9 4" opacity=".6"/>`;
    o += `<text x="${(bx1 + bx2) / 2}" y="18" font-size="11" fill="#5d676c" text-anchor="middle">Mil deliğe takılmış – eksenden kesit</text>`;
    const lx = 335;
    const t = (y, a, b, c) => `<text x="${lx}" y="${y}" font-size="12.5" font-weight="700" fill="${c || '#1d2326'}">${a}</text><text x="${lx}" y="${y + 15}" font-size="11.5" fill="#5d676c">${b}</text>`;
    o += t(52, `Delik ${dAd}: Ø${f3(dv)}`, durum === 'gevsek' ? 'en büyük delik' : durum === 'siki' ? 'en küçük delik' : 'ortalama delik', DELIK_RENK);
    o += t(92, `Mil ${mAd}: Ø${f3(mv)}`, durum === 'gevsek' ? 'en küçük mil' : durum === 'siki' ? 'en büyük mil' : 'ortalama mil', MIL_RENK);
    o += t(140, fark >= 0 ? `Boşluk: ${U().f(fark / 1000, 3)} mm` : `Sıkılık: ${U().f(-fark / 1000, 3)} mm`, fark >= 0 ? 'çapta; her yanda yarısı' : 'mil deliğe zorla girer', fark >= 0 ? BOS_RENK : SIKI_RENK);
    o += `<text x="${lx}" y="190" font-size="11.5" fill="#5d676c">${fark >= 0 ? 'Mavi şerit: mil ile delik arası boşluk.' : 'Kırmızı şerit: çakışan malzeme.'}</text>`;
    o += `<text x="12" y="${H - 10}" font-size="10.5" fill="#5d676c">Sapmalar büyütülmüş (1 µm ≈ ${U().f(k, k < 1 ? 2 : 1)} px). Kesikli çizgiler: nominal Ø${U().f(cap, cap % 1 ? 2 : 0)}.</text>`;
    return o + '</svg>';
  }

  // ---------- Arayüz ----------
  const mm = v => U().f(v / 1000, 3);
  const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + U().f(Math.abs(v) / 1000, 3);
  // İşleme seviyesine göre tıklanabilir tolerans sınıfları
  const SEVIYE = [
    { ad: 'İnce işleme', it: 'IT5–IT7', yontem: 'taşlama, raybalama, hassas tornalama',
      delik: [['H6', 'çok hassas yuva'], ['H7', 'en yaygın delik'], ['G7', 'hassas kayar'], ['F7', 'yağlı yatak'], ['JS7', 'simetrik'], ['K7', 'ara geçme'], ['M7', 'sıkıca ara'], ['N7', 'hafif sıkı'], ['P7', 'pres'], ['R7', 'sıkı pres'], ['S7', 'çok sıkı pres']],
      mil: [['h6', 'hassas mil'], ['g6', 'kayar'], ['f6', 'hassas dönen'], ['js6', 'simetrik'], ['k6', 'rulman iç bilezik'], ['m6', 'sıkıca ara'], ['n6', 'hafif sıkı'], ['p6', 'pres'], ['r6', 'sıkı pres'], ['s6', 'çok sıkı pres'], ['h5', 'çok hassas']] },
    { ad: 'Orta işleme', it: 'IT8–IT10', yontem: 'normal tornalama, frezeleme',
      delik: [['H8', 'genel yatak'], ['H9', 'serbest yuva'], ['H10', 'genel'], ['F8', 'boşluklu yatak'], ['E8', 'geniş boşluk'], ['E9', 'geniş boşluk'], ['D9', 'çok boşluklu'], ['D10', 'çok boşluklu']],
      mil: [['h7', 'genel mil'], ['h8', 'genel'], ['h9', 'serbest mil'], ['f7', 'dönen mil'], ['f8', 'dönen mil'], ['e8', 'geniş boşluk'], ['e9', 'geniş boşluk'], ['d9', 'çok boşluklu']] },
    { ad: 'Kaba işleme', it: 'IT11–IT12', yontem: 'delme, kaba tornalama, sac',
      delik: [['H11', 'serbest delik'], ['H12', 'kaba delik'], ['D11', 'çok gevşek']],
      mil: [['h11', 'kaba mil'], ['h12', 'çekme çubuk'], ['d11', 'çok gevşek']] }
  ];
  function delikMilGirdi(s) {
    const { esc } = U();
    const delik = s.tTip === 'delik';
    const harfler = delik ? DELIK_HARF : MIL_HARF;
    const secili = (delik ? s.tHarf.toUpperCase() : s.tHarf.toLowerCase()) + s.tKalite;
    return `<div class="card"><h3>1 · Delik mi, mil mi?</h3>
      <div class="row-inline">
        <div class="seg" data-bind="tTip"><button data-v="delik">Delik (iç çap) – BÜYÜK harf</button><button data-v="mil">Mil (dış çap) – küçük harf</button></div>
        <label class="buyuk" style="max-width:220px">Nominal çap (mm)<input type="number" step="0.1" data-num="tCap"></label>
      </div>
      <h3 class="mt">2 · İşleme hassasiyetine göre toleransı seçin</h3>
      <div class="tsev">${SEVIYE.map((v, i) => `<div class="tsev-k s${i}">
        <div class="tsev-bas"><b>${v.ad}</b><span>${v.it} · ${esc(v.yontem)}</span></div>
        <div class="tsev-btn">${(delik ? v.delik : v.mil).map(([c, a]) => `<button class="${c === secili ? 'on' : ''}" data-tsinif="${c}" title="${esc(a)}"><b>${c}</b><small>${esc(a)}</small></button>`).join('')}</div>
      </div>`).join('')}</div>
      <details class="mt"><summary>Başka bir harf / kalite seç</summary>
        <div class="row4 mt">
          <label>Tolerans harfi<select data-sel="tHarf">${harfler.map(h => `<option value="${h}" ${h === s.tHarf ? 'selected' : ''}>${h}</option>`).join('')}</select></label>
          <label>Kalite (IT)<select data-sel="tKalite">${KALITE.map(k => `<option value="${k}" ${String(k) === String(s.tKalite) ? 'selected' : ''}>IT${k}${k <= 4 ? ' – mastar, ölçü aleti' : k <= 7 ? ' – hassas' : k <= 11 ? ' – genel işleme' : ' – kaba / ham'}</option>`).join('')}</select></label>
          <div class="small" style="grid-column: span 2">Harf: tolerans bölgesinin <b>yeri</b> (A…ZC, a…zc – ISO 286’nın tüm harfleri). Sayı: bölgenin <b>genişliği</b> (IT1…IT18). ${delik ? 'H deliğin alt sınırı tam nominaldir.' : 'h milin üst sınırı tam nominaldir.'}</div>
        </div>
      </details>
    </div><div id="tolSonuc" class="sonuc"></div>`;
  }
  function delikMilSonuc(s) {
    const { esc, refs } = U();
    const delik = s.tTip === 'delik';
    const harf = delik ? s.tHarf.toUpperCase() : s.tHarf.toLowerCase();
    const k = +s.tKalite;
    const r = sapma(+s.tCap, harf, k);
    if (r.hata) return `<div class="card"><div class="warnbox">${esc(r.hata)}</div></div>`;
    const sinif = harf + k;
    const cap = +s.tCap;
    const isl = islemIcin(k);
    const refSinif = (harf === 'H' || harf === 'h') ? null : (delik ? 'H' : 'h') + k;
    const tum = (delik ? ['H6', 'H7', 'H8', 'H9', 'H11', 'G7', 'F8', 'E9', 'JS7', 'K7', 'M7', 'N7', 'P7', 'S7'] : ['h6', 'h7', 'h9', 'h11', 'g6', 'f7', 'e8', 'd9', 'js6', 'k6', 'm6', 'n6', 'p6', 'r6', 's6'])
      .map(c => { const m = c.match(/^([A-Za-z]+)(\d+)$/); const x = sapma(cap, m[1], +m[2]); return { c, ...x }; }).filter(x => !x.hata);
    const not = `Ø${U().f(cap, cap % 1 ? 2 : 0)} ${sinif} (${sg(r.ust)} / ${sg(r.alt)})`;
    return `<div class="card">
      <div class="sonucbuyuk">Ø${U().f(cap, cap % 1 ? 2 : 0)} <b>${esc(sinif)}</b> → ${delik ? 'delik' : 'mil'} ölçüsü <b>${U().f(cap + r.alt / 1000, 3)}</b> ile <b>${U().f(cap + r.ust / 1000, 3)} mm</b> arasında olmalı.</div>
      <div class="kv">
        <div style="background:var(--accent-soft)"><b>${sg(r.ust)} mm</b><span>üst sapma (${delik ? 'ES' : 'es'})</span></div>
        <div style="background:var(--accent-soft)"><b>${sg(r.alt)} mm</b><span>alt sapma (${delik ? 'EI' : 'ei'})</span></div>
        <div><b>${mm(r.it)} mm</b><span>tolerans genişliği IT${k} (${r.it} µm)</span></div>
        <div><b>${U().f(cap + r.ust / 1000, 3)}</b><span>en büyük ölçü</span></div>
        <div><b>${U().f(cap + r.alt / 1000, 3)}</b><span>en küçük ölçü</span></div>
      </div>
      <div class="mt"><div class="seg small" data-bind="tGorunum"><button data-v="kesit">Kesit görünüş (yandan)</button><button data-v="uc">Uçtan görünüş</button></div></div>
      <div class="mt">${(s.tGorunum === 'uc' ? tekGorsel : kesitTek)(cap, sinif, r, delik, refSinif ? { ad: refSinif, ...sapma(cap, delik ? 'H' : 'h', k) } : null)}</div>
      <div class="kv mt">
        <div><b>${delik ? 'Tampon mastar' : 'Halka / çatal mastar'}</b><span>kontrol aleti</span></div>
        <div style="background:var(--ok-soft)"><b>Geçer: Ø${U().f(cap + (delik ? r.alt : r.ust) / 1000, 3)}</b><span>${delik ? 'en küçük delik – mastar girmeli' : 'en büyük mil – mastar geçmeli'}</span></div>
        <div style="background:var(--bad-soft)"><b>Geçmez: Ø${U().f(cap + (delik ? r.ust : r.alt) / 1000, 3)}</b><span>${delik ? 'en büyük delik – mastar girmemeli' : 'en küçük mil – mastar geçmemeli'}</span></div>
      </div>
      <div class="rule-govde mt" style="padding-left:0">
        <div>${parcaSvg(cap, sinif, r.ust, r.alt, delik)}${zonSvg([{ ad: sinif, ust: r.ust, alt: r.alt, renk: delik ? '#9fd3b0' : '#f0b48f' }, ...(refSinif ? [{ ad: refSinif, ust: sapma(cap, delik ? 'H' : 'h', k).ust, alt: sapma(cap, delik ? 'H' : 'h', k).alt, renk: '#d5dad6' }] : [])], 'Tolerans bölgesi')}</div>
        <div>
          <p><b>Nasıl üretilir?</b> IT${k} tipik olarak: ${isl.length ? esc(isl.join(', ')) : 'özel yöntem'}.</p>
          <p class="small">Ölçü aralığı: ${ARALIK_AD[ind(cap)]} mm. Değerler ISO 286-1 temel sapma ve IT tablolarından hesaplanır.</p>
          <p class="small mt"><b>Teknik resimde yazılışı:</b></p>
          <pre class="notbox kisa" id="tolNot">${esc(not)}</pre>
          <button class="primary mt" data-kopya="tolNot">Kopyala</button>
          <p class="small mt">Mastar kuralı (Taylor ilkesi): “geçer” taraf malzemenin en çok olduğu ölçü, “geçmez” taraf malzemenin en az olduğu ölçüdür. Mastarın kendi imalat toleransı ayrıca vardır.</p>
          ${refs([['iso286', 'IT değerleri ve temel sapmalar.'], ['roymech286', 'Örnek hesap: Ø40 H7 = +25/0, g6 = −9/−25, 300 K7 = +16/−36.'], ['roymechSapma', 'Temel sapma tabloları a…zc, ince ölçü aralıkları.']])}
        </div>
      </div></div>
      <div class="card"><h3>Ø${U().f(cap, cap % 1 ? 2 : 0)} için sık kullanılan ${delik ? 'delik' : 'mil'} toleransları</h3>
        <table><thead><tr><th>Sınıf</th><th class="num">Üst</th><th class="num">Alt</th><th class="num">En büyük</th><th class="num">En küçük</th><th class="num">IT (mikron)</th></tr></thead><tbody>
        ${tum.map(x => `<tr class="${x.c === sinif ? 'best' : ''}"><td><b>${x.c}</b></td><td class="num">${sg(x.ust)}</td><td class="num">${sg(x.alt)}</td><td class="num">${U().f(cap + x.ust / 1000, 3)}</td><td class="num">${U().f(cap + x.alt / 1000, 3)}</td><td class="num">${x.it}</td></tr>`).join('')}
        </tbody></table></div>`;
  }

  function gecmeGirdi(s) {
    const { esc } = U();
    return `<div class="card"><h3>Geçme (delik + mil)</h3>
      <div class="row4">
        <label class="buyuk">Nominal çap (mm)<input type="number" step="0.1" data-num="gCap"></label>
        <label>Delik sınıfı<input type="text" data-txt="gDelik" value="${esc(s.gDelik)}"></label>
        <label>Mil sınıfı<input type="text" data-txt="gMil" value="${esc(s.gMil)}"></label>
        <div class="small">Sınıfı yazın (ör. H7, g6) veya aşağıdan hazır bir geçme seçin.</div>
      </div>
      <h3 class="mt">Yaygın geçmeler (delik esası)</h3>
      <div class="gecmeler">${GECME.map(x => `<button class="${x.d === s.gDelik && x.m === s.gMil ? 'on' : ''}" data-gecme="${x.d}/${x.m}"><b>${x.d}/${x.m}</b><span class="badge ${x.tip.startsWith('Boş') ? 'ok' : x.tip.startsWith('Sık') ? 'bad' : 'warn'}">${x.tip}</span><small>${esc(x.ad)}</small></button>`).join('')}</div>
    </div><div id="tolSonuc" class="sonuc"></div>`;
  }
  function gecmeSonuc(s) {
    const { esc, refs } = U();
    const ay = c => { const m = String(c).trim().match(/^([A-Za-z]{1,2})(\d{1,2})$/); return m ? { h: m[1], k: +m[2] } : null; };
    const D = ay(s.gDelik), M = ay(s.gMil);
    if (!D || !M) return `<div class="card"><div class="warnbox">Sınıfı harf + sayı olarak yazın (ör. H7 ve g6).</div></div>`;
    const dh = D.h.toUpperCase(), mh = M.h.toLowerCase();
    const rd = sapma(+s.gCap, dh, D.k), rm = sapma(+s.gCap, mh, M.k);
    if (rd.hata || rm.hata) return `<div class="card"><div class="warnbox">${esc(rd.hata || rm.hata)}</div></div>`;
    const bMax = rd.ust - rm.alt, bMin = rd.alt - rm.ust;
    const tip = bMin >= 0 ? ['Boşluklu geçme', 'ok', 'Her durumda boşluk kalır; parçalar elle veya kolay takılır.'] : bMax <= 0 ? ['Sıkı geçme (pres)', 'bad', 'Her durumda sıkılık vardır; pres veya ısıtma ile takılır.'] : ['Geçiş geçmesi', 'warn', 'Toleranslara göre hafif boşluk veya hafif sıkılık olabilir; tokmak/hafif pres.'];
    const bilinen = GECME.find(x => x.d === dh + D.k && x.m === mh + M.k);
    const fmt = v => v >= 0 ? `boşluk ${mm(v)} mm` : `sıkılık ${mm(-v)} mm`;
    return `<div class="card">
      <div class="karar ${tip[1] === 'ok' ? 'iyi' : tip[1] === 'bad' ? 'kotu' : 'dikkat'}"><span class="ikon">${tip[1] === 'ok' ? '↔' : tip[1] === 'bad' ? '⇥⇤' : '≈'}</span><div><b>Ø${U().f(+s.gCap, 0)} ${dh}${D.k}/${mh}${M.k} – ${tip[0]}</b>${tip[2]}</div></div>
      <div class="kv">
        ${bMin >= 0 ? `<div><b>${mm(bMin)} mm</b><span>en az boşluk (küçük delik + büyük mil)</span></div><div><b>${mm(bMax)} mm</b><span>en çok boşluk (büyük delik + küçük mil)</span></div>`
          : bMax <= 0 ? `<div><b>${mm(-bMax)} mm</b><span>en az sıkılık (büyük delik + küçük mil)</span></div><div><b>${mm(-bMin)} mm</b><span>en çok sıkılık (küçük delik + büyük mil)</span></div>`
          : `<div><b>${mm(bMax)} mm</b><span>en çok boşluk (büyük delik + küçük mil)</span></div><div><b>${mm(-bMin)} mm</b><span>en çok sıkılık (küçük delik + büyük mil)</span></div>`}
        <div><b>${sg(rd.ust)} / ${sg(rd.alt)}</b><span>delik ${dh}${D.k}</span></div>
        <div><b>${sg(rm.ust)} / ${sg(rm.alt)}</b><span>mil ${mh}${M.k}</span></div>
      </div>
      ${bilinen ? `<p class="mt"><b>${esc(bilinen.ad)}:</b> ${esc(bilinen.ne)}</p>` : ''}
      <div class="mt"><div class="seg small" data-bind="gDurum"><button data-v="gevsek">En gevşek durum</button><button data-v="orta">Ortalama</button><button data-v="siki">En sıkı durum</button></div></div>
      <div class="mt"><div class="seg small" data-bind="tGorunum"><button data-v="kesit">Kesit görünüş (yandan)</button><button data-v="uc">Uçtan görünüş</button></div></div>
      <div class="mt">${(s.tGorunum === 'uc' ? gecmeGorsel : kesitGecme)(+s.gCap, rd, rm, dh + D.k, mh + M.k, s.gDurum || 'orta')}</div>
      <div class="rule-govde mt" style="padding-left:0">${zonSvg([{ ad: 'Delik ' + dh + D.k, ust: rd.ust, alt: rd.alt, renk: '#9fd3b0' }, { ad: 'Mil ' + mh + M.k, ust: rm.ust, alt: rm.alt, renk: '#f0b48f' }], 'Geçme')}
        <div class="small"><p>Delik bölgesi mil bölgesinin tamamen üstündeyse <b>boşluklu</b>, tamamen altındaysa <b>sıkı</b>, örtüşüyorsa <b>geçiş</b> geçmesidir.</p>
          <p><b>Teknik resimde:</b> deliğe <code>Ø${U().f(+s.gCap, 0)} ${dh}${D.k}</code>, mile <code>Ø${U().f(+s.gCap, 0)} ${mh}${M.k}</code>; montaj resminde <code>Ø${U().f(+s.gCap, 0)} ${dh}${D.k}/${mh}${M.k}</code>.</p>
          ${refs([['iso286', 'Geçme sistemi ve tercih edilen geçmeler.'], ['roymech286', 'Geçme açıklamaları: kayar H7/g6, konumlama H7/h6, hafif geçiş H7/k6, pres H7/p6, s6.']])}</div></div>
    </div>`;
  }

  function genelGirdi(s) {
    return `<div class="card"><h3>Genel toleranslar – ISO 2768</h3>
      <p class="small">Teknik resimde ayrıca tolerans yazılmamış tüm ölçüler için antetteki tek bir notla geçerlidir (ör. <b>ISO 2768-mK</b>).</p>
      <div class="seg" data-bind="gelSinif">${['f', 'm', 'c', 'v'].map(k => `<button data-v="${k}">${SINIF_AD[k]}</button>`).join('')}</div>
      <p class="small mt" id="gelNe"></p>
      <div class="row4 mt"><label class="buyuk">Ölçü (mm)<input type="number" step="0.1" data-num="gelOlcu"></label>
        <label>Geometrik sınıf (ISO 2768-2)<select data-sel="gelGeo"><option value="H">H – hassas</option><option value="K">K – orta</option><option value="L">L – kaba</option></select></label></div>
    </div><div id="tolSonuc" class="sonuc"></div>`;
  }
  function genelSonuc(s) {
    const { f, esc, refs } = U();
    const k = s.gelSinif || 'm', o = +s.gelOlcu, gg = s.gelGeo || 'K';
    const i = G1_ARALIK.findIndex(([a, b]) => o >= a && o <= b);
    const tol = i >= 0 ? G1[k][i] : null;
    const ne = document.getElementById('gelNe'); if (ne) ne.textContent = SINIF_NE[k];
    const td = (v, sel) => `<td class="num ${sel ? 'hl' : ''}">${v == null ? '–' : '±' + f(v, v < 0.1 ? 2 : 1)}</td>`;
    return `<div class="card">
      <div class="sonucbuyuk">${o > 0 ? (tol != null ? `${f(o, o % 1 ? 1 : 0)} mm ölçü, ISO 2768-<b>${k}</b> ile <b>±${f(tol, tol < 0.1 ? 2 : 1)} mm</b> → ${f(o - tol, 2)} … ${f(o + tol, 2)} mm` : (i >= 0 ? 'Bu sınıfta bu ölçü aralığı için değer tanımlı değil.' : 'Ölçü 0,5–4000 mm aralığında olmalı.')) : ''}</div>
      <p class="small">Antet notu: <b>GENEL TOLERANSLAR ISO 2768-${k}${gg}</b></p>
      <h3 class="mt">Doğrusal ölçüler (± mm)</h3>
      <table><thead><tr><th>Sınıf</th>${G1_ARALIK.map(([a, b]) => `<th class="num">${f(a, a < 1 ? 1 : 0)}–${b}</th>`).join('')}</tr></thead><tbody>
      ${['f', 'm', 'c', 'v'].map(c => `<tr class="${c === k ? 'best' : ''}"><td><b>${SINIF_AD[c]}</b></td>${G1[c].map((v, j) => td(v, c === k && j === i)).join('')}</tr>`).join('')}</tbody></table>
      <div class="grid2 mt">
        <div><h3>Radyüs ve pah yüksekliği (± mm)</h3><table><thead><tr><th>Sınıf</th>${G1_RADYUS.aralik.map(a => `<th class="num">${a}</th>`).join('')}</tr></thead><tbody>
          <tr class="${k === 'f' || k === 'm' ? 'best' : ''}"><td>f, m</td>${G1_RADYUS.fm.map(v => `<td class="num">±${f(v, 1)}</td>`).join('')}</tr>
          <tr class="${k === 'c' || k === 'v' ? 'best' : ''}"><td>c, v</td>${G1_RADYUS.cv.map(v => `<td class="num">±${f(v, 1)}</td>`).join('')}</tr></tbody></table></div>
        <div><h3>Açılar (kısa kenar uzunluğuna göre, mm)</h3><table><thead><tr><th>Sınıf</th>${G1_ACI.aralik.map(a => `<th class="num">${a}</th>`).join('')}</tr></thead><tbody>
          ${['f', 'm', 'c', 'v'].map(c => `<tr class="${c === k ? 'best' : ''}"><td>${c}</td>${G1_ACI[c].map(v => `<td class="num">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      </div>
      <h3 class="mt">ISO 2768-2 geometrik genel toleranslar (mm) – sınıf ${gg}</h3>
      <div class="grid2"><div><p class="small"><b>Doğrusallık ve düzlemsellik</b></p><table><thead><tr><th>Sınıf</th>${G2_DUZ.aralik.map(a => `<th class="num">${a}</th>`).join('')}</tr></thead><tbody>
        ${['H', 'K', 'L'].map(c => `<tr class="${c === gg ? 'best' : ''}"><td>${c}</td>${G2_DUZ[c].map(v => `<td class="num">${f(v, 2)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <div><p class="small"><b>Diklik</b> (kısa kenar) · <b>Simetri</b></p><table><thead><tr><th>Sınıf</th>${G2_DIK.aralik.map(a => `<th class="num">${a}</th>`).join('')}</tr></thead><tbody>
        ${['H', 'K', 'L'].map(c => `<tr class="${c === gg ? 'best' : ''}"><td>${c} diklik</td>${G2_DIK[c].map(v => `<td class="num">${f(v, 1)}</td>`).join('')}</tr><tr class="${c === gg ? 'best' : ''}"><td>${c} simetri</td>${G2_SIM[c].map(v => `<td class="num">${f(v, 1)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="small mt">Dairesel salgı: H ${f(G2_SALGI.H, 1)} · K ${f(G2_SALGI.K, 1)} · L ${f(G2_SALGI.L, 1)} mm</p></div></div>
      <p class="small mt">ISO 2768-2 resmi olarak geri çekilmiştir (yerini ISO 22081 almıştır) ancak eski ve mevcut çizimlerde yaygın kullanılmaya devam etmektedir.</p>
      ${refs([['iso2768', 'Doğrusal, açı ve radyüs toleransları (ISO 2768-1).'], ['iso27682', 'H/K/L geometrik genel toleranslar.']])}
    </div>`;
  }

  function islemSekme() {
    const { esc, refs } = U();
    const W = 900, x0 = 300, w = (W - x0 - 20) / 13; // IT4..IT16
    const svg = `<svg class="cizim" style="max-width:900px" viewBox="0 0 ${W} ${ISLEM.length * 30 + 40}">
      ${Array.from({ length: 13 }, (_, i) => `<text x="${x0 + i * w + w / 2}" y="18" font-size="11" text-anchor="middle" fill="#5d676c">IT${i + 4}</text><line x1="${x0 + i * w}" y1="24" x2="${x0 + i * w}" y2="${ISLEM.length * 30 + 30}" stroke="#eef1ee"/>`).join('')}
      ${ISLEM.map((x, j) => `<text x="${x0 - 8}" y="${44 + j * 30}" font-size="12" text-anchor="end" fill="#1d2326">${esc(x.ad)}</text><rect x="${x0 + (x.a - 4) * w + 2}" y="${30 + j * 30}" width="${(x.b - x.a + 1) * w - 4}" height="20" rx="4" fill="${x.a <= 7 ? '#2f7d4f' : x.a <= 9 ? '#d9622b' : '#7d8b8f'}" opacity=".8"/>`).join('')}
    </svg>`;
    return `<div class="card"><h3>İşleme yöntemi ve ulaşılabilen tolerans kalitesi (IT)</h3>
      ${svg}
      <table class="mt"><thead><tr><th>Seviye</th><th>Tipik IT</th><th>Örnek</th></tr></thead><tbody>
        <tr><td><b>İnce işleme</b></td><td>IT5–IT7</td><td>Rulman yuvası, hassas mil (g6, h6, k6), H7 delik – taşlama, raybalama</td></tr>
        <tr><td><b>Orta işleme</b></td><td>IT8–IT10</td><td>Genel talaşlı işleme, H8/f7 yataklar, kaba konumlama</td></tr>
        <tr><td><b>Kaba işleme</b></td><td>IT11–IT13</td><td>Delme, serbest delikler, kaynaklı parçalar, sac</td></tr>
        <tr><td><b>Çok kaba</b></td><td>IT14 ve üstü</td><td>Döküm, dövme, oksijen kesim</td></tr></tbody></table>
      <p class="small mt">Kalite numarası 1 küçüldükçe tolerans yaklaşık 1,6 kat daralır ve maliyet belirgin şekilde artar: yalnızca fonksiyonun gerektirdiği yerde hassas tolerans verin.</p>
      ${refs([['roymech286', 'İşleme yöntemi ↔ IT kalitesi tablosu (yaklaşık).'], ['iso286', 'IT kaliteleri.']])}</div>`;
  }

  function sembolSekme() {
    const { esc, refs } = U();
    return `<div class="card"><h3>Geometrik tolerans sembolleri (ISO 1101) <span class="gelis">(geliştirme aşamasında)</span></h3>
      <table><thead><tr><th>Sembol</th><th>Adı</th><th>Grup</th><th>Ne kontrol eder?</th></tr></thead><tbody>
      ${SEMBOL.map(([sy, ad, gr, ne]) => `<tr><td class="sembol">${sy}</td><td><b>${esc(ad)}</b></td><td>${esc(gr)}</td><td class="small">${esc(ne)}</td></tr>`).join('')}</tbody></table>
      <p class="small mt">Form toleransları (doğrusallık, düzlemsellik, dairesellik, silindiriklik) referans istemez; yönelim, konum ve salgı toleransları bir referansa (A, B, C…) göre verilir.</p>
      ${refs([['iso1101', 'Geometrik tolerans sembolleri ve tolerans çerçevesi.']])}</div>`;
  }

  function render(yap) {
    const { $, S, syncControls } = U(); const s = S();
    const sek = s.tSekme || 'delikmil';
    const sonuc = () => sek === 'resim' ? g.TRESIM.sonuc(s) : sek === 'delikmil' ? delikMilSonuc(s) : sek === 'gecme' ? gecmeSonuc(s) : sek === 'genel' ? genelSonuc(s) : '';
    if (!yap && $('#modulAlan .tmodul') && $('#tolSonuc')) { $('#tolSonuc').innerHTML = sonuc(); syncControls(); return; }
    $('#modulAlan').innerHTML = `<div class="tmodul">
      <div class="modbaslik"><button class="ghost" data-modul-git="ana">← Ana menü</button><h2>Geometrik toleranslandırma <span class="gelis">(geliştirme aşamasında)</span></h2></div>
      <div class="seg wrap" data-bind="tSekme"><button data-v="delikmil">Delik / mil toleransı</button><button data-v="gecme">Geçme hesabı</button><button data-v="resim">Örnek teknik resim (GD&amp;T)</button><button data-v="genel">Genel toleranslar (ince / orta / kaba)</button><button data-v="islem">İşleme yöntemi ve IT</button><button data-v="sembol">GD&amp;T sembolleri</button><button data-v="egitim">📘 Eğitim</button></div>
      <div class="mt">${sek === 'egitim' ? g.EGITIM.html('tolerans') : sek === 'resim' ? g.TRESIM.girdi(s) : sek === 'delikmil' ? delikMilGirdi(s) : sek === 'gecme' ? gecmeGirdi(s) : sek === 'genel' ? genelGirdi(s) : sek === 'islem' ? islemSekme() : sembolSekme()}</div>
    </div>`;
    syncControls();
    const el = $('#tolSonuc'); if (el) { el.innerHTML = sonuc(); syncControls(); }
  }

  // Etkileşimler
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tsinif]');
    if (b) { const S = U().S(); const m = b.dataset.tsinif.match(/^([A-Za-z]+)(\d+)$/); S.tHarf = m[1]; S.tKalite = m[2]; U().changed(true); }
    const gb = e.target.closest('[data-gecme]');
    if (gb) { const S = U().S(); const [d, m] = gb.dataset.gecme.split('/'); S.gDelik = d; S.gMil = m; U().changed(true); }
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset && el.dataset.txt) { U().S()[el.dataset.txt] = el.value; U().changed(false); }
  });

  const itDeger = (cap, k) => { const i = ind(cap); return (IT[k] || [])[i < 0 ? ARALIK.length - 1 : i]; };
  g.TOL = { render, sapma, itDeger };
})(window);
