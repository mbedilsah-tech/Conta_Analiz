// Mühendislik Tasarım Yardımcısı – v2.5 Ortak arayüz kabuğu (UX):
// • Her modülde Conta modülündeki gibi solda gruplanmış menü (Seç / Hesapla / Kontrol / Belgele / Öğren)
// • Menünün üstünde modüller arası hızlı geçiş ve "Ara (Ctrl+K)" ile her bölüme tek adımda ulaşma
// • İçerik üstünde konum çubuğu (Modül › Bölüm) ve bölümün kısa açıklaması
// • Telefonda menü, "☰ Bölümler" düğmesiyle açılan bir panel olur
// • Ana ekranda her modülün en çok kullanılan bölümlerine doğrudan bağlantı
(function (g) {
  const U = () => window.UI;
  const esc = q => String(q).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  const MODULLER = [
    { id: 'conta', ikon: '◯', ad: 'Conta' },
    { id: 'malzeme', ikon: '🧱', ad: 'Malzeme' },
    { id: 'civata', ikon: '🔩', ad: 'Cıvata' },
    { id: 'tolerans', ikon: '⌖', ad: 'Tolerans' },
    { id: 'sizdirmazlik', ikon: '💧', ad: 'Sızdırmazlık' }
  ];
  // [id, ikon, ad, kısa açıklama]
  const NAV = {
    malzeme: { key: 'mSekme', ad: 'Malzeme seçimi ve kaplama', gruplar: [
      ['Seç', [['bul', '🧭', 'Malzeme bul', 'İhtiyaca göre malzeme önerisi'], ['malz', '🧱', 'Malzeme seçimi', 'Aile → malzeme → ürün → kaplama → kodlar'], ['karsi', '📊', 'Karşılaştır', 'Hafiflik / dayanım grafiği (Ashby)']]],
      ['Kontrol et', [['galv', '⚡', 'Galvanik uyum', 'İki metal temas ederse korozyon olur mu?'], ['sert', '📄', 'Sertifika kontrol', 'EN 10204 3.1 değerleri standarda uygun mu?']]],
      ['Resme yaz', [['kaplama', '🎨', 'Kaplama ve boya', 'Yüzey işlemi seçimi ve MIL/ISO kodları'], ['not', '📝', 'Teknik resim notu', 'Malzeme + kaplama notu'], ['taslak', '📋', 'Not taslaklarım', 'Kendi şablonun, her malzemeye']]],
      ['Bilgi', [['kod', '🔎', 'Kod çözücü', 'ASTM / UNS kodundan malzemeye'], ['egitim', '📘', 'Eğitim', 'Temel bilgiler']]]
    ] },
    tolerans: { key: 'tSekme', ad: 'Geometrik toleranslandırma', gruplar: [
      ['Hesapla', [['delikmil', '⌀', 'Delik / mil toleransı', 'ISO 286 – H7, g6 …'], ['gecme', '⇆', 'Geçme hesabı', 'Boşluklu, geçiş, sıkı geçme']]],
      ['Çiz', [['resim', '📐', 'Örnek teknik resim', 'GD&T – prizma, silindir, mil']]],
      ['Tablolar', [['genel', '±', 'Genel toleranslar', 'ISO 2768 – ince / orta / kaba'], ['islem', '⚙', 'İşleme yöntemi ve IT', 'Hangi işlem hangi hassasiyeti verir'], ['sembol', '⌖', 'GD&T sembolleri', 'Sembollerin anlamı']]],
      ['Öğren', [['egitim', '📘', 'Eğitim', 'Temel bilgiler']]]
    ] },
    sizdirmazlik: { key: 'szSekme', ad: 'Sızdırmazlık', gruplar: [
      ['Seç', [['genel', '📏', 'Genel kurallar', 'Kapak, yüzey, sıkma kuralları'], ['urun', '🧴', 'Silikon, sıvı conta', 'Ürün ve kaplama seçimi'], ['ip', '🛡', 'IP koruma sınıfı', 'IEC 60529']]],
      ['Hesapla', [['desikant', '🧂', 'Desikant hesabı', 'Nem alıcı miktarı (DESIC)']]],
      ['Tedarik', [['tedarik', '🏪', 'Tedarikçiler', 'Ankara ve çevresi']]],
      ['Öğren', [['egitim', '📘', 'Eğitim', 'Temel bilgiler']]]
    ] },
    civata: { key: 'civSekme', ad: 'Cıvatalar ve tork', gruplar: [
      ['Hesapla', [['hesap', '🔩', 'Tork hesabı', 'Sıkma torku, ön yük, kaplama']]],
      ['Öğren', [['egitim', '📘', 'Eğitim', 'Temel bilgiler']]]
    ] }
  };
  // Conta modülünün kendi sayfaları (arama için)
  const CONTA = [['proje', 'Proje girdileri'], ['kanal', 'Kanal ve sıkıştırma'], ['malzeme', 'Malzeme ve Shore A'], ['kurallar', 'Kanal çizim kuralları'], ['yapistirma', 'Conta yapıştırma'], ['not', 'Teknik resim notu (conta)'], ['tedarik', 'Tedarikçiler (conta)'], ['ref', 'Referanslar'], ['egitim', 'Eğitim (conta)']];
  // Ana ekrandaki kısa yollar
  const KISA = { conta: [['c:kolay', 'Kolay mod'], ['c:kanal', 'Kanal hesabı'], ['c:not', 'Resim notu']], malzeme: [['bul', 'Malzeme bul'], ['malz', 'Malzeme seçimi'], ['galv', 'Galvanik uyum']], civata: [['hesap', 'Tork hesabı']], tolerans: [['delikmil', 'H7 / g6'], ['resim', 'Örnek resim'], ['genel', 'ISO 2768']], sizdirmazlik: [['ip', 'IP sınıfı'], ['desikant', 'Desikant'], ['urun', 'Silikonlar']] };

  function bolumBul(md, id) { const n = NAV[md]; if (!n) return null; for (const [, L] of n.gruplar) { const b = L.find(x => x[0] === id); if (b) return b; } return null; }

  // ---------- Hedefe git ----------
  function git(md, bolum) {
    const S = U().S();
    S.modul = md;
    if (md === 'conta') {
      if (bolum === 'kolay') S.arayuz = 'kolay';
      else if (bolum) { S.arayuz = 'uzman'; U().changed(true); const b = document.querySelector(`#nav button[data-page="${bolum}"]`); if (b) b.click(); kapat(); window.scrollTo({ top: 0 }); return; }
    } else if (bolum && NAV[md]) S[NAV[md].key] = bolum;
    U().changed(true); kapat(); window.scrollTo({ top: 0 });
  }

  // ---------- Modül kabuğu ----------
  function modSec(aktif) {
    return `<div class="mod-sec"><button class="mod-ana" data-modul-git="ana" title="Ana menü">⌂</button>${MODULLER.map(m => `<button class="${m.id === aktif ? 'on' : ''}" data-modul-git="${m.id}" title="${esc(m.ad)}"><i>${m.ikon}</i><span>${esc(m.ad)}</span></button>`).join('')}</div>
      <button class="ara-ac" data-ara-ac>🔍 Ara… <kbd>Ctrl K</kbd></button>`;
  }
  function sar(md) {
    const alan = document.getElementById('modulAlan');
    const n = NAV[md];
    document.body.classList.toggle('kabuklu', !!n);
    if (!n || !alan) return;
    const S = U().S();
    const aktif = S[n.key] || n.gruplar[0][1][0][0];
    let kab = alan.querySelector(':scope > .mlayout');
    if (!kab) {
      const kok = alan.firstElementChild; if (!kok) return;
      alan.innerHTML = `<div class="mlayout"><nav class="msidebar" aria-label="${esc(n.ad)} bölümleri">${modSec(md)}
          <div class="mnav" data-bind="${n.key}">${n.gruplar.map(([ga, L]) => `<div class="mgrup">${esc(ga)}</div>` + L.map(([id, ik, ad]) => `<button data-v="${id}"><span>${ik}</span>${esc(ad)}</button>`).join('')).join('')}</div>
          <div class="navnote">Değerler standart ve kataloglardan derlenmiş başlangıç değerleridir; her bölümün altında kaynakları var.</div></nav>
        <div class="mmain"><div class="konum"><button class="mobil-menu" data-menu-ac>☰ Bölümler</button><span class="konum-yol"></span></div></div></div>`;
      alan.querySelector('.mmain').appendChild(kok);
      // Modülün kendi sekme çubuğu ve geri düğmesi artık soldaki menüde
      const eskiSekme = kok.querySelector(`:scope > [data-bind="${n.key}"]`); if (eskiSekme) eskiSekme.classList.add('kabuk-gizli');
      const p = eskiSekme && eskiSekme.previousElementSibling; if (p && p.tagName === 'P' && /Ne yapmak/.test(p.textContent)) p.classList.add('kabuk-gizli');
      kok.querySelectorAll(':scope > .modbaslik [data-modul-git="ana"]').forEach(b => b.classList.add('kabuk-gizli'));
      U().syncControls();
    }
    const b = bolumBul(md, aktif) || n.gruplar[0][1][0];
    const yol = alan.querySelector('.konum-yol');
    if (yol) yol.innerHTML = `<b>${esc(n.ad)}</b> › ${b[1]} ${esc(b[2])} <span class="konum-alt">– ${esc(b[3])}</span>`;
    const mb = alan.querySelector('.mobil-menu'); if (mb) mb.innerHTML = `☰ ${b[1]} ${esc(b[2])} ▾`;
  }
  function kapat() { document.querySelectorAll('.msidebar.acik').forEach(x => x.classList.remove('acik')); document.body.classList.remove('menu-acik'); }

  // Conta modülünün sol menüsüne de modül geçişi
  function contaNav() {
    const nav = document.getElementById('nav');
    if (nav && !nav.querySelector('.mod-sec')) nav.insertAdjacentHTML('afterbegin', modSec('conta') + '<div class="mgrup">Conta adımları</div>');
  }

  // Ana ekran: arama + modül kartları + kısa yollar
  const ACIKLAMA = { conta: 'O-ring ve conta kanalı, sıkıştırma, malzeme, resim notu', malzeme: 'Malzeme bul, kodlar, kaplama, galvanik uyum, sertifika', civata: 'Sıkma torku ve ön yük, kaplama ve sürtünme', tolerans: 'ISO 286 geçmeler, ISO 2768, örnek GD&T resmi', sizdirmazlik: 'Silikon/sıvı conta, IP sınıfı, desikant hesabı' };
  function anaZengin() {
    const alan = document.getElementById('modulAlan'); if (!alan) return;
    const ik = {}; alan.querySelectorAll('.ana-kart button[data-modul-git]').forEach(b => { const v = b.querySelector('svg'); if (v) ik[b.dataset.modulGit] = v.outerHTML; });
    alan.innerHTML = `<div class="ana2">
      <h2>Ne yapmak istiyorsunuz?</h2>
      <div class="ana-ara-kap"><input id="anaAraGir" class="ana-ara" placeholder="🔍  Ne arıyorsunuz? Bölüm (galvanik, H7, desikant, kanal) veya malzeme / kod (6061, 42CrMo4, A240 316L)" autocomplete="off"><div id="anaAraList" class="ara-list ana-ara-list"></div></div>
      <div class="ana2-kartlar">${MODULLER.map(m => `<div class="ana2-kart">
        <button class="ana2-bas" data-modul-git="${m.id}"><span class="ana2-ik">${ik[m.id] || m.ikon}</span><span><b>${esc(m.ad === 'Malzeme' ? 'Malzeme ve kaplama' : m.ad === 'Cıvata' ? 'Cıvata ve tork' : m.ad === 'Tolerans' ? 'Geometrik tolerans' : m.ad)}</b><em>${esc(ACIKLAMA[m.id])}</em></span></button>
        <div class="kisa">${(KISA[m.id] || []).map(([h, a]) => `<button data-git="${m.id}:${h.replace(/^c:/, '')}">${esc(a)} ›</button>`).join('')}</div></div>`).join('')}</div>
      <p class="small ana2-not">Her modülde sol menüden bölümler arasında geçebilir, üstteki simgelerle diğer modüle atlayabilirsiniz. Tüm hesaplar internetsiz çalışır.</p></div>`;
  }

  document.addEventListener('input', e => {
    if (e.target.id !== 'anaAraGir') return;
    const L = ara(e.target.value, false), el = document.getElementById('anaAraList');
    el.innerHTML = e.target.value.trim() ? (L.length ? L.slice(0, 10).map((x, i) => satirHtml(x, i === 0)).join('') : BOS) : '';
    el.classList.toggle('dolu', !!e.target.value.trim());
  });
  document.addEventListener('keydown', e => {
    if (e.target.id !== 'anaAraGir' || e.key !== 'Enter') return;
    const b = document.querySelector('#anaAraList button'); if (b) b.click();
  });

  // ---------- Tema (açık / koyu / sistem) ----------
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function temaUygula() {
    const t = (U() && U().S().tema) || 'sistem';
    const koyu = t === 'koyu' || (t === 'sistem' && mq && mq.matches);
    document.documentElement.dataset.tema = koyu ? 'koyu' : 'acik';
    const b = document.getElementById('temaDug'); if (b) { b.textContent = koyu ? '☀️' : '🌙'; b.title = koyu ? 'Açık temaya geç' : 'Koyu temaya geç'; }
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', temaUygula);
  document.addEventListener('click', e => { if (e.target.closest('[data-bind="tema"]')) setTimeout(temaUygula, 0); });
  document.addEventListener('click', e => {
    if (!e.target.closest('#temaDug')) return;
    const S = U().S(); S.tema = document.documentElement.dataset.tema === 'koyu' ? 'acik' : 'koyu'; U().changed(false); temaUygula();
  });

  // ---------- Adım göstergesi (Malzeme seçimi) ----------
  const ADIM = [['①', 'Malzeme'], ['②', 'Üretim şekli'], ['③', 'Özellikler'], ['④', 'Kaplama'], ['⑤', 'Kodlar'], ['⑥', 'Üretim bilgisi']];
  let gozcu = null;
  function adimlar(md) {
    const alan = document.getElementById('modulAlan');
    const eski = alan && alan.querySelector('.adim-cubuk'); 
    const S = U().S();
    if (md !== 'malzeme' || S.mSekme !== 'malz') { if (eski) eski.remove(); return; }
    const kartlar = ADIM.map(([n]) => [...alan.querySelectorAll('.mmain .card > h3')].find(h => h.textContent.trim().startsWith(n))).map(h => h && h.parentElement);
    const V = g.MVERI, al = S.mAile === 'al';
    const m = al ? V.ALUMINYUM.find(x => x.kod === S.alSec) : V.CELIK.find(x => x.kod === S.celikSec);
    const FORM = { buk: 'Büküm (sac)', dolu: 'Doludan işleme', profil: 'Profil', dokum: 'Döküm' };
    const kap = S.mKap === 'aile' ? 'Önerilen' : S.mKap ? ((V.KAPLAMA.find(k => k.id === S.mKap) || {}).ad || S.mKap) : 'Kaplamasız';
    const deger = [m ? (al ? 'AA ' + m.kod : m.kod) : 'seçilmedi', FORM[S.mForm] || '—', m ? `Rp ${m.Rp} MPa` : '—', kap, m ? (al ? 'EN AW-' + m.kod : (m.wnr || m.kod)) : '—', 'sıcaklık, işleme, stok'];
    const tamam = [!!m, !!S.mForm, !!m, true, !!m, !!m];
    const html = `<div class="adim-cubuk" role="navigation" aria-label="Malzeme seçimi adımları">${ADIM.map(([n, a], i) => kartlar[i] ? `<button data-adim="${i}" class="${tamam[i] ? 'tamam' : ''}"><i>${tamam[i] ? '✓' : n}</i><span><b>${a}</b><em>${esc(deger[i])}</em></span></button>` : '').join('<span class="adim-ok">›</span>')}</div>`;
    const yer = alan.querySelector('.mmain .konum');
    if (eski) eski.outerHTML = html; else if (yer) yer.insertAdjacentHTML('afterend', html);
    kartlar.forEach((k, i) => { if (k) { k.dataset.adimKart = i; k.style.scrollMarginTop = '140px'; } });
    if (gozcu) gozcu.disconnect();
    if ('IntersectionObserver' in window) {
      gozcu = new IntersectionObserver(G => {
        G.forEach(x => { if (x.isIntersecting) { const i = x.target.dataset.adimKart; document.querySelectorAll('.adim-cubuk button').forEach(b => b.classList.toggle('simdi', b.dataset.adim === i)); } });
      }, { rootMargin: '-150px 0px -55% 0px' });
      kartlar.forEach(k => k && gozcu.observe(k));
    }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-adim]'); if (!b) return;
    const k = document.querySelector(`[data-adim-kart="${b.dataset.adim}"]`); if (k) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ---------- Hızlı arama (Ctrl+K) ----------
  function tumBolumler() {
    const L = [];
    CONTA.forEach(([id, ad]) => L.push({ md: 'conta', id, ad, yol: 'Conta', ik: '◯' }));
    L.push({ md: 'conta', id: 'kolay', ad: 'Kolay mod (O-ring / kanal)', yol: 'Conta', ik: '◯' });
    Object.entries(NAV).forEach(([md, n]) => n.gruplar.forEach(([, B]) => B.forEach(([id, ik, ad, alt]) => L.push({ md, id, ad, alt, yol: n.ad, ik }))));
    return L;
  }
  const norm = q => q.toLocaleLowerCase('tr-TR').replace(/[ıi̇]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c');
  let secili = 0;
  function araAc() {
    let el = document.getElementById('hizliAra');
    if (!el) {
      document.body.insertAdjacentHTML('beforeend', `<div id="hizliAra" class="ara-kap" role="dialog" aria-label="Bölüm ara"><div class="ara-kutu">
        <input id="hizliAraGir" placeholder="Bölüm veya malzeme ara: galvanik, H7, desikant, 6061, A240 316L…" autocomplete="off">
        <div id="hizliAraList" class="ara-list"></div><div class="ara-ipucu">↑ ↓ seç · Enter git · Esc kapat</div></div></div>`);
      el = document.getElementById('hizliAra');
      el.addEventListener('click', e => { if (e.target === el) araKapat(); const b = e.target.closest('[data-git],[data-malz-sec]'); if (b) araKapat(); });
      document.getElementById('hizliAraGir').addEventListener('input', () => { secili = 0; liste(); });
    }
    el.classList.add('acik');
    const gir = document.getElementById('hizliAraGir'); gir.value = ''; secili = 0; liste(); setTimeout(() => gir.focus(), 10);
  }
  function araKapat() { const el = document.getElementById('hizliAra'); if (el) el.classList.remove('acik'); }
  function ara(qHam, bosTum) {
    const q = norm((qHam || '').trim());
    const L = tumBolumler();
    const B = !q ? (bosTum ? L : []) : L.filter(x => norm(`${x.ad} ${x.alt || ''} ${x.yol}`).includes(q));
    let M = [];
    if (q.length >= 2 && g.MFORM) { try { M = g.MFORM.ara(qHam.trim()).slice(0, 6); } catch (e) { M = []; } }
    return [...B.map(x => ({ tur: 'b', ...x })), ...M.map(r => ({ tur: 'm', r }))];
  }
  function satirHtml(x, on) {
    if (x.tur === 'm') { const m = x.r.m, al = x.r.al; return `<button class="${on ? 'on' : ''}" data-malz-sec="${al ? 'al' : 'celik'}|${esc(m.kod)}"><span class="ai">🧱</span><span><b>${esc(al ? m.en + ' (AA ' + m.kod + ')' : m.kod + (m.wnr && m.wnr !== m.kod ? ' · ' + m.wnr : ''))}</b><em>Malzeme · ${esc(al ? m.temper : m.grup)} · eşleşme: ${esc(x.r.neden)}</em></span></button>`; }
    return `<button class="${on ? 'on' : ''}" data-git="${x.md}:${x.id}"><span class="ai">${x.ik}</span><span><b>${esc(x.ad)}</b><em>${esc(x.yol)}${x.alt ? ' · ' + esc(x.alt) : ''}</em></span></button>`;
  }
  const BOS = '<p class="small" style="padding:10px">Bulunamadı. Bölüm adı (galvanik, H7, desikant…) veya malzeme / kod (6061, 42CrMo4, A240 316L, S31603) yazın.</p>';
  function bulunan() { return ara(document.getElementById('hizliAraGir').value, true); }
  function liste() {
    const L = bulunan();
    if (secili >= L.length) secili = Math.max(0, L.length - 1);
    document.getElementById('hizliAraList').innerHTML = L.length ? L.map((x, i) => satirHtml(x, i === secili)).join('') : BOS;
    const on = document.querySelector('#hizliAraList .on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); araAc(); return; }
    const el = document.getElementById('hizliAra');
    if (!el || !el.classList.contains('acik')) return;
    if (e.key === 'Escape') araKapat();
    else if (e.key === 'ArrowDown') { e.preventDefault(); secili++; liste(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); secili = Math.max(0, secili - 1); liste(); }
    else if (e.key === 'Enter') { e.preventDefault(); const b = document.querySelector('#hizliAraList .on'); if (b) { araKapat(); b.click(); } }
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-ara-ac]')) { araAc(); return; }
    if (e.target.closest('[data-menu-ac]')) { const n = document.querySelector('.msidebar'); if (n) { n.classList.toggle('acik'); document.body.classList.toggle('menu-acik', n.classList.contains('acik')); } return; }
    if (document.body.classList.contains('menu-acik') && !e.target.closest('.msidebar')) { kapat(); return; }
    const gb = e.target.closest('[data-git]');
    if (gb) { const [md, id] = gb.dataset.git.split(':'); git(md, id); return; }
    if (e.target.closest('.msidebar .mnav > button')) setTimeout(kapat, 0);
  });

  // MODUL.render'a bağlan
  const eski = g.MODUL.render;
  g.MODUL.render = function (md, yap) {
    eski(md, yap);
    if (md === 'ana') { document.body.classList.remove('kabuklu'); anaZengin(); }
    else { sar(md); adimlar(md); }
    temaUygula();
  };
  contaNav();
  if (!document.getElementById('temaDug')) { const ay = document.getElementById('ayarAc'); if (ay) ay.insertAdjacentHTML('beforebegin', '<button class="gear" id="temaDug" title="Tema">🌙</button>'); }
  temaUygula();
  g.KABUK = { git, sar, araAc, NAV, temaUygula };
})(window);
