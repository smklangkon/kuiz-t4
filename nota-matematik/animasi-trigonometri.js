// Animasi graf sin, kos dan tan (Matematik T5 Bab 6.2). Perlu animasi-teras.js.
// Rujukan utama: Buku Teks Matematik KSSM Tingkatan 5, m/s 184–190.
(function () {
  const R = Math.PI / 180, nm = n => String(Math.round(n * 100) / 100).replace('-', '−'), p5 = n => n === .5 ? '½' : nm(n);
  const FN = { sin: d => Math.sin(d * R), kos: d => Math.cos(d * R), tan: d => Math.tan(d * R) };
  const ease = u => u <= 0 ? 0 : u >= 1 ? 1 : u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
  const f1 = v => v.toFixed(1), W = 480, H = 330;
  const pers = (f, a, b, c, wrap = (k, s) => s) => `y = ${a === 1 ? '' : wrap('a', p5(a)) + ' '}${f} ${b === 1 ? '' : wrap('b', p5(b))}x${c ? ' ' + wrap('c', (c > 0 ? '+ ' : '− ') + p5(Math.abs(c))) : ''}`;
  const tempoh = (f, b) => (f === 'tan' ? 180 : 360) / b, dj = n => nm(Math.round(n * 10) / 10) + '°';
  const teks = (x, y, t, c = '', a = 'middle') => `<text class="tx-t ${c}" x="${f1(x)}" y="${f1(y)}" text-anchor="${a}">${t}</text>`;
  const ln = (x1, y1, x2, y2, c) => `<path class="${c}" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`;

  // Paksi graf: x 0°–360°, y dalam unit
  function paksi(x0, x1, cy, un, had, id) {
    const px = d => x0 + d / 360 * (x1 - x0), py = y => cy - y * un; let s = `<clipPath id="${id}"><rect x="${x0 - 1}" y="${f1(py(had))}" width="${x1 - x0 + 2}" height="${f1(2 * had * un)}"/></clipPath>`, g = '';
    for (let d = 0; d <= 360; d += 30) g += `M${f1(px(d))} ${f1(py(had))}V${f1(py(-had))}`;
    const n = Math.floor(had + .001); for (let y = -n; y <= n; y++) g += `M${x0} ${f1(py(y))}H${x1}`;
    s += `<path class="tx-grid" d="${g}"/><path class="tx-paksi" d="M${x0} ${f1(py(had) - 4)}V${f1(py(-had))}M${x0} ${cy}H${x1 + 8}"/><path class="tx-hujung" d="M${x1 + 13} ${cy}l-9 -4.5v9zM${x0} ${f1(py(had) - 12)}l-4.5 9h9z"/>`;
    for (const d of [90, 180, 270, 360]) s += `<text class="tx-tik" x="${f1(px(d))}" y="${cy + 16}" text-anchor="middle">${d}°</text>`;
    for (let y = -n; y <= n; y++) if (y) s += `<text class="tx-tik" x="${x0 - 6}" y="${f1(py(y) + 4.5)}" text-anchor="end">${nm(y)}</text>`;
    s += `<text class="tx-tik" x="${x0 - 6}" y="${cy + 15}" text-anchor="end">O</text><text class="tx-tik i" x="${x1 + 6}" y="${cy - 9}" text-anchor="middle">x</text><text class="tx-tik i" x="${x0 + 12}" y="${f1(py(had) - 3)}" text-anchor="middle">y</text>`;
    return { px, py, s, id, had, un };
  }
  // Lengkung y = a f(bx) + c dari 0 hingga dMax
  function lengkung(P, f, a, b, c, kelas, dMax = 360) {
    let d = '', angkat = true; const n = Math.max(2, Math.ceil(dMax / 1.2));
    for (let i = 0; i <= n; i++) {
      const x = dMax * i / n, y = a * FN[f](b * x) + c;
      if (f === 'tan') { const z = ((b * x - 90) % 180 + 180) % 180; if (z < .7 || z > 179.3 || Math.abs(y) > P.had * 6) { angkat = true; continue; } if (i && Math.floor((b * x + 90) / 180) !== Math.floor((b * dMax * (i - 1) / n + 90) / 180)) angkat = true; }
      d += (angkat ? 'M' : 'L') + f1(P.px(x)) + ' ' + f1(P.py(y)); angkat = false;
    }
    return `<g clip-path="url(#${P.id})"><path class="${kelas}" d="${d}"/></g>`;
  }
  const asimptot = (P, b, c = 'tx-asim') => { let s = ''; for (let x = 90 / b; x <= 360.01; x += 180 / b) s += ln(P.px(x), P.py(P.had), P.px(x), P.py(-P.had), c); return s; };
  const mata = (P, x, y, c = 'tx-im') => `<g class="${c}"><circle class="isi" cx="${f1(P.px(x))}" cy="${f1(P.py(y))}" r="5"/></g>`;

  // ---------- 1. Bulatan unit melukis graf ----------
  const KAP = {
    sin: ['Bulatan unit berjejari **1**. **sin θ** ialah **tinggi** titik itu, iaitu koordinat-y.', '0° ke 90°: titik **naik**. sin naik dari 0 ke **1**, nilai maksimum.', '90° ke 180°: titik **turun** semula. sin turun dari 1 ke 0.', '180° ke 270°: titik di bawah paksi-x. sin menjadi negatif hingga **−1**, nilai minimum.', '270° ke 360°: titik naik semula ke tempat asal. sin kembali ke 0.', 'Graf **y = sin x** siap: maksimum 1 pada 90°, minimum −1 pada 270°. Memintas paksi-x pada 0°, 180° dan 360°.'],
    kos: ['Bulatan unit berjejari **1**. **kos θ** ialah kedudukan **kiri atau kanan** titik itu, iaitu koordinat-x.', '0° ke 90°: titik bergerak dari kanan ke tengah. kos turun dari **1** ke 0.', '90° ke 180°: titik di sebelah kiri. kos menjadi negatif hingga **−1**, nilai minimum.', '180° ke 270°: titik kembali ke tengah. kos naik dari −1 ke 0.', '270° ke 360°: titik kembali ke kanan. kos naik dari 0 ke **1**.', 'Graf **y = kos x** siap: maksimum 1 pada 0° dan 360°, minimum −1 pada 180°. Memintas paksi-x pada 90° dan 270°.'],
    tan: ['Panjangkan garis dari pusat hingga menyentuh garis tegak **x = 1**. Tinggi titik sentuhan itu ialah **tan θ**.', '0° ke 90°: tan naik makin laju. Pada **90°** garis itu tegak dan tidak akan bersentuh, jadi tan 90° **tidak tertakrif**.', '90° ke 180°: garis dipanjangkan ke belakang dan menyentuh di bawah. tan negatif, kemudian naik ke 0.', '180° ke 270°: corak **berulang**. tan positif dan naik. tan 270° juga **tidak tertakrif**.', '270° ke 360°: tan negatif, kemudian naik semula ke 0.', 'Graf **y = tan x** siap. Tiada nilai maksimum atau minimum, dan corak berulang setiap **180°**.']
  };
  const TAJ = { sin: 'sinus', kos: 'kosinus', tan: 'tangen' };
  function bulatan(f) {
    if (f === 'semua') return banding();
    const r = f === 'tan' ? 50 : 66, cx = 80, cy = 160, P = paksi(182, 458, cy, r, f === 'tan' ? 2.7 : 2, 'gb1');
    const F = KAP[f].map((c, i) => ({ c, d: i === 0 ? 3000 : i === 5 ? 2600 : 4600 }));
    const lukis = (i, u) => {
      const th = i === 0 ? 0 : i >= 5 ? 360 : (i - 1 + u) * 90, X = cx + r * Math.cos(th * R), Y = cy - r * Math.sin(th * R), v = FN[f](th), tak = f === 'tan' && Math.abs(Math.cos(th * R)) < .012;
      let s = P.s + (f === 'tan' && i ? asimptot(P, 1) : '');
      s += `<circle class="tx-bulat" cx="${cx}" cy="${cy}" r="${r}"/>` + ln(cx - r - 10, cy, cx + r + 10, cy, 'tx-halus') + ln(cx, cy - r - 10, cx, cy + r + 10, 'tx-halus');
      if (f === 'tan') s += ln(cx + r, cy - 2.7 * r, cx + r, cy + 2.7 * r, 'tx-halus');
      if (th) { let d = `M${cx} ${cy}`; for (let k = 0; k <= 40; k++) { const z = th * k / 40 * R; d += `L${f1(cx + 17 * Math.cos(z))} ${f1(cy - 17 * Math.sin(z))}`; } s += `<path class="tx-sudut" d="${d}Z"/>`; }
      s += ln(cx, cy, X, Y, 'tx-jejari');
      if (f === 'sin') s += ln(X, cy, X, Y, 'tx-nilai') + ln(X, Y, P.px(th), Y, 'tx-ukur') + ln(P.px(th), cy, P.px(th), Y, 'tx-nilai');
      if (f === 'kos') s += ln(X, cy, X, Y, 'tx-ukur') + ln(cx, cy, X, cy, 'tx-nilai') + ln(P.px(th), cy, P.px(th), P.py(v), 'tx-nilai');
      if (f === 'tan' && !tak) { const y = Math.max(-2.7, Math.min(2.7, v)), kl = Math.abs(v) <= 2.7; const ex = kl ? cx + r : cx + r * y / v; s += ln(cx, cy, ex, cy - y * r, 'tx-ukur') + ln(cx + r, cy, cx + r, cy - y * r, 'tx-nilai') + (kl ? ln(cx + r, cy - y * r, P.px(th), cy - y * r, 'tx-ukur') : '') + ln(P.px(th), cy, P.px(th), cy - y * r, 'tx-nilai'); }
      if (th) s += lengkung(P, f, 1, 1, 0, 'tx-garis1', th);
      s += `<g class="tx-obj"><circle class="isi" cx="${f1(X)}" cy="${f1(Y)}" r="6"/></g>`;
      if (!tak && Math.abs(v) <= P.had) s += mata(P, th, v);
      s += teks(cx, H - 14, `θ = ${Math.round(th)}°`, 'b') + teks(320, H - 14, tak ? `tan ${Math.round(th)}° tidak tertakrif` : `${f} ${Math.round(th)}° = ${nm(FN[f](Math.round(th)))}`, 'b o');
      if (i === 5) for (const [x, y, t, dy] of f === 'sin' ? [[90, 1, 'maks 1', -11], [270, -1, 'min −1', 20]] : f === 'kos' ? [[180, -1, 'min −1', 20], [328, 1, 'maks 1', -11]] : []) s += (x === 328 ? mata(P, 0, 1) + mata(P, 360, 1) : mata(P, x, y)) + teks(P.px(x), P.py(y) + dy, t, 'r');
      return s;
    };
    return { F, lukis, f, label: `Bulatan unit melukis graf y = ${f} x`, atas: () => `<span>y = ${f} x</span>` };
  }
  function banding() {
    const P = paksi(44, 452, 160, 50, 2.7, 'gb2'), W3 = [['sin', 'tx-garis1'], ['kos', 'tx-garis2'], ['tan', 'tx-garis3']];
    const F = [['**sin** bermula dari **0**, naik dahulu.', 3000], ['**kos** bermula dari **1**, turun dahulu. Bentuknya sama seperti sin, cuma permulaannya berbeza.', 3400], ['**tan** bermula dari **0** dan terputus pada 90° dan 270°. Bentuknya bukan ombak.', 3400], ['Cara cam: lihat **nilai pada 0°** dan sama ada graf **terputus**.', 2200]].map(([c, d]) => ({ c, d }));
    const lukis = (i, u) => P.s + (i >= 2 ? asimptot(P, 1) : '') + W3.map(([f, k], n) => n > i ? '' : lengkung(P, f, 1, 1, 0, k, n === i ? Math.max(1, 360 * ease(u)) : 360)).join('') + (i >= 0 ? teks(P.px(118), P.py(1) - 13, 'sin', 'r') : '') + (i >= 1 ? teks(P.px(334), P.py(1) - 13, 'kos', 'h') : '') + (i >= 2 ? teks(P.px(232), P.py(2.1), 'tan', 'u') : '') + (i === 3 ? mata(P, 0, 0) + mata(P, 0, 1, 'tx-im2') : '');
    return { F, lukis, f: 'semua', label: 'Graf sin, kos dan tan pada paksi yang sama', atas: () => '<span>sin, kos dan tan</span>' };
  }

  // ---------- 2–5. Kesan a, b dan c ----------
  const huruf = (f, a, b, c, on) => `<span>${pers(f, a, b, c, (k, s) => `<i class="p${k}${on.includes(k) ? ' on' : ''}">${s}</i>`)}</span>`;
  function graf(z, langkah, kuiz) {
    const { f, a, b, c } = z, had = f === 'tan' ? 4 : Math.max(3, Math.ceil(a + Math.abs(c)) + .4), P = paksi(44, 452, 156, 142 / had, had, 'gb3'), tp = tempoh(f, b), F = [];
    const T = f === 'tan';
    F.push({ k: '0', c: `Mula dengan graf asal **y = ${f} x**. ${T ? 'Tempohnya **180°**.' : 'Amplitudnya **1** dan tempohnya **360°**.'}`, d: 2400 });
    if (langkah === 'a' || (langkah === 'abc' && a !== 1)) F.push({ k: 'a', c: a === 1 ? '**a = 1**: tiada perubahan pada tinggi graf.' : T ? `**a = ${p5(a)}**: setiap nilai y didarab ${p5(a)}. Lengkung menjadi lebih **${a > 1 ? 'curam' : 'landai'}**.` : `**a = ${p5(a)}**: setiap nilai y didarab ${p5(a)}. Graf menjadi lebih **${a > 1 ? 'tinggi' : 'rendah'}**.`, d: 3000 });
    if (langkah === 'b' || (langkah === 'abc' && b !== 1)) F.push({ k: 'b', c: b === 1 ? '**b = 1**: tiada perubahan pada tempoh.' : `**b = ${p5(b)}**: graf **${b > 1 ? 'termampat' : 'mengembang'}**. Tempoh = ${T ? 180 : 360}° ÷ ${p5(b)} = **${dj(tp)}**.`, d: 3400 });
    if (langkah === 'c' || (langkah === 'abc' && c !== 0)) F.push({ k: 'c', c: c === 0 ? '**c = 0**: graf tidak beranjak.' : `**c = ${c > 0 ? '+' : ''}${nm(c)}**: seluruh graf **beranjak ${p5(Math.abs(c))} unit ke ${c > 0 ? 'atas' : 'bawah'}**.`, d: 3000 });
    const k360 = 360 / tp;
    F.push({ k: 'z', d: 3000, c: langkah === 'b' ? `Ada **${p5(k360)}** ${k360 === .5 ? 'kitaran, iaitu separuh sahaja,' : 'kitaran'} dari 0° hingga 360°. ${T ? '' : 'Nilai maksimum dan minimum tidak berubah.'}` : T ? `Graf tan **tiada amplitud**. Tempoh = 180° ÷ ${p5(b)} = **${dj(tp)}**.${c ? ` Graf memintas paksi-y pada ${nm(c)}.` : ''}` : langkah === 'a' ? `Amplitud = **${p5(a)}**. Nilai maksimum ${nm(a)} dan nilai minimum ${nm(-a)}. Tempoh masih 360°.` : langkah === 'c' ? `Garis keseimbangan ialah y = ${nm(c)}. Nilai maksimum **${nm(c + a)}** dan nilai minimum **${nm(c - a)}**. Amplitud dan tempoh tidak berubah.` : `Siap! Maksimum = c + a = **${nm(c + a)}**. Minimum = c − a = **${nm(c - a)}**. Amplitud **${p5(a)}**, tempoh **${dj(tp)}**.` });
    const lukis = (i, u) => {
      const g = k => { const n = F.findIndex(x => x.k === k); return n < 0 ? 1 : n < i ? 1 : n === i ? ease(u) : 0; };
      const A = 1 + (a - 1) * g('a'), Bb = 1 + (b - 1) * g('b'), C = c * g('c'), k = F[i].k, siap = k === 'z';
      let s = P.s; if (T) s += asimptot(P, Bb);
      if (i && !kuiz) s += lengkung(P, f, 1, 1, 0, 'tx-asal');
      if (C) s += ln(P.px(0), P.py(C), P.px(360), P.py(C), 'tx-seimbang');
      s += lengkung(P, f, A, Bb, C, 'tx-garis1', i === 0 ? Math.max(1, 360 * ease(u)) : 360);
      const mx = f === 'sin' ? 90 : 0, anak = (x, y0, y1) => { const X = P.px(x), p = P.py(y0), q = P.py(y1), d = Math.sign(q - p); return Math.abs(q - p) < 8 ? '' : `<g class="tx-anak"><path d="M${f1(X)} ${f1(p)}V${f1(q - d * 8)}"/><path class="isi" d="M${f1(X)} ${f1(q)}l-5 ${-9 * d}h10z"/></g>`; };
      if (!T && k === 'a') s += anak(f === 'sin' ? 90 : 360, 1, A) + anak(f === 'sin' ? 270 : 180, -1, -A);
      if (k === 'c') s += [0, 90, 180, 270, 360].filter(x => !T || (x * b) % 180 !== 90).map(x => { const y = a * FN[f](b * x); return Math.abs(y) < P.had ? anak(x, y, y + C) : ''; }).join('');
      if (siap && !T) { // amplitud
        const x = mx / b + (f === 'kos' ? 360 / b : 0), X = Math.min(x, 360), y = c + a * FN[f](b * X);
        if (langkah !== 'b' && Math.abs(y - c) > .1) s += anak(X, c, y) + teks(P.px(X) + (X > 300 ? -9 : 9), (P.py(c) + P.py(y)) / 2 + 5, `amplitud ${p5(a)}`, 'o', X > 300 ? 'end' : 'start');
        if (langkah !== 'b' && c) s += teks(P.px(352), P.py(c) + (c > 0 || f === 'kos' ? 18 : -8), `y = ${nm(c)}`, 'o', 'end');
      }
      if ((siap && langkah !== 'a' && langkah !== 'c') || (k === 'b')) { // tempoh
        const t = tempoh(f, Bb), e = Math.min(360, t), y = 316;
        s += ln(P.px(0), y - 14, P.px(0), y - 2, 'tx-tanda') + (t <= 360.5 ? ln(P.px(e), y - 14, P.px(e), y - 2, 'tx-tanda') : '') + ln(P.px(0), y - 8, P.px(e), y - 8, 'tx-tanda') + teks((P.px(0) + P.px(e)) / 2, y - 3, Math.abs(Bb - b) < .001 ? `tempoh ${dj(t)}` : 'tempoh', 'o');
      }
      return s;
    };
    const atas = i => { const n = F[i].k, ls = ['a', 'b', 'c'], sampai = k => { const q = F.findIndex(x => x.k === k); return q < 0 || q <= i; }; return huruf(f, sampai('a') ? a : 1, sampai('b') ? b : 1, sampai('c') ? c : 0, ls.includes(n) ? [n] : n === 'z' ? [langkah].join('').split('') : []); };
    return { F, lukis, atas, z, label: `Graf ${pers(f, a, b, c)}` };
  }

  const z = (f, a = 1, b = 1, c = 0) => ({ f, a, b, c }), kes = (l, s, q) => ({ l, s, z: q });
  const K = {
    tajuk: 'Animasi: graf sin, kos dan tan', rujukan: 'Rujukan: Buku Teks Matematik T5, m/s 184–190', vb: [W, H],
    tab: [['bina', 'ferris-wheel', 'Bina graf'], ['a', 'up-down-arrow', 'Kesan a'], ['b', 'left-right-arrow', 'Kesan b'], ['c', 'water-wave', 'Kesan c'], ['abc', 'control-knobs', 'Gabung a, b, c'], ['cam', 'thinking-face', 'Cam yang mana?']],
    kes: {
      bina: [kes('y = sin x', 'Tinggi titik · m/s 185', z('sin')), kes('y = kos x', 'Kiri dan kanan · m/s 185', z('kos')), kes('y = tan x', 'Terputus di 90° dan 270° · m/s 186', z('tan')), kes('Banding ketiga-tiga', 'Pada paksi yang sama', z('semua'))],
      a: [kes('y = 2 sin x', 'Lebih tinggi · m/s 189', z('sin', 2)), kes('y = 3 sin x', 'Lagi tinggi', z('sin', 3)), kes('y = ½ sin x', 'Lebih rendah', z('sin', .5)), kes('y = 2 kos x', 'Graf kosinus', z('kos', 2)), kes('y = ½ kos x', 'Kosinus lebih rendah', z('kos', .5)), kes('y = 3 tan x', 'Lebih curam, tiada amplitud', z('tan', 3)), kes('y = ½ tan x', 'Lebih landai, tiada amplitud', z('tan', .5))],
      b: [kes('y = sin 2x', '2 kitaran · m/s 189', z('sin', 1, 2)), kes('y = sin 3x', '3 kitaran', z('sin', 1, 3)), kes('y = sin ½x', 'Separuh kitaran', z('sin', 1, .5)), kes('y = kos 2x', '2 kitaran', z('kos', 1, 2)), kes('y = kos 4x', '4 kitaran · m/s 190', z('kos', 1, 4)), kes('y = kos ½x', 'Separuh kitaran', z('kos', 1, .5)), kes('y = tan 2x', 'Tempoh 90° · m/s 190', z('tan', 1, 2)), kes('y = tan ½x', 'Tempoh 360°', z('tan', 1, .5))],
      c: [kes('y = sin x + 1', 'Naik 1 unit · m/s 189', z('sin', 1, 1, 1)), kes('y = sin x − 1', 'Turun 1 unit', z('sin', 1, 1, -1)), kes('y = sin x + 2', 'Naik 2 unit', z('sin', 1, 1, 2)), kes('y = kos x + 1', 'Naik 1 unit', z('kos', 1, 1, 1)), kes('y = kos x − 2', 'Turun 2 unit · m/s 190', z('kos', 1, 1, -2)), kes('y = tan x + 2', 'Naik 2 unit · m/s 190', z('tan', 1, 1, 2)), kes('y = tan x − 1', 'Turun 1 unit', z('tan', 1, 1, -1))],
      abc: [kes('y = 2 sin 2x', 'a dan b · m/s 189', z('sin', 2, 2)), kes('y = 2 kos x + 1', 'a dan c · m/s 189', z('kos', 2, 1, 1)), kes('y = tan ½x − 1', 'b dan c · m/s 189', z('tan', 1, .5, -1)), kes('y = 3 sin 2x + 1', 'a, b dan c · m/s 194', z('sin', 3, 2, 1)), kes('y = 3 sin 2x − 1', 'a, b dan c · m/s 194', z('sin', 3, 2, -1)), kes('y = 3 kos 3x + 1', 'a, b dan c · m/s 190', z('kos', 3, 3, 1)), kes('y = 3 tan 2x + 2', 'a, b dan c · m/s 190', z('tan', 3, 2, 2))]
    },
    bina: (t, q) => t === 'bina' ? bulatan(q.f) : graf({ ...q }, t),
    panel(t, q, A, B) {
      const jad = r => `<table class="tx-jad"><tbody>${r.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`;
      if (t === 'bina') {
        const I = { sin: [['Nilai maksimum', '1, pada x = 90°'], ['Nilai minimum', '−1, pada x = 270°'], ['Pintasan-x', '0°, 180°, 360°'], ['Pintasan-y', '0'], ['Tempoh', '360°']], kos: [['Nilai maksimum', '1, pada x = 0° dan 360°'], ['Nilai minimum', '−1, pada x = 180°'], ['Pintasan-x', '90°, 270°'], ['Pintasan-y', '1'], ['Tempoh', '360°']], tan: [['Nilai maksimum', '∞'], ['Nilai minimum', '−∞'], ['Pintasan-x', '0°, 180°, 360°'], ['Pintasan-y', '0'], ['Tidak tertakrif', '90°, 270°'], ['Tempoh', '180°']] }[q.f];
        return (I ? `<div class="tx-huraian"><small>Ciri-ciri graf ${TAJ[q.f]}</small><b>y = ${q.f} x</b></div>` + jad(I) : `<table class="tx-jad"><thead><tr><th></th><th>sin x</th><th>kos x</th><th>tan x</th></tr></thead><tbody><tr><td>Maks</td><td>1</td><td>1</td><td>∞</td></tr><tr><td>Min</td><td>−1</td><td>−1</td><td>−∞</td></tr><tr><td>Pada 0°</td><td>0</td><td>1</td><td>0</td></tr><tr><td>Tempoh</td><td>360°</td><td>360°</td><td>180°</td></tr></tbody></table>`) + `<div class="tx-ingat"><b>Cuba:</b> seret gelangsar di bawah graf perlahan-lahan. Lihat titik pada bulatan dan titik pada graf bergerak bersama.</div>`;
      }
      const { f, a, b, c } = q, T = f === 'tan';
      let h = `<div class="tx-huraian"><small>Persamaan</small><b>${pers(f, a, b, c)}</b></div>`;
      h += B.kump('Jenis graf', ['sin', 'kos', 'tan'].map(x => B.cip('f', x, x, x === f)).join(''));
      const S = { a: B.langkah('a', 'a', a, .5, 3, .5), b: B.langkah('b', 'b', b, .5, 4, .5), c: B.langkah('c', 'c', c, -3, 3, 1) };
      h += `<div class="tx-ubah">${t === 'abc' ? S.a + S.b + S.c : S[t]}</div>`;
      h += jad([['Amplitud', T ? 'Tiada' : p5(a)], ['Tempoh', `${T ? 180 : 360}° ÷ ${p5(b)} = ${dj(tempoh(f, b))}`], ['Nilai maksimum', T ? '∞' : `c + a = ${nm(c + a)}`], ['Nilai minimum', T ? '−∞' : `c − a = ${nm(c - a)}`]]);
      h += `<div class="tx-ingat"><b>Ingat:</b> <b>a</b> tinggi rendah, <b>b</b> rapat renggang, <b>c</b> naik turun.${t === 'b' || t === 'abc' ? ' b besar, graf makin rapat dan tempoh makin <b>pendek</b>.' : ''}</div>`;
      return h;
    },
    kunci: '<ol class="tx-kunci"><li>Terputus? <b>Ya → tan</b></li><li>Garis tengah di mana? <b>Itu c</b></li><li>Jarak garis tengah ke puncak? <b>Itu a</b></li><li>Berapa kitaran dalam 360°? <b>Itu b (sin dan kos)</b></li><li>Pada 0°, mula di garis tengah <b>→ sin</b>. Mula di puncak <b>→ kos</b></li></ol>',
    kuiz: [
      [['sin'], ['kos'], ['tan'], ['sin', 2]], [['kos'], ['sin'], ['kos', 1, 2], ['tan']], [['sin', 2], ['sin', 1, 2], ['sin', 1, 1, 2], ['kos', 2]], [['sin', 1, 2], ['sin', 2], ['sin', 1, .5], ['kos', 1, 2]],
      [['kos', 1, 1, -2], ['kos', 1, 2], ['kos', 2], ['kos', 1, 1, 2]], [['kos', 3, 2], ['kos', 2, 3], ['sin', 3, 2], ['kos', 3, 1, 2]], [['sin', 2, 1, 1], ['sin', 1, 2, 1], ['sin', 2, 1, -1], ['kos', 2, 1, 1]], [['tan'], ['sin'], ['tan', 1, 2], ['kos']]
    ].map(o => { const q = z(...o[0]), { f, a, b, c } = q; return { z: q, opsi: o.map(x => pers(...Object.values(z(...x)))), sebab: f === 'tan' ? `Graf **terputus**, jadi tan. Ia berulang setiap ${dj(tempoh(f, b))}.` : `Garis tengah y = ${nm(c)}, jarak ke puncak ${nm(a)} dan ada ${nm(b)} kitaran. Pada 0° graf bermula di ${f === 'sin' ? 'garis tengah, jadi sin' : 'puncak, jadi kos'}.` }; }),
    kuizAdegan(q, sudah) {
      const A = graf(q.z, 'abc', !sudah);
      if (sudah) return A;
      const L = A.lukis, n = A.F.length, P0 = q.z, had = P0.f === 'tan' ? 4 : Math.max(3, Math.ceil(P0.a + Math.abs(P0.c)) + .4), P = paksi(44, 452, 156, 142 / had, had, 'gb4');
      return { F: [{ c: 'Ini graf apa? Pilih persamaan yang betul.', d: 1 }], lukis: () => P.s + (P0.f === 'tan' ? asimptot(P, P0.b) : '') + lengkung(P, P0.f, P0.a, P0.b, P0.c, 'tx-garis1'), atas: () => '<span>y = ?</span>', label: 'Graf fungsi trigonometri untuk dikenal pasti' };
    },
    sebut: s => s.replace(/\bsin\b/g, 'sain').replace(/\bkos\b/g, 'kos').replace(/\btan\b/g, 'tan').replace(/−∞/g, 'negatif infiniti').replace(/∞/g, 'infiniti').replace(/y = −/g, 'y = negatif ')
  };
  window.ANIM = Object.assign(window.ANIM || {}, { trigonometri: (el, N, t) => window.ANIM.teras(el, N, K, t), _trig: { K, pers, FN, tempoh, graf, bulatan } });
})();
