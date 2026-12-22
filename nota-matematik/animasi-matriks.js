// Animasi operasi matriks (Matematik T5 Bab 2.2). Perlu animasi-teras.js.
// Rujukan utama: Buku Teks Matematik KSSM Tingkatan 5, m/s 42–64.
(function () {
  const W = 480, H = 330, f1 = v => v.toFixed(1), bul = n => Math.round(n * 1e6) / 1e6 + 0;
  const nm = n => String(bul(Math.round(n * 100) / 100)).replace('-', '−').replace(/^(−?\d+)(\d{3})$/, '$1 $2'), kr = n => n < 0 ? `(${nm(n)})` : nm(n);
  const ep = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
  const pec = (a, b) => { const g = ep(a, b) || 1; a /= g; b /= g; if (b < 0) { a = -a; b = -b; } return b === 1 ? nm(a) : `${a < 0 ? '−' : ''}${Math.abs(a)}/${b}`; };
  const lembut = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), sel = (u, a, b) => lembut((u - a) / (b - a)), lp = (a, b, t) => a + (b - a) * t;
  const teks = (x, y, t, c = '', sz = 0, op = 1) => op <= 0 ? '' : `<text class="tx-t ${c}" x="${f1(x)}" y="${f1(y)}" text-anchor="middle"${sz ? ` style="font-size:${sz}px"` : ''}${op < 1 ? ` opacity="${f1(op)}"` : ''}>${t}</text>`;
  const kotak = (x, y, w, h, c, op = 1) => op <= 0 ? '' : `<rect class="${c}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" opacity="${f1(op)}"/>`;
  const html = M => `<span class="mx">${M.map(r => `<span class="mr">${r.map(x => `<i>${typeof x === 'number' ? nm(x) : x}</i>`).join('')}</span>`).join('')}</span>`;
  const pr = M => `${M.length} × ${M[0].length}`;

  // Satu matriks: x = tepi kiri, cy = tengah menegak
  function susun(M, sz) { const cw = M[0].map((_, j) => Math.max(sz * 1.35, Math.max(...M.map(r => String(typeof r[j] === 'number' ? nm(r[j]) : r[j]).length)) * sz * .6 + sz * .55)); return { M, sz, cw, w: cw.reduce((a, b) => a + b, 0) + sz * .5, rh: sz * 1.55 }; }
  function letak(S, x, cy) { const n = S.M.length, h = n * S.rh, y0 = cy - h / 2; let X = x + S.sz * .25; const cx = S.cw.map(w => { const c = X + w / 2; X += w; return c; }); return { ...S, x, cy, h, y0, px: j => cx[j], py: i => y0 + (i + .5) * S.rh + S.sz * .36 }; }
  function lukisM(P, kelas, tunjuk = () => 1) {
    const { x, w, y0, h, sz } = P, k = sz * .34; let s = `<path class="tx-kur" d="M${f1(x + k)} ${f1(y0)}Q${f1(x - k * .5)} ${f1(P.cy)} ${f1(x + k)} ${f1(y0 + h)}M${f1(x + w - k)} ${f1(y0)}Q${f1(x + w + k * .5)} ${f1(P.cy)} ${f1(x + w - k)} ${f1(y0 + h)}"/>`;
    P.M.forEach((r, i) => r.forEach((v, j) => { s += teks(P.px(j), P.py(i), typeof v === 'number' ? nm(v) : v, kelas, sz, tunjuk(i, j)); })); return s;
  }
  const baris = (P, i, c, op) => kotak(P.x + 3, P.y0 + i * P.rh + 2, P.w - 6, P.rh - 4, c, op), lajur = (P, j, c, op) => kotak(P.px(j) - P.cw[j] / 2 + 2, P.y0 + 1, P.cw[j] - 4, P.h - 2, c, op), petak = (P, i, j, c, op) => kotak(P.px(j) - P.cw[j] / 2 + 2, P.y0 + i * P.rh + 2, P.cw[j] - 4, P.rh - 4, c, op);
  // Susun beberapa matriks dan tanda di tengah kanvas
  function sebaris(bhg, cy, maks = 25) {
    let sz = maks, L, jum; do { L = bhg.map(b => typeof b === 'string' ? { t: b, w: Math.max(sz * 1.3, b.length * sz * .62 + sz * .5) } : susun(b, sz)); jum = L.reduce((a, b) => a + b.w, 0); sz -= .5; } while (jum > W - 16 && sz > 11);
    sz += .5; let x = (W - jum) / 2; return L.map(b => { const o = b.t !== undefined ? { t: b.t, x: x + b.w / 2, cy, sz } : letak(b, x, cy); x += b.w; return o; });
  }
  const tanda = o => teks(o.x, o.cy + o.sz * .36, o.t, '', o.sz);

  // ---------- Tambah / tolak ----------
  function tambah(A, B, op) {
    if (pr(A) !== pr(B)) {
      const L = sebaris([A, op, B], 110);
      return { label: 'Dua matriks yang berlainan peringkat', atas: () => `<span>A ${op} B</span>`, F: [{ c: `Semak peringkat dahulu. A ialah **${pr(A)}** dan B ialah **${pr(B)}**.`, d: 2600 }, { c: `Peringkat **tidak sama**, jadi matriks ini **tidak boleh** ditambah atau ditolak.`, d: 2400 }],
        lukis: (i, u) => lukisM(L[0], 'o1') + tanda(L[1]) + lukisM(L[2], 'o2') + teks(L[0].x + L[0].w / 2, 205, pr(A), 'o', 20) + teks(L[2].x + L[2].w / 2, 205, pr(B), 'o', 20) + (i ? teks(W / 2, 285, '✗ Tidak boleh', 'r', 28, sel(u, 0, .4)) : '') };
    }
    const C = A.map((r, i) => r.map((v, j) => bul(op === '+' ? v + B[i][j] : v - B[i][j]))), L = sebaris([A, op, B, '=', C], 105), sel2 = []; C.forEach((r, i) => r.forEach((v, j) => sel2.push([i, j])));
    const F = [{ c: `Kedua-dua matriks **${pr(A)}**, peringkat sama. Boleh ${op === '+' ? 'ditambah' : 'ditolak'}.`, d: 2200 }, ...sel2.map(([i, j]) => ({ c: `Baris ${i + 1}, lajur ${j + 1}: ${nm(A[i][j])} ${op} ${kr(B[i][j])} = **${nm(C[i][j])}**.`, d: 2400 })), { c: `${op === '+' ? 'Tambah' : 'Tolak'} **unsur yang sepadan** sahaja. Peringkat jawapan kekal **${pr(A)}**.`, d: 1800 }];
    return { F, label: `Matriks ${op === '+' ? 'ditambah' : 'ditolak'}`, atas: () => `<span>A ${op} B</span>`, hasil: C, lukis: (k, u) => {
      const [i, j] = sel2[k - 1] || []; let s = ''; if (sel2[k - 1]) s += petak(L[0], i, j, 'tx-kb') + petak(L[2], i, j, 'tx-kl') + petak(L[4], i, j, 'tx-kh', sel(u, .75, .95));
      s += lukisM(L[0], 'o1') + tanda(L[1]) + lukisM(L[2], 'o2') + tanda(L[3]) + lukisM(L[4], 'r', (a, b) => { const n = sel2.findIndex(z => z[0] === a && z[1] === b) + 1; return n < k ? 1 : n === k ? sel(u, .9, 1) : 0; });
      if (sel2[k - 1]) { const t = sel(u, .05, .4), y = 255, v = [A[i][j], B[i][j]], X = [150, 240]; s += teks(lp(L[0].px(j), X[0], t), lp(L[0].py(i), y, t), nm(v[0]), 'o1', 28) + teks(195, y, op, '', 28, sel(u, .35, .45)) + teks(lp(L[2].px(j), X[1], t), lp(L[2].py(i), y, t), kr(v[1]), 'o2', 28) + teks(290, y, '=', '', 28, sel(u, .45, .55)); const g = sel(u, .72, .95); if (u > .5 && u < .97) s += teks(lp(345, L[4].px(j), g), lp(y, L[4].py(i), g), nm(C[i][j]), 'r', lp(30, L[4].sz, g), sel(u, .5, .6)); }
      if (k === F.length - 1) s += teks(W / 2, 240, `(${pr(A)}) ${op} (${pr(B)}) = (${pr(C)})`, 'o', 24, sel(u, 0, .3)) + teks(W / 2, 285, '✓ unsur sepadan', 'h', 22, sel(u, .3, .6));
      return s; } };
  }
  // ---------- Darab skalar ----------
  function skalar(k, A) {
    const C = A.map(r => r.map(v => bul(v * k))), L = sebaris([k === .5 ? '½' : nm(k), A, '=', C], 105, 27), S = []; C.forEach((r, i) => r.forEach((v, j) => S.push([i, j]))); const kt = k === .5 ? '½' : nm(k);
    return { hasil: C, label: 'Matriks didarab dengan nombor', atas: () => `<span>${kt} × A</span>`, F: [{ c: `Nombor **${kt}** di luar mesti didarab dengan **setiap** unsur di dalam.`, d: 2400 }, ...S.map(([i, j]) => ({ c: `${kt} × ${kr(A[i][j])} = **${nm(C[i][j])}**.`, d: 2200 })), { c: `Semua unsur sudah didarab. Peringkat kekal **${pr(A)}**.`, d: 1600 }],
      lukis: (n, u) => { const z = S[n - 1]; let s = z ? petak(L[1], ...z, 'tx-kb') + petak(L[3], ...z, 'tx-kh', sel(u, .5, .8)) : ''; s += tanda(L[0]) + lukisM(L[1], 'o1') + tanda(L[2]) + lukisM(L[3], 'r', (a, b) => { const m = S.findIndex(q => q[0] === a && q[1] === b) + 1; return m < n ? 1 : m === n ? sel(u, .7, .9) : 0; });
        if (z) { const t = sel(u, 0, .4), X = lp(L[0].x, L[1].px(z[1]), t), Y = lp(L[0].cy, L[1].py(z[0]) + (z[0] ? 1 : -1) * L[1].sz * 1.1, t); s += teks(X, Y, kt, 'o', 22, 1 - sel(u, .6, .8)) + teks(W / 2, 255, `${kt} × ${kr(A[z[0]][z[1]])} = ${nm(C[z[0]][z[1]])}`, '', 28, sel(u, .35, .55)); } if (n > S.length) s += teks(W / 2, 255, '✓ semua unsur didarab', 'h', 24, sel(u, 0, .4)); return s; } };
  }
  // ---------- Darab dua matriks ----------
  const darabM = (A, B) => A.map(r => B[0].map((_, k) => bul(r.reduce((s, v, j) => s + v * B[j][k], 0))));
  function darab(A, B, nA, nB, nota) {
    const boleh = A[0].length === B.length, m = A.length, n = A[0].length, p = B[0].length;
    const semakP = (u, y = 235) => { const x = [120, 195, 285, 360], n2 = B.length; let s = teks(x[0], y, m, '', 30) + teks(157, y, '×', '', 26) + teks(x[1], y, n, boleh ? 'h' : 'r', 30) + teks(x[2], y, n2, boleh ? 'h' : 'r', 30) + teks(322, y, '×', '', 26) + teks(x[3], y, p, '', 30); const t = sel(u, .3, .6);
      s += `<path class="${boleh ? 'tx-ls' : 'tx-lt'}" opacity="${f1(t)}" d="M${x[1]} ${y + 10}q45 30 90 0"/>` + teks(240, y + 46, boleh ? 'sama ✓ boleh darab' : 'tidak sama ✗', boleh ? 'h' : 'r', 18, t); if (boleh) s += `<path class="tx-lo" opacity="${f1(sel(u, .65, .9))}" d="M${x[0]} ${y - 28}q120 -40 240 0"/>` + teks(240, y - 58, `jawapan ${m} × ${p}`, 'o', 18, sel(u, .65, .9)); return s; };
    if (!boleh) { const L = sebaris([A, '×', B], 80); return { label: 'Pendaraban yang tidak boleh dilakukan', atas: () => `<span>${nA}${nB}</span>`, F: [{ c: `Tulis peringkat: ${nA} ialah **${pr(A)}** dan ${nB} ialah **${pr(B)}**. Lihat dua nombor di **tengah**.`, d: 3400 }, { c: `Lajur ${nA} (**${n}**) tidak sama dengan baris ${nB} (**${B.length}**). Pendaraban **tidak boleh** dilakukan.`, d: 2400 }], lukis: (i, u) => lukisM(L[0], 'o1') + tanda(L[1]) + lukisM(L[2], 'o2') + semakP(i ? 1 : u) }; }
    const C = darabM(A, B), L = sebaris([A, '×', B, '=', C], 80), S = []; for (let i = 0; i < m; i++) for (let k = 0; k < p; k++) S.push([i, k]);
    const F = [{ c: `Semak peringkat: (${pr(A)}) dan (${pr(B)}). Dua nombor di tengah **sama**, jadi boleh didarab. Jawapan berperingkat **${m} × ${p}**.`, d: 4600 }, ...S.map(([i, k]) => { const h = A[i].map((v, j) => bul(v * B[j][k])); return { c: `**Baris ${i + 1}** jabat tangan **lajur ${k + 1}**: ${A[i].map((v, j) => `${kr(v)}(${nm(B[j][k])})`).join(' + ')}${n > 1 ? ' = ' + h.map((x, q) => q ? kr(x) : nm(x)).join(' + ') : ''} = **${nm(C[i][k])}**.`, d: 5200 }; }), { c: `Siap! ${nA === nB ? nA + '²' : nA + nB} berperingkat **${m} × ${p}**. ${nota || ''}`, d: 2400 }];
    return { F, hasil: C, label: 'Pendaraban dua matriks', atas: () => `<span>${nA === nB ? nA + '²' : nA + nB}</span>`, lukis: (q, u) => {
      const z = S[q - 1]; let s = ''; if (z) s += baris(L[0], z[0], 'tx-kb', sel(u, 0, .1)) + lajur(L[2], z[1], 'tx-kl', sel(u, 0, .1)) + petak(L[4], ...z, 'tx-kh', sel(u, .8, .95));
      s += lukisM(L[0], 'o1') + tanda(L[1]) + lukisM(L[2], 'o2') + tanda(L[3]) + lukisM(L[4], 'r', (a, b) => { const e = S.findIndex(w => w[0] === a && w[1] === b) + 1; return e < q ? 1 : e === q ? sel(u, .95, 1) : 0; });
      if (q === 0) s += semakP(u);
      if (z) { // pasangan jabat tangan
        const [i, k] = z, lb = Math.min(150, (W - 30) / n), x0 = W / 2 - lb * (n - 1) / 2, pj = Math.max(...A[i].map((v, j) => nm(v).length + nm(B[j][k]).length)) + 5, fz = Math.min(26, (lb - 24) / (pj * .58)), y = 205;
        for (let j = 0; j < n; j++) { const a = .1 + j * .16, t = sel(u, a, a + .18), X = x0 + j * lb, na = `(${nm(A[i][j])})`, nb = `(${nm(B[j][k])})`, wa = na.length * fz * .29, wb = nb.length * fz * .29; s += teks(lp(L[0].px(j), X - wa, t), lp(L[0].py(i), y, t), na, 'o1', fz, t > 0 ? 1 : 0) + teks(lp(L[2].px(k), X + wb, t), lp(L[2].py(j), y, t), nb, 'o2', fz, t > 0 ? 1 : 0); if (j) s += teks(X - lb / 2, y, '+', '', fz, t); s += teks(X, y + 46, (j ? kr : nm)(A[i][j] * B[j][k]), '', fz, sel(u, a + .18, a + .28)); if (j) s += teks(X - lb / 2, y + 46, '+', '', fz, sel(u, a + .18, a + .28)); }
        const g = sel(u, .78, .97); if (u < .97) s += teks(lp(W / 2, L[4].px(k), g), lp(300, L[4].py(i), g), (g ? '' : '= ') + nm(C[i][k]), 'r', lp(30, L[4].sz, g), sel(u, .62, .7));
      }
      if (q > S.length) s += teks(W / 2, 225, `(${m} × ${n})(${n} × ${p}) = (${m} × ${p})`, 'o', 26, sel(u, 0, .3)) + teks(W / 2, 275, '✓ baris × lajur, kemudian tambah', 'h', 20, sel(u, .3, .6));
      return s; } };
  }
  // ---------- Matriks songsang ----------
  function songsang({ a, b, c, d }) {
    const D = bul(a * d - b * c), P = letak(susun([[a, b], [c, d]].map(r => r.map(x => x)), 34), 0, 0), w = P.w, L = letak(susun([[Math.max(...[a, b, c, d].map(Math.abs)) > 9 ? -88 : -8, -8], [-8, -8]], 34), W / 2 - w / 2 - 12, 112);
    const T = [[0, 0, a], [0, 1, b], [1, 0, c], [1, 1, d]], inv = [[pec(d, D), pec(-b, D)], [pec(-c, D), pec(a, D)]];
    const F = [{ c: 'Matriks 2 × 2. Namakan unsurnya **a, b, c dan d**.', d: 2200 }, { c: `Cari penentu: **ad − bc** = ${nm(a)}(${nm(d)}) − ${kr(b)}(${nm(c)}) = ${nm(a * d)} − ${kr(bul(b * c))} = **${nm(D)}**.`, d: 4200 }];
    if (!D) F.push({ c: 'Penentu ialah **0**. Kita tidak boleh bahagi dengan 0, jadi matriks songsang **tidak wujud**.', d: 2600 });
    else F.push({ c: '**Kanan tukar tempat**: a dan d bertukar kedudukan.', d: 2800 }, { c: '**Kiri tukar tanda**: b dan c didarab dengan −1.', d: 2600 }, { c: `Darab dengan **1 ÷ penentu**, iaitu ${pec(1, D)}.`, d: 2600 }, { c: 'Inilah **A⁻¹**. Semak: A × A⁻¹ mesti memberi matriks identiti, I.', d: 2400 });
    return { F, label: 'Mencari matriks songsang', D, inv, atas: i => `<span>${i >= 5 ? 'A⁻¹' : 'A'}</span>`, lukis: (i, u) => {
      const g = k => i > k ? 1 : i === k ? lembut(u) : 0, tk = g(2), ts = D ? g(3) : 0, t2 = D ? tk : 0; let s = '';
      if (i === 5) { const Q = sebaris([['A⁻¹'].join(''), '=', inv], 115, 32); return tanda(Q[0]) + tanda(Q[1]) + lukisM(Q[2], 'r') + teks(W / 2, 270, 'A A⁻¹ = A⁻¹ A = I', 'h', 24, sel(u, .3, .6)); }
      const kur = letak({ ...L }, L.x, L.cy); s += lukisM({ ...kur, M: [[0, 0], [0, 0]] }, '', () => 0);
      if (i === 1) { const t1 = sel(u, 0, .3), q2 = sel(u, .35, .65), ps = (p, q, t, c) => `<path class="${c}" d="M${f1(p[0])} ${f1(p[1])}L${f1(lp(p[0], q[0], t))} ${f1(lp(p[1], q[1], t))}"/>`, z = (r, k) => [L.px(k), L.py(r) - 12]; s += ps(z(0, 0), z(1, 1), t1, 'tx-ls tb') + ps(z(0, 1), z(1, 0), q2, 'tx-lt tb'); s += teks(150, 235, `ad = ${nm(a * d)}`, 'h', 24, t1) + teks(330, 235, `bc = ${nm(b * c)}`, 'r', 24, q2) + teks(W / 2, 290, `penentu = ${nm(a * d)} − ${kr(bul(b * c))} = ${nm(D)}`, 'o', 26, sel(u, .7, .85)); }
      T.forEach(([r, k, v], n) => { const pep = n === 0 || n === 3; let X = L.px(k), Y = L.py(r); if (pep && t2) { X = lp(X, L.px(1 - k), t2); Y = lp(Y, L.py(1 - r), t2) - Math.sin(Math.PI * t2) * (n ? -26 : 26); } let vv = !pep && ts >= .5 ? -v : v; const sk = !pep && ts > 0 && ts < 1 ? 1 + .5 * Math.sin(Math.PI * ts) : 1; s += teks(X, Y, nm(vv), pep ? 'h' : 'r', 34 * sk); if (i === 0) s += teks(L.px(k) + (k ? 44 : -44), Y - 8, 'abcd'[n], 'o', 20, sel(u, .2 * n, .2 * n + .2)); });
      if (i === 2 && D) s += teks(W / 2, 260, 'kanan ↘ tukar tempat', 'h', 24); if (i === 3) s += teks(W / 2, 260, 'kiri ↙ tukar tanda', 'r', 24);
      if (i === 4) s += teks(lp(20, L.x - 44, lembut(u * 2)), L.cy + 12, pec(1, D), 'o', 32) + teks(W / 2, 260, `${pec(1, D)} × setiap unsur`, 'o', 24, sel(u, .4, .6));
      if (!D && i === 2) s += teks(W / 2, 262, '✗ Tiada matriks songsang', 'r', 28, sel(u, 0, .3));
      return s; } };
  }
  // ---------- Kaedah matriks ----------
  function kaedah(q) {
    const { a, b, c, d, p, r } = q, D = a * d - b * c, X = d * p - b * r, Y = -c * p + a * r, su = (k, v) => `${k === 1 ? '' : k === -1 ? '−' : nm(k)}${v}`, pers = (k, l, m) => `${su(k, 'x')} ${l < 0 ? '−' : '+'} ${su(Math.abs(l), 'y')} = ${nm(m)}`;
    const B1 = sebaris([[[a, b], [c, d]], [['x'], ['y']], '=', [[p], [r]]], 122, 20), B2 = sebaris([[['x'], ['y']], '=', pec(1, D), [[d, -b], [-c, a]], [[p], [r]]], 196, 20), B3 = sebaris([[['x'], ['y']], '=', pec(1, D), [[X], [Y]], '=', [[pec(X, D)], [pec(Y, D)]]], 272, 20);
    const L = (B, k = '') => B.map(o => o.t !== undefined ? tanda(o) : lukisM(o, k)).join('');
    return { D, jwb: [pec(X, D), pec(Y, D)], label: 'Kaedah matriks bagi persamaan linear serentak', atas: () => '<span>AX = B</span>',
      F: [{ c: `${q.cerita ? q.cerita + ' ' : ''}Tulis dua persamaan: **${pers(a, b, p)}** dan **${pers(c, d, r)}**.`, d: 3400 }, { c: 'Tukar kepada bentuk matriks. **Pekali** masuk ke matriks A, **nombor di kanan** masuk ke matriks B.', d: 3000 }, { c: `Pindahkan A menjadi **A⁻¹** di hadapan B. Penentu = ${nm(D)}.`, d: 3200 }, { c: `Darab baris dengan lajur: ${nm(d)}(${nm(p)}) + ${kr(-b)}(${nm(r)}) = **${nm(X)}** dan ${nm(-c)}(${nm(p)}) + ${kr(a)}(${nm(r)}) = **${nm(Y)}**.`, d: 3600 }, { c: `Darab dengan ${pec(1, D)}: **x = ${pec(X, D)}** dan **y = ${pec(Y, D)}**.${q.tutup ? ' ' + q.tutup : ''}`, d: 2600 }],
      lukis: (i, u) => { const o = k => i > k ? 1 : i === k ? sel(u, 0, .5) : 0, G = (k, s) => o(k) ? `<g opacity="${f1(o(k))}">${s}</g>` : ''; return G(0, teks(W / 2, 40, pers(a, b, p), 'o1', 24) + teks(W / 2, 72, pers(c, d, r), 'o1', 24)) + G(1, L(B1)) + G(2, L(B2)) + G(3, L(B3.slice(0, 4))) + G(4, L(B3.slice(4), 'r')); } };
  }

  const kes = (l, s, z) => ({ l, s, z }), C7 = [[10, 6, -8], [-11, 4, 7]], D7 = [[14, -3, -2], [5, 1, 9]], A16 = [[2, 3], [1, 5]], B16 = [[6, -7], [-2, 1]], G = [[4, 3]], E = [[5, -1, 0], [-4, 8, 7]], Fm = [[-2], [7]], C15 = [[8], [3]], D15 = [[-1, 2], [4, 5]];
  const TB = { t1: [[[1, 2], [3, 4]], [[5, 6], [7, 8]], '+'], t2: [C7, D7, '+'], t3: [[[9, 4], [2, 7]], [[3, 1], [5, 2]], '−'], t4: [[[4, -2], [0, 5]], [[-3, 6], [-1, -8]], '−'], t5: [[[3, 5], [1, 2]], [[4, 6, 1], [2, 0, 3]], '+'] };
  const SK = { s1: [[3, -1], [0, 4]], s2: [[2, -5], [-4, 1]], s3: [[4, -6], [2, 8]], s4: [[1, 0, 2], [-3, 5, 4]] };
  const DR = { d1: [[[1, 2], [3, 4]], [[5], [6]], 'A', 'B'], d2: [A16, B16, 'A', 'B', 'Bandingkan dengan BA.'], d3: [B16, A16, 'B', 'A', 'Hasilnya **berbeza** daripada AB. Tertib penting!'], d4: [G, E, 'G', 'E'], d5: [G, Fm, 'G', 'F', 'Hanya satu unsur.'], d6: [Fm, G, 'F', 'G', 'FG tidak sama dengan GF.'], d7: [[[1, 2, 3], [4, 5, 6]], [[1, 0], [2, 1], [0, 3]], 'A', 'B'], d8: [[[2, 1], [0, 3]], [[2, 1], [0, 3]], 'A', 'A', 'Kuasa dua matriks ialah A × A, bukan kuasa dua setiap unsur.'], d9: [[[4, 3], [2, 5]], [[1, 0], [0, 1]], 'A', 'I', 'Darab dengan matriks identiti I tidak mengubah A.'], d10: [[[5000, 4000], [2000, 6000]], [[1.5], [.82]], 'A', 'B', 'Pelaburan Khairil RM10 780 dan Mahmud RM7 920.'], d11: [C15, D15, 'C', 'D'] };
  const acak = (M, s) => { let x = s * 9301 + 49297; return M.map(r => r.map(() => { x = (x * 9301 + 49297) % 233280; return Math.floor(x / 233280 * 13) - 4; })); };
  const dr = z => { const [A, B, a, b, n] = DR[z.k]; if (!z.acak) return darab(A, B, a, b, n); const M = acak(A, +z.acak); return darab(M, a === b ? M : acak(B, +z.acak + 71), a, b, ''); };
  const inv = (a, b, c, d) => ({ a, b, c, d });
  const kz = (q, opsi, sebab, bina) => ({ q, opsi, sebab, bina });
  const K = {
    tajuk: 'Animasi: operasi matriks', rujukan: 'Rujukan: Buku Teks Matematik T5, m/s 42–64', vb: [W, H],
    tab: [['tambah', 'plus', 'Tambah, tolak'], ['skalar', 'keycap-10', 'Darab nombor'], ['darab', 'handshake', 'Darab matriks'], ['songsang', 'counterclockwise-arrows-button', 'Songsang'], ['kaedah', 'key', 'Kaedah matriks'], ['cam', 'thinking-face', 'Cuba jawab']],
    kes: {
      tambah: [kes('Tambah 2 × 2', 'Unsur sepadan', { k: 't1' }), kes('Tambah 2 × 3', 'Ada nombor negatif · m/s 43', { k: 't2' }), kes('Tolak 2 × 2', 'Tolak satu demi satu', { k: 't3' }), kes('Tolak nombor negatif', 'Tolak negatif jadi tambah', { k: 't4' }), kes('Tidak boleh', 'Peringkat berlainan', { k: 't5' })],
      skalar: [kes('2 × A', 'Nombor positif', { m: 's1', k: 2 }), kes('−3 × A', 'Nombor negatif', { m: 's2', k: -3 }), kes('½ × A', 'Pecahan', { m: 's3', k: .5 }), kes('4 × A', 'Matriks 2 × 3', { m: 's4', k: 4 })],
      darab: [kes('(2 × 2)(2 × 1)', 'Mula di sini', { k: 'd1' }), kes('(2 × 2)(2 × 2)', 'AB · m/s 51', { k: 'd2' }), kes('BA, tertib ditukar', 'Matriks sama, jawapan lain', { k: 'd3' }), kes('(1 × 2)(2 × 3)', 'GE · m/s 52', { k: 'd4' }), kes('(1 × 2)(2 × 1)', 'GF · m/s 52', { k: 'd5' }), kes('(2 × 1)(1 × 2)', 'FG · m/s 52', { k: 'd6' }), kes('(2 × 3)(3 × 2)', 'Tiga pasangan', { k: 'd7' }), kes('A²', 'A × A', { k: 'd8' }), kes('A × I', 'Matriks identiti', { k: 'd9' }), kes('Masalah saham', 'Contoh 20 · m/s 53', { k: 'd10' }), kes('Tidak boleh darab', '(2 × 1)(2 × 2) · m/s 51', { k: 'd11' })],
      songsang: [kes('Penentu 2', 'Contoh 23(b) · m/s 60', inv(3, 5, 2, 4)), kes('Ada nombor negatif', 'Contoh 24 · m/s 60', inv(2, -6, 1, -2)), kes('Penentu 1', 'Tiada pecahan', inv(2, 1, 5, 3)), kes('Penentu negatif', 'Hati-hati tanda', inv(1, 2, 3, 4)), kes('Tiada songsang', 'Penentu 0 · m/s 60', inv(1, 2, 4, 8))],
      kaedah: [kes('x − 2y = 1, 3x − 4y = 4', 'Contoh 28 · m/s 63', { a: 1, b: -2, c: 3, d: -4, p: 1, r: 4 }), kes('Harga tiket', 'Contoh 29 · m/s 64', { a: 2, b: 1, c: 5, d: 3, p: 32, r: 88, cerita: 'x = harga tiket kanak-kanak, y = harga tiket dewasa.', tutup: 'Tiket kanak-kanak RM8, tiket dewasa RM16.' }), kes('Pen dan buku', '3 pen + 2 buku = RM12', { a: 3, b: 2, c: 5, d: 4, p: 12, r: 22, cerita: 'x = harga pen, y = harga buku.', tutup: 'Pen RM2, buku RM3.' }), kes('Penentu negatif', '2x + 3y = 7, 4x + y = 9', { a: 2, b: 3, c: 4, d: 1, p: 7, r: 9 })]
    },
    bina(t, z) { return t === 'tambah' ? tambah(...TB[z.k]) : t === 'skalar' ? skalar(z.k, SK[z.m]) : t === 'darab' ? dr(z) : t === 'songsang' ? songsang(z) : kaedah(z); },
    panel(t, z, A, B) {
      const ing = s => `<div class="tx-ingat">${s}</div>`;
      if (t === 'tambah') return ing('<b>Syarat:</b> peringkat kedua-dua matriks mesti <b>sama</b>.') + ing('<b>Cara:</b> tambah atau tolak unsur di <b>tempat yang sama</b>. Macam menjumlahkan jualan kedai pada baris dan lajur yang sama.');
      if (t === 'skalar') return `<div class="tx-ubah">${B.langkah('Nombor k', 'k', z.k, -5, 5, z.k % 1 ? .5 : 1)}</div>` + ing('<b>Kesilapan biasa:</b> mendarab unsur pertama sahaja. Ingat, <b>semua</b> unsur dapat giliran.');
      if (t === 'darab') return `<div class="tx-kump"><small>Latihan tambahan</small><div>${B.cip('acak', 1 + Math.floor(Math.random() * 9999), 'Tukar nombor lain', false)}</div></div>` + ing('<b>1. Semak:</b> lajur pertama = baris kedua. (m × <b>n</b>)(<b>n</b> × p)') + ing('<b>2. Darab:</b> <b>baris</b> matriks pertama jabat tangan <b>lajur</b> matriks kedua, kemudian tambah.') + ing('<b>3. Letak:</b> baris i dengan lajur j memberi unsur di baris i, lajur j.');
      if (t === 'songsang') return `<div class="tx-huraian"><small>Penentu ad − bc</small><b>${nm(A.D)}</b><span>${A.D ? 'A⁻¹ = ' + html(A.inv) : 'Matriks songsang tidak wujud'}</span></div><div class="tx-ubah">${['a', 'b', 'c', 'd'].map(k => B.langkah(k, k, z[k], -9, 9)).join('')}</div>` + ing('<b>Penentu:</b> tangan kanan, tolak kiri.<br><b>Songsang:</b> kanan tukar tempat, kiri tukar tanda.');
      return `<div class="tx-huraian"><small>Jawapan</small><b>x = ${A.jwb[0]}, y = ${A.jwb[1]}</b></div>` + ing('<b>4 langkah:</b> tulis persamaan → bentuk matriks → darab A⁻¹ → nyatakan x dan y.') + ing('<b>Ingat:</b> A⁻¹ mesti di <b>hadapan</b> B. Jawapan akhir ialah nilai x dan y, bukan matriks sahaja.');
    },
    kunci: '',
    kuiz: [
      kz('Peringkat (2 × 3)(3 × 1) ialah?', ['2 × 1', '3 × 3', '1 × 2', 'Tidak boleh'], 'Nombor tengah sama (3). Ambil nombor luar: **2 × 1**.', () => darab([[1, 2, 3], [4, 5, 6]], [[1], [0], [2]], 'A', 'B')),
      kz(`Cari ${html([[1, 2], [3, 4]])}${html([[5], [6]])}`, [html([[17], [39]]), html([[23], [34]]), html([[5, 12], [15, 24]]), html([[39], [17]])], 'Baris 1: 1(5) + 2(6) = **17**. Baris 2: 3(5) + 4(6) = **39**.', () => darab([[1, 2], [3, 4]], [[5], [6]], 'A', 'B')),
      kz(`Cari ${html(G)}${html(Fm)}`, [html([[13]]), html([[-8, 21]]), html([[-8], [21]]), html([[29]])], '4(−2) + 3(7) = −8 + 21 = **13**. Peringkat 1 × 1.', () => darab(G, Fm, 'G', 'F')),
      kz(`C = ${html(C15)}, D = ${html(D15)}. Bolehkah CD didarab?`, ['Tidak boleh', 'Boleh, 2 × 1', 'Boleh, 2 × 2', 'Boleh, 1 × 2'], '(2 × 1)(2 × 2): nombor tengah 1 dan 2 **tidak sama**.', () => darab(C15, D15, 'C', 'D')),
      kz(`Cari penentu bagi ${html([[5, 2], [3, 4]])}`, ['14', '26', '−14', '23'], 'ad − bc = 5(4) − 2(3) = 20 − 6 = **14**.', () => songsang(inv(5, 2, 3, 4))),
      kz('Matriks manakah <b>tiada</b> songsang?', [html([[6, 3], [4, 2]]), html([[3, 5], [2, 4]]), html([[2, 1], [5, 3]]), html([[1, 2], [3, 4]])], '6(2) − 3(4) = 12 − 12 = **0**. Penentu sifar, tiada songsang.', () => songsang(inv(6, 3, 4, 2))),
      kz(`Cari songsang bagi ${html([[2, 1], [5, 3]])}`, [html([[3, -1], [-5, 2]]), html([[-2, 1], [5, -3]]), html([[3, 1], [5, 2]]), html([[2, -1], [-5, 3]])], 'Penentu = 6 − 5 = **1**. Kanan tukar tempat, kiri tukar tanda.', () => songsang(inv(2, 1, 5, 3))),
      kz(`Cari 3${html([[2, -1], [0, 4]])}`, [html([[6, -3], [0, 12]]), html([[6, -1], [0, 4]]), html([[5, 2], [3, 7]]), html([[6, 3], [0, 12]])], 'Darab **setiap** unsur dengan 3.', () => skalar(3, [[2, -1], [0, 4]]))
    ],
    kuizAdegan(q, sudah) { if (sudah) return q.bina(); return { F: [{ c: 'Kira dahulu di atas kertas, kemudian pilih jawapan.', d: 1 }], lukis: () => teks(W / 2, 175, '?', 'o', 120), atas: () => `<span class="tx-soal">${q.q}</span>`, label: 'Soalan matriks' }; },
    sebut: s => s.replace(/A⁻¹/g, 'A songsang').replace(/(\d)\(/g, '$1 darab (').replace(/\)\(/g, ') darab (').replace(/(\d+)\/(\d+)/g, '$1 per $2')
  };
  window.ANIM = Object.assign(window.ANIM || {}, { matriks: (el, N, t) => window.ANIM.teras(el, N, K, t), _mat: { K, TB, SK, DR, darabM, tambah, skalar, darab, songsang, kaedah, pec } });
})();
