// Conta Analiz – v2.2 Malzeme tanımında kullanılan standartlar (EN 573-3 gibi):
// her malzeme için "hangi standart ne işe yarar" tablosu + standart zincirli uzun resim notu.
(function (g) {
  const V = g.MVERI, MF = g.MFORM;
  const U = () => window.UI;
  const ara = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);

  // Ortak standart sözlüğü: [kod, ne işe yarar]
  const S = {
    'EN 573-1': 'Alüminyum – sayısal gösterim sistemi (ör. EN AW-6061). “AW” = dövme (wrought) ürün.',
    'EN 573-2': 'Alüminyum – kimyasal sembollü gösterim (ör. EN AW-AlMg1SiCu).',
    'EN 573-3': 'Alüminyum – kimyasal bileşim sınırları (hangi elementten yüzde kaç). Sertifikadaki analiz bununla karşılaştırılır.',
    'EN 573-5': 'Alüminyum – dövme ürünlerin kodlanması (ürün şekline göre).',
    'EN 515': 'Alüminyum – temper (ısıl işlem / pekleştirme durumu) gösterimleri: O, H14, H32, T4, T6, T651, T73…',
    'EN 485-1': 'Al levha, şerit, plaka – teknik muayene ve teslim şartları.',
    'EN 485-2': 'Al levha, şerit, plaka – mekanik özellikler (Rm, Rp0,2, A, büküm yarıçapı) kalınlığa göre.',
    'EN 485-3': 'Al sıcak haddelenmiş plaka – ölçü ve şekil toleransları.',
    'EN 485-4': 'Al soğuk haddelenmiş levha/şerit – ölçü ve şekil toleransları.',
    'EN 755-1': 'Al ekstrüzyon çubuk, boru, profil – teknik teslim şartları.',
    'EN 755-2': 'Al ekstrüzyon çubuk, boru, profil – mekanik özellikler.',
    'EN 755-3': 'Al ekstrüzyon yuvarlak çubuk – ölçü toleransları.',
    'EN 755-9': 'Al ekstrüzyon profil – ölçü ve şekil toleransları.',
    'EN 754-2': 'Al soğuk çekme çubuk ve boru – mekanik özellikler.',
    'EN 1780-1': 'Al döküm – sayısal gösterim (EN AC-42100, “AC” = döküm).',
    'EN 1706': 'Al döküm – bileşim ve mekanik özellikler (kum, kokil, basınçlı döküm).',
    'ISO 209': 'Alüminyum – kimyasal bileşim (ISO karşılığı).',
    'ISO 6361-2': 'Al levha ve plaka – mekanik özellikler (ISO karşılığı).',
    'EN 10027-1': 'Çelik – isimle gösterim (S355J2, 42CrMo4, X5CrNi18-10).',
    'EN 10027-2': 'Çelik – sayı ile gösterim / malzeme numarası (1.0577, 1.7225, 1.4301).',
    'EN 10020': 'Çelik sınıflandırması (alaşımsız, paslanmaz, diğer alaşımlı).',
    'EN 10021': 'Çelik ürünleri – genel teknik teslim şartları.',
    'EN 10025-1': 'Sıcak haddelenmiş yapı çelikleri – genel teslim şartları.',
    'EN 10025-2': 'Alaşımsız yapı çelikleri (S235, S275, S355) – bileşim ve mekanik özellikler.',
    'EN ISO 683-1': 'Islah çelikleri, alaşımsız (C45…) – bileşim ve özellikler.',
    'EN ISO 683-2': 'Islah çelikleri, alaşımlı (42CrMo4, 34CrNiMo6…).',
    'EN ISO 683-3': 'Sementasyon çelikleri (16MnCr5…).',
    'EN ISO 683-4': 'Otomat çelikleri (11SMnPb30…).',
    'EN ISO 683-14': 'Yay çelikleri (51CrV4…).',
    'EN ISO 683-17': 'Rulman çelikleri (100Cr6).',
    'EN ISO 4957': 'Takım çelikleri (1.2379, 1.2344…).',
    'EN 10130': 'Soğuk haddelenmiş yumuşak çelik yassı ürünler (DC01…).',
    'EN 10088-1': 'Paslanmaz çelikler – bileşim listesi ve fiziksel özellikler.',
    'EN 10088-2': 'Paslanmaz – levha ve şerit, genel amaçlı: mekanik özellikler.',
    'EN 10088-3': 'Paslanmaz – çubuk, tel, profil: mekanik özellikler.',
    'EN 1561': 'Lamel grafitli dökme demir (EN-GJL).',
    'EN 1563': 'Küresel grafitli dökme demir (EN-GJS).',
    'EN 10060': 'Sıcak haddelenmiş yuvarlak çubuk – ölçü ve toleranslar.',
    'EN 10058': 'Sıcak haddelenmiş lama – ölçü ve toleranslar.',
    'EN 10029': 'Sıcak haddelenmiş çelik levha (≥ 3 mm) – toleranslar.',
    'EN 10051': 'Sıcak haddelenmiş şerit ve levha – toleranslar.',
    'EN 10131': 'Soğuk haddelenmiş yassı çelik – toleranslar.',
    'EN 10278': 'Parlak (soğuk çekilmiş / soyulmuş) çubuk – ölçü toleransları.',
    'EN ISO 9445-2': 'Soğuk haddelenmiş paslanmaz levha/şerit – toleranslar.',
    'EN ISO 18286': 'Sıcak haddelenmiş paslanmaz levha – toleranslar.',
    'EN 1412': 'Bakır ve alaşımları – malzeme numarası sistemi (CW…, CC…).',
    'EN 1173': 'Bakır – temper gösterimi (R… çekme dayanımı, H… sertlik).',
    'EN 1652': 'Bakır alaşımı levha, şerit.',
    'EN 12163': 'Bakır alaşımı genel amaçlı çubuk.',
    'EN 12164': 'Bakır alaşımı otomat (talaşlı işleme) çubuğu.',
    'EN 12167': 'Bakır alaşımı profil ve dikdörtgen çubuk.',
    'EN 1982': 'Bakır alaşımı dökümler (CC…).',
    'EN 1754': 'Magnezyum – anot, ingot ve döküm: gösterim sistemi (EN-MC…).',
    'EN 1753': 'Magnezyum döküm alaşımları – bileşim ve özellikler.',
    'ASTM B275': 'Demir dışı metallerin kodlanması (magnezyum AZ31B, AZ91D gibi adlar).',
    'ASTM B265': 'Titanyum sac, şerit, levha.',
    'ASTM B348': 'Titanyum çubuk ve kütük.',
    'ASTM F136': 'Ti-6Al-4V ELI (Grade 23) – implant kalitesi.',
    'DIN 17851': 'Titanyum alaşımları – bileşim (3.7165 gibi numaralar).',
    'ISO 5832-3': 'Ti-6Al-4V – cerrahi implant malzemesi (ISO).',
    'ISO 1043-1': 'Plastik – kısaltmalar (PA, POM, PEEK…).',
    'ISO 1043-2': 'Plastik – dolgu ve takviye kısaltmaları (GF30 = %30 cam elyaf, CF = karbon elyaf).',
    'EN 15860': 'Termoplastik yarı mamul (levha, çubuk, boru) – şartlar.',
    'ISO 527-2': 'Plastik – çekme deneyi.',
    'ISO 527-4': 'Kompozit (izotropik/ortotropik) – çekme deneyi.',
    'ISO 14125': 'Elyaf takviyeli plastik – eğilme deneyi.',
    'ASTM D3039': 'Polimer matrisli kompozit – çekme deneyi.',
    'EN ISO 6892-1': 'Metaller – oda sıcaklığında çekme deneyi (Rm, Rp0,2, A).',
    'EN ISO 6506-1': 'Brinell sertlik deneyi (HBW).',
    'EN ISO 148-1': 'Charpy çentik darbe deneyi (J).',
    'EN 10204': 'Muayene belgeleri: 2.2, 3.1, 3.2 (malzeme sertifikası).'
  };

  function liste(m, al, form) {
    const a = al ? 'al' : g.aileOf(m);
    const L = [];
    const ek = (grup, kodlar) => kodlar.forEach(k => S[k] && L.push([grup, k, S[k]]));
    const f = form || 'dolu';
    if (a === 'al') {
      ek('Malzeme adı', ['EN 573-1', 'EN 573-2']); ek('Kimyasal bileşim', ['EN 573-3']); ek('Temper', ['EN 515']);
      if (f === 'profil') ek('Ürün (profil / çubuk)', ['EN 755-1', 'EN 755-2', 'EN 755-9']);
      else if (f === 'buk') ek('Ürün (levha / sac)', ['EN 485-1', 'EN 485-2', 'EN 485-4']);
      else ek('Ürün (plaka / çubuk)', ['EN 485-1', 'EN 485-2', 'EN 485-3', 'EN 755-2', 'EN 755-3', 'EN 754-2']);
      ek('ISO karşılığı', ['ISO 209', 'ISO 6361-2']);
    } else if (a === 'dokumal') { ek('Malzeme adı', ['EN 1780-1']); ek('Bileşim ve özellik', ['EN 1706']); ek('Temper', ['EN 515']); }
    else if (a === 'celik') {
      ek('Malzeme adı', ['EN 10027-1', 'EN 10027-2', 'EN 10020']);
      const adaylar = Object.keys(S).filter(k => /^EN (10025-2|ISO 683-\d+|ISO 4957|10130|1561|1563)$/.test(k));
      const esles = txt => adaylar.filter(k => new RegExp(k.replace('EN ', '') + '(?!\\d)').test(txt));
      let bul = esles(m.std || '');
      if (!bul.length) bul = esles(((MF.CE_FORM[m.kod] || {})[f] || []).join(' '));
      ek('Bileşim ve özellik', bul.length ? bul : ['EN 10025-2']);
      ek('Teslim şartları', ['EN 10021']);
      if (m.gid !== 'dokme') ek('Ölçü toleransı', f === 'buk' ? ['EN 10029', 'EN 10051', 'EN 10131'] : ['EN 10060', 'EN 10058', 'EN 10278']);
    } else if (a === 'paslanmaz') {
      ek('Malzeme adı', ['EN 10027-1', 'EN 10027-2']); ek('Bileşim', ['EN 10088-1']);
      ek('Ürün', f === 'buk' ? ['EN 10088-2'] : ['EN 10088-3']);
      ek('Ölçü toleransı', f === 'buk' ? ['EN ISO 9445-2', 'EN ISO 18286'] : ['EN 10060', 'EN 10278']);
    } else if (a === 'bakir') {
      ek('Malzeme adı', ['EN 1412']); ek('Temper', m.gid === 'bronz' && /CuSn12/.test(m.kod) ? [] : ['EN 1173']);
      ek('Ürün', /CuSn12/.test(m.kod) ? ['EN 1982'] : f === 'buk' ? ['EN 1652'] : m.kod === 'CuZn39Pb3' ? ['EN 12164'] : f === 'profil' ? ['EN 12167'] : ['EN 12163']);
    } else if (a === 'magnezyum') { ek('Malzeme adı', ['EN 1754', 'ASTM B275']); ek('Ürün / döküm', ['EN 1753']); }
    else if (a === 'titanyum') { ek('Bileşim', ['DIN 17851']); ek('Ürün', f === 'buk' ? ['ASTM B265'] : ['ASTM B348']); if (m.kod === 'Ti Grade 23') ek('İmplant kalitesi', ['ASTM F136', 'ISO 5832-3']); }
    else if (a === 'plastik') { ek('Kısaltma', /GF/.test(m.kod) ? ['ISO 1043-1', 'ISO 1043-2'] : ['ISO 1043-1']); ek('Yarı mamul', ['EN 15860']); ek('Deney', ['ISO 527-2']); }
    else if (a === 'kompozit') { ek('Kısaltma', ['ISO 1043-2']); ek('Deney', ['ISO 527-4', 'ASTM D3039', 'ISO 14125']); }
    if (!['plastik', 'kompozit'].includes(a)) ek('Deney', ['EN ISO 6892-1', 'EN ISO 6506-1']);
    if (a === 'celik' && /J2|J0|K2/.test(m.kod)) ek('Deney', ['EN ISO 148-1']);
    if (!['plastik', 'kompozit'].includes(a)) ek('Sertifika', ['EN 10204']);
    return L;
  }

  function uzunNot(m, al, form, en) {
    const a = al ? 'al' : g.aileOf(m);
    const f = form || 'dolu';
    const tem = al ? (m.temper || '').split(' ')[0] : '';
    if (a === 'al') {
      const urun = f === 'profil' ? 'EN 755-2, EN 755-9' : f === 'buk' ? 'EN 485-2, EN 485-4' : 'EN 485-2 / EN 755-2';
      return en ? `MATERIAL: EN AW-${m.kod}-${tem} (COMPOSITION PER EN 573-3, TEMPER PER EN 515), PRODUCT PER ${urun}. INSPECTION CERTIFICATE EN 10204 3.1.`
        : `MALZEME: EN AW-${m.kod}-${tem} (BİLEŞİM EN 573-3, TEMPER EN 515), ÜRÜN ${urun}. MALZEME SERTİFİKASI EN 10204 3.1.`;
    }
    const L = liste(m, al, form).filter(([gr]) => !/Deney|Sertifika|Malzeme adı/.test(gr)).map(x => x[1]);
    const kod = a === 'paslanmaz' || a === 'celik' ? `${m.kod}${m.wnr && m.wnr !== m.kod ? ' (' + m.wnr + ')' : ''}` : m.kod;
    const sert = ['plastik', 'kompozit'].includes(a) ? '' : (en ? ' INSPECTION CERTIFICATE EN 10204 3.1.' : ' MALZEME SERTİFİKASI EN 10204 3.1.');
    return en ? `MATERIAL: ${kod} PER ${[...new Set(L)].join(', ')}.${sert}` : `MALZEME: ${kod} – ${[...new Set(L)].join(', ')}.${sert}`;
  }

  function blok(m, al, form) {
    const { esc } = U();
    const L = liste(m, al, form);
    const tr = uzunNot(m, al, form, false), en = uzunNot(m, al, form, true);
    return `<details class="ud mt" open><summary>📚 Malzeme tanımında kullanılan standartlar (EN 573-3 gibi) – ne işe yarar?</summary><div class="ud-ic">
      <p class="small">Bir malzemeyi tam tanımlamak için birkaç standart birlikte kullanılır: <b>adı</b> (gösterim), <b>bileşimi</b>, <b>durumu</b> (temper / ısıl işlem), <b>ürün şekli</b> (levha, çubuk, profil) ve <b>toleransı</b>, <b>deney</b> yöntemi ve <b>sertifika</b>. Kod üzerine tıklayınca standardı arayabilirsiniz.</p>
      <table class="kod-tum"><tr><th>Ne için</th><th>Standart</th><th>Ne işe yarar</th></tr>
      ${L.map(([gr, k, d]) => `<tr><td>${esc(gr)}</td><td><a href="${ara(k + ' standard')}" target="_blank" rel="noopener"><b>${esc(k)}</b></a></td><td>${esc(d)}</td></tr>`).join('')}</table>
      <p class="small mt"><b>Standart zinciriyle uzun malzeme notu:</b></p>
      <pre class="notbox kisa" id="stdNotTr">${esc(tr)}</pre><pre class="notbox kisa small" id="stdNotEn">${esc(en)}</pre>
      <div><button class="mini" data-kopya="stdNotTr">Kopyala</button> <button class="mini" data-kopya="stdNotEn">İngilizcesini kopyala</button></div>
      <p class="small">Standart yılını (ör. EN 573-3:2019) resimde belirtmek isterseniz güncel baskıyı tedarikçinin sertifikasından kontrol edin.</p>
    </div></details>`;
  }

  if (g.KODLAR) {
    const eski = g.KODLAR.kodTablo;
    g.KODLAR.kodTablo = function (m, al, form, kap) { return eski(m, al, form, kap) + blok(m, al, form); };
  }
  g.STANDART = { S, liste, uzunNot, blok };
})(window);
