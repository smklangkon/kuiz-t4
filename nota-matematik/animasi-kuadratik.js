// Animasi graf fungsi kuadratik (Matematik T4 Bab 1). Perlu animasi-teras.js.
// Rujukan utama: Buku Teks Matematik KSSM Tingkatan 4, m/s 7–25.
(function () {
  const W = 480, H = 330, f1 = v => v.toFixed(1), nm = n => String(Math.sign(n) * Math.round(Math.abs(n) * 100 + 1e-7) / 100 + 0).replace('-', '−'), kr = n => n < 0 ? `(${nm(n)})` : nm(n), p5 = n => n === .5 ? '½' : n === -.5 ? '−½' : nm(n);
  const lembut = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), sel = (u, a, b) => lembut((u - a) / (b - a));
  const F = (z, x) => z.a * x * x + z.b * x + z.c, puncak = z => { const h = -z.b / (2 * z.a); return [h, F(z, h)]; };
  const akar = z => { const D = z.b * z.b - 4 * z.a * z.c; if (D < -1e-9) return []; if (Math.abs(D) < 1e-9) return [-z.b / (2 * z.a)]; return [(-z.b - Math.sqrt(D)) / (2 * z.a), (-z.b + Math.sqrt(D)) / (2 * z.a)].sort((a, b) => a - b); };
  const suku = (k, v, awal) => k === 0 ? '' : (awal ? (k < 0 ? '−' : '') : k < 0 ? ' − ' : ' + ') + (Math.abs(k) === 1 && v ? '' : p5(Math.abs(k))) + v;
  const fx = (z, w = (k, s) => s) => { const { a, b, c } = z; return (a ? w('a', suku(a, 'x²', true)) : '') + (b ? w('b', suku(b, 'x', !a)) : '') + (c ? w('c', suku(c, '', !a && !b)) : '') || '0'; };
  const teks = (x, y, t, c = '', a = 'middle', op = 1) => op <= 0 ? '' : `<text class="tx-t ${c}" x="${f1(x)}" y="${f1(y)}" text-anchor="${a}"${op < 1 ? ` opacity="${f1(op)}"` : ''}>${t}</text>`;
  const ln = (a, b, c, d, k) => `<path class="${k}" d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}"/>`;
  const elok = r => { const p = 10 ** Math.floor(Math.log10(r)), m = r / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
  let bil = 0;
  function satah([x0, x1], [y0, y1], tik = true) {
    const L = 14, Rr = W - 22, A = 20, B = H - 10, px = x => L + (x - x0) / (x1 - x0) * (Rr - L), py = y => B - (y - y0) / (y1 - y0) * (B - A), sx = elok((x1 - x0) / 11), sy = elok((y1 - y0) / 9), id = 'kq' + (++bil % 50);
    let g = '', t = ''; for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) { g += `M${f1(px(x))} ${A}V${B}`; if (tik && Math.abs(x) > 1e-9 && px(x) < Rr - 8) t += `<text class="tx-tik" x="${f1(px(x))}" y="${f1(py(0) + 16)}" text-anchor="middle">${nm(x)}</text>`; } for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) { g += `M${L} ${f1(py(y))}H${Rr}`; if (tik && Math.abs(y) > 1e-9) t += `<text class="tx-tik" x="${f1(px(0) - 6)}" y="${f1(py(y) + 4.5)}" text-anchor="end">${nm(y)}</text>`; }
    return { px, py, x0, x1, y0, y1, id, s: `<clipPath id="${id}"><rect x="${L}" y="${A - 6}" width="${Rr - L}" height="${B - A + 12}"/></clipPath><path class="tx-grid" d="${g}"/><path class="tx-paksi" d="M${L} ${f1(py(0))}H${Rr + 8}M${f1(px(0))} ${B}V${A - 8}"/><path class="tx-hujung" d="M${Rr + 14} ${f1(py(0))}l-9 -4.5v9zM${f1(px(0))} ${A - 16}l-4.5 9h9z"/>${t}<text class="tx-tik" x="${f1(px(0) - 6)}" y="${f1(py(0) + 15)}" text-anchor="end">O</text><text class="tx-tik i" x="${Rr + 8}" y="${f1(py(0) - 9)}" text-anchor="middle">x</text><text class="tx-tik i" x="${f1(px(0) + 22)}" y="${A - 4}" text-anchor="middle">f (x)</text>` };
  }
  const garis = (P, z, k, had = 1) => { let d = ''; const n = 160, m = Math.max(2, Math.round(n * had)); for (let i = 0; i <= m; i++) { const x = P.x0 + (P.x1 - P.x0) * i / n; d += (i ? 'L' : 'M') + f1(P.px(x)) + ' ' + f1(Math.max(-2000, Math.min(2000, P.py(F(z, x))))); } return `<g clip-path="url(#${P.id})"><path class="${k}" d="${d}"/></g>`; };
  const titik = (P, x, y, t = '', c = 'tx-im', dx = 11, dy = -9, op = 1) => op <= 0 ? '' : `<g class="${c}" opacity="${f1(op)}"><circle class="isi" cx="${f1(P.px(x))}" cy="${f1(P.py(y))}" r="6"/>${t ? teks(P.px(x) + dx, P.py(y) + dy, t, 'b', dx < 0 ? 'end' : dx > 0 ? 'start' : 'middle') : ''}</g>`;
  const paksiS = (P, h, op = 1) => op <= 0 ? '' : `<g opacity="${f1(op)}">${ln(P.px(h), P.py(P.y1), P.px(h), P.py(P.y0), 'tx-cermin2')}</g>`;
  const kd = (x, y) => `(${nm(x)}, ${nm(y)})`, namaP = z => z.a > 0 ? 'minimum' : 'maksimum', ATAS = z => (i, on) => `<span>f (x) = ${fx(z, (k, s) => `<i class="p${k}${on === k ? ' on' : ''}">${s}</i>`)}</span>`;

  // ---------- Kesan a, b, c ----------
  function kesan(t, z) {
    const P = satah([-5.5, 5.5], [-9, 9]), asas = { a: t === 'a' ? 1 : z.a, b: t === 'b' ? 0 : z.b, c: t === 'c' ? 0 : z.c }, [h, k] = puncak(z), v = z[t], Fz = [{ c: `Mula dengan **f (x) = ${fx(asas)}**.`, d: 2200 }];
    if (t === 'a') Fz.push({ c: v === 1 ? '**a = 1**: graf tidak berubah.' : v < 0 ? `**a = ${p5(v)}** ialah negatif. Graf **terbalik** menjadi bentuk sedih, ∩.` : `**a = ${p5(v)}**: lengkok menjadi lebih **${v > 1 ? 'sempit' : 'lebar'}**.`, d: 3400 }, { c: `a ${v > 0 ? 'positif, graf senyum ∪ dan ada titik **minimum**' : 'negatif, graf sedih ∩ dan ada titik **maksimum**'}.${Math.abs(v) === 1 ? '' : ` Berbanding ${v < 0 ? '−x²' : 'x²'}, lengkoknya lebih ${Math.abs(v) > 1 ? 'sempit' : 'lebar'}.`}`, d: 2400 });
    if (t === 'b') Fz.push({ c: v === 0 ? '**b = 0**: graf tidak beranjak. Paksi simetri ialah **paksi-y**.' : `**b = ${nm(v)}**: graf bergerak. Paksi simetri berpindah ke **${h < 0 ? 'kiri' : 'kanan'}** paksi-y.`, d: 3400 }, { c: `Paksi simetri: x = −b ÷ 2a = ${nm(-v)} ÷ ${kr(2 * z.a)} = **${nm(h)}**. Titik ${namaP(z)} ialah **${kd(h, k)}**.`, d: 3000 });
    if (t === 'c') Fz.push({ c: v === 0 ? '**c = 0**: graf melalui asalan O.' : `**c = ${nm(v)}**: seluruh graf bergerak **${Math.abs(v)} unit ke ${v > 0 ? 'atas' : 'bawah'}**. Bentuknya tidak berubah.`, d: 3000 }, { c: `Pintasan-y ialah **${nm(v)}**, iaitu titik **(0, ${nm(v)})**. Tengok nombor yang tiada x!`, d: 2400 });
    return { F: Fz, z, label: 'Graf f(x) = ' + fx(z), atas: i => i ? ATAS(z)(i, t) : ATAS(asas)(i, ''), lukis: (i, u) => {
      const m = i > 1 ? 1 : i === 1 ? lembut(u) : 0, q = { ...z, [t]: asas[t] + (v - asas[t]) * m }; let s = P.s;
      if (i) s += garis(P, asas, 'tx-asal'); const V = Math.abs(q.a) > .02 ? puncak(q) : null;
      if (t === 'b' && V && i) s += paksiS(P, V[0]); s += garis(P, q, 'tx-garis1', i ? 1 : Math.max(.02, u));
      if (t === 'a' && i === 2) s += titik(P, h, k, namaP(z), 'tx-im', 12, z.a > 0 ? 36 : -10, sel(u, 0, .3));
      if (t === 'b' && i) s += titik(P, V[0], V[1], i === 2 ? kd(h, k) : '', 'tx-im', h < 0 ? -12 : 12, z.a > 0 ? (h ? 22 : 36) : -10) + (i === 2 ? teks(P.px(h) + 8, P.py(P.y1) + 14, `x = ${nm(h)}`, 'o', 'start') : '');
      if (t === 'c' && i) s += titik(P, 0, q.c, i === 2 ? `(0, ${nm(v)})` : '', 'tx-im2', 13, z.a > 0 ? 18 : -10);
      return s; } };
  }
  // ---------- Punca ----------
  function tingkap(z, luas = 1.35) { if (!akar(z).length) return [[-4, 4.6], z.a > 0 ? [-1.5, 9] : [-11, 1.6]]; const [h, k] = puncak(z), r = akar(z), dx = Math.max(2.5, ...(r.length === 2 ? [(r[1] - r[0]) / 2] : [2.2]), Math.abs(h) * .75) * luas, X = [Math.min(h - dx, -1), Math.max(h + dx, 1)], ys = [0, k, z.c], lo = Math.min(...ys), hi = Math.max(...ys), g = Math.max(3, hi - lo); return [X, [lo - g * .22, hi + g * .3]]; }
  function punca(z) {
    const r = akar(z), W2 = tingkap(z), P = satah(...W2), Fz = [{ c: `Ini graf **f (x) = ${fx(z)}**. Kita mahu cari punca bagi ${fx(z)} = 0.`, d: 2800 }];
    Fz.push({ c: 'Ikut titik di sepanjang graf. Cari tempat **y = 0**, iaitu tempat graf memotong **paksi-x**.', d: 4600 });
    if (z.fk) Fz.push({ c: `Semak dengan pemfaktoran: **${z.fk} = 0**.`, d: 2600 });
    Fz.push({ c: r.length === 2 ? `Graf memotong paksi-x di dua tempat. Punca ialah **x = ${nm(r[0])}** dan **x = ${nm(r[1])}**.` : r.length ? `Graf hanya **menyentuh** paksi-x di satu tempat. Punca ialah **x = ${nm(r[0])}**.` : 'Graf **tidak memotong** paksi-x. Jadi **tiada punca nyata**.', d: 2600 });
    return { F: Fz, z, label: 'Punca pada graf f(x) = ' + fx(z), atas: () => `<span>${fx(z)} = 0</span>`, lukis: (i, u) => {
      let s = P.s + garis(P, z, 'tx-garis1', i ? 1 : Math.max(.02, u)); const x = i === 1 ? P.x0 + (P.x1 - P.x0) * u : P.x1 + 1; if (i) r.forEach(q => { if (x >= q) s += `<circle class="tx-cincin" cx="${f1(P.px(q))}" cy="${f1(P.py(0))}" r="12"/>` + titik(P, q, 0, `x = ${nm(q)}`, 'tx-im2', r.length === 2 && q === r[0] ? -6 : 6, z.a > 0 ? 37 : -16); });
      if (i === 1) { const y = F(z, x); if (y >= P.y0 && y <= P.y1) s += ln(P.px(x), P.py(y), P.px(x), P.py(0), 'tx-ukur') + titik(P, x, y, '', 'tx-obj'); }
      return s; } };
  }
  // ---------- Lakar ----------
  function lakar(z) {
    const r = akar(z), [h, k] = puncak(z), x2 = z.a > 0 ? 2 : 1, P = satah(...tingkap(z), false), tambahan = !r.length, Fz = [
      { k: 'a', c: `**Langkah 1, bentuk.** a = ${nm(z.a)}, ${z.a > 0 ? 'positif. Graf senyum **∪**' : 'negatif. Graf sedih **∩**'}.`, d: 2600 },
      { k: 'c', c: `**Langkah 2, pintasan-y.** c = ${nm(z.c)}. Tanda titik **(0, ${nm(z.c)})**.`, d: 2400 },
      tambahan ? { k: 'x', c: `**Langkah 3, titik lain.** Graf tidak memotong paksi-x, jadi pilih x = ${x2}: f (${x2}) = ${nm(F(z, x2))}. Tanda **${kd(x2, F(z, x2))}**.`, d: 3200 } : { k: 'x', c: `**Langkah 3, pintasan-x.** ${fx(z)} = 0, ${z.fk} = 0. ${r.length === 2 ? `x = **${nm(r[0])}** atau x = **${nm(r[1])}**` : `x = **${nm(r[0])}** sahaja`}.`, d: 3400 },
      { k: 's', c: `**Langkah 4, titik ${namaP(z)}.** x = −b ÷ 2a = **${nm(h)}**. Titiknya **${kd(h, k)}**.`, d: 2800 },
      { k: 'g', c: 'Sambung semua titik dengan **lengkung licin**. Jangan guna pembaris!', d: 3400 }];
    return { F: Fz, z, label: 'Melakar graf f(x) = ' + fx(z), atas: i => ATAS(z)(i, ['a', 'c', '', 'b'][i]), lukis: (i, u) => {
      const g = n => i > n ? 1 : i === n ? sel(u, .1, .5) : 0; let s = P.s;
      if (i === 0) s += `<path class="tx-garis1" opacity="${f1(g(0))}" d="${z.a > 0 ? 'M170 95Q240 325 310 95' : 'M170 255Q240 25 310 255'}"/>`;
      if (g(3)) s += paksiS(P, h, g(3));
      if (i >= 4) s += garis(P, z, 'tx-garis1', Math.max(.02, i > 4 ? 1 : u));
      const kr = r.length === 2;
      if (!tambahan) r.forEach((q, n) => { s += titik(P, q, 0, nm(q), 'tx-obj', kr && !n ? -11 : 11, z.a > 0 ? 22 : -10, g(2)); }); else s += titik(P, x2, F(z, x2), kd(x2, F(z, x2)), 'tx-obj', 12, 5, g(2));
      if (Math.abs(h) > 1e-9 || !tambahan) s += titik(P, h, k, kr || !r.length ? kd(h, k) : '', 'tx-im', h < 0 ? -12 : 14, z.a > 0 ? 22 : -10, kr ? g(3) : 0);
      s += titik(P, 0, z.c, nm(z.c), 'tx-im2', h > 0 || !z.b ? -12 : 12, z.a > 0 ? 21 : -10, g(1)); return s; } };
  }

  const z = (a, b, c, fk) => ({ a, b, c, ...(fk ? { fk } : {}) }), kes = (s, q, l) => ({ l: l || 'f (x) = ' + fx(q), s, z: q });
  const cq = (a, b, c) => 'f (x) = ' + fx({ a, b, c });
  const K = {
    tajuk: 'Animasi: graf fungsi kuadratik', rujukan: 'Rujukan: Buku Teks Matematik T4, m/s 7–25', vb: [W, H],
    tab: [['a', 'grinning-face', 'Kesan a'], ['b', 'left-right-arrow', 'Kesan b'], ['c', 'up-down-arrow', 'Kesan c'], ['punca', 'bullseye', 'Cari punca'], ['lakar', 'pencil', 'Lakar graf'], ['cam', 'thinking-face', 'Cam yang mana?']],
    kes: {
      a: [kes('Lebih sempit', z(2, 0, 0)), kes('Lagi sempit', z(4, 0, 0)), kes('Lebih lebar', z(.5, 0, 0)), kes('Terbalik', z(-1, 0, 0)), kes('Terbalik dan sempit', z(-3, 0, 0)), kes('Terbalik dan lebar', z(-.5, 0, 0))],
      b: [kes('a > 0, b > 0: ke kiri · m/s 12', z(1, 4, 0)), kes('a > 0, b < 0: ke kanan · m/s 12', z(1, -4, 0)), kes('a > 0, b = 0: paksi-y', z(1, 0, 0)), kes('a < 0, b > 0: ke kanan · m/s 12', z(-1, 4, 0)), kes('a < 0, b < 0: ke kiri · m/s 12', z(-1, -4, 0)), kes('a < 0, b = 0: paksi-y', z(-1, 0, 0))],
      c: [kes('c positif, naik', z(1, 0, 3)), kes('c negatif, turun', z(1, 0, -4)), kes('Graf ∩ naik', z(-1, 0, 5)), kes('Graf ∩ turun', z(-1, 0, -3)), kes('Ada b, pintasan-y 3 · m/s 8', z(1, -4, 3)), kes('c = 0, melalui asalan', z(1, 2, 0))],
      punca: [kes('Dua punca, a > 0 · m/s 17', z(1, -1, -6, '(x − 3)(x + 2)')), kes('Dua punca, a < 0 · m/s 18', z(-1, 3, 4, '−(x − 4)(x + 1)')), kes('Punca perpuluhan · m/s 18', z(2, 5, -12, '(2x − 3)(x + 4)')), kes('Dua punca positif · m/s 21', z(1, -5, 6, '(x − 3)(x − 2)')), kes('Punca 0 dan 5 · m/s 23', z(1, -5, 0, 'x(x − 5)')), kes('Satu punca · m/s 24', z(1, -6, 9, '(x − 3)(x − 3)')), kes('Tiada punca, ∪ · m/s 25', z(1, 0, 1)), kes('Tiada punca, ∩ · m/s 25', z(-1, 0, -3))],
      lakar: [kes('Contoh 8(a) · m/s 24', z(1, -4, 3, '(x − 3)(x − 1)')), kes('Contoh 8(b) · m/s 24', z(1, -6, 9, '(x − 3)(x − 3)')), kes('Contoh 8(c) · m/s 24', z(-1, 2, 15, '−(x − 5)(x + 3)')), kes('Contoh 8(d) · m/s 24', z(-2, 0, 18, '−2(x + 3)(x − 3)')), kes('Contoh 9(a), tiada punca · m/s 25', z(1, 0, 1)), kes('Contoh 9(b), tiada punca · m/s 25', z(-1, 0, -3)), kes('Latihan 1.1g · m/s 25', z(2, 2, -24, '2(x + 4)(x − 3)')), kes('Latihan 1.1g · m/s 25', z(-2, 2, 40, '−2(x − 5)(x + 4)'))]
    },
    bina: (t, q) => t === 'punca' ? punca(q) : t === 'lakar' ? lakar(q) : kesan(t, q),
    panel(t, q, A, B) {
      const [h, k] = puncak(q), r = akar(q), jad = R => `<table class="tx-jad"><tbody>${R.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`;
      let s = `<div class="tx-huraian"><small>Fungsi</small><b>f (x) = ${fx(q)}</b></div>`;
      if (t === 'a') s += B.kump('Nilai a', [-4, -3, -2, -1, -.5, .5, 1, 2, 3, 4].map(v => `<button type="button" class="tx-cip" data-c="a" data-v="${v}" aria-pressed="${q.a == v}">${p5(v)}</button>`).join(''));
      if (t === 'b' || t === 'c') s += B.kump('Bentuk graf', `<button type="button" class="tx-cip" data-c="a" data-v="1" aria-pressed="${q.a > 0}">∪ a = 1</button><button type="button" class="tx-cip" data-c="a" data-v="-1" aria-pressed="${q.a < 0}">∩ a = −1</button>`) + `<div class="tx-ubah">${t === 'b' ? B.langkah('b', 'b', q.b, -6, 6, 2) : B.langkah('c', 'c', q.c, -7, 7)}</div>`;
      s += jad([['Bentuk', q.a > 0 ? '∪, a positif' : '∩, a negatif'], ['Pintasan-y', nm(q.c)], ['Paksi simetri', `x = ${nm(h)}`], [`Titik ${namaP(q)}`, kd(h, k)], ...(t === 'punca' || t === 'lakar' ? [['Punca', r.length ? r.map(x => 'x = ' + nm(x)).join(', ') : 'Tiada']] : [])]);
      return s + `<div class="tx-ingat"><b>Ingat:</b> ${({ a: 'a positif, graf <b>senyum</b>. a negatif, graf <b>sedih</b>. Tanpa mengira tanda, nombor makin besar, lengkok makin <b>sempit</b>.', b: 'Tanda a dan b <b>sama</b>, paksi simetri di <b>kiri</b>. Tanda <b>berbeza</b>, di <b>kanan</b>.', c: 'c ialah tempat graf memotong <b>paksi-y</b>. Lif graf: positif naik, negatif turun.', punca: 'Punca = pintasan-x. Mungkin ada dua, satu atau tiada titik potongan.', lakar: 'Wajib tunjuk: <b>bentuk</b>, <b>pintasan-y</b> dan <b>pintasan-x</b> (atau satu titik lain yang dilalui).' })[t]}</div>`;
    },
    kunci: '<ol class="tx-kunci"><li>Senyum atau sedih? <b>Tanda a</b></li><li>Potong paksi-y di mana? <b>Itu c</b></li><li>Paksi simetri di kiri atau kanan? <b>Bantu cari tanda b</b></li></ol>',
    kuiz: [
      [[1, 0, 2], [-1, 0, 2], [1, 0, -2], [1, 2, 0]], [[-1, 0, 4], [1, 0, 4], [-1, 0, -4], [1, 0, -4]], [[1, -4, 3], [1, 4, 3], [-1, 4, 3], [1, -4, -3]], [[-1, -4, 0], [-1, 4, 0], [1, 4, 0], [1, -4, 0]],
      [[1, 2, -3], [1, -2, -3], [1, 2, 3], [-1, 2, -3]], [[-1, 2, 3], [-1, -2, 3], [1, -2, 3], [-1, 2, -3]], [[1, 4, 4], [1, -4, 4], [-1, 4, 4], [1, 4, -4]], [[-1, 0, -2], [1, 0, -2], [-1, 0, 2], [-1, -2, 0]]
    ].map(o => { const q = z(...o[0]), [h] = puncak(q); return { z: q, opsi: o.map(x => cq(...x)), sebab: `Graf ${q.a > 0 ? '∪, jadi a positif' : '∩, jadi a negatif'}. Pintasan-y ialah ${nm(q.c)}. Paksi simetri x = ${nm(h)}.` }; }),
    kuizAdegan(q, sudah) {
      const Z = q.z, P = satah([-5.5, 5.5], [-7, 7]), [h, k] = puncak(Z);
      if (!sudah) return { F: [{ c: 'Ini graf fungsi yang mana?', d: 1 }], lukis: () => P.s + garis(P, Z, 'tx-garis1'), atas: () => '<span>f (x) = ?</span>', label: 'Graf fungsi kuadratik untuk dikenal pasti' };
      return { F: [{ c: Z.a > 0 ? 'Graf **∪**, jadi **a positif**.' : 'Graf **∩**, jadi **a negatif**.', d: 1800 }, { c: `Graf memotong paksi-y di **${nm(Z.c)}**, jadi **c = ${nm(Z.c)}**.`, d: 2200 }, { c: `Paksi simetri **x = ${nm(h)}**. ${Z.b === 0 ? 'Ia ialah paksi-y, jadi **b = 0**.' : `Ia di ${h < 0 ? 'kiri, jadi tanda b **sama** dengan a' : 'kanan, jadi tanda b **berbeza** daripada a'}.`}`, d: 2800 }], atas: i => ATAS(Z)(i, ['a', 'c', 'b'][i]), label: 'Sebab jawapan', lukis: (i, u) => P.s + (i > 1 ? paksiS(P, h, lembut(u * 2)) : '') + garis(P, Z, 'tx-garis1') + (i ? titik(P, 0, Z.c, nm(Z.c), 'tx-im2', 12, h > 0 ? (Z.a > 0 ? -8 : 20) : Z.a > 0 ? 20 : -8) : '') + (i > 1 && Z.b ? titik(P, h, k) : '') };
    },
    sebut: s => s.replace(/f \((x|\d)\)/g, 'f $1').replace(/−x/g, 'negatif x').replace(/−\(/g, 'negatif (').replace(/\)\(/g, ') darab (').replace(/∪|∩/g, '').replace(/y = 0/g, 'y sama dengan kosong').replace(/−b/g, 'negatif b')
  };
  // Nilai cip a ialah teks, tukar kepada nombor
  const B0 = K.bina, P0 = K.panel, no = q => { q.a = +q.a; return q; }; K.bina = (t, q) => B0(t, no(q)); K.panel = (t, q, A, B) => P0(t, no(q), A, B);
  window.ANIM = Object.assign(window.ANIM || {}, { kuadratik: (el, N, t) => window.ANIM.teras(el, N, K, t), _kua: { K, akar, puncak, fx, F } });
})();
