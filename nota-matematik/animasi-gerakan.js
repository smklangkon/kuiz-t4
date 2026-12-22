// Animasi graf gerakan (Matematik T4 Bab 7). Perlu animasi-teras.js.
// Rujukan utama: Buku Teks Matematik KSSM Tingkatan 4, m/s 184–208.
(function () {
  const W = 480, H = 400, f1 = v => v.toFixed(1), rd = n => Math.round(n * 1e6) / 1e6 + 0;
  const nm = n => String(rd(Math.round(n * 100) / 100)).replace('-', '−').replace(/^(−?\d+)(\d{3})$/, '$1 $2'), ngam = n => Math.abs(n * 100 - Math.round(n * 100)) < 1e-6, tiga = n => Math.abs(n * 3 - Math.round(n * 3)) < 1e-6;
  const num = n => { if (ngam(n) || !tiga(n)) return nm(n); const a = Math.abs(n), s = n < 0 ? '−' : ''; if (a < 10) return nm(n); return `${s}${Math.floor(a + 1e-9)}${Math.abs(a % 1 - 1 / 3) < 1e-6 ? '⅓' : '⅔'}`; };
  const pecahan = n => ngam(n) || !tiga(n) ? nm(n) : `${n < 0 ? '−' : ''}${Math.round(Math.abs(n) * 3)}/3`;
  const eqp = (n, unit) => `${ngam(n) || tiga(n) ? '=' : '≈'} **${pecahan(n)} ${unit}**`;
  const eq = (n, unit) => `${ngam(n) || (tiga(n) && Math.abs(n) >= 10) ? '=' : '≈'} **${num(n)} ${unit}**`;
  const lembut = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), sel = (u, a, b) => lembut((u - a) / (b - a)), kl = (x, a, b) => Math.max(a, Math.min(b, x));
  const teks = (x, y, t, c = '', a = 'middle', op = 1, sz = 0) => op <= 0 ? '' : `<text class="tx-t ${c}" x="${f1(x)}" y="${f1(y)}" text-anchor="${a}"${sz ? ` style="font-size:${sz}px"` : ''}${op < 1 ? ` opacity="${f1(op)}"` : ''}>${t}</text>`;
  const ln = (a, b, c, d, k, op = 1) => op <= 0 ? '' : `<path class="${k}" d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}"${op < 1 ? ` opacity="${f1(op)}"` : ''}/>`;
  const MASA = { jam: ['jam', 1, 'Masa (jam)'], minit: ['minit', 60, 'Masa (minit)'], s: ['saat', 1, 'Masa (saat)'] };

  // ---------- Data gerakan ----------
  // m: { j:'s'|'v', T:[masa], tu:unit masa, su:unit jarak, ken:kenderaan, A:tempat mula, B:tempat tamat, tl:label masa, had, lk }
  function baca(m, y) {
    const T = m.T, f = MASA[m.tu][1], vu = m.su === 'm' ? 'm/s' : 'km/j', au = vu === 'm/s' ? 'm/s²' : 'km/j²', n = T.length - 1, seg = []; let kum = m.j === 's' ? y[0] : 0;
    const S = [kum];
    for (let i = 0; i < n; i++) {
      const dt = T[i + 1] - T[i], h = dt / f, a = y[i], b = y[i + 1], ds = m.j === 's' ? b - a : (a + b) / 2 * h; kum += ds; S.push(kum);
      seg.push({ dt, h, a, b, ds, laju: m.j === 's' ? Math.abs(b - a) / h : null, v0: m.j === 's' ? (b - a) / h : a, v1: m.j === 's' ? (b - a) / h : b, pec: m.j === 'v' ? (b - a) / h : 0, arah: Math.sign(rd(b - a)) });
    }
    const G = { m, T, y, S, seg, n, f, vu, au, tn: MASA[m.tu][0], jum: seg.reduce((q, s) => q + Math.abs(s.ds), 0), masa: (T[n] - T[0]) / f };
    G.cari = t => { let i = 0; while (i < n - 1 && t > T[i + 1]) i++; const s = seg[i], k = kl((t - T[i]) / s.dt, 0, 1); return { i, k, v: Math.abs(s.v0 + (s.v1 - s.v0) * k), s: S[i] + (m.j === 's' ? s.ds * k : (s.v0 * k + (s.v1 - s.v0) * k * k / 2) * s.h), y: s.a + (s.b - s.a) * k, arah: m.j === 's' ? s.arah : 1 }; };
    G.vmax = Math.max(...seg.map(s => Math.max(Math.abs(s.v0), Math.abs(s.v1))), 1e-9); G.smax = Math.max(...S, 1e-9); return G;
  }
  const lajuKira = (G, s) => `${nm(Math.abs(s.ds))} ÷ ${G.f > 1 ? `(${nm(s.dt)}/60)` : nm(s.dt)}`, tempoh = (G, s) => `${nm(s.dt)} ${G.tn}`;
  const NAMA = { kereta: 'Kereta', bas: 'Bas', basikal: 'Basikal', pelari: 'Pelari', kapal: 'Kapal terbang' };
  const WARNA = ['turun', 'datar', 'naik'], kls = a => WARNA[a + 1];

  // ---------- Kenderaan, jalan dan meter laju ----------
  const roda = (x, r = 5) => `<circle cx="${x}" cy="0" r="${r}" class="gr-roda"/><circle cx="${x}" cy="0" r="${r * .4}" class="gr-rim"/>`;
  const KEN = {
    kereta: '<path class="gr-kd" d="M-24 -4q0 -8 8 -9l5 -8q2 -3 6 -3h11q4 0 7 4l5 7q7 1 7 9q0 2 -3 2h-43q-3 0 -3 -2z"/><path class="gr-cm" d="M-8 -13l3.5 -7h6v7zM4.500 -13v-7h3q2 0 3.500 2l3.500 5z"/>' + roda(-13) + roda(13),
    bas: '<rect class="gr-kd2" x="-30" y="-28" width="60" height="27" rx="5"/><path class="gr-cm" d="M-25 -23h10v9h-10zM-12 -23h10v9h-10zM1 -23h10v9h-10zM14 -23h11v9h-11z"/>' + roda(-17) + roda(17),
    basikal: '<circle cx="-11" cy="-3" r="8" class="gr-bg"/><circle cx="11" cy="-3" r="8" class="gr-bg"/><path class="gr-bg" d="M-11 -3L-4 -15H8L0 -3zM-4 -15L0 -3M8 -15L11 -3M6 -19h5"/><path class="gr-org" d="M-5 -17L1 -29L8 -19M-5 -17L2 -11L0 -3"/><circle cx="3" cy="-35" r="5" class="gr-kpl"/>',
    pelari: '<path class="gr-org" d="M0 -14L3 -27M0 -14L8 -7L4 2M0 -14L-6 -5L-14 -6M3 -26L10 -20L15 -24M3 -26L-5 -21L-8 -15"/><circle cx="5" cy="-34" r="5.500" class="gr-kpl"/>',
    kapal: '<path class="gr-kd2" d="M-30 -14L-34 -29h6l8 11h34q12 1 18 8q-5 6 -18 6h-36q-8 0 -8 -4z"/><path class="gr-kd" d="M-4 -9h12l-14 11h-6z"/>'
  };
  const R0 = 34, R1 = 352, YJ = 62, xj = (s, sm) => R0 + kl(s / sm, 0, 1) * (R1 - R0);
  const kend = (k, x, y, kiri, op = 1) => `<g transform="translate(${f1(x)} ${y})${kiri ? ' scale(-1 1)' : ''}"${op < 1 ? ` opacity="${op}"` : ''}>${KEN[k]}</g>`;
  const jalan = (A, B, tinggi = 0) => `<rect class="gr-jalan" x="8" y="${YJ - 3 - tinggi}" width="366" height="${13 + tinggi}" rx="4"/><path class="gr-garis" d="M14 ${YJ + 4 - tinggi / 2}H370"/>${teks(12, YJ + 27, A, 'gr-tmp', 'start')}${teks(370, YJ + 27, B, 'gr-tmp', 'end')}`;
  function meter(v, vmax, unit) { const cx = 428, cy = 50, r = 34, a = Math.PI * (1 - kl(v / vmax, 0, 1)), x = cx + Math.cos(a) * r * .74, y = cy - Math.sin(a) * r * .74; let t = ''; for (let i = 0; i <= 6; i++) { const b = Math.PI * i / 6; t += `M${f1(cx + Math.cos(b) * r * .82)} ${f1(cy - Math.sin(b) * r * .82)}L${f1(cx + Math.cos(b) * r * .97)} ${f1(cy - Math.sin(b) * r * .97)}`; }
    return `<path class="gr-mt" d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z"/><path class="gr-tk" d="${t}"/><path class="gr-jm" d="M${cx} ${cy}L${f1(x)} ${f1(y)}"/><circle cx="${cx}" cy="${cy}" r="4.500" class="gr-pt"/>${teks(cx, cy + 23, nm(Math.round(v * 10) / 10), 'gr-lj')}${teks(cx, cy + 39, unit, 'gr-un')}`; }

  // ---------- Paksi ----------
  const pilihTik = (a, had) => { const o = []; [...a].sort((p, q) => q.w - p.w).forEach(q => { if (o.every(z => Math.abs(z.p - q.p) >= had)) o.push(q); }); return o; };
  function paksi(G, [x0, y0, x1, y1], jenis, yv, ymax, xl = true) {
    const T = G.T, t0 = T[0], tN = T[G.n], px = t => x0 + (t - t0) / (tN - t0) * (x1 - x0), py = y => y1 - y / ymax * (y1 - y0 - 10);
    const tx = pilihTik(T.map((t, i) => ({ p: px(t), t: G.m.tl ? G.m.tl[i] : nm(t), w: i === G.n ? 9 : i ? 5 - i * .1 : 0 })).filter((q, i) => i || G.m.tl), G.m.tl ? 40 : 30), ty = pilihTik([...new Set(yv.map(v => rd(Math.abs(v))))].filter(v => v > 1e-9).map(v => ({ p: py(v), t: num(v), w: v })), 15);
    let s = `<path class="tx-grid" d="${T.slice(1).map(t => `M${f1(px(t))} ${y0}V${y1}`).join('')}${ty.map(q => `M${x0} ${f1(q.p)}H${x1}`).join('')}"/><path class="tx-paksi" d="M${x0} ${y0 - 8}V${y1}H${x1 + 10}"/><path class="tx-hujung" d="M${x1 + 17} ${y1}l-9 -4.500v9zM${x0} ${y0 - 16}l-4.500 9h9z"/>`;
    s += ty.map(q => teks(x0 - 7, q.p + 5, q.t, 'gr-tik', 'end')).join('') + tx.map(q => teks(q.p, y1 + 18, q.t, 'gr-tik')).join('') + (G.m.tl ? '' : teks(x0 - 7, y1 + 14, 'O', 'gr-tik', 'end'));
    s += teks(x0 + 9, y0 - 6, jenis === 's' ? `Jarak (${G.m.su})` : `Laju (${G.vu})`, 'gr-pk', 'start') + (xl ? teks(x1 + 17, y1 + 36, G.m.tl ? 'Waktu (sistem 24 jam)' : MASA[G.m.tu][2], 'gr-pk', 'end') : '');
    return { px, py, s, x0, y0, x1, y1 };
  }
  const KT = [58, 124, 446, 356]; // kotak graf tunggal
  const Ymax = y => Math.max(...y, 1e-9);
  // garis yang sudah dilalui sehingga masa t
  function laluan(G, P, t, kini) { let s = ''; for (let i = 0; i < G.n; i++) { if (t <= G.T[i] && i) break; const q = Math.min(t, G.T[i + 1]), k = (q - G.T[i]) / G.seg[i].dt, y = G.y[i] + (G.y[i + 1] - G.y[i]) * k; s += ln(P.px(G.T[i]), P.py(G.y[i]), P.px(q), P.py(y), `gr-g ${kls(G.seg[i].arah)}${kini === undefined || kini === i ? '' : ' pudar'}`); } return s; }
  const bulat = (x, y, c = '') => `<circle class="gr-ttk ${c}" cx="${f1(x)}" cy="${f1(y)}" r="6.500"/>`;
  const kepala = (G, t) => { const q = G.cari(t), d = t >= G.T[G.n]; return jalan(G.m.A, G.m.B) + kend(G.m.ken, xj(q.s, G.smax), YJ - 3, q.arah < 0) + meter(q.v, G.vmax, G.vu); };

  // ---------- 1. Graf jarak-masa ----------
  function adeganJ(G, F0) {
    const P = paksi(G, KT, 's', G.y, Ymax(G.y)), ken = G.m.nk || NAMA[G.m.ken], F = G.seg.map((s, i) => {
      const lalu = i && G.seg[i - 1].laju && s.laju ? (s.laju > G.seg[i - 1].laju + 1e-6 ? ' Garis lebih **curam**, jadi lebih **laju**.' : s.laju < G.seg[i - 1].laju - 1e-6 ? ' Garis lebih **landai**, jadi lebih **perlahan**.' : '') : '';
      if (!s.arah) return { c: `Garis **mendatar**. Jarak tidak berubah, jadi ${ken.toLowerCase()} **berhenti (pegun)** selama ${tempoh(G, s)}.`, d: 3200 };
      return { c: `Garis **${s.arah > 0 ? 'naik' : 'turun'}**. ${ken} bergerak ${s.arah > 0 ? '**menjauhi** tempat asal' : G.m.turun || '**balik** ke arah tempat asal'}. Laju = jarak ÷ masa = ${lajuKira(G, s)} ${eq(s.laju, G.vu)}.${lalu}`, d: 4600 };
    });
    F.push({ c: G.m.tutup && F0 !== 'ubah' ? G.m.tutup : `Ingat: **kecerunan** graf jarak-masa ialah **laju**. Jumlah jarak yang dilalui ialah **${num(G.jum)} ${G.m.su}**.`, d: 2600 });
    return { G, F, label: 'Graf jarak-masa', atas: () => `<span class="gr-tj">${G.m.nama || 'Graf jarak-masa'}</span>`, lukis: (i, u) => {
      const s = G.seg[i], t = s ? G.T[i] + s.dt * Math.min(1, u / .66) : G.T[G.n], q = G.cari(t); let g = kepala(G, t) + P.s; const x = P.px(t), y = P.py(q.y);
      if (s && u < .66) g += ln(x, y, x, P.y1, 'gr-pandu') + ln(P.x0, y, x, y, 'gr-pandu');
      if (s && u >= .6) { const o = sel(u, .62, .8), a = [P.px(G.T[i]), P.py(s.a)], b = [P.px(G.T[i + 1]), P.py(s.b)], cx = (a[0] + b[0]) / 2; if (s.arah) { const yb = Math.max(a[1], b[1]), xv = s.arah > 0 ? b[0] : a[0], kn = xv + 90 > W, lebar = b[0] - a[0]; g += ln(a[0], yb, b[0], yb, 'gr-seg3', o) + ln(xv, a[1], xv, b[1], 'gr-seg3', o) + teks(cx, yb + (P.y1 - yb < 24 ? -7 : 18), tempoh(G, s), 'o gr-lb', 'middle', lebar > 46 ? o : 0) + teks(xv + (s.arah > 0 && !kn ? 7 : s.arah > 0 ? -7 : -7), (a[1] + b[1]) / 2 + (s.arah > 0 && kn ? 34 : 5), `${nm(Math.abs(s.ds))} ${G.m.su}`, 'o gr-lb', s.arah > 0 && !kn ? 'start' : 'end', xv - P.x0 > 60 || s.arah > 0 ? o : 0); } else g += teks(cx, a[1] - 12, 'berhenti', 'o gr-lb', 'middle', o); }
      g += laluan(G, P, t, s ? i : undefined) + bulat(x, y);
      return g; } };
  }
  // ---------- 2. Graf laju-masa ----------
  function adeganL(G, F0) {
    const P = paksi(G, KT, 'v', G.y, Ymax(G.y)), ken = G.m.nk || NAMA[G.m.ken], F = G.seg.map(s => {
      if (!s.arah) return { c: s.a ? `Garis **mendatar**. **Laju seragam** ${num(s.a)} ${G.vu} selama ${tempoh(G, s)}. Awas: ${ken.toLowerCase()} **masih bergerak**, bukan berhenti!` : `Laju **0**. ${ken} **berhenti** selama ${tempoh(G, s)}.`, d: 3600 };
      const kira = `(${nm(s.b)} − ${nm(s.a)}) ÷ ${G.f > 1 ? `(${nm(s.dt)}/60)` : nm(s.dt)}`;
      return { c: s.arah > 0 ? `Garis **naik**, laju **bertambah** dari ${num(s.a)} ke ${num(s.b)} ${G.vu}. **Pecutan** = ${kira} ${eqp(s.pec, G.au)}.` : `Garis **turun**, laju **berkurang** dari ${num(s.a)} ke ${num(s.b)} ${G.vu}. Kadar perubahan laju = ${kira} ${eqp(s.pec, G.au)}. Inilah **nyahpecutan**.`, d: 4800 };
    });
    F.push({ c: G.m.tutup && F0 !== 'ubah' ? G.m.tutup : 'Ingat: **kecerunan** graf laju-masa ialah **pecutan**. Garis turun bermaksud makin perlahan, **bukan** berpatah balik.', d: 2600 });
    return { G, F, label: 'Graf laju-masa', atas: () => `<span class="gr-tj">${G.m.nama || 'Graf laju-masa'}</span>`, lukis: (i, u) => {
      const s = G.seg[i], t = s ? G.T[i] + s.dt * Math.min(1, u / .75) : G.T[G.n], q = G.cari(t), x = P.px(t), y = P.py(q.y); let g = kepala(G, t) + P.s;
      if (s && u < .75) g += ln(x, y, x, P.y1, 'gr-pandu') + ln(P.x0, y, x, y, 'gr-pandu');
      g += laluan(G, P, t, s ? i : undefined) + bulat(x, y);
      const tunjuk = s ? [i] : G.seg.map((_, k) => k); tunjuk.forEach(k => { const z = G.seg[k], a = P.px(G.T[k]), b = P.px(G.T[k + 1]), lb = z.arah > 0 ? 'pecutan' : z.arah < 0 ? 'nyahpecutan' : z.a ? 'laju seragam' : 'berhenti', pjg = lb.length * 7.6, cx = kl((a + b) / 2, P.x0 + pjg / 2 + 4, W - pjg / 2 - 4), my = (P.py(z.a) + P.py(z.b)) / 2; const yy = z.arah ? P.y1 - 12 - (k % 2 && !s ? 18 : 0) : z.a ? my + 22 : my - 12; g += teks(cx, yy, lb, `gr-lb ${kls(z.arah)}`, 'middle', s ? sel(u, .75, .92) : 1); });
      return g; } };
  }
  // ---------- 3. Dua graf serentak ----------
  function adeganD(G, F0) {
    const s = G.m.j === 's', vy = G.seg.flatMap(z => [Math.abs(z.v0), Math.abs(z.v1)]), P1 = paksi(G, [62, 124, 446, 226], 's', G.S, G.smax, false), P2 = paksi(G, [62, 274, 446, 356], 'v', vy, G.vmax);
    const F = G.seg.map((z, i) => ({ d: 5200, c: s ? (!z.arah ? `**Berhenti.** Graf jarak-masa **mendatar**. Graf laju-masa berada di **0**.` : `Graf jarak-masa **${z.arah > 0 ? 'naik' : 'turun'} lurus**, jadi laju **tetap**: ${lajuKira(G, z)} ${eq(z.laju, G.vu)}. Graf laju-masa **mendatar**.${z.arah < 0 ? ' Arah sahaja yang berlawanan.' : ''}`) : z.arah > 0 ? `**Pecutan.** Graf laju-masa **naik lurus**. Graf jarak-masa **melengkung** dan makin curam.` : z.arah < 0 ? `**Nyahpecutan.** Graf laju-masa **turun lurus**. Graf jarak-masa masih naik, tetapi makin **landai**.` : `**Laju seragam.** Graf laju-masa **mendatar**. Graf jarak-masa **naik lurus**.` }));
    F.push({ c: G.m.tutup2 && F0 !== 'ubah' ? G.m.tutup2 : `Satu perjalanan, **dua graf**. Jumlah jarak **${num(G.jum)} ${G.m.su}** juga sama dengan **luas** di bawah graf laju-masa.`, d: 2800 });
    return { G, F, label: 'Graf jarak-masa dan graf laju-masa serentak', atas: () => `<span class="gr-tj">${G.m.nama || 'Dua graf serentak'}</span>`, lukis: (i, u) => {
      const z = G.seg[i], t = z ? G.T[i] + z.dt * Math.min(1, u / .85) : G.T[G.n], q = G.cari(t); let g = kepala(G, t) + P1.s + P2.s;
      for (let k = 0; k < G.n && (k === 0 || t > G.T[k]); k++) { const w = G.seg[k], e = Math.min(t, G.T[k + 1]), pd = z && k !== i ? ' pudar' : ''; let d = ''; for (let j = 0; j <= 24; j++) { const tt = G.T[k] + (e - G.T[k]) * j / 24, r = (tt - G.T[k]) / w.dt, S = G.S[k] + (s ? w.ds * r : (w.v0 * r + (w.v1 - w.v0) * r * r / 2) * w.h); d += (j ? 'L' : 'M') + f1(P1.px(tt)) + ' ' + f1(P1.py(S)); } const r = (e - G.T[k]) / w.dt, va = Math.abs(w.v0), vb = Math.abs(w.v0 + (w.v1 - w.v0) * r);
        g += `<path class="gr-g ${kls(w.arah)}${pd}" d="${d}"/>` + ln(P2.px(G.T[k]), P2.py(va), P2.px(e), P2.py(vb), `gr-g ${kls(w.arah)}${pd}`); if (s) g += teks((P2.px(G.T[k]) + P2.px(G.T[k + 1])) / 2, P2.py(va) + (va ? 18 : -9), va ? num(va) : 'berhenti', `gr-lb ${kls(w.arah)}`, 'middle', z && k === i ? sel(u, .3, .5) : 1); if (k && Math.abs(Math.abs(G.seg[k - 1].v1) - va) > 1e-9) g += ln(P2.px(G.T[k]), P2.py(Math.abs(G.seg[k - 1].v1)), P2.px(G.T[k]), P2.py(va), 'gr-pandu'); }
      const x = P1.px(t); g += ln(x, P1.py(q.s), x, P2.y1, 'gr-pandu') + bulat(x, P1.py(q.s)) + bulat(x, P2.py(q.v)); return g; } };
  }
  // ---------- 4. Luas = jarak ----------
  function adeganA(G, F0) {
    const P = paksi(G, KT, 'v', G.y, Ymax(G.y)), hm = z => G.f > 1 ? `(${nm(z.dt)}/60)` : nm(z.dt), rumus = z => !z.arah ? ['Segi empat tepat', `${hm(z)} × ${num(z.a)}`] : !z.a || !z.b ? ['Segi tiga', `½ × ${hm(z)} × ${num(z.a || z.b)}`] : ['Trapezium', `½ × ${hm(z)} × (${num(z.a)} + ${num(z.b)})`];
    const F = [{ c: `**Luas di bawah graf laju-masa = jarak.** ${G.n > 1 ? `Pecahkan kawasan ini kepada **${G.n} bentuk**.` : 'Lihat bentuk di bawah garis.'}${G.f > 1 ? ' Tukar minit kepada jam dahulu: ÷ 60.' : ''}`, d: 3200 }, ...G.seg.map((z, i) => { const [n, r] = z.a || z.b ? rumus(z) : ['Tiada luas', '0']; return { c: `**${n}.** Luas = ${r} ${eq(z.ds, G.m.su)}.`, d: 4600 }; })];
    const tepat = G.seg.every(z => ngam(z.ds)); F.push({ c: `Jumlah jarak ${G.n > 1 ? '= ' + G.seg.map(z => num(z.ds)).join(' + ') + ' ' : ''}${tepat ? eq(G.jum, G.m.su) : `≈ **${num(G.jum)} ${G.m.su}**`}. Laju purata = ${num(G.jum)} ÷ ${G.f > 1 ? `(${nm(G.T[G.n] - G.T[0])}/60)` : nm(G.masa)} ${eq((ngam(G.jum) ? G.jum : Math.round(G.jum * 100) / 100) / G.masa, G.vu)}.`, d: 3600 });
    return { G, F, label: 'Luas di bawah graf laju-masa', atas: () => `<span class="gr-tj">Luas di bawah graf = jarak</span>`, lukis: (i, u) => {
      const k = i - 1, t = i === 0 ? G.T[0] : k < G.n ? G.T[k] + G.seg[k].dt * Math.min(1, u / .7) : G.T[G.n]; let g = kepala(G, t) + P.s;
      G.seg.forEach((z, j) => { if (j > k) return; const e = j < k ? 1 : Math.min(1, u / .7), x0 = P.px(G.T[j]), x1 = P.px(G.T[j] + z.dt * e), ye = P.py(z.a + (z.b - z.a) * e), cx = (P.px(G.T[j]) + P.px(G.T[j + 1])) / 2 + (z.a && z.b ? 0 : z.arah > 0 ? 12 : z.arah < 0 ? -12 : 0), yt = P.y1 - Math.max(16, (P.y1 - (P.py(z.a) + P.py(z.b)) / 2) * .42); g += `<path class="gr-luas l${j % 3}" d="M${f1(x0)} ${P.y1}V${f1(P.py(z.a))}L${f1(x1)} ${f1(ye)}V${P.y1}Z"/>`; const o = j < k ? 1 : sel(u, .7, .9), lb = `${num(z.ds)} ${G.m.su}`, luas = P.px(G.T[j + 1]) - x0; g += teks(cx, yt + 5, lb, 'gr-lb', 'middle', o, luas < 78 ? 13 : 0); });
      g += laluan(G, P, G.T[G.n]); if (k >= 0 && k < G.n) { const q = G.cari(t); g += bulat(P.px(t), P.py(q.y)); } return g; } };
  }
  // ---------- 5. Laju purata ----------
  function adeganP(G) {
    const balik = G.seg.some(s => s.arah < 0), P = paksi(G, KT, 's', G.y, Ymax(G.y)), pr = G.jum / G.masa, henti = G.seg.filter(s => !s.arah).reduce((a, s) => a + s.dt, 0), T0 = G.T[0], TN = G.T[G.n], F = [
      { c: `Ini perjalanan sebenar. Laju berubah-ubah${henti ? ' dan ada masa berhenti' : ''}. Apakah **laju purata**?`, d: 5200 },
      { c: `**Jumlah jarak** = ${G.seg.filter(s => s.arah).map(s => nm(Math.abs(s.ds))).join(' + ')} = **${nm(G.jum)} ${G.m.su}**.${balik ? ' Jarak pergi dan balik **ditambah**, bukan ditolak.' : ''}`, d: 3200 },
      { c: `**Jumlah masa** = **${nm(TN - T0)} ${G.tn}**${G.f > 1 ? ` = ${nm(TN - T0)}/60 jam` : ''}.${henti ? ` Masa berhenti ${nm(henti)} ${G.tn} **mesti dikira**!` : ''}`, d: 3200 },
      { c: `Laju purata = ${nm(G.jum)} ÷ ${G.f > 1 ? `(${nm(TN - T0)}/60)` : nm(G.masa)} ${eq(pr, G.vu)}.`, d: 2800 },
      { c: balik ? `Maksudnya, kalau dia bergerak tetap pada **${num(pr)} ${G.vu}** tanpa berhenti, jarak **${nm(G.jum)} ${G.m.su}** siap dalam masa yang sama.` : `Lihat kenderaan **pudar**. Ia bergerak tetap pada **${num(pr)} ${G.vu}** dan **tiba serentak** dengan yang sebenar.`, d: 5600 }];
    return { G, F, pr, label: 'Laju purata daripada graf jarak-masa', atas: () => '<span class="gr-tj">Jumlah jarak ÷ jumlah masa</span>', lukis: (i, u) => {
      const main = i === 0 || (i === 4 && !balik), t = main ? T0 + (TN - T0) * Math.min(1, u / .94) : TN, q = G.cari(t), akhir = i >= 3; let g = '';
      if (i === 4 && !balik) { g += jalan(G.m.A, G.m.B) + kend(G.m.ken, xj(pr * (t - T0) / G.f, G.smax), YJ - 3, false, .38) + kend(G.m.ken, xj(q.s, G.smax), YJ - 3, false) + meter(q.v, G.vmax, G.vu); } else g += i === 4 ? jalan(G.m.A, G.m.B) + kend(G.m.ken, xj(q.s, G.smax), YJ - 3, true) + meter(pr, G.vmax, G.vu) : kepala(G, t);
      g += P.s + laluan(G, P, t);
      if (i === 1) { const o = sel(u, 0, .4); G.seg.forEach((s, k) => { if (s.arah) g += teks((P.px(G.T[k]) + P.px(G.T[k + 1])) / 2 + (s.arah > 0 ? -12 : 12), (P.py(s.a) + P.py(s.b)) / 2 - 8, `${nm(Math.abs(s.ds))} ${G.m.su}`, 'o gr-lb', s.arah > 0 ? 'end' : 'start', P.px(G.T[k + 1]) - P.px(G.T[k]) > 20 ? o : 0); }); }
      if (i === 2) { const o = sel(u, 0, .5), y = P.y1 - 9; g += ln(P.x0, y, P.x0 + (P.x1 - P.x0) * o, y, 'gr-seg3') + teks((P.x0 + P.x1) / 2, y - 9, `${nm(TN - T0)} ${G.tn}`, 'o gr-lb', 'middle', o); }
      if (akhir) { if (!balik) { const e = i === 3 ? lembut(u) : 1, sl = G.jum * e; g += ln(P.px(T0), P.py(0), P.px(T0 + (TN - T0) * e), P.py(sl), 'gr-pr') ; if (i === 4) g += bulat(P.px(t), P.py(pr * (t - T0) / G.f), 'hantu'); } g += teks(balik ? (P.x0 + P.x1) / 2 - 20 : P.x1 - 4, P.y1 - 14, `purata ${num(pr)} ${G.vu}`, 'gr-lb o2', balik ? 'middle' : 'end', i === 3 ? sel(u, .4, .8) : 1); }
      g += bulat(P.px(t), P.py(q.y)); return g; } };
  }
  // ---------- Dua kenderaan berselisih (Contoh 4) ----------
  function adegan2() {
    const G = baca({ j: 's', T: [0, 1, 2, 3], tu: 'jam', su: 'km', ken: 'kereta', A: 'Puchong', B: 'Melaka' }, [0, 50, 100, 150]), P = paksi(G, KT, 's', [50, 100, 150], 150), a = t => Math.min(150, 75 * t), b = t => 150 - 50 * t, S = [[0, 1.2], [1.2, 2], [2, 3]];
    const F = [{ c: '**Kereta** dari Puchong, garis **naik**. **Bas** dari Melaka, garis **turun**. Arah mereka berlawanan.', d: 5000 }, { c: 'Dua garis **bersilang**: mereka **berselisih** selepas **1.2 jam**, 90 km dari Puchong. Kereta sampai dahulu. Laju kereta = 150 ÷ 2 = **75 km/j**.', d: 4600 }, { c: 'Bas sampai selepas 3 jam. Laju bas = 150 ÷ 3 = **50 km/j**. Tanda negatif pada kecerunan hanya menunjukkan **arah bertentangan**.', d: 4600 }, { c: 'Beza laju = 75 − 50 = **25 km/j**. Garis kereta lebih curam, jadi kereta lebih laju.', d: 2600 }];
    return { G, F, dua: true, label: 'Graf jarak-masa dua kenderaan', atas: () => '<span class="gr-tj">Kereta dan bas berselisih</span>', lukis: (i, u) => {
      const t = S[i] ? S[i][0] + (S[i][1] - S[i][0]) * Math.min(1, u / .85) : 3, tk = Math.min(2, t); let g = jalan('Puchong', 'Melaka', 34) + kend('bas', xj(b(t), 150), YJ - 26, true) + kend('kereta', xj(a(t), 150), YJ, false) + teks(428, 32, 'kereta 75', 'gr-lb o1') + teks(428, 52, 'bas 50', 'gr-lb o2') + teks(428, 70, 'km/j', 'gr-un') + P.s;
      g += ln(P.px(0), P.py(0), P.px(tk), P.py(a(tk)), 'gr-g biru') + ln(P.px(0), P.py(150), P.px(t), P.py(b(t)), 'gr-g ungu'); if (t >= 1.2) g += `<circle class="tx-cincin" cx="${f1(P.px(1.2))}" cy="${f1(P.py(90))}" r="13"/>` + teks(P.px(1.2) + 20, P.py(90) + 5, 'berselisih', 'h gr-lb', 'start'); return g + bulat(P.px(tk), P.py(a(tk))) + bulat(P.px(t), P.py(b(t)), 'dua'); } };
  }

  // ---------- Kes ----------
  const M = {
    seragam: [{ j: 's', T: [0, 3], tu: 'jam', su: 'km', ken: 'kereta', A: 'Kuala Lumpur', B: 'Kuantan', lk: 80 }, [0, 240]],
    balik: [{ j: 's', T: [0, 40], tu: 'minit', su: 'km', ken: 'pelari', A: 'Penamat', B: 'Mula', lk: 1, turun: '**mendekati** garisan penamat', tutup: 'Graf bermula di **8 km** kerana jarak diukur dari **garisan penamat**. Apabila s = 0, dia sudah sampai.' }, [8, 0]],
    henti: [{ j: 's', T: [0, 2, 3, 4.5], tu: 'jam', su: 'km', ken: 'kereta', A: 'Mula', B: 'Destinasi', lk: 30 }, [0, 150, 150, 270]],
    pos: [{ j: 's', T: [0, 15, 30, 50], tl: ['0920', '0935', '0950', '1010'], tu: 'minit', su: 'km', ken: 'basikal', A: 'Rumah', B: 'Pejabat pos', lk: .5, tutup: 'Jumlah jarak = pergi 2 km + balik 2 km = **4 km**, bukan 0.' }, [0, 2, 2, 0]],
    muar: [{ j: 's', T: [0, 1, 1.5], tu: 'jam', su: 'km', ken: 'kereta', A: 'Segamat', B: 'Muar', lk: 10 }, [0, 50, 80]],
    peta: [{ j: 's', T: [0, 1, 2, 3], tu: 'jam', su: 'km', ken: 'kereta', A: 'Rumah', B: 'Bandar', lk: 10 }, [0, 50, 50, 0]],
    ali: [{ j: 's', T: [0, 30, 40, 60], tu: 'minit', su: 'km', ken: 'basikal', A: 'Rumah', B: 'Perpustakaan', lk: 1 }, [0, 6, 6, 10]],
    faizal: [{ j: 'v', T: [0, 4], tu: 'jam', su: 'km', ken: 'kereta', A: 'Mula', B: 'Tamat', lk: 10 }, [50, 50]],
    azizul: [{ j: 'v', T: [0, 5], tu: 's', su: 'm', ken: 'kereta', A: 'Mula', B: 'Tamat', lk: 10 }, [0, 50]],
    kapal: [{ j: 'v', T: [0, .5], tu: 'jam', su: 'km', ken: 'kapal', A: 'Mula mendarat', B: 'Berhenti', lk: 100 }, [800, 0]],
    wong: [{ j: 'v', T: [0, 10, 20, 35], tu: 's', su: 'm', ken: 'kereta', A: 'Rumah', B: 'Simpang', lk: 5 }, [0, 25, 25, 0]],
    salina: [{ j: 'v', T: [0, 5, 10, 15], tu: 's', su: 'm', ken: 'kereta', A: 'Mula', B: 'Tamat', lk: 10 }, [20, 40, 40, 60]],
    liew: [{ j: 'v', T: [0, 10, 20, 36], tu: 'minit', su: 'km', ken: 'kereta', A: 'Mula', B: 'Tamat', lk: 8 }, [0, 72, 40, 72]],
    van: [{ j: 'v', T: [0, 3, 10, 15], tu: 's', su: 'm', ken: 'bas', nk: 'Van', A: 'Mula', B: 'Berhenti', lk: 6 }, [12, 30, 30, 0]],
    s1: [{ j: 's', T: [0, 4], tu: 'jam', su: 'km', ken: 'kereta', A: 'Mula', B: 'Tamat', lk: 40 }, [0, 200]]
  };
  const Z = (k, x) => ({ m: k, ...Object.fromEntries((x || M[k][1]).map((v, i) => ['y' + i, v])) }), ambil = z => baca(M[z.m][0], M[z.m][0].T.map((_, i) => z['y' + i])), ubah = z => M[z.m][1].some((v, i) => v !== z['y' + i]) ? 'ubah' : '';
  const kes = (l, s, k) => ({ l, s, z: k === 'dua' ? { dua: 1 } : Z(k) });
  const BIN = { jarak: adeganJ, laju: adeganL, dua: adeganD, luas: adeganA, purata: adeganP };
  const bina = (t, z) => z.dua ? adegan2() : BIN[t](ambil(z), ubah(z));
  const kz = (q, t, k, opsi, sebab, y) => ({ q, t, z: Z(k, y), opsi, sebab });
  const K = {
    tajuk: 'Animasi: graf gerakan', rujukan: 'Rujukan: Buku Teks Matematik T4, m/s 184–208', vb: [W, H],
    tab: [['jarak', 'straight-ruler', 'Jarak-masa'], ['laju', 'racing-car', 'Laju-masa'], ['dua', 'left-right-arrow', 'Dua graf serentak'], ['luas', 'triangular-ruler', 'Luas = jarak'], ['purata', 'stopwatch', 'Laju purata'], ['cam', 'thinking-face', 'Cam yang mana?']],
    kes: {
      jarak: [kes('Laju seragam', 'Contoh 2 · m/s 185', 'seragam'), kes('Pergi, berhenti, sambung', 'Contoh 5 · m/s 188', 'henti'), kes('Pergi, berhenti, balik', 'Peta konsep · m/s 208', 'peta'), kes('Pergi dan balik pejabat pos', 'Contoh 6 · m/s 189', 'pos'), kes('Makin laju, makin curam', 'Contoh 7 · m/s 189', 'muar'), kes('Menuju ke titik sifar', 'Contoh 3 · m/s 185', 'balik'), kes('Dua kenderaan berselisih', 'Contoh 4 · m/s 188', 'dua')],
      laju: [kes('Pecutan', 'Contoh 10 · m/s 195', 'azizul'), kes('Laju seragam', 'Rangsangan Minda 1 · m/s 197', 'faizal'), kes('Nyahpecutan', 'Contoh 11 · m/s 196', 'kapal'), kes('Pecut, seragam, brek', 'Contoh 15 · m/s 201', 'wong'), kes('Pecut, seragam, pecut lagi', 'Contoh 14 · m/s 201', 'salina'), kes('Naik, turun, naik', 'Contoh 13 · m/s 198', 'liew'), kes('Van: brek selepas saat ke-10', 'Contoh 18 · m/s 204', 'van')],
      dua: [kes('Laju seragam', 'm/s 197', 's1'), kes('Pergi, berhenti, sambung', 'Contoh 5', 'henti'), kes('Pergi, berhenti, balik', 'Peta konsep', 'peta'), kes('Dua laju berbeza', 'Contoh 7', 'muar'), kes('Pecutan', 'Cabaran · Celik Minda m/s 187', 'azizul'), kes('Pecut, seragam, brek', 'Cabaran · Contoh 15', 'wong')],
      luas: [kes('Segi empat tepat', 'Laju seragam · m/s 197', 'faizal'), kes('Segi tiga', 'Contoh 10', 'azizul'), kes('Tiga bentuk: Contoh 14', 'm/s 201', 'salina'), kes('Tiga bentuk: Contoh 15', 'm/s 201', 'wong'), kes('Unit minit dan km/j', 'Contoh 13 · m/s 198', 'liew'), kes('Van', 'Contoh 18 · m/s 204', 'van')],
      purata: [kes('Segamat ke Muar', 'Contoh 7 · m/s 189', 'muar'), kes('Ada masa berhenti', 'Graf Contoh 5 · m/s 188', 'henti'), kes('Ali berbasikal', 'Unit minit', 'ali'), kes('Pergi dan balik', 'Graf Contoh 6 · m/s 189', 'pos')]
    },
    bina,
    panel(t, z, A, B) {
      const ing = s => `<div class="tx-ingat">${s}</div>`, G = A.G, nota = { jarak: ing('<b>Naik</b> = pergi. <b>Mendatar</b> = berhenti. <b>Turun</b> = balik.<br>Lebih curam = lebih laju.'), laju: ing('<b>Naik</b> = pecutan. <b>Mendatar</b> = laju seragam. <b>Turun</b> = nyahpecutan.') + ing('<b>Jangan keliru:</b> mendatar dalam graf <b>jarak-masa</b> ialah berhenti, tetapi mendatar dalam graf <b>laju-masa</b> ialah laju tetap.'), dua: ing('<b>Kunci:</b> kecerunan graf atas = tinggi graf bawah. Luas graf bawah = jarak pada graf atas.'), luas: ing('<b>Segi empat tepat:</b> panjang × lebar<br><b>Segi tiga:</b> ½ × tapak × tinggi<br><b>Trapezium:</b> ½ × tinggi × (hasil tambah dua sisi selari)') + ing('<b>Semak unit:</b> laju dalam km/j, masa mesti dalam <b>jam</b>.'), purata: ing('<b>Kesilapan biasa:</b> mengambil purata beberapa laju. Guna <b>jumlah jarak ÷ jumlah masa</b>.') }[t];
      if (z.dua) return `<table class="tx-jad"><thead><tr><th></th><th>Laju</th><th>Arah</th></tr></thead><tbody><tr><td>Kereta</td><td>75 km/j</td><td>ke Melaka</td></tr><tr><td>Bas</td><td>50 km/j</td><td>ke Puchong</td></tr></tbody></table>` + nota;
      const s = G.m.j === 's', lm = i => G.m.tl ? G.m.tl[i] : `${nm(G.T[i])} ${G.tn}`, ger = q => s ? [G.m.turun ? 'Mendekati' : 'Balik', 'Berhenti', 'Pergi'][q.arah + 1] : q.arah ? (q.arah > 0 ? 'Pecutan' : 'Nyahpecutan') : q.a ? 'Laju seragam' : 'Berhenti';
      return `<table class="tx-jad"><thead><tr><th>${G.m.tl ? 'Waktu' : 'Masa (' + G.tn + ')'}</th><th>Gerakan</th><th>${s ? 'Laju (' + G.vu + ')' : 'Jarak (' + G.m.su + ')'}</th></tr></thead><tbody>${G.seg.map((q, i) => `<tr><td>${G.m.tl ? lm(i) + '–' + lm(i + 1) : nm(G.T[i]) + ' – ' + nm(G.T[i + 1])}</td><td>${ger(q)}</td><td>${num(s ? q.laju : q.ds)}</td></tr>`).join('')}</tbody></table>` + `<div class="tx-kump"><small>Cuba ubah ${s ? 'jarak (' + G.m.su + ')' : 'laju (' + G.vu + ')'}</small></div><div class="tx-ubah">${G.T.map((_, i) => B.langkah(lm(i), 'y' + i, z['y' + i], 0, rd(Ymax(M[z.m][1]) * 1.5), G.m.lk)).join('')}</div>` + nota;
    },
    kunci: '<ol class="tx-kunci"><li>Baca <b>paksi-y</b> dahulu: jarak atau laju?</li><li>Garis naik, mendatar atau turun?</li><li>Kecerunan atau luas? <b>Pilih yang ditanya</b></li></ol>',
    kuiz: [
      kz('Apakah yang berlaku pada bahagian <b>tengah</b>?', 'jarak', 'peta', ['Kereta berhenti', 'Laju seragam 50 km/j', 'Kereta memecut', 'Kereta berpatah balik'], 'Paksi-y ialah **jarak**. Garis mendatar bermaksud jarak tidak berubah, jadi kereta **berhenti**.'),
      kz('Apakah yang berlaku pada bahagian <b>tengah</b>?', 'laju', 'wong', ['Laju seragam 25 m/s', 'Kereta berhenti', 'Nyahpecutan 25 m/s²', 'Pecutan 25 m/s²'], 'Paksi-y ialah **laju**. Garis mendatar bermaksud laju tidak berubah: **laju seragam**.'),
      kz('Apakah maksud garis <b>terakhir</b>?', 'jarak', 'pos', ['Balik ke rumah', 'Turun bukit', 'Laju makin berkurang', 'Berhenti berehat'], 'Jarak dari rumah makin kecil sampai 0, jadi dia **balik ke rumah**.'),
      kz('Apakah maksud garis <b>terakhir</b>?', 'laju', 'van', ['Van makin perlahan', 'Van berpatah balik', 'Van berhenti sepanjang masa', 'Van makin laju'], 'Laju turun ke 0. Ini **nyahpecutan**, bukan berpatah balik.'),
      kz('Berapakah laju pada <b>2 jam pertama</b>?', 'jarak', 'henti', ['75 km/j', '150 km/j', '300 km/j', '60 km/j'], 'Laju = 150 ÷ 2 = **75 km/j**.'),
      kz('Berapakah <b>pecutan</b> dalam 10 saat pertama?', 'laju', 'wong', ['2.5 m/s²', '25 m/s²', '250 m/s²', '0.4 m/s²'], 'Pecutan = (25 − 0) ÷ 10 = **2.5 m/s²**.'),
      kz('Berapakah <b>jarak</b> yang dilalui?', 'luas', 'azizul', ['125 m', '250 m', '10 m', '55 m'], 'Luas segi tiga = ½ × 5 × 50 = **125 m**.'),
      kz('Berapakah <b>laju purata</b> seluruh perjalanan?', 'purata', 'henti', ['60 km/j', '77.5 km/j', '75 km/j', '77.14 km/j'], '270 ÷ 4.5 = **60 km/j**. Masa berhenti 1 jam mesti dikira.')
    ],
    kuizAdegan(q, sudah) {
      if (sudah) { const A = bina(q.t, q.z); return { ...A, label: 'Sebab jawapan' }; }
      const G = ambil(q.z), P = paksi(G, KT, G.m.j, G.y, Ymax(G.y));
      return { F: [{ c: `${q.q} Ini graf **${G.m.j === 's' ? 'jarak-masa' : 'laju-masa'}**.`.replace(/<\/?b>/g, '**'), d: 1 }], lukis: () => `<g transform="translate(0 -30)">${P.s + laluan(G, P, G.T[G.n])}</g>`, atas: () => `<span class="tx-soal">${q.q}</span>`, label: 'Graf gerakan untuk ditafsir' };
    },
    sebut: s => s.replace(/km\/j²/g, 'kilometer per jam kuasa dua').replace(/m\/s²/g, 'meter per saat kuasa dua').replace(/km\/j/g, 'kilometer sejam').replace(/m\/s/g, 'meter sesaat').replace(/(\d) km/g, '$1 kilometer').replace(/(\d) m(?=[\s.,)]|$)/g, '$1 meter').replace(/(\d+)⅓/g, '$1 satu pertiga').replace(/(\d+)⅔/g, '$1 dua pertiga').replace(/(\d+)\/(\d+)/g, '$1 per $2').replace(/≈/g, 'lebih kurang').replace(/½/g, 'setengah')
  };
  window.ANIM = Object.assign(window.ANIM || {}, { gerakan: (el, N, t) => window.ANIM.teras(el, N, K, t), _ger: { K, M, baca, bina, num } });
})();
