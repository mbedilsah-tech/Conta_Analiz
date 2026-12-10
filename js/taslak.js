// Conta Analiz – v2.3 Not taslaklarım: kullanıcının kendi teknik resim notu şablonu.
// Şablon bir kez yazılır; {MALZEME_TAM}, {URUN_STD} gibi alanlar seçilen malzemeye göre otomatik dolar.
// {?Kalınlık} gibi soru işaretli alanlar kullanıcıya sorulur. Taslaklar tarayıcıda saklanır (internetsiz),
// dosyaya yedeklenip başka bilgisayara taşınabilir. Kaynak kod değişmeden taslak eklenir / düzenlenir.
(function (g) {
  const V = g.MVERI, MF = g.MFORM;
  const U = () => window.UI;
  const ANAHTAR = 'contaAnaliz.taslak.v1';

  const ORNEK = [
    { id: 't1', ad: 'Örnek – malzeme + kaplama + sertifika', metin: '1. MALZEME: {MALZEME_TAM} ({KIMYASAL_STD}), {URUN_STD}.\n2. {KAPLAMA_NOTU}\n3. BELİRTİLMEYEN TOLERANSLAR ISO 2768-mK.\n4. MALZEME SERTİFİKASI {SERTIFIKA}.\n5. PARÇA KALINLIĞI {?Kalınlık (mm)} mm.' }
  ];
  function oku() {
    try { const d = JSON.parse(localStorage.getItem(ANAHTAR)); if (d && Array.isArray(d.liste)) return d; } catch (e) { }
    return { liste: ORNEK.map(x => ({ ...x })), sec: 't1', deger: {} };
  }
  function yaz(d) { try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) { U().toast('Tarayıcı kaydetmeye izin vermedi'); } }
  let D = oku();

  // ---------- Seçili malzeme (taslak sekmesinin kendi seçimi) ----------
  function tum() {
    return [...V.ALUMINYUM.map(m => ({ id: 'a:' + m.kod, m, al: true, ad: 'AA ' + m.kod, a: 'al' })), ...V.CELIK.map(m => ({ id: 'c:' + m.kod, m, al: false, ad: m.kod, a: g.aileOf(m) }))];
  }
  function secim() {
    const s = U().S();
    const L = tum();
    let x = L.find(t => t.id === s.y_tsMalz);
    if (!x) { const al = s.mAile === 'al'; x = L.find(t => t.al === al && t.m.kod === (al ? s.alSec : s.celikSec)) || L[0]; }
    const fl = MF.formlar ? MF.formlar(x.m, x.al) : null;
    let form = s.y_tsForm || s.mForm || 'dolu';
    if (fl && fl.length && !fl.includes(form)) form = fl[0];
    return { ...x, form };
  }
  function kapListe(x) {
    if (!x.al && V.AILE_KAP && V.AILE_KAP[x.a]) return V.AILE_KAP[x.a].not ? [{ id: 'aile', ad: 'Önerilen yüzey işlemi', aile: true }] : [];
    const taban = x.al ? 'al' : x.a === 'paslanmaz' ? 'paslanmaz' : x.a === 'celik' ? 'celik' : null;
    return taban ? V.KAPLAMA.filter(k => k.taban.includes(taban)) : [];
  }

  // ---------- Alanlar ----------
  const FORM_AD = { buk: 'SAC / LEVHA', dolu: 'PLAKA / ÇUBUK', profil: 'PROFİL', dokum: 'DÖKÜM' };
  const ALANLAR = [
    ['MALZEME_TAM', 'Malzeme (tam ad)', 'EN AW-6061-T6 / 42CrMo4 (1.7225)'],
    ['MALZEME_ADI', 'Malzeme adı', 'EN AW-6061 / 42CrMo4'],
    ['TEMPER', 'Temper (Al)', 'T6'],
    ['WNR', 'W.Nr / numara', '3.3211 / 1.7225'],
    ['KIMYASAL_STD', 'Bileşim standardı', 'EN 573-3 / EN ISO 683-2'],
    ['URUN_STD', 'Ürün standardı', 'EN 485-2'],
    ['TOLERANS_STD', 'Ölçü toleransı standardı', 'EN 485-4 / EN 10060'],
    ['ISO', 'ISO karşılığı', 'ISO 209 AW-6061'],
    ['ASTM', 'ASTM karşılığı', 'ASTM B209'],
    ['UNS', 'UNS no', 'UNS A96061'],
    ['MALZEME_NOTU', 'Uygulamanın malzeme notu', 'tam cümle'],
    ['MALZEME_NOTU_EN', 'Malzeme notu (İngilizce)', 'full sentence'],
    ['KAPLAMA_NOTU', 'Kaplama notu', 'seçilen kaplamaya göre'],
    ['KAPLAMA_NOTU_EN', 'Kaplama notu (İngilizce)', ''],
    ['ISIL_ISLEM_NOTU', 'Isıl işlem notu', 'varsa'],
    ['SERTIFIKA', 'Sertifika', 'EN 10204 3.1'],
    ['FORM', 'Ürün şekli', 'SAC / LEVHA'],
    ['AILE', 'Malzeme ailesi', 'Alüminyum'],
    ['TARIH', 'Bugünün tarihi', '10.12.2026']
  ];
  function degerler(x, s) {
    const { m, al, form } = x;
    const u = MF.urun(m, al, form);
    const tem = al ? String(u.temper || m.temper || '').split(/[ /]/)[0] : '';
    const std = g.STANDART ? g.STANDART.liste(m, al, form) : [];
    const grup = re => [...new Set(std.filter(r => re.test(r[0])).map(r => r[1]))].join(', ');
    const iso = g.KODLAR ? g.KODLAR.isoBilgi(m, al, form) : { std: '—', ad: '' };
    const kL = kapListe(x);
    const kap = kL.find(k => k.id === s.y_tsKap) || null;
    let kTR = '', kEN = '';
    if (kap && kap.aile) { kTR = V.AILE_KAP[x.a].not; kEN = ''; }
    else if (kap) { kTR = g.KSPEC ? g.KSPEC.not(kap, false) : kap.notTR; kEN = g.KSPEC ? g.KSPEC.not(kap, true) : (kap.notEN || ''); }
    let isil = '';
    const IS = g.URETIM && g.URETIM.ISIL[m.kod];
    if (IS && IS.notTR) isil = IS.notTR.replace('{H}', (IS.hrc ? `${s.u_hrc1 ?? IS.hrc[0]}–${s.u_hrc2 ?? IS.hrc[1]} HRC` : '') + ' (ISO 6508-1)');
    const plast = ['plastik', 'kompozit'].includes(x.a);
    const tol = al ? (form === 'buk' ? 'EN 485-4' : form === 'profil' ? 'EN 755-9' : 'EN 485-3 / EN 755-3') : grup(/tolerans/i);
    return {
      MALZEME_TAM: al ? `EN AW-${m.kod}${tem ? '-' + tem : ''}` : (m.wnr && m.wnr !== m.kod && /^\d\.\d{4}$/.test(m.wnr) ? `${m.kod} (${m.wnr})` : m.kod),
      MALZEME_ADI: al ? `EN AW-${m.kod}` : m.kod,
      TEMPER: tem,
      WNR: m.wnr || '',
      KIMYASAL_STD: al ? 'EN 573-3' : grup(/Bileşim|Kimyasal/),
      URUN_STD: al ? (u.enKisa || '') : (grup(/^Ürün/) || u.enKisa || ''),
      TOLERANS_STD: tol,
      ISO: iso && iso.std && iso.std !== '—' ? `${iso.std} ${iso.ad && iso.ad !== '—' ? iso.ad.split(' = ')[0] : ''}`.trim() : '',
      ASTM: u.astm && u.astm !== '—' ? u.astm : '',
      UNS: u.uns && !/—/.test(u.uns) ? u.uns : '',
      MALZEME_NOTU: MF.malzNot(m, al, form, false),
      MALZEME_NOTU_EN: MF.malzNot(m, al, form, true),
      KAPLAMA_NOTU: kTR, KAPLAMA_NOTU_EN: kEN,
      ISIL_ISLEM_NOTU: isil,
      SERTIFIKA: plast ? '' : 'EN 10204 3.1',
      FORM: FORM_AD[form] || '',
      AILE: (V.AILE.find(a => a.id === x.a) || { ad: '' }).ad,
      TARIH: new Date().toLocaleDateString('tr-TR')
    };
  }
  const SORU = /\{\?([^}]+)\}/g;
  function doldur(metin, x, s) {
    const d = degerler(x, s);
    const bos = [];
    let out = metin.replace(/\{([A-Z_]+)\}/g, (t, k) => {
      if (!(k in d)) { bos.push(t + ' (bilinmeyen alan)'); return t; }
      if (!d[k]) { bos.push(t); return '[—]'; }
      return d[k];
    });
    out = out.replace(SORU, (t, k) => { const v = (D.deger || {})[k.trim()]; if (v == null || v === '') { bos.push(t); return '[' + k.trim() + ']'; } return v; });
    return { out, bos };
  }

  // ---------- Arayüz ----------
  function sekme() {
    const { esc, S } = U(); const s = S();
    D = oku();
    const t = D.liste.find(x => x.id === D.sec) || D.liste[0];
    const x = secim();
    const fl = MF.formlar ? MF.formlar(x.m, x.al) : ['dolu'];
    const kL = kapListe(x);
    const sorular = t ? [...new Set([...t.metin.matchAll(SORU)].map(r => r[1].trim()))] : [];
    const L = tum();
    const aileler = [...new Set(L.map(y => y.a))];
    return `<div class="card"><h3>📋 Not taslaklarım – kendi şablonunu bir kez yaz, her malzemede kullan</h3>
        <p>Taslakta değişen yerleri <b>alan</b> olarak bırakın: uygulama seçtiğiniz malzemeye göre doldurur. Örneğin <code>{MALZEME_TAM}</code> alüminyumda “EN AW-6061-T6”, titanyumda “Ti Grade 5” olur. Kendinizin gireceği değerler için <code>{?Kalınlık}</code> gibi soru işaretli alan yazın. Taslaklar bu bilgisayarın tarayıcısında saklanır; internet gerekmez.</p>
      </div>
      <div class="ts-grid">
        <div class="card"><h3>1 · Taslak</h3>
          <div class="ts-liste">${D.liste.map(y => `<button class="${y.id === (t && t.id) ? 'on' : ''}" data-ts-sec="${esc(y.id)}">${esc(y.ad)}</button>`).join('')}<button class="ts-yeni" data-ts-yeni>＋ Yeni taslak</button></div>
          ${t ? `<label class="mt">Taslak adı<input id="tsAd" value="${esc(t.ad)}"></label>
          <label class="mt">Taslak metni<textarea id="tsMetin" rows="9" spellcheck="false">${esc(t.metin)}</textarea></label>
          <p class="small mt">Alan eklemek için tıklayın (imlecin olduğu yere eklenir):</p>
          <div class="ts-alanlar">${ALANLAR.map(([k, a, o]) => `<button class="mini" data-ts-ekle="{${k}}" title="${esc(o)}">${esc(a)}</button>`).join('')}<button class="mini" data-ts-ekle="{?Değer adı}" title="Kullanıcıya sorulur">✍ Benim gireceğim değer</button></div>
          <div class="mt ts-butonlar"><button class="mini" data-ts-kopyala-taslak>Taslağı çoğalt</button><button class="mini" data-ts-sil>${'Taslağı sil'}</button></div>` : ''}
        </div>
        <div class="card"><h3>2 · Malzeme seç ve sonucu al</h3>
          <div class="row4"><label>Malzeme<select data-sel="y_tsMalz">${aileler.map(a => `<optgroup label="${esc((V.AILE.find(z => z.id === a) || { ad: a }).ad)}">${L.filter(y => y.a === a).map(y => `<option value="${esc(y.id)}" ${y.id === x.id ? 'selected' : ''}>${esc(y.ad)}</option>`).join('')}</optgroup>`).join('')}</select></label>
            <label>Ürün şekli<select data-sel="y_tsForm">${(fl && fl.length ? fl : ['dolu']).map(f => `<option value="${f}" ${f === x.form ? 'selected' : ''}>${esc(FORM_AD[f] || f)}</option>`).join('')}</select></label>
            <label>Kaplama<select data-sel="y_tsKap"><option value="">Kaplamasız</option>${kL.map(k => `<option value="${esc(k.id)}" ${k.id === s.y_tsKap ? 'selected' : ''}>${esc(k.ad)}</option>`).join('')}</select></label></div>
          ${sorular.length ? `<p class="small mt"><b>Sizin gireceğiniz değerler:</b></p><div class="row4">${sorular.map(q => `<label>${esc(q)}<input class="ts-soru" data-ts-soru="${esc(q)}" value="${esc((D.deger || {})[q] ?? '')}"></label>`).join('')}</div>` : ''}
          <p class="small mt"><b>Teknik resim notu:</b></p>
          <pre class="notbox" id="tsCikti"></pre>
          <div id="tsUyari"></div>
          <div class="mt"><button class="primary" data-kopya="tsCikti">Kopyala</button></div>
          <details class="ud mt"><summary>Alanların bu malzemedeki değerleri</summary><div class="ud-ic" id="tsDegerler"></div></details>
        </div>
      </div>
      <div class="card"><h3>💾 Yedek ve taşıma</h3>
        <p class="small">Taslaklarınızı dosyaya kaydedip başka bir bilgisayara (USB ile) taşıyabilirsiniz. Tarayıcı verisi silinirse taslaklar da silinir: ara ara yedek alın.</p>
        <button class="mini" data-ts-indir>⬇ Taslakları dosyaya kaydet</button> <label class="mini ts-yukle">⬆ Dosyadan yükle<input type="file" accept=".json,application/json" id="tsDosya" style="display:none"></label>
        <p class="small mt">Yüklerken aynı adlı taslaklar güncellenir, diğerleri eklenir; mevcut taslaklarınız silinmez.</p></div>`;
  }
  function guncelle() {
    const el = document.getElementById('tsCikti'); if (!el) return;
    const { esc, S } = U(); const s = S();
    const t = D.liste.find(x => x.id === D.sec) || D.liste[0]; if (!t) { el.textContent = ''; return; }
    const x = secim();
    const { out, bos } = doldur(t.metin, x, s);
    el.textContent = out;
    const uy = document.getElementById('tsUyari');
    if (uy) uy.innerHTML = bos.length ? `<div class="warnbox small">Boş kalan alanlar (bu malzemede değeri yok veya siz girmediniz): ${esc([...new Set(bos)].join(', '))}. Çıktıda [—] olarak görünür; taslağı düzenleyin veya değeri girin.</div>` : '';
    const dv = document.getElementById('tsDegerler');
    if (dv) { const d = degerler(x, s); dv.innerHTML = `<table class="kod-tum"><tr><th>Alan</th><th>Değer (${esc(x.ad)})</th></tr>${ALANLAR.map(([k, a]) => `<tr><td><code>{${k}}</code><br><span class="small">${esc(a)}</span></td><td>${esc(d[k] || '—')}</td></tr>`).join('')}</table>`; }
  }
  function aktif() { return D.liste.find(x => x.id === D.sec) || D.liste[0]; }
  function yenile() { U().changed(true); }

  document.addEventListener('input', e => {
    const el = e.target;
    if (el.id === 'tsMetin' || el.id === 'tsAd') {
      const t = aktif(); if (!t) return;
      if (el.id === 'tsMetin') t.metin = el.value; else { t.ad = el.value; const b = document.querySelector(`[data-ts-sec="${t.id}"]`); if (b) b.textContent = el.value || '(adsız)'; }
      yaz(D);
      if (el.id === 'tsMetin') {
        const once = el.dataset.sorular || '';
        const simdi = [...new Set([...el.value.matchAll(SORU)].map(r => r[1].trim()))].join('|');
        el.dataset.sorular = simdi;
        if (once !== simdi) { clearTimeout(el._t); el._t = setTimeout(() => { const pos = el.selectionStart; yenile(); const n = document.getElementById('tsMetin'); if (n) { n.focus(); n.setSelectionRange(pos, pos); n.dataset.sorular = simdi; } }, 900); }
      }
      guncelle();
    }
    if (el.dataset && el.dataset.tsSoru != null) { D.deger = D.deger || {}; D.deger[el.dataset.tsSoru] = el.value; yaz(D); guncelle(); }
  });
  document.addEventListener('focusin', e => { if (e.target.id === 'tsMetin' && e.target.dataset.sorular == null) e.target.dataset.sorular = [...new Set([...e.target.value.matchAll(SORU)].map(r => r[1].trim()))].join('|'); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ts-sec],[data-ts-yeni],[data-ts-ekle],[data-ts-sil],[data-ts-kopyala-taslak],[data-ts-indir]');
    if (!b) return;
    if (b.dataset.tsSec != null) { D.sec = b.dataset.tsSec; yaz(D); yenile(); }
    else if (b.dataset.tsYeni != null) { const id = 't' + Date.now(); D.liste.push({ id, ad: 'Yeni taslak', metin: 'MALZEME: {MALZEME_TAM} – {URUN_STD}.' }); D.sec = id; yaz(D); yenile(); }
    else if (b.dataset.tsKopyalaTaslak != null) { const t = aktif(); if (!t) return; const id = 't' + Date.now(); D.liste.push({ id, ad: t.ad + ' (kopya)', metin: t.metin }); D.sec = id; yaz(D); yenile(); }
    else if (b.dataset.tsSil != null) {
      if (!b.dataset.onay) { b.dataset.onay = '1'; b.textContent = 'Emin misiniz? Tekrar tıklayın'; return; }
      D.liste = D.liste.filter(x => x.id !== D.sec); D.sec = D.liste[0] && D.liste[0].id; yaz(D); U().toast('Taslak silindi'); yenile();
    }
    else if (b.dataset.tsEkle != null) {
      const ta = document.getElementById('tsMetin'); if (!ta) return;
      const a = ta.selectionStart ?? ta.value.length, z = ta.selectionEnd ?? a;
      ta.value = ta.value.slice(0, a) + b.dataset.tsEkle + ta.value.slice(z);
      ta.focus(); const p = a + b.dataset.tsEkle.length; ta.setSelectionRange(p, p);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      if (/\{\?/.test(b.dataset.tsEkle)) { ta.setSelectionRange(a + 2, p - 1); }
    }
    else if (b.dataset.tsIndir != null) {
      const blob = new Blob([JSON.stringify({ tur: 'MTY-taslak', surum: 1, tarih: new Date().toISOString(), liste: D.liste, deger: D.deger || {} }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'not_taslaklarim_' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove();
      U().toast('Taslaklar dosyaya kaydedildi');
    }
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'tsDosya' || !e.target.files[0]) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d || !Array.isArray(d.liste)) throw 0;
        let ek = 0, gun = 0;
        d.liste.forEach(y => { if (!y || typeof y.metin !== 'string') return; const v = D.liste.find(x => x.ad === y.ad); if (v) { v.metin = y.metin; gun++; } else { D.liste.push({ id: 't' + Date.now() + ek, ad: String(y.ad || 'Taslak'), metin: y.metin }); ek++; } });
        D.deger = Object.assign({}, d.deger || {}, D.deger || {});
        yaz(D); U().toast(`${ek} taslak eklendi, ${gun} taslak güncellendi`); yenile();
      } catch (er) { U().toast('Dosya okunamadı: taslak yedeği değil'); }
    };
    r.readAsText(e.target.files[0]);
  });

  g.TASLAK = { sekme, guncelle, doldur, degerler, ALANLAR };
})(window);
