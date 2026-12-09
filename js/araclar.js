// Conta Analiz – v2.1 Malzeme araçları: ihtiyaca göre malzeme bulma sihirbazı, özgül dayanım/rijitlik
// (Ashby tipi) karşılaştırma, galvanik uyum kontrolü (MIL-STD-889 anodik indeks), sertifika kontrolü (EN 10204 3.1).
(function (g) {
  const V = g.MVERI;
  const U = () => window.UI;
  const ara = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
  const aileOf = m => g.aileOf(m);

  Object.assign(g.DATA.REF, {
    galv: { kisa: 'Anodik indeks (MIL-STD-889)', ad: 'Engineers Edge – Galvanik uyumluluk: MIL-STD-889 / MIL-F-14072 kaynaklı anodik indeks tablosu (altın 0,00 V … magnezyum 1,75 V) ve izin verilen fark: ağır ortam (dış, nem, tuz) ≤ 0,15 V; normal (iklimlendirilmemiş depo) ≤ 0,25 V; kontrollü (sıcaklık ve nem kontrollü) ≤ 0,50 V.', url: 'https://www.engineersedge.com/galvanic_capatability.htm' },
    mil889: { kisa: 'MIL-STD-889', ad: 'MIL-STD-889 – Farklı metallerin birbiriyle uyumu; son revizyonlar (889C/D) eşleştirmeyi galvanik akım/korozyon hızı verisine dayandırır. Bu uygulamadaki anodik indeks yöntemi basitleştirilmiş ön kontroldür.', url: ara('MIL-STD-889D dissimilar metals galvanic compatibility') },
    ashby: { kisa: 'Ashby – Malzeme seçimi', ad: 'M. F. Ashby, Materials Selection in Mechanical Design – malzeme indeksleri: hafif çubuk (çekme) σ/ρ ve E/ρ, hafif kiriş σ^(2/3)/ρ ve E^(1/2)/ρ, hafif plaka E^(1/3)/ρ; log-log grafikte indeks sabit çizgileri.', url: ara('Ashby materials selection index E^(1/2)/rho beam E^(1/3)/rho plate') },
    en10204: { kisa: 'EN 10204', ad: 'EN 10204 – Metalik ürünler, muayene belgesi türleri: 2.1 uygunluk beyanı (sonuçsuz), 2.2 deney raporu (belirli olmayan muayene sonuçları), 3.1 üreticinin üretimden bağımsız yetkili temsilcisince onaylı, belirli muayene sonuçlu belge; 3.2 ayrıca alıcının veya üçüncü tarafın temsilcisince onaylı.', url: ara('EN 10204 2.1 2.2 3.1 3.2 inspection document types') },
    en573c: { kisa: 'EN 573-3 / AA Teal Sheets', ad: 'Al bileşim sınırları (EN 573-3 = Aluminum Association Teal Sheets): 6061 Si 0,40–0,8, Fe ≤ 0,7, Cu 0,15–0,40, Mn ≤ 0,15, Mg 0,8–1,2, Cr 0,04–0,35, Zn ≤ 0,25, Ti ≤ 0,15; 6082 Si 0,7–1,3, Fe ≤ 0,50, Cu ≤ 0,10, Mn 0,40–1,0, Mg 0,6–1,2, Cr ≤ 0,25, Zn ≤ 0,20, Ti ≤ 0,10.', url: 'https://www.wieland.com/da/content/download/17142/file/EN-AW-6082_EN.pdf' },
    en755m: { kisa: 'EN 755-2 6082-T6', ad: 'EN 755-2 – 6082-T6 çekme çubuk/ekstrüzyon minimumları (Wieland veri sayfası): D ≤ 20 mm Rm 295 / Rp 250; 20 < D ≤ 150 mm Rm 310 / Rp 260; 150 < D ≤ 200 Rm 280 / Rp 240 MPa.', url: 'https://www.wieland.com/da/content/download/17142/file/EN-AW-6082_EN.pdf' },
    en10088c: { kisa: 'EN 10088 bileşim ve mekanik', ad: 'EN 10088-2/-3 – paslanmaz bileşim sınırları (1.4301: C ≤ 0,07, Cr 17,5–19,5, Ni 8,0–10,5; 1.4404: C ≤ 0,030, Cr 16,5–18,5, Mo 2,00–2,50, Ni 10,0–13,0 …) ve soğuk haddelenmiş levha/şerit mekanik minimumları (1.4301 Rp 230, Rm 540–750, A 45; 1.4404 Rp 240, Rm 530–680, A 40). Çubuk (EN 10088-3, d < 160): 1.4301 Rp 190, Rm 500–700, A 45.', url: 'https://cromostal.pl/en/tabela-wlasciwosci-mechanicznych.html' },
    en10025c: { kisa: 'EN 10025-2 bileşim ve mekanik', ad: 'EN 10025-2 – döküm analizi sınırları (S235JR: C ≤ 0,17, Mn ≤ 1,40, P ≤ 0,035, S ≤ 0,035, N ≤ 0,012, Cu ≤ 0,55, CEV ≤ 0,35; S275JR: C ≤ 0,21, Mn ≤ 1,50, CEV ≤ 0,40; S355J2: C ≤ 0,20, Si ≤ 0,55, Mn ≤ 1,60, P ≤ 0,025, S ≤ 0,025, CEV ≤ 0,45) ve mekanik değerler (ReH ≤ 16 mm / 16–40 mm, Rm, A).', url: 'https://indico.cern.ch/event/391180/attachments/782899/1073276/Steel_Grades_2.pdf' },
    en683c: { kisa: 'EN ISO 683-2 42CrMo4', ad: '42CrMo4 bileşim sınırları (veri sayfası, EN ISO 683-2 / eski EN 10083-3): C 0,38–0,45, Si ≤ 0,40, Mn 0,60–0,90, P ≤ 0,035, S ≤ 0,035, Cr 0,90–1,20, Mo 0,15–0,30. Standardın baskısına göre P/S sınırı daha düşük olabilir – sipariş standardına bakın.', url: ara('42CrMo4 chemical composition EN ISO 683-2 C 0.38-0.45 Cr 0.90-1.20 Mo 0.15-0.30') }
  });

  // Tüm malzemeler (aile ile)
  function tum() {
    return [...V.ALUMINYUM.map(m => ({ m, al: true, a: 'al', ad: 'AA ' + m.kod + '-' + m.temper.split(' ')[0] })), ...V.CELIK.map(m => ({ m, al: false, a: aileOf(m), ad: m.kod }))];
  }
  const RENK = { al: '#3b82f6', dokumal: '#60a5fa', celik: '#374151', paslanmaz: '#9ca3af', titanyum: '#8b5cf6', bakir: '#ea580c', nikel: '#92400e', magnezyum: '#16a34a', plastik: '#d946ef', kompozit: '#ca8a04' };
  const aileAd = id => (V.AILE.find(x => x.id === id) || { ad: id }).ad;
  const gitBtn = x => x.al ? `<button class="mini" data-al-git="${U().esc(x.m.kod)}">İncele ›</button>` : `<button class="mini" data-kart-git="${U().esc(x.m.kod)}">İncele ›</button>`;

  // =============== 1) Malzeme bul (sihirbaz) ===============
  const IHT = [
    ['hafif', '🪶 Hafif olsun'], ['dayanim', '💪 Yüksek dayanım'], ['kor', '🌧 Paslanmasın / korozyon'], ['islem', '⚙ Kolay talaşlı işlensin'],
    ['kaynak', '🔥 Kaynak yapılacak'], ['buk', '🪚 Sac olarak bükülecek'], ['asinma', '🧱 Aşınma / sertlik / kayma'], ['iletken', '⚡ Isı / elektrik iletsin'],
    ['yalitkan', '🛡 Elektrik iletmesin'], ['manyetik', '🧲 Manyetik olmasın'], ['ucuz', '💰 Ucuz olsun'], ['bulunur', '🏪 Kolay bulunsun']
  ];
  const sk = { rho: r => r < 2 ? 5 : r < 3 ? 4 : r < 5 ? 3 : r < 8 ? 2 : 1, oz: v => v > 250 ? 5 : v > 120 ? 4 : v > 60 ? 3 : v > 30 ? 2 : 1, k: k => k > 150 ? 5 : k > 80 ? 4 : k > 30 ? 3 : k > 10 ? 2 : 1 };
  function puanla(x, s) {
    const m = x.m, a = x.a, iht = IHT.filter(([k]) => s['y_b_' + k]).map(([k]) => k);
    const neden = [], engel = [];
    const T = s.u_bT ?? 20, Tmin = s.u_bTmin ?? 20, Rp = s.u_bRp ?? 0, ort = s.y_bOrt || 'ic';
    if (T > m.tMax) engel.push(`${T} °C için uygun değil (≈ ${m.tMax} °C)`);
    if (Rp > 0 && m.Rp < Rp) engel.push(`Rp ${m.Rp} < ${Rp} MPa`);
    if (Tmin < -20) { const k = g.URETIM ? g.URETIM.kriyo(m)[0] : 'ok'; if (k === 'bad' || (k === 'warn' && Tmin < -40)) engel.push('düşük sıcaklıkta gevrekleşebilir'); }
    if (iht.includes('manyetik') && m.manyetik) engel.push('manyetik');
    if (iht.includes('yalitkan') && !['plastik', 'kompozit'].includes(a)) engel.push('elektrik iletir');
    if (iht.includes('yalitkan') && m.kod === 'CFRP') engel.push('karbon elyaf iletkendir');
    if (iht.includes('buk') && m.buk && m.buk.p <= 1) engel.push('bükülmez');
    if (ort === 'deniz' && m.p.kor < 4) engel.push('deniz suyunda yetersiz (korozyon ' + m.p.kor + '/5)');
    if (ort === 'dis' && m.p.kor < 2 && !['plastik', 'kompozit'].includes(a)) engel.push('dış ortamda kaplama şart');
    let p = 0, n = 0;
    const ek = (v, ad) => { p += v; n++; if (v >= 4) neden.push(ad); };
    const P = m.p;
    for (const k of iht) {
      if (k === 'hafif') ek(sk.rho(m.rho), 'hafif (' + m.rho + ' g/cm³)');
      if (k === 'dayanim') ek(Math.max(sk.oz(m.Rp / m.rho), m.Rp >= 800 ? 5 : m.Rp >= 500 ? 4 : 1), 'yüksek dayanım (Rp ' + m.Rp + ' MPa)');
      if (k === 'kor') ek(P.kor, 'korozyon ' + P.kor + '/5');
      if (k === 'islem') ek(P.isl, 'kolay işlenir');
      if (k === 'kaynak') ek(P.kay, 'kaynaklanır');
      if (k === 'buk') ek(m.buk ? m.buk.p : P.sek, 'bükülür');
      if (k === 'asinma') ek(P.ist, a === 'plastik' ? 'iyi kayar / aşınmaz' : 'sertleştirilebilir');
      if (k === 'iletken') ek(sk.k(m.k), 'iletken (' + m.k + ' W/m·K)');
      if (k === 'ucuz') ek(6 - m.mal, 'ucuz');
      if (k === 'bulunur') ek(m.bul, 'kolay bulunur');
      if (k === 'yalitkan' || k === 'manyetik') { p += 5; n++; }
    }
    if (ort === 'deniz' || ort === 'dis') { p += P.kor * 0.5; n += 0.5; }
    if (!n) { p = m.bul + (6 - m.mal); n = 2; }
    return { x, puan: p / n, neden, engel };
  }
  function bulSekme() {
    const { esc, S } = U(); const s = S();
    [['u_bT', 20], ['u_bTmin', 20], ['u_bRp', 0]].forEach(([k, v]) => { if (s[k] === undefined) s[k] = v; });
    const secim = IHT.filter(([k]) => s['y_b_' + k]).length;
    return `<div class="card"><h3>🧭 Parçan için malzeme bul</h3>
        <p>Parçan ne istiyor? Önemli olanları işaretle (en fazla 4–5 tane seçmek sonucu netleştirir). Uygulama tüm ailelerdeki ${tum().length} malzemeyi puanlar.</p>
        <div class="bul-chips">${IHT.map(([k, a]) => `<label class="bul-chip ${s['y_b_' + k] ? 'on' : ''}"><input type="checkbox" data-chk="y_b_${k}" ${s['y_b_' + k] ? 'checked' : ''}>${esc(a)}</label>`).join('')}</div>
        <div class="row4 mt">
          <label>En yüksek çalışma sıcaklığı (°C)<input type="number" step="10" data-num="u_bT" value="${s.u_bT ?? 20}"></label>
          <label>En düşük çalışma sıcaklığı (°C)<input type="number" step="10" data-num="u_bTmin" value="${s.u_bTmin ?? 20}"></label>
          <label>Gereken en az akma Rp (MPa)<input type="number" step="10" data-num="u_bRp" value="${s.u_bRp ?? 0}"></label>
        </div>
        <p class="small mt">Ortam:</p>
        <div class="seg wrap small" data-bind="y_bOrt"><button data-v="ic">İç ortam / kuru</button><button data-v="dis">Dış ortam / nemli</button><button data-v="deniz">Deniz suyu / tuzlu</button></div>
        ${secim ? '' : '<p class="small mt">Henüz ihtiyaç seçmediniz: liste bulunurluk ve maliyete göre sıralı.</p>'}
      </div>
      <div class="card"><h3>Öneriler</h3><div id="bulSonuc"></div>
        <p class="small mt">Puan = seçtiğiniz ihtiyaçlardaki 1–5 puanların ortalaması (malzeme kartındaki puanlar). Elenenler en altta, nedeniyle birlikte gösterilir. Son kararı malzeme kartındaki standart değerlerle verin.</p></div>`;
  }
  function bulSonuc() {
    const el = document.getElementById('bulSonuc'); if (!el) return;
    const { esc, f, S } = U(); const s = S();
    const L = tum().map(x => puanla(x, s)).sort((a, b) => (a.engel.length - b.engel.length) || b.puan - a.puan);
    const uy = L.filter(r => !r.engel.length).slice(0, 8), el2 = L.filter(r => r.engel.length).slice(0, 6);
    const sat = (r, i) => `<div class="bul-sat ${r.engel.length ? 'elenen' : ''}">
        <div class="bul-no">${r.engel.length ? '✖' : i + 1}</div>
        <div><b>${esc(r.x.ad)}</b> <span class="chip" style="border-color:${RENK[r.x.a]}">${esc(aileAd(r.x.a))}</span><br>
          <span class="small">${r.engel.length ? 'Elendi: ' + esc(r.engel.join(', ')) : (r.neden.length ? '✓ ' + esc(r.neden.join(' · ')) : esc(r.x.m.kullanim || ''))}</span></div>
        <div class="bul-puan">${r.engel.length ? '' : `<b>${f(r.puan, 1)}</b><span>/ 5</span>`}</div>
        <div>${gitBtn(r.x)}</div></div>`;
    el.innerHTML = (uy.length ? uy.map(sat).join('') : '<div class="warnbox">Bu şartların hepsini sağlayan malzeme yok. Bir şartı gevşetin (ör. sıcaklık veya akma dayanımı).</div>')
      + (el2.length ? `<details class="ud mt"><summary>Elenen bazı malzemeler (${L.filter(r => r.engel.length).length})</summary><div class="ud-ic">${el2.map(sat).join('')}</div></details>` : '');
  }

  // =============== 2) Özgül dayanım / rijitlik (Ashby) ===============
  const IDX = {
    cekme: { y: 'Rp', ad: 'Hafif çubuk / gergi (çekme)', f: 'Rp / ρ', us: 1, egim: 1 },
    kiris: { y: 'Rp', ad: 'Hafif kiriş / mil (eğilme dayanımı)', f: 'Rp^(2/3) / ρ', us: 2 / 3, egim: 1.5 },
    rijit: { y: 'E', ad: 'Hafif rijit çubuk (çekme)', f: 'E / ρ', us: 1, egim: 1 },
    rkiris: { y: 'E', ad: 'Hafif rijit kiriş (eğilme)', f: 'E^(1/2) / ρ', us: 0.5, egim: 2 },
    plaka: { y: 'E', ad: 'Hafif rijit plaka / panel', f: 'E^(1/3) / ρ', us: 1 / 3, egim: 3 }
  };
  function karsiSekme() {
    const { esc, S, refs } = U(); const s = S();
    const ix = IDX[s.y_ashIdx] ? s.y_ashIdx : 'kiris';
    return `<div class="card"><h3>📊 Özgül dayanım ve rijitlik – hangi malzeme aynı yükü daha hafif taşır?</h3>
        <p>Parçanın görevini seçin. Grafikte her nokta bir malzemedir. Kesikli çizgi seçili malzemeden geçer: <b>çizginin sol-üstünde kalanlar aynı görevi daha hafif yapar</b>.</p>
        <div class="seg wrap" data-bind="y_ashIdx">${Object.entries(IDX).map(([k, v]) => `<button data-v="${k}">${esc(v.ad)}</button>`).join('')}</div>
        <div id="ashGrafik" class="mt">${grafik(ix)}</div>
      </div>
      <div class="card"><h3>Sıralama – ${esc(IDX[ix].f)} (büyük olan iyi)</h3><div id="ashTablo">${tablo(ix)}</div>
        <p class="small">Örnek: kiriş için Rp^(2/3)/ρ büyük olan malzeme, aynı eğilme yükünü daha hafif kesitle taşır. Plastik ve kompozitte “Rp” akma değil kopma/akma çekme dayanımıdır; kompozit değerleri 0° yönündedir.</p>
        ${refs([['ashby', 'Malzeme indeksleri ve grafik yöntemi.']])}</div>`;
  }
  function secX() {
    const s = U().S();
    const al = s.mAile === 'al';
    return tum().find(x => x.al === al && x.m.kod === (al ? s.alSec : s.celikSec)) || tum()[0];
  }
  function grafik(ix) {
    const { esc } = U();
    const d = IDX[ix], L = tum(), sx = secX();
    const W = 680, H = 420, ml = 58, mr = 14, mt = 14, mb = 46;
    const xr = [Math.log10(0.8), Math.log10(10)];
    const yr = d.y === 'Rp' ? [Math.log10(10), Math.log10(2000)] : [Math.log10(0.2), Math.log10(400)];
    const X = v => ml + (Math.log10(v) - xr[0]) / (xr[1] - xr[0]) * (W - ml - mr);
    const Y = v => mt + (1 - (Math.log10(v) - yr[0]) / (yr[1] - yr[0])) * (H - mt - mb);
    const xt = [1, 2, 3, 5, 8, 10], yt = d.y === 'Rp' ? [10, 20, 50, 100, 200, 500, 1000, 2000] : [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 400];
    let svg = `<svg viewBox="0 0 ${W} ${H}" class="ash" role="img" aria-label="Yoğunluk – ${d.y} grafiği">`;
    xt.forEach(t => { svg += `<line x1="${X(t)}" y1="${mt}" x2="${X(t)}" y2="${H - mb}" class="izgara"/><text x="${X(t)}" y="${H - mb + 16}" text-anchor="middle">${t}</text>`; });
    yt.forEach(t => { svg += `<line x1="${ml}" y1="${Y(t)}" x2="${W - mr}" y2="${Y(t)}" class="izgara"/><text x="${ml - 6}" y="${Y(t) + 4}" text-anchor="end">${t}</text>`; });
    svg += `<text x="${(ml + W - mr) / 2}" y="${H - 8}" text-anchor="middle" class="eksen">Yoğunluk ρ (g/cm³, log)</text><text transform="translate(14 ${(mt + H - mb) / 2}) rotate(-90)" text-anchor="middle" class="eksen">${d.y === 'Rp' ? 'Dayanım Rp (MPa, log)' : 'Elastisite modülü E (GPa, log)'}</text>`;
    // seçili malzemeden geçen indeks çizgisi: log y = egim·log ρ + c
    const yv = sx.m[d.y], c = Math.log10(yv) - d.egim * Math.log10(sx.m.rho);
    const p1 = 0.8, p2 = 10; let a1 = Math.pow(10, d.egim * Math.log10(p1) + c), a2 = Math.pow(10, d.egim * Math.log10(p2) + c);
    svg += `<clipPath id="ashKes"><rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}"/></clipPath><line clip-path="url(#ashKes)" x1="${X(p1)}" y1="${Y(a1)}" x2="${X(p2)}" y2="${Y(a2)}" class="indeks"/>`;
    L.forEach(x => {
      const v = x.m[d.y]; if (!(v > 0)) return;
      const sel = x === sx || (x.m === sx.m);
      svg += `<circle cx="${X(x.m.rho)}" cy="${Y(v)}" r="${sel ? 7 : 4.5}" fill="${RENK[x.a]}" ${sel ? 'stroke="#000" stroke-width="2"' : 'fill-opacity=".8"'}><title>${esc(x.ad)} – ρ ${x.m.rho}, ${d.y} ${v}</title></circle>`;
      if (sel) svg += `<text x="${X(x.m.rho) + 10}" y="${Y(v) - 8}" class="etiket">${esc(x.ad)}</text>`;
    });
    svg += '</svg>';
    const aileler = [...new Set(L.map(x => x.a))];
    return svg + `<div class="ash-lejant">${aileler.map(a => `<span><i style="background:${RENK[a]}"></i>${esc(aileAd(a))}</span>`).join('')}</div>`;
  }
  function tablo(ix) {
    const { esc, f } = U();
    const d = IDX[ix], sx = secX();
    const L = tum().map(x => ({ x, v: Math.pow(x.m[d.y], d.us) / x.m.rho })).filter(r => r.v > 0).sort((a, b) => b.v - a.v);
    const ref = (L.find(r => r.x.m === sx.m) || L[0]).v;
    const top = L.slice(0, 12); if (!top.some(r => r.x.m === sx.m)) top.push(L.find(r => r.x.m === sx.m));
    return `<table><tr><th>#</th><th>Malzeme</th><th>${esc(d.f)}</th><th>Seçiliye göre ağırlık</th><th></th></tr>${top.filter(Boolean).map(r => `<tr class="${r.x.m === sx.m ? 'secili' : ''}"><td>${L.indexOf(r) + 1}</td><td><span class="nokta" style="background:${RENK[r.x.a]}"></span>${esc(r.x.ad)}</td><td>${f(r.v, 2)}</td><td>${r.x.m === sx.m ? 'seçili' : '%' + f(100 * ref / r.v, 0)}</td><td>${gitBtn(r.x)}</td></tr>`).join('')}</table>
      <p class="small">“Seçiliye göre ağırlık”: aynı görevi yapan parçanın, şu anki seçili malzemeye (${esc(sx.ad)}) göre yaklaşık ağırlığı.</p>`;
  }

  // =============== 3) Galvanik uyum ===============
  // [id, ad, anodik indeks V (null = yalıtkan), not]
  const KAP = [
    ['k_altin', 'Altın kaplama', 0.00], ['k_gumus', 'Gümüş kaplama', 0.15], ['k_nikel', 'Nikel kaplama (elektrolitik / akımsız)', 0.30], ['k_krom', 'Krom kaplama', 0.60],
    ['k_kalay', 'Kalay kaplama', 0.65], ['k_kadmiyum', 'Kadmiyum kaplama + kromat', 0.95], ['k_galvaniz', 'Sıcak daldırma galvaniz', 1.20], ['k_cinko', 'Elektrolitik çinko kaplama', 1.25],
    ['k_kursun', 'Kurşun', 0.70]
  ];
  function anodik(m, a) {
    if (m.seri) return m.seri === 2 ? [0.75, '2xxx dövme alüminyum'] : [0.90, 'dövme alüminyum (2xxx dışı)'];
    if (a === 'dokumal') return [0.90, 'Si tipi döküm alüminyum'];
    if (a === 'magnezyum') return [1.75, 'magnezyum alaşımları'];
    if (a === 'plastik') return [null, 'yalıtkan'];
    if (a === 'kompozit') return m.kod === 'CFRP' ? [0.05, 'karbon/grafit – soy uçta (≈)'] : [null, 'yalıtkan (cam elyaf)'];
    if (a === 'titanyum') return [0.30, 'titanyum ve alaşımları'];
    if (a === 'nikel') return m.kod === 'Monel 400' ? [0.15, 'yüksek Ni-Cu (Monel)'] : [0.35, 'Ni-Cr alaşımları'];
    if (a === 'bakir') return m.kod === 'CuZn39Pb3' ? [0.45, 'yüksek pirinç (%40 Zn)'] : [0.35, 'bakır, düşük pirinç ve bronzlar'];
    if (a === 'paslanmaz') {
      if (['ostenitik', 'kolay', 'dubleks'].includes(m.gid)) return [0.35, 'ostenitik paslanmaz (pasif)'];
      if (m.gid === 'martenzit') return [0.60, '%12 Cr paslanmaz'];
      return [0.50, '%18 Cr paslanmaz'];
    }
    return [0.85, 'karbon ve düşük alaşımlı çelik, dökme demir'];
  }
  function galvListe() {
    return [...tum().map(x => { const [v, s] = anodik(x.m, x.a); return { id: (x.al ? 'a:' : 'c:') + x.m.kod, ad: x.ad, v, s, a: x.a }; }),
      ...KAP.map(([id, ad, v]) => ({ id, ad, v, s: 'kaplama', a: 'kap' }))];
  }
  const SINIR = { agir: [0.15, 'Ağır ortam: dış ortam, yüksek nem, tuz'], normal: [0.25, 'Normal: iklimlendirilmemiş kapalı alan, depo'], kontrol: [0.50, 'Kontrollü: sıcaklık ve nemi kontrollü iç ortam'] };
  function galvSekme() {
    const { esc, S, refs } = U(); const s = S();
    const L = galvListe();
    const sx = secX();
    const aId = s.y_gA || ((sx.al ? 'a:' : 'c:') + sx.m.kod), bId = s.y_gB || 'c:1.4301';
    const opt = sel => `<optgroup label="Malzemeler">${L.filter(x => x.a !== 'kap').map(x => `<option value="${esc(x.id)}" ${x.id === sel ? 'selected' : ''}>${esc(x.ad)}</option>`).join('')}</optgroup><optgroup label="Kaplamalar ve diğer">${L.filter(x => x.a === 'kap').map(x => `<option value="${esc(x.id)}" ${x.id === sel ? 'selected' : ''}>${esc(x.ad)}</option>`).join('')}</optgroup>`;
    return `<div class="card"><h3>⚡ Galvanik uyum – iki metal birbirine değerse paslanır mı?</h3>
        <p>Nem varken birbirine değen iki farklı metalde, “daha aktif” olan (anodik indeksi büyük olan) hızlı korozyona uğrar. İki malzemeyi ve ortamı seçin.</p>
        <div class="row4"><label>Parça A<select data-sel="y_gA">${opt(aId)}</select></label><label>Parça B (temas ettiği)<select data-sel="y_gB">${opt(bId)}</select></label></div>
        <p class="small mt">Ortam:</p><div class="seg wrap small" data-bind="y_gOrt">${Object.entries(SINIR).map(([k, v]) => `<button data-v="${k}">${esc(v[1])}</button>`).join('')}</div>
        <div id="galvSonuc" class="mt">${galvSonucHtml(L.find(x => x.id === aId), L.find(x => x.id === bId), s.y_gOrt || 'normal')}</div>
      </div>
      <div class="card"><h3>Seçili malzeme (A) hangi malzemelerle güvenle temas eder?</h3>
        <div id="galvTablo">${galvTablo(L.find(x => x.id === aId), s.y_gOrt || 'normal')}</div>
        ${refs([['galv', 'Anodik indeks ve izin verilen farklar.'], ['mil889', 'Güncel askeri standart.']])}</div>`;
  }
  function galvSonucHtml(A, B, ort) {
    const { esc, f } = U();
    if (!A || !B) return '';
    if (A.v == null || B.v == null) return `<div class="okbox">✓ ${esc(A.v == null ? A.ad : B.ad)} elektriği iletmez: galvanik korozyon oluşmaz. (Plastik pulu metal-metal temasını kesmek için de kullanabilirsiniz.)</div>`;
    const d = Math.abs(A.v - B.v), [lim, ortAd] = SINIR[ort];
    const anot = A.v > B.v ? A : B, katot = A.v > B.v ? B : A;
    const durum = d <= lim ? 'ok' : d <= lim + 0.15 ? 'warn' : 'bad';
    const baslik = d < 0.005 ? 'Aynı grup – sorun yok' : durum === 'ok' ? 'Uygun' : durum === 'warn' ? 'Sınırda – önlem alın' : 'Uygun değil – önlem şart';
    return `<div class="kv"><div style="background:var(--${durum}-soft)"><b style="color:var(--${durum})">${baslik}</b><span>${esc(ortAd)}</span></div>
        <div><b>${f(d, 2)} V</b><span>fark (izin: ≤ ${f(lim, 2)} V)</span></div>
        <div><b>${esc(A.ad)}</b><span>${f(A.v, 2)} V · ${esc(A.s)}</span></div>
        <div><b>${esc(B.ad)}</b><span>${f(B.v, 2)} V · ${esc(B.s)}</span></div></div>
      ${d >= 0.005 ? `<p class="mt">Korozyona uğrayan taraf (anot): <b>${esc(anot.ad)}</b>. Korunan taraf (katot): ${esc(katot.ad)}.</p>` : ''}
      ${durum !== 'ok' ? `<div class="warnbox"><b>Ne yapılabilir?</b><ul class="small" style="margin:4px 0 0 16px;padding:0">
        <li>Araya yalıtım koyun: plastik pul/burç, conta, sızdırmazlık macunu veya astar boya (metal-metal temasını kesin).</li>
        <li>Anot (${esc(anot.ad)}) tarafının yüzeyi katottan <b>büyük</b> olsun: küçük anot + büyük katot en kötü durumdur (ör. paslanmaz levhada alüminyum perçin).</li>
        <li>Katodu (${esc(katot.ad)}) kaplayın veya boyayın; yalnız anodu boyamak tehlikelidir (boyadaki küçük çizikte korozyon yoğunlaşır).</li>
        <li>Farkı azaltan bir kaplama seçin: örneğin alüminyuma takılan çelik cıvatada çinko veya çinko-nikel kaplama, paslanmaz cıvatadan daha uyumludur.</li>
        <li>Suyun birikmesini önleyin (drenaj), birleşimi kuru tutun.</li></ul></div>` : ''}`;
  }
  function galvTablo(A, ort) {
    const { esc, f } = U();
    if (!A || A.v == null) return '<p class="small">Seçili malzeme yalıtkandır: tüm metallerle temas edebilir.</p>';
    const lim = SINIR[ort][0];
    const ornek = ['a:6061', 'a:2024', 'c:S355J2', 'c:1.4301', 'c:1.4404', 'c:1.4021', 'c:CuZn39Pb3', 'c:Cu-ETP', 'c:Ti Grade 5', 'c:Inconel 718', 'c:AZ31B', 'c:CFRP', 'k_cinko', 'k_galvaniz', 'k_nikel', 'k_kadmiyum', 'k_krom', 'k_kalay'];
    const L = galvListe().filter(x => ornek.includes(x.id) && x.id !== A.id);
    return `<table><tr><th>Temas eden</th><th>İndeks (V)</th><th>Fark</th><th>${esc(SINIR[ort][1].split(':')[0])}</th></tr>${L.map(x => { const d = Math.abs(x.v - A.v); const c = d <= lim ? 'ok' : d <= lim + 0.15 ? 'warn' : 'bad'; return `<tr><td>${esc(x.ad)}</td><td>${f(x.v, 2)}</td><td>${f(d, 2)}</td><td><span class="badge ${c}">${c === 'ok' ? '✓ uygun' : c === 'warn' ? '⚠ sınırda' : '✖ uygun değil'}</span></td></tr>`; }).join('')}</table>`;
  }

  // =============== 4) Sertifika kontrolü ===============
  // el: [element, min, max]; mek: {Rp, RmMin, RmMax, A} (kalınlığa göre fonksiyon olabilir)
  const SERT = {
    '6061': { ad: 'EN AW-6061 (AA 6061)', ref: 'en573c', el: [['Si', 0.40, 0.8], ['Fe', null, 0.7], ['Cu', 0.15, 0.40], ['Mn', null, 0.15], ['Mg', 0.8, 1.2], ['Cr', 0.04, 0.35], ['Zn', null, 0.25], ['Ti', null, 0.15]] },
    '6082': { ad: 'EN AW-6082', ref: 'en573c', el: [['Si', 0.7, 1.3], ['Fe', null, 0.50], ['Cu', null, 0.10], ['Mn', 0.40, 1.0], ['Mg', 0.6, 1.2], ['Cr', null, 0.25], ['Zn', null, 0.20], ['Ti', null, 0.10]],
      mek: t => t <= 20 ? { Rp: 250, RmMin: 295, ad: 'T6 çubuk D ≤ 20 mm (EN 755-2)', ref: 'en755m' } : t <= 150 ? { Rp: 260, RmMin: 310, ad: 'T6 çubuk 20 < D ≤ 150 mm (EN 755-2)', ref: 'en755m' } : { Rp: 240, RmMin: 280, ad: 'T6 çubuk 150 < D ≤ 200 mm (EN 755-2)', ref: 'en755m' } },
    'S235JR': { ad: 'S235JR (EN 10025-2)', ref: 'en10025c', cev: 0.35, el: [['C', null, 0.17], ['Mn', null, 1.40], ['P', null, 0.035], ['S', null, 0.035], ['N', null, 0.012], ['Cu', null, 0.55]],
      mek: t => ({ Rp: t <= 16 ? 235 : 225, RmMin: 360, RmMax: 510, A: 26, ad: t <= 16 ? 'Kalınlık ≤ 16 mm' : '16 < t ≤ 40 mm', ref: 'en10025c' }) },
    'S275JR': { ad: 'S275JR (EN 10025-2)', ref: 'en10025c', cev: 0.40, el: [['C', null, 0.21], ['Mn', null, 1.50], ['P', null, 0.035], ['S', null, 0.035]],
      mek: t => ({ Rp: t <= 16 ? 275 : 265, RmMin: 410, RmMax: 560, A: 23, ad: t <= 16 ? 'Kalınlık ≤ 16 mm' : '16 < t ≤ 40 mm', ref: 'en10025c' }) },
    'S355J2': { ad: 'S355J2 (EN 10025-2)', ref: 'en10025c', cev: 0.45, el: [['C', null, 0.20], ['Si', null, 0.55], ['Mn', null, 1.60], ['P', null, 0.025], ['S', null, 0.025], ['Cu', null, 0.55]],
      mek: t => ({ Rp: t <= 16 ? 355 : 345, RmMin: 470, RmMax: 630, A: 22, ad: t <= 16 ? 'Kalınlık ≤ 16 mm' : '16 < t ≤ 40 mm', ref: 'en10025c' }) },
    '42CrMo4': { ad: '42CrMo4 (EN ISO 683-2)', ref: 'en683c', el: [['C', 0.38, 0.45], ['Si', null, 0.40], ['Mn', 0.60, 0.90], ['P', null, 0.035], ['S', null, 0.035], ['Cr', 0.90, 1.20], ['Mo', 0.15, 0.30]] },
    '1.4301': { ad: '1.4301 / X5CrNi18-10 (EN 10088)', ref: 'en10088c', el: [['C', null, 0.07], ['Si', null, 1.00], ['Mn', null, 2.00], ['P', null, 0.045], ['S', null, 0.030], ['N', null, 0.11], ['Cr', 17.5, 19.5], ['Ni', 8.0, 10.5]],
      mek: () => ({ Rp: 230, RmMin: 540, RmMax: 750, A: 45, ad: 'Soğuk haddelenmiş levha/şerit (EN 10088-2). Çubukta (EN 10088-3): Rp ≥ 190, Rm 500–700', ref: 'en10088c' }) },
    '1.4307': { ad: '1.4307 / X2CrNi18-9 (EN 10088)', ref: 'en10088c', el: [['C', null, 0.030], ['Cr', 17.5, 19.5], ['Ni', 8.0, 10.5]], mek: () => ({ Rp: 220, RmMin: 520, RmMax: 670, A: 45, ad: 'Soğuk haddelenmiş levha/şerit (EN 10088-2)', ref: 'en10088c' }) },
    '1.4401': { ad: '1.4401 / X5CrNiMo17-12-2 (EN 10088)', ref: 'en10088c', el: [['C', null, 0.07], ['Cr', 16.5, 18.5], ['Mo', 2.00, 2.50], ['Ni', 10.0, 13.0]], mek: () => ({ Rp: 240, RmMin: 530, RmMax: 680, A: 40, ad: 'Soğuk haddelenmiş levha/şerit (EN 10088-2)', ref: 'en10088c' }) },
    '1.4404': { ad: '1.4404 / X2CrNiMo17-12-2 (EN 10088)', ref: 'en10088c', el: [['C', null, 0.030], ['Cr', 16.5, 18.5], ['Mo', 2.00, 2.50], ['Ni', 10.0, 13.0]], mek: () => ({ Rp: 240, RmMin: 530, RmMax: 680, A: 40, ad: 'Soğuk haddelenmiş levha/şerit (EN 10088-2)', ref: 'en10088c' }) },
    '1.4541': { ad: '1.4541 / X6CrNiTi18-10 (EN 10088)', ref: 'en10088c', el: [['C', null, 0.08], ['Cr', 17.0, 19.0], ['Ni', 9.0, 12.0], ['Ti', null, 0.70]], tiKural: true },
    'Ti Grade 23': { ad: 'Ti-6Al-4V ELI / Grade 23 (ASTM F136)', ref: 'tiGr23', el: [['Al', 5.5, 6.5], ['V', 3.5, 4.5], ['Fe', null, 0.25], ['O', null, 0.13], ['C', null, 0.08], ['N', null, 0.05], ['H', null, 0.012]], mek: () => ({ Rp: 795, RmMin: 860, A: 10, ad: 'Tavlı (ASTM F136)', ref: 'tiGr23' }) }
  };
  function sertSekme() {
    const { esc, S, refs } = U(); const s = S();
    const k = SERT[s.y_sMalz] ? s.y_sMalz : 'S355J2', d = SERT[k];
    const n = (key, ph = '') => `<input type="number" step="any" data-num="${key}" value="${s[key] ?? ''}" placeholder="${ph}">`;
    const tip = s.y_sTip || '3.1';
    return `<div class="card"><h3>📄 Malzeme sertifikası kontrolü (EN 10204)</h3>
        <p>Tedarikçinin gönderdiği sertifikadaki değerleri girin; uygulama standart sınırlarıyla karşılaştırır. Boş bıraktığınız satırlar kontrol edilmez.</p>
        <div class="row4"><label>Malzeme (sipariş edilen)<select data-sel="y_sMalz">${Object.entries(SERT).map(([kk, v]) => `<option value="${esc(kk)}" ${kk === k ? 'selected' : ''}>${esc(v.ad)}</option>`).join('')}</select></label>
          ${d.mek ? `<label>Kalınlık / çap (mm)${n('sc_t', '10')}</label>` : ''}</div>
        <p class="small mt">Belge türü:</p><div class="seg wrap small" data-bind="y_sTip"><button data-v="2.2">2.2 deney raporu</button><button data-v="3.1">3.1 muayene belgesi</button><button data-v="3.2">3.2 (üçüncü taraf onaylı)</button></div>
        <p class="small">${tip === '2.2' ? '⚠ 2.2 belgesindeki sonuçlar sizin partinize ait olmak zorunda değildir (genel üretim sonuçları). İzlenebilirlik isteyen parçada 3.1 isteyin.' : tip === '3.1' ? '✓ 3.1: sonuçlar teslim edilen partiye (döküm/lot) aittir ve üretimden bağımsız yetkili kontrol personelince onaylanır. Makine imalatında en yaygın istenen belgedir.' : '✓ 3.2: 3.1’e ek olarak alıcının temsilcisi veya bağımsız kuruluş (ör. klas kuruluşu) da onaylar. Basınçlı kap, denizcilik gibi düzenlemeli işlerde istenir.'}</p>
      </div>
      <div class="grid2"><div class="card"><h3>Kimyasal bileşim (%, döküm analizi)</h3>
          <table class="sert"><tr><th>Element</th><th>Sertifika</th><th>Sınır</th><th>Durum</th></tr>
          ${d.el.map(([e, mn, mx]) => `<tr><td><b>${e}</b></td><td>${n('sc_' + e)}</td><td>${mn != null ? mn + ' – ' : '≤ '}${mx}</td><td id="sd_${e}"></td></tr>`).join('')}
          ${d.cev ? `<tr><td colspan="2" class="small">CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 ${['Cr', 'Mo', 'V', 'Ni'].map(e => `<br>${e}: ${n('sc_' + e, '0')}`).join('')}</td><td>≤ ${d.cev}</td><td id="sd_CEV"></td></tr>` : ''}
          ${d.tiKural ? '<tr><td colspan="3" class="small">Ti en az 5 × C olmalı</td><td id="sd_TiC"></td></tr>' : ''}
          </table></div>
        <div class="card"><h3>Mekanik değerler</h3>
          ${d.mek ? `<table class="sert"><tr><th>Özellik</th><th>Sertifika</th><th>Sınır</th><th>Durum</th></tr>
            <tr><td><b>Rp0,2 / ReH</b> (MPa)</td><td>${n('sc_Rp')}</td><td id="sl_Rp"></td><td id="sd_Rp"></td></tr>
            <tr><td><b>Rm</b> (MPa)</td><td>${n('sc_Rm')}</td><td id="sl_Rm"></td><td id="sd_Rm"></td></tr>
            <tr><td><b>A</b> (%)</td><td>${n('sc_A')}</td><td id="sl_A"></td><td id="sd_A"></td></tr></table><p class="small" id="sl_ad"></p>`
          : '<p class="small">Bu malzemenin mekanik sınırları ürün şekline, ısıl işlem durumuna ve kalınlığa göre değiştiği için bu uygulamada yalnız bileşim kontrol edilir. Mekanik değerleri sipariş standardındaki tablodan kontrol edin.</p>'}
          <div id="sertOzet" class="mt"></div>
        </div></div>
      <div class="card"><h3>3.1 belgesinde bulunması gerekenler – kontrol listesi</h3>
        <ul class="small kontrol"><li>Üretici adı ve belge numarası</li><li>Malzeme adı, standardı ve kalitesi (ör. S355J2 – EN 10025-2) – siparişle aynı mı?</li><li>Döküm (heat / şarj) numarası – malzemenin üzerindeki damga ile aynı mı?</li>
          <li>Ürün şekli, ölçüsü ve miktarı</li><li>Teslim / ısıl işlem durumu (ör. +N, +QT, T651)</li><li>Kimyasal analiz ve mekanik deney sonuçları (deney yönü, numune yeri)</li><li>Gerekiyorsa darbe deneyi (J2 için −20 °C’de ≥ 27 J)</li><li>Üretimden bağımsız yetkili kişinin onayı (imza / kaşe) ve tarih</li></ul>
        ${refs([['en10204', 'Belge türleri.'], [d.ref, 'Bileşim ve mekanik sınırlar.']])}</div>`;
  }
  function sertGuncelle() {
    const el = document.getElementById('sertOzet'); if (!el) return;
    const { S, f } = U(); const s = S();
    const k = SERT[s.y_sMalz] ? s.y_sMalz : 'S355J2', d = SERT[k];
    const q = id => document.getElementById(id);
    let ok = 0, red = 0;
    const yaz = (id, durum, metin) => { const c = q(id); if (!c) return; c.innerHTML = durum == null ? '' : `<span class="badge ${durum ? 'ok' : 'bad'}">${durum ? '✓' : '✖'} ${metin || ''}</span>`; if (durum === true) ok++; if (durum === false) red++; };
    const v = e => (s['sc_' + e] == null ? null : s['sc_' + e]);
    d.el.forEach(([e, mn, mx]) => { const x = v(e); yaz('sd_' + e, x == null ? null : (mn == null || x >= mn) && x <= mx, x == null ? '' : (mn != null && x < mn ? 'düşük' : x > mx ? 'yüksek' : '')); });
    if (d.cev) {
      const C = v('C'), Mn = v('Mn');
      if (C != null && Mn != null) { const cev = C + Mn / 6 + ((v('Cr') || 0) + (v('Mo') || 0) + (v('V') || 0)) / 5 + ((v('Ni') || 0) + (v('Cu') || 0)) / 15; yaz('sd_CEV', cev <= d.cev, f(cev, 3)); } else yaz('sd_CEV', null);
    }
    if (d.tiKural) { const C = v('C'), Ti = v('Ti'); yaz('sd_TiC', C != null && Ti != null ? Ti >= 5 * C : null, C != null && Ti != null ? '5×C = ' + f(5 * C, 2) : ''); }
    if (d.mek) {
      const t = s.sc_t ?? 10, mk = d.mek(t);
      if (q('sl_Rp')) q('sl_Rp').textContent = '≥ ' + mk.Rp;
      if (q('sl_Rm')) q('sl_Rm').textContent = mk.RmMax ? mk.RmMin + ' – ' + mk.RmMax : '≥ ' + mk.RmMin;
      if (q('sl_A')) q('sl_A').textContent = mk.A ? '≥ ' + mk.A : '—';
      if (q('sl_ad')) q('sl_ad').textContent = 'Sınırlar: ' + mk.ad + '.';
      const Rp = v('Rp'), Rm = v('Rm'), A = v('A');
      yaz('sd_Rp', Rp == null ? null : Rp >= mk.Rp);
      yaz('sd_Rm', Rm == null ? null : Rm >= mk.RmMin && (!mk.RmMax || Rm <= mk.RmMax), Rm == null ? '' : Rm < mk.RmMin ? 'düşük' : mk.RmMax && Rm > mk.RmMax ? 'yüksek' : '');
      yaz('sd_A', A == null || !mk.A ? null : A >= mk.A);
    }
    el.innerHTML = !ok && !red ? '<p class="small">Değer girdikçe sonuç burada görünür.</p>'
      : red ? `<div class="warnbox" style="background:var(--bad-soft);color:var(--bad)"><b>✖ ${red} değer sınır dışında.</b> Malzemeyi kabul etmeden önce tedarikçiye sorun; ürün analizi toleransları (EN 10025-1, EN 10088 vb.) döküm analizine değil parça analizine uygulanır.</div>`
        : `<div class="okbox"><b>✓ Girilen ${ok} değerin hepsi sınırlar içinde.</b> Döküm numarası ve malzeme damgasını da kontrol etmeyi unutmayın.</div>`;
  }

  function guncelle() { bulSonuc(); sertGuncelle(); }
  g.ARACLAR = { bulSekme, karsiSekme, galvSekme, sertSekme, guncelle, galvListe, SERT, IDX };
})(window);
