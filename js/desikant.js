// Conta Analiz – v2.2 Desikant (nem alıcı) hesaplayıcı – internetsiz çalışır.
// Utku Bayram'ın DESIC aracından (utkubayram.com/desic) izinle uyarlanmıştır.
// İki yöntem: (1) Hedef nem ve süre – mühendislik tahmini; (2) Askerî ambalaj – MIL-STD-2073-1 Method 50, Formül I / II.
(function (g) {
  const U = () => window.UI;
  const ara = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
  Object.assign(g.DATA.REF, {
    desicUtku: { kisa: 'DESIC (Utku Bayram)', ad: 'DESIC – Desikant Hesaplayıcı, Utku Bayram (utkubayram.com/desic). Bu sayfadaki hedef nem modeli ve ünite karşılaştırması o araçtan izinle uyarlanmıştır.', url: 'https://utkubayram.com/desic/' },
    mil2073d: { kisa: 'MIL-STD-2073-1E §5.2.3.7', ad: 'MIL-STD-2073-1E (Change 4) §5.2.3.7 Method 50 – desikant miktarı. Formül I (rijit metal dışı kap): U = C·A + X1·D1 + X2·D2 + X3·D3 + X4·D4, C = 0,011 (in²) veya 1,6 (ft²). Formül II (rijit metal kap): U = K·V + ΣX·D, K = 0,0007 (in³) veya 1,2 (ft³). X1 = 8 selülozik (ahşap, kâğıt, karton), X2 = 3,6 bağlı lif, X3 = 2,0 cam elyaf, X4 = 0,5 sentetik köpük ve kauçuk; D = dolgu ağırlığı (lb).', url: 'https://s3vi.ndc.nasa.gov/ssri-kb/static/resources/MIL-STD-2073_1E_CHG-4.pdf#page=39' },
    milD3464: { kisa: 'MIL-D-3464E', ad: 'MIL-D-3464E – Desikant (kurutucu) torbaları: 1 ünite = 25 °C’de %20 RH’de en az 3 g, %40 RH’de en az 6 g su tutan miktar. Tip I genel, Tip II toz istenmeyen yerler, Tip III sıcak suya dayanıklı. Ünite sabit bir ağırlık değildir (en çok 50 g).', url: 'https://www.impakcorporation.com/pdf/MIL-D-3464E-Standard.pdf' },
    din55473: { kisa: 'DIN 55473', ad: 'DIN 55473 – Ambalaj kurutucu torbaları: 1 ünite = 23 °C ve %40 RH’de en az 6 g su. Miktar hesabı ayrı standartta (DIN 55474) yer alır.', url: 'https://www.dincertco.de/media/dincertco/dokumente_1/certification_schemes/2-pfg-c-0326_trockenmittelbeutel_en.pdf' },
    vaisala: { kisa: 'Vaisala – mutlak nem', ad: 'Vaisala nem hesap formülleri: doymuş buhar basıncı pws = 6,112·exp(17,67·T/(T+243,5)) hPa; mutlak nem ρ = 216,7·(RH/100)·pws/(T+273,15) g/m³ (0–50 °C için).', url: 'https://docs.vaisala.com/api/khub/documents/hhUE6MYrGz0llIpyOhSYaA/content' }
  });

  const KAPASITE = { mil20: [3, 'MIL-D-3464 · 25 °C / %20 RH'], mil40: [6, 'MIL-D-3464 · 25 °C / %40 RH'], din40: [6, 'DIN 55473 · 23 °C / %40 RH'], ozel: [null, 'Üretici verisi (g su / ünite)'] };
  const TORBA = [[1 / 6, '1/6'], [1 / 3, '1/3'], [1 / 2, '1/2'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [8, '8'], [16, '16']];
  const X = [['dk_d1', 'Selülozik (ahşap, kâğıt, karton)', 8], ['dk_d2', 'Bağlı lif (kauçukla bağlı lifler)', 3.6], ['dk_d3', 'Cam elyaf', 2.0], ['dk_d4', 'Sentetik köpük ve kauçuk', 0.5]];
  const VAR = { dk_L: 0.8, dk_W: 0.5, dk_H: 0.625, dk_D: 0.4, dk_A: 2, dk_V: 0.2, dk_Vu: 0, dk_T: 25, dk_gun: 180, dk_RH0: 70, dk_RHh: 40, dk_wvtr: 0.01, dk_malz: 0, dk_n: 0, dk_RHd: 70, dk_sf: 1.2, dk_kap: 6, dk_kuru: 33, dk_d1: 0, dk_d2: 0, dk_d3: 0, dk_d4: 0 };

  const pws = T => 6.112 * Math.exp(17.67 * T / (T + 243.5));
  const rho = (T, RH) => 216.7 * (RH / 100) * pws(T) / (T + 273.15);

  function geometri(s) {
    const geo = s.y_dkGeo || 'kutu';
    let A, V;
    if (geo === 'kutu') { const { dk_L: L, dk_W: W, dk_H: H } = s; A = 2 * (L * W + L * H + W * H); V = L * W * H; }
    else if (geo === 'silindir') { const D = s.dk_D, H = s.dk_H; A = Math.PI * D * H + 2 * Math.PI * D * D / 4; V = Math.PI * D * D / 4 * H; }
    else { A = s.dk_A; V = s.dk_V; }
    return { A, V, Vh: Math.max(V - (s.dk_Vu || 0), 0) };
  }

  function html() {
    const { esc, S, refs } = U(); const s = S();
    Object.entries(VAR).forEach(([k, v]) => { if (s[k] === undefined) s[k] = v; });
    const mod = s.y_dkMod || 'hedef', geo = s.y_dkGeo || 'kutu';
    const n = (k, l, birim, ipucu = '') => `<label>${l}<div class="birimli"><input type="number" step="any" data-num="${k}" value="${s[k] ?? ''}"><span>${birim}</span></div>${ipucu ? `<small>${ipucu}</small>` : ''}</label>`;
    const geoAlan = geo === 'kutu' ? n('dk_L', 'İç uzunluk', 'm') + n('dk_W', 'İç genişlik', 'm') + n('dk_H', 'İç yükseklik', 'm')
      : geo === 'silindir' ? n('dk_D', 'İç çap', 'm') + n('dk_H', 'İç yükseklik', 'm')
        : n('dk_A', 'Bariyer alanı', 'm²') + n('dk_V', 'İç hacim', 'm³');
    return `<div class="card"><h3>🧂 Desikant (nem alıcı) hesabı</h3>
        <p>Kapalı kutu veya ambalajın içindeki nemi sınırlamak için gereken desikant miktarını hesaplar. İnternetsiz çalışır.</p>
        <div class="seg wrap" data-bind="y_dkMod"><button data-v="hedef">🧪 Hedef nem ve süre</button><button data-v="mil">🎖 Askerî ambalaj (MIL-STD-2073)</button></div>
        <p class="small mt">${mod === 'hedef' ? 'Başlangıç havasındaki nem, ambalajdan zamanla geçen nem, sızıntı ve malzemelerden çıkan su toplanır; hedef nemde desikantın tutabileceği suya bölünür. Mühendislik tahminidir, MIL veya DIN uygunluk hesabı değildir.' : 'MIL-STD-2073-1 Method 50 (ısıyla kapatılmış, su buharı geçirmez ambalaj + desikant) için standarttaki en az desikant miktarı. Sözleşmede MIL-STD-2073 isteniyorsa bu sonucu kullanın.'}</p>
      </div>
      <div class="dk-grid"><div class="dk-sol">
        <div class="card"><h3><span class="dk-no">01</span> Ambalaj</h3>
          <div class="seg wrap small" data-bind="y_dkGeo"><button data-v="kutu">Dikdörtgen kutu</button><button data-v="silindir">Silindir</button><button data-v="elle">Alan ve hacmi elle gir</button></div>
          <div class="row4 mt">${geoAlan}${n('dk_Vu', 'Ürünün kapladığı hacim', 'm³', 'Havaya açık boşlukları katmayın.')}</div>
          ${mod === 'mil' ? `<p class="small mt">Kap türü:</p><div class="seg wrap small" data-bind="y_dkKap"><button data-v="esnek">Rijit metal dışı (torba, ahşap/karton sandık) – Formül I</button><button data-v="metal">Rijit metal kap – Formül II</button></div>` : ''}
          <div id="dkGeo" class="kv mt"></div>
        </div>
        ${mod === 'hedef' ? `<div class="card"><h3><span class="dk-no">02</span> Nem koşulları</h3>
          <div class="row4">${n('dk_T', 'Sabit sıcaklık', '°C', '0–50 °C')}${n('dk_gun', 'Koruma süresi', 'gün')}${n('dk_RH0', 'Başlangıç bağıl nem', '% RH', 'Kapatırken içerideki hava')}${n('dk_RHh', 'Hedef üst nem sınırı', '% RH')}</div></div>
        <div class="card"><h3><span class="dk-no">03</span> Zamanla gelen nem</h3>
          <div class="row4">${n('dk_wvtr', 'Ambalajın etkin WVTR', 'g/m²/gün', 'Su buharı geçirgenliği (üretici verisi)')}${n('dk_malz', 'Malzemelerden çıkan su', 'g', 'Ürün + dolgu, süre boyunca')}${n('dk_n', 'Günlük hava değişimi', '1/gün', 'Sızdırmaz kapta 0')}${n('dk_RHd', 'Dış ortam bağıl nem', '% RH')}${n('dk_sf', 'Emniyet katsayısı', '×', 'Tasarım tercihi')}</div></div>
        <div class="card"><h3><span class="dk-no">04</span> Desikant ve torba</h3>
          <label>Kapasite dayanağı<select data-sel="y_dkKapasite">${Object.entries(KAPASITE).map(([k, v]) => `<option value="${k}" ${(s.y_dkKapasite || 'mil40') === k ? 'selected' : ''}>${esc(v[1])}</option>`).join('')}</select></label>
          ${(s.y_dkKapasite || 'mil40') === 'ozel' ? `<div class="row4 mt">${n('dk_kap', 'Hedef nemde kapasite', 'g su/ünite')}</div>` : ''}
          ${torbaAlan(s, n)}</div>`
        : `<div class="card"><h3><span class="dk-no">02</span> Ambalaj içindeki dolgu (dunnage)</h3>
          <p class="small">Ambalaj içindeki takoz, köpük, karton gibi malzemelerin ağırlığı (iç kap varsa o da dahil).</p>
          <div class="row4">${X.map(([k, a, x]) => n(k, `${a} <span class="small">(X = ${x})</span>`, 'kg')).join('')}</div></div>
        <div class="card"><h3><span class="dk-no">03</span> Desikant torbası</h3>${torbaAlan(s, n)}</div>`}
      </div>
      <div><div class="card dk-sonuc" id="dkSonuc"></div></div></div>
      <div class="card"><h3>Standartlar ve ünite karşılaştırması</h3><div id="dkKarsi"></div>
        <ul class="liste mt">
          <li>Desikantı kutuyu kapatmadan hemen önce ambalajından çıkarıp koyun; açık havada beklerse nem çeker.</li>
          <li>Membranlı vent varsa nem alışverişi sürer, desikant daha çabuk dolar: “günlük hava değişimi”ni artırın.</li>
          <li>Nem gösterge kartı ile desikantın doyup doymadığını kontrol edin. Sonuç hedef nem garantisi değildir: sıcaklık değişimi, yoğuşma ve emme hızı bu modelde yoktur.</li>
        </ul>
        ${refs([['desicUtku', 'Hesap modeli (izinle uyarlandı).'], ['mil2073d', 'Askerî ambalaj formülleri.'], ['milD3464', 'Ünite tanımı.'], ['din55473', 'DIN ünite tanımı.'], ['vaisala', 'Mutlak nem bağıntısı.']])}</div>`;
  }
  function torbaAlan(s, n) {
    return `<div class="row4 mt">${n('dk_kuru', 'Kuru desikant / ünite', 'g/ünite', 'Örnek 33 g; ürünün beyanını girin.')}
      <label>Torba büyüklüğü<select data-sel="y_dkTorba">${TORBA.map(([v, a]) => `<option value="${a}" ${(s.y_dkTorba || '4') === a ? 'selected' : ''}>${a} ünite</option>`).join('')}</select></label></div>`;
  }

  function guncelle() {
    const el = document.getElementById('dkSonuc'); if (!el) return;
    const { f, S, esc } = U(); const s = S();
    const mod = s.y_dkMod || 'hedef';
    const { A, V, Vh } = geometri(s);
    const geo = document.getElementById('dkGeo');
    if (geo) geo.innerHTML = `<div><b>${f(A, 3)} m²</b><span>bariyer alanı</span></div><div><b>${f(V, 3)} m³</b><span>iç hacim</span></div><div><b>${f(Vh, 3)} m³</b><span>serbest hava</span></div>`;
    const torba = (TORBA.find(t => t[1] === (s.y_dkTorba || '4')) || TORBA[6]);
    const torbaHtml = Uu => { const adet = Math.max(1, Math.ceil(Uu / torba[0] - 1e-9)); return `<div class="dk-torba"><b>${adet} torba</b> × ${torba[1]} ünite → ${f(adet * torba[0], 2)} ünite</div>
      <div class="kv"><div><b>${f(adet * torba[0] * (s.dk_kuru || 0), 0)} g</b><span>konulan kuru desikant</span></div></div>`; };
    if (!(A > 0 && V > 0)) { el.innerHTML = '<p class="small">Ölçüleri girin.</p>'; return; }

    if (mod === 'hedef') {
      const T = s.dk_T;
      const r0 = rho(T, s.dk_RH0), rh = rho(T, s.dk_RHh), rd = rho(T, s.dk_RHd);
      const wHava = Vh * Math.max(r0 - rh, 0);
      const wBar = (s.dk_wvtr || 0) * A * (s.dk_gun || 0);
      const wSiz = (s.dk_n || 0) * (s.dk_gun || 0) * Vh * Math.max(rd - rh, 0);
      const wMal = s.dk_malz || 0;
      const top = (wHava + wBar + wSiz + wMal) * (s.dk_sf || 1);
      const kk = s.y_dkKapasite || 'mil40', kap = kk === 'ozel' ? s.dk_kap : KAPASITE[kk][0];
      const Uu = kap > 0 ? top / kap : 0;
      const uyar = [];
      if (T < 0 || T > 50) uyar.push('Nem bağıntısı 0–50 °C için geçerlidir.');
      if (s.dk_RHh >= s.dk_RH0) uyar.push('Başlangıç nemi hedeften düşük: başlangıç havasının katkısı sıfır alındı.');
      if (kk !== 'ozel' && Math.abs(s.dk_RHh - (kk === 'mil20' ? 20 : 40)) > 5) uyar.push(`Seçilen ünite kapasitesi %${kk === 'mil20' ? 20 : 40} RH içindir; hedefiniz %${s.dk_RHh}. Hedef neme uygun kapasiteyi “Üretici verisi” ile girin.`);
      el.innerHTML = `<div class="dk-kicker">TAHMİNİ TASARIM İHTİYACI</div>
        <div class="dk-buyuk">${f(Uu, 2)} <span>ünite</span></div><p class="small">${esc(KAPASITE[kk][1])}${kk === 'ozel' ? ': ' + f(kap, 1) + ' g' : ''}</p>
        ${torbaHtml(Uu)}
        <div class="kv"><div><b>${f(top, 2)} g</b><span>emniyet dahil su yükü</span></div></div>
        <table class="mt"><tr><td>Başlangıç havası</td><td><b>${f(wHava, 3)} g</b></td></tr><tr><td>Ambalajdan geçen nem</td><td><b>${f(wBar, 3)} g</b></td></tr><tr><td>Hava değişimi (sızıntı)</td><td><b>${f(wSiz, 3)} g</b></td></tr><tr><td>Malzemelerden çıkan su</td><td><b>${f(wMal, 3)} g</b></td></tr><tr><td>Emniyet katsayısı</td><td><b>× ${f(s.dk_sf || 1, 2)}</b></td></tr></table>
        <pre class="notbox kisa small">U = (W_hava + WVTR × A × gün + W_sızıntı + W_malzeme) × emniyet / kapasite</pre>
        ${uyar.map(u => `<div class="warnbox">⚠ ${esc(u)}</div>`).join('')}`;
      const k = document.getElementById('dkKarsi');
      if (k) k.innerHTML = `<p class="small">Aynı su yükünün (${f(top, 2)} g) farklı ünite tanımlarındaki karşılığı. Diğer satırlar seçili hedef için doz önerisi değildir.</p>
        <table><tr><th>Referans</th><th>Koşul</th><th>Su / ünite</th><th>Karşılık</th></tr>
        <tr><td>MIL-D-3464E</td><td>25 °C · %20 RH</td><td>≥ 3 g</td><td><b>${f(top / 3, 2)} ünite</b></td></tr>
        <tr><td>MIL-D-3464E</td><td>25 °C · %40 RH</td><td>≥ 6 g</td><td><b>${f(top / 6, 2)} ünite</b></td></tr>
        <tr><td>DIN 55473</td><td>23 °C · %40 RH</td><td>≥ 6 g</td><td><b>${f(top / 6, 2)} ünite</b></td></tr></table>`;
    } else {
      const metal = (s.y_dkKap || 'esnek') === 'metal';
      const ft2 = A * 10.7639, ft3 = V * 35.3147;
      const taban = metal ? 1.2 * ft3 : 1.6 * ft2;
      const dun = X.map(([k, a, x]) => [a, x, (s[k] || 0) * 2.20462]);
      const dSum = dun.reduce((t, [, x, lb]) => t + x * lb, 0);
      const Uu = taban + dSum;
      el.innerHTML = `<div class="dk-kicker">MIL-STD-2073-1 · METHOD 50 · FORMÜL ${metal ? 'II' : 'I'}</div>
        <div class="dk-buyuk">${f(Uu, 2)} <span>ünite</span></div><p class="small">En az desikant miktarı (MIL-D-3464 ünitesi)</p>
        ${torbaHtml(Uu)}
        <table class="mt">${metal ? `<tr><td>K × V = 1,2 × ${f(ft3, 2)} ft³</td><td><b>${f(taban, 2)}</b></td></tr>` : `<tr><td>C × A = 1,6 × ${f(ft2, 2)} ft²</td><td><b>${f(taban, 2)}</b></td></tr>`}
        ${dun.filter(([, , lb]) => lb > 0).map(([a, x, lb]) => `<tr><td>${esc(a)}: ${x} × ${f(lb, 2)} lb</td><td><b>${f(x * lb, 2)}</b></td></tr>`).join('')}</table>
        <pre class="notbox kisa small">${metal ? 'U = K·V + X1·D1 + X2·D2 + X3·D3 + X4·D4   (K = 1,2 / ft³)' : 'U = C·A + X1·D1 + X2·D2 + X3·D3 + X4·D4   (C = 1,6 / ft²)'}</pre>
        <p class="small">SI girdiler ft², ft³ ve lb’ye çevrilip standardın katsayıları uygulanır. Torba sayısı yukarı yuvarlanır.</p>`;
      const k = document.getElementById('dkKarsi');
      if (k) k.innerHTML = `<p class="small">Askerî formül, hedef nem modeline göre çok daha fazla desikant verir: ambalaj alanına bağlı sabit bir pay kullanır ve WVTR, süre veya hedef nem içermez. Sözleşmede MIL-STD-2073 isteniyorsa bu sonuç esastır; ticari işte “Hedef nem ve süre” yöntemiyle karşılaştırın.</p>
        <table><tr><th>Dolgu türü</th><th>X katsayısı</th></tr>${X.map(([, a, x]) => `<tr><td>${esc(a)}</td><td>${x}</td></tr>`).join('')}</table>`;
    }
  }

  g.DESIK = { html, guncelle, rho };
})(window);
