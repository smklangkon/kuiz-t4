// Rajah nota Matematik Tingkatan 5. Setiap rajah dilukis dengan SVG dan dikira daripada nilai sebenar.
// Dipanggil oleh nota.js melalui medan "f" dalam nota-t5.json, contohnya "f":"ubahLangsung".
(function () {
  const G = '#3b302a', r1 = v => Math.round(v * 10) / 10, RAD = Math.PI / 180;
  const svg = (w, h, label, x) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${x}</svg>`;
  // Teks: z saiz, a jajaran, c warna, b tebal
  const tk = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.z || 14}" text-anchor="${o.a || 'middle'}" font-weight="${o.b || 600}" fill="${o.c || G}" stroke="none"${o.t ? ` transform="${o.t}"` : ''}>${s}</text>`;
  const CC = 'currentColor';
  const g = (d, o = {}) => `<path d="${d}"${o.c ? ` stroke="${o.c}"` : ''}${o.w ? ` stroke-width="${o.w}"` : ''}${o.f ? ` fill="${o.f}"` : ''}${o.fo ? ` fill-opacity="${o.fo}"` : ''}${o.p ? ` stroke-dasharray="${o.p}"` : ''}${o.s ? ' stroke="none"' : ''}/>`;
  const ln = (a, b, c, d, o) => g(`M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}`, o);
  const poli = (P, o) => g('M' + P.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', o);
  const garis = (P, o) => g('M' + P.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L'), o);
  const titik = (x, y, r = 4.5, c = CC) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}" stroke="none"/>`;
  // Anak panah dari (a,b) ke (c,d)
  const panah = (a, b, c, d, o = {}) => {
    const t = Math.atan2(d - b, c - a), h = o.h || 8, k = o.c || G;
    const kep = (x, y, u) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - h * Math.cos(u - .45))} ${r1(y - h * Math.sin(u - .45))}L${r1(x - h * Math.cos(u + .45))} ${r1(y - h * Math.sin(u + .45))}Z" fill="${k}" stroke="${k}" stroke-width="1"/>`;
    return ln(a, b, c, d, { ...o, c: k }) + kep(c, d, t) + (o.dua ? kep(a, b, t + Math.PI) : '');
  };
  const lengkok = (cx, cy, r, a, b, o) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 5)), P = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * RAD; P.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } return garis(P, o); };
  const paksi = (x0, y0, x1, y1) => panah(x0, y0, x1, y0, { h: 7 }) + panah(x0, y0, x0, y1, { h: 7 });
  // Tanda sisi sama (n sengkang di tengah sisi) dan tanda sudut (n lengkok di bucu)
  const sengkang = (A, B, n, o = {}) => { const t = Math.atan2(B[1] - A[1], B[0] - A[0]), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, k = o.k || 6; let s = ''; for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 4.5, x = mx + d * Math.cos(t), y = my + d * Math.sin(t); s += ln(x - k * Math.sin(t), y + k * Math.cos(t), x + k * Math.sin(t), y - k * Math.cos(t), { c: o.c || CC, w: 2 }); } return s; };
  const sudut = (V, A, B, n, r = 13) => { let a = Math.atan2(V[1] - A[1], A[0] - V[0]) / RAD, b = Math.atan2(V[1] - B[1], B[0] - V[0]) / RAD, d = b - a; while (d > 180) d -= 360; while (d < -180) d += 360; let s = ''; for (let i = 0; i < n; i++) s += lengkok(V[0], V[1], r + i * 4.5, a, a + d, { c: CC, w: 2 }); return s; };
  // Matriks 2 × n dengan kurungan
  const kurung = (x0, x1, y0, y1) => g(`M${x0 + 9} ${y0}C${x0} ${y0 + 14} ${x0} ${y1 - 14} ${x0 + 9} ${y1}M${x1 - 9} ${y0}C${x1} ${y0 + 14} ${x1} ${y1 - 14} ${x1 - 9} ${y1}`, { w: 2.4 });
  const keluk = (f, a, b, X, Y, o) => { const P = []; for (let i = 0; i <= 90; i++) { const x = a + (b - a) * i / 90; P.push([X(x), Y(f(x))]); } return garis(P, o); };
  // Pecahan bertingkat dalam rajah
  const pec = (x, y, a, b, w, o = {}) => tk(x, y - 6, a, o) + ln(x - w / 2, y, x + w / 2, y, { c: o.c || G, w: 1.8 }) + tk(x, y + (o.z || 14) + 1, b, o);

  // Data ogif dan histogram: kelas 11–20 (2), 21–30 (5), 31–40 (3)

  const R = {
    // ---------- Bab 1 Ubahan ----------
    ubahLangsung() { // roti: 2 → RM4, 4 → RM8
      const X = x => 46 + x * 46, Y = y => 150 - y * 14.5;
      return svg(300, 186, 'Graf harga melawan bilangan roti: garis lurus melalui asalan, 2 roti RM4 dan 4 roti RM8', paksi(46, 150, 292, 10)
        + [[2, 4], [4, 8]].map(([x, y]) => ln(X(x), Y(0), X(x), Y(y), { p: '4 5', w: 1.6 }) + ln(X(0), Y(y), X(x), Y(y), { p: '4 5', w: 1.6 }) + tk(X(x), 168, x) + tk(38, Y(y) + 5, y, { a: 'end' })).join('')
        + ln(X(0), Y(0), X(4.7), Y(9.4), { c: CC, w: 3.4 }) + titik(X(2), Y(4), 5.5) + titik(X(4), Y(8), 5.5)
        + tk(38, 163, 'O', { a: 'end' }) + tk(56, 20, 'harga (RM), y', { a: 'start' }) + tk(296, 183, 'bilangan roti, x', { a: 'end' }) + tk(X(2.35), Y(7), 'y = 2x', { z: 17, b: 800, c: CC, a: 'end' }));
    },
    ubahKuasa() { // y = x² : lengkung lawan garis lurus
      const s = (x0, f, nama, xs) => paksi(x0, 108, x0 + 116, 8) + keluk(f, 0, 1, x => x0 + x * 98, y => 108 - y * 88, { c: CC, w: 3.4 }) + tk(x0 - 8, 18, 'y') + tk(x0 + 112, 126, xs) + tk(x0 - 9, 122, 'O') + tk(x0 + 54, 146, nama, { b: 700 });
      return svg(300, 156, 'Bagi y = kx², graf y melawan x ialah lengkung, graf y melawan x² ialah garis lurus melalui asalan', s(24, x => x * x, 'lengkung', 'x') + s(176, x => x, 'garis lurus', 'x²'));
    },
    ubahSongsang() { // xy = 12
      const X = x => 46 + x * 34, Y = y => 142 - y * 17.5;
      return svg(300, 180, 'Graf songsang xy = 12: 2 kawan dapat 6 keping seorang, 6 kawan dapat 2 keping seorang', paksi(46, 142, 292, 8)
        + [[2, 6], [6, 2]].map(([x, y]) => ln(X(x), Y(0), X(x), Y(y), { p: '4 5', w: 1.6 }) + ln(X(0), Y(y), X(x), Y(y), { p: '4 5', w: 1.6 }) + tk(X(x), 160, x) + tk(38, Y(y) + 5, y, { a: 'end' })).join('')
        + keluk(x => 12 / x, 1.7, 7, X, Y, { c: CC, w: 3.4 }) + titik(X(2), Y(6), 5.5) + titik(X(6), Y(2), 5.5)
        + tk(38, 156, 'O', { a: 'end' }) + tk(X(1.9), 18, 'keping seorang, y', { a: 'start' }) + tk(296, 176, 'bilangan kawan, x', { a: 'end' }) + tk(X(4.1), Y(4.4), 'xy = 12 (tetap)', { z: 16, b: 800, c: CC, a: 'start' }));
    },
    songsangKuasa() { // y = k/x² lawan 1/x²
      const s = (x0, f, a, nama) => paksi(x0, 108, x0 + 116, 8) + keluk(f, a, 1, x => x0 + x * 98, y => 108 - y * 88, { c: CC, w: 3.4 }) + tk(x0 - 8, 18, 'y') + tk(x0 - 9, 122, 'O') + tk(x0 + 50, 150, nama, { b: 700 });
      return svg(300, 160, 'Bagi y = k/x², graf y melawan x ialah lengkung, graf y melawan 1/x² ialah garis lurus dari asalan', s(24, x => .1 / (x * x), .316, 'lengkung') + tk(136, 126, 'x') + s(176, x => x, 0, 'garis lurus') + pec(288, 124, '1', 'x²', 18));
    },
    gabungUbahan() {
      return svg(300, 118, 'y = kx/z: x di atas garis pecahan berubah secara langsung, z di bawah garis berubah secara songsang', tk(20, 68, 'y =', { z: 28, a: 'start', b: 700 })
        + tk(94, 48, 'k', { z: 28, b: 700 }) + tk(114, 48, 'x', { z: 28, b: 800, c: CC }) + ln(76, 59, 130, 59, { w: 3 }) + tk(103, 88, 'z', { z: 28, b: 800, c: CC })
        + panah(168, 40, 134, 40, { c: CC }) + tk(175, 38, 'atas garis', { a: 'start', z: 13.5 }) + tk(175, 55, 'langsung', { a: 'start', z: 16, b: 800, c: CC })
        + panah(168, 82, 134, 82, { c: CC }) + tk(175, 80, 'bawah garis', { a: 'start', z: 13.5 }) + tk(175, 97, 'songsang', { a: 'start', z: 16, b: 800, c: CC }));
    },
    // ---------- Bab 2 Matriks ----------
    matPeringkat() {
      const X = [138, 184, 230], Y = [62, 100], N = [[3, 5, 1], [2, 0, 7]];
      return svg(300, 164, 'Matriks 2 baris dan 3 lajur, peringkat 2 × 3', kurung(108, 260, 40, 114)
        + N.map((b, i) => b.map((v, j) => tk(X[j], Y[i], v, { z: 22, b: 700 })).join('')).join('')
        + tk(96, 22, 'lajur', { a: 'end', b: 700, c: CC }) + X.map((x, j) => tk(x, 18, j + 1, { b: 800, c: CC }) + panah(x, 23, x, 37, { c: CC, h: 6 })).join('')
        + Y.map((y, i) => tk(76, y - 3, 'baris ' + (i + 1), { a: 'end', b: 700, c: CC }) + panah(82, y - 8, 102, y - 8, { c: CC, h: 6 })).join('')
        + tk(150, 150, 'Peringkat 2 × 3', { z: 18, b: 800 }));
    },
    matUnsur() {
      const X = [138, 184, 230], Y = [62, 100], N = [[3, 5, 1], [2, 0, 7]];
      return svg(300, 164, 'Unsur baris 2 lajur 1 ialah 2', `<rect x="118" y="78" width="132" height="32" rx="8" fill="currentColor" fill-opacity=".22" stroke="none"/><rect x="121" y="42" width="34" height="70" rx="8" fill="currentColor" fill-opacity=".22" stroke="none"/>` + kurung(104, 264, 38, 116)
        + N.map((b, i) => b.map((v, j) => tk(X[j], Y[i], v, { z: 22, b: 700 })).join('')).join('') + `<circle cx="138" cy="93" r="16" stroke="currentColor" stroke-width="3"/>`
        + tk(138, 18, 'lajur 1', { b: 800, c: CC }) + panah(138, 23, 138, 36, { c: CC, h: 6 }) + tk(70, 98, 'baris 2', { a: 'end', b: 800, c: CC }) + panah(76, 93, 98, 93, { c: CC, h: 6 })
        + `<text x="150" y="150" font-size="18" text-anchor="middle" font-weight="800" fill="${G}" stroke="none">a<tspan dy="5" font-size="13">21</tspan><tspan dy="-5"> = 2</tspan></text>`);
    },
    matDarab() {
      const kt = (x, p, q, n) => `<rect x="${x}" y="54" width="108" height="46" rx="12" fill="currentColor" fill-opacity=".1" stroke="${G}"/>` + tk(x + 24, 84, p, { z: 22, b: 800 }) + tk(x + 54, 83, '×', { z: 18 }) + tk(x + 84, 84, q, { z: 22, b: 800 }) + tk(x + 54, 49, n, { z: 15, b: 700 });
      return svg(300, 160, 'Matriks A m × n darab matriks B n × p: n mesti sama, hasil m × p', kt(24, 'm', 'n', 'A') + kt(168, 'n', 'p', 'B') + `<circle cx="108" cy="77" r="16" stroke="currentColor" stroke-width="3"/><circle cx="192" cy="77" r="16" stroke="currentColor" stroke-width="3"/>`
        + g('M108 95V112Q108 118 114 118H186Q192 118 192 112V95', { c: CC, w: 2.6 }) + tk(150, 138, 'mesti sama', { b: 800, c: CC, z: 15 })
        + g('M48 50V32Q48 26 54 26H246Q252 26 252 32V50', { w: 2.2 }) + tk(150, 18, 'Hasil AB: m × p', { b: 800, z: 16 }));
    },
    matSongsang() {
      const a = { z: 24, b: 800, c: CC }, b = { z: 24, b: 700 };
      return svg(300, 164, 'a dan d bertukar tempat, b dan c bertukar tanda', kurung(8, 118, 14, 98) + tk(38, 46, 'a', a) + tk(88, 46, 'b', b) + tk(38, 86, 'c', b) + tk(88, 86, 'd', a) + panah(50, 50, 74, 68, { c: CC, dua: 1, h: 7 })
        + panah(128, 56, 162, 56, { h: 9, w: 2.6 }) + kurung(172, 292, 14, 98) + tk(204, 46, 'd', a) + tk(258, 46, '−b', b) + tk(204, 86, '−c', b) + tk(258, 86, 'a', a)
        + tk(150, 126, 'Kanan ↘ (a, d): tukar tempat', { b: 800, c: CC, z: 15 }) + tk(150, 150, 'Kiri ↙ (b, c): tukar tanda', { b: 700, z: 15 }));
    },
    // ---------- Bab 3 Insurans ----------
    insAlir() {
      const kt = (x, a, b) => `<rect x="${x}" y="34" width="96" height="62" rx="12" fill="currentColor" fill-opacity=".12" stroke="currentColor"/>` + tk(x + 48, 61, a, { b: 800, z: 15 }) + tk(x + 48, 80, b, { z: 13.5 });
      return svg(300, 132, 'Pemegang polisi membayar premium kepada syarikat insurans dan menerima pampasan apabila berlaku kerugian', kt(3, 'Pemegang', 'polisi') + kt(201, 'Syarikat', 'insurans')
        + panah(104, 48, 195, 48, { c: CC, w: 2.6 }) + tk(150, 38, 'premium', { b: 800, c: CC, z: 15 }) + panah(196, 84, 105, 84, { w: 2.6 }) + tk(150, 104, 'pampasan', { b: 800, z: 15 }) + tk(150, 122, 'jika berlaku kerugian', { z: 13.5 }));
    },
    insKongsi() { // bil RM20 000: 1 000 + 20% × 19 000 + 80% × 19 000
      const L = 284, x = v => 8 + v / 20000 * L, y0 = 56;
      return svg(300, 156, 'Bil RM20 000: kita bayar deduktibel RM1 000 dan RM3 800, syarikat bayar RM15 200', tk(8, 18, 'Bil hospital RM20 000', { a: 'start', b: 800, z: 15 })
        + `<rect x="8" y="${y0}" width="${r1(x(1000) - 8)}" height="38" fill="currentColor" stroke="none"/><rect x="${r1(x(1000))}" y="${y0}" width="${r1(x(4800) - x(1000))}" height="38" fill="currentColor" fill-opacity=".42" stroke="none"/><rect x="8" y="${y0}" width="${L}" height="38" rx="3"/>` + ln(x(4800), y0, x(4800), y0 + 38) + ln(x(1000), y0, x(1000), y0 + 38, { w: 1.4 })
        + tk((x(1000) + x(4800)) / 2, y0 + 24, '20%', { b: 800 }) + tk((x(4800) + 292) / 2, y0 + 24, '80%', { b: 800, z: 16 })
        + g(`M15 ${y0 - 3}V${y0 - 10}H22`, { w: 1.6 }) + tk(27, y0 - 7, 'deduktibel RM1 000', { a: 'start', z: 13.5 })
        + g(`M9 ${y0 + 45}v6H${r1(x(4800) - 2)}v-6`, { c: CC, w: 2.4 }) + tk(8, y0 + 68, 'Kita bayar', { a: 'start', b: 800, c: CC }) + tk(8, y0 + 87, 'RM4 800', { a: 'start', b: 800, c: CC, z: 16 })
        + g(`M${r1(x(4800) + 3)} ${y0 + 45}v6H291v-6`, { w: 2 }) + tk((x(4800) + 292) / 2, y0 + 68, 'Syarikat bayar', { b: 700 }) + tk((x(4800) + 292) / 2, y0 + 87, 'RM15 200', { b: 700, z: 16 }));
    },
    // ---------- Bab 4 Percukaian ----------
    cukaiAlir() {
      const kt = (y, s, penuh) => `<rect x="20" y="${y}" width="260" height="36" rx="11" fill="currentColor" fill-opacity="${penuh ? 1 : .11}" stroke="currentColor"/>` + tk(150, y + 24, s, { b: 800, z: 15.5, c: penuh ? '#fff' : G });
      const pn = (y, s) => panah(46, y, 46, y + 26, { w: 2.6 }) + tk(62, y + 18, s, { a: 'start', z: 14 });
      return svg(300, 238, 'Pendapatan tahunan tolak pengecualian dan pelepasan ialah PB. Kira CP ikut jadual cukai. Tolak rebat dan zakat untuk cukai yang perlu dibayar.', kt(3, 'Pendapatan tahunan') + pn(41, '− pengecualian − pelepasan') + kt(69, 'PB (pendapatan bercukai)') + pn(107, 'kira ikut jadual cukai') + kt(135, 'CP (cukai pendapatan)') + pn(173, '− rebat − zakat') + kt(201, 'Cukai perlu dibayar', 1));
    },
    // ---------- Bab 5 Kekongruenan dan transformasi ----------
    kongruen() {
      const A = [16, 104], B = [116, 104], C = [48, 30], cx = 214, cy = 72, m = [60, 79.3], t = 200 * RAD;
      const pu = P => { const x = P[0] - m[0], y = P[1] - m[1]; return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)]; };
      const s = (P, Q, S, f) => poli([P, Q, S], { f: CC, fo: f }) + sengkang(P, Q, 1) + sengkang(Q, S, 2) + sengkang(S, P, 3) + sudut(P, Q, S, 1);
      return svg(300, 154, 'Dua segi tiga kongruen: sisi sepadan sama panjang, sudut sepadan sama besar', s(A, B, C, .1) + s(pu(A), pu(B), pu(C), .3) + tk(150, 146, 'bentuk sama, saiz sama', { b: 700, z: 15 }));
    },
    syaratKongruen() {
      const s = (x, nama, f) => { const A = [x + 4, 66], B = [x + 64, 66], C = [x + 24, 16]; return poli([A, B, C], { f: CC, fo: .08 }) + f(A, B, C) + tk(x + 34, 90, nama, { b: 800, z: 16, c: CC }); };
      return svg(300, 98, 'Empat syarat kongruen: SSS, SAS, ASA, AAS', s(1, 'SSS', (A, B, C) => sengkang(A, B, 1) + sengkang(B, C, 2) + sengkang(C, A, 3)) + s(77, 'SAS', (A, B, C) => sengkang(A, B, 1) + sengkang(C, A, 2) + sudut(A, B, C, 1)) + s(153, 'ASA', (A, B, C) => sudut(A, B, C, 1) + sengkang(A, B, 1) + sudut(B, A, C, 2, 11)) + s(229, 'AAS', (A, B, C) => sudut(A, B, C, 1) + sudut(C, A, B, 2, 9) + sengkang(A, B, 1)));
    },
    isometri() {
      const B = [[0, 0], [26, 0], [0, -34]], o = { f: '#fff' }, im = { f: CC, fo: .4, c: CC }, al = (x, y, f = p => p) => B.map(p => { const q = f(p); return [x + q[0], y + q[1]]; });
      const pt = a => p => [p[0] * Math.cos(a * RAD) - p[1] * Math.sin(a * RAD), p[0] * Math.sin(a * RAD) + p[1] * Math.cos(a * RAD)];
      return svg(300, 118, 'Translasi, pantulan dan putaran mengekalkan bentuk dan saiz', poli(al(6, 82), o) + poli(al(58, 60), im) + panah(34, 64, 54, 55, { c: CC, h: 7 }) + tk(46, 110, 'translasi', { b: 700 })
        + poli(al(112, 78), o) + poli(al(182, 78, p => [-p[0], p[1]]), im) + ln(147, 18, 147, 92, { p: '6 5', c: CC }) + tk(147, 110, 'pantulan', { b: 700 })
        + poli(al(248, 74), o) + poli(al(248, 74, pt(-90)), im) + titik(248, 74, 4, G) + lengkok(248, 74, 40, 62, 118, { c: CC, w: 2.4 }) + `<path d="M225 41l10.5 -4.5l-3 10z" fill="currentColor" stroke="currentColor" stroke-width="1"/>` + tk(248, 110, 'putaran', { b: 700 }));
    },
    faktorSkala() { // 3 cm → 6 cm
      const s = (x, k, o) => poli([[x, 104], [x + 66 * k, 104], [x + 22 * k, 104 - 44 * k]], o);
      return svg(300, 152, 'Objek 3 cm, imej 6 cm, faktor skala 2', s(12, 1, { f: '#fff' }) + s(130, 2, { f: CC, fo: .3, c: CC }) + tk(45, 122, '3 cm', { b: 700 }) + tk(196, 122, '6 cm', { b: 700 }) + tk(36, 52, 'objek') + tk(174, 88, 'imej', { b: 800, c: CC, z: 15 }) + panah(88, 78, 124, 78, { h: 8 }) + tk(150, 146, 'k = 6 ÷ 3 = 2', { b: 800, z: 17 }));
    },
    pusatPembesaran() {
      const P = [22, 112], v = [[58, 2], [104, -10], [72, -50]], O = v.map(p => [P[0] + p[0], P[1] + p[1]]), I = v.map(p => [P[0] + 2 * p[0], P[1] + 2 * p[1]]);
      return svg(300, 150, 'Garis yang menyambung titik imej dengan titik objek bertemu di pusat pembesaran', v.map(p => ln(P[0], P[1], P[0] + 2.22 * p[0], P[1] + 2.22 * p[1], { p: '5 5', w: 1.8 })).join('') + poli(I, { f: CC, fo: .3, c: CC }) + poli(O, { f: '#fff' }) + titik(P[0], P[1], 6)
        + tk(6, 140, 'pusat', { a: 'start', b: 800, c: CC, z: 15 }) + tk(58, 62, 'objek', { b: 700 }) + tk(182, 82, 'imej', { b: 800, z: 16 }) + O.concat(I).map(p => titik(p[0], p[1], 3.4, G)).join(''));
    },
    luasImej() {
      const u = 24, s = (x, n, o) => { let t = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t += `<rect x="${x + i * u}" y="${88 - (j + 1) * u}" width="${u}" height="${u}" fill="${n > 1 ? CC : '#fff'}" fill-opacity="${n > 1 ? .28 : 1}"${n > 1 ? ' stroke="currentColor"' : ''}/>`; return t; };
      return svg(300, 138, 'Objek 1 petak. k = 2 memberi 4 petak, k = 3 memberi 9 petak', s(22, 1) + s(96, 2) + s(200, 3) + tk(34, 108, 'objek', { b: 700 }) + tk(34, 129, '1 petak', { z: 13.5 }) + tk(120, 108, 'k = 2', { b: 800, c: CC, z: 15 }) + tk(120, 129, '2² = 4 petak', { z: 13.5 }) + tk(236, 108, 'k = 3', { b: 800, c: CC, z: 15 }) + tk(236, 129, '3² = 9 petak', { z: 13.5 }));
    },
    tertibGabungan() {
      const kt = (x, s, f) => `<rect x="${x}" y="40" width="68" height="40" rx="11" fill="currentColor" fill-opacity="${f}" stroke="currentColor"/>` + tk(x + 34, 65, s, { b: 800 });
      return svg(300, 112, 'Gabungan AB: lakukan B pada objek dahulu, kemudian A pada imej itu', kt(3, 'Objek', 0) + kt(116, 'Imej 1', .16) + kt(229, 'Imej 2', .36) + panah(75, 60, 111, 60, { c: CC, w: 2.8 }) + panah(188, 60, 224, 60, { c: CC, w: 2.8 }) + tk(93, 30, 'B', { z: 22, b: 800, c: CC }) + tk(206, 30, 'A', { z: 22, b: 800, c: CC }) + tk(93, 102, 'dahulu') + tk(206, 102, 'kemudian'));
    },
    luasLorek() { // k = 2 : (2² − 1) = 3 kali
      return svg(300, 134, 'Objek di dalam imej: luas berlorek sama dengan luas imej tolak luas objek', `<path d="M10 122V14H118V122ZM10 122H64V68H10Z" fill="currentColor" fill-opacity=".38" fill-rule="evenodd" stroke="none"/><rect x="10" y="14" width="108" height="108" stroke="currentColor"/><rect x="10" y="68" width="54" height="54"/>` + tk(37, 100, 'objek', { b: 700 }) + tk(64, 46, 'berlorek', { b: 800 })
        + tk(136, 34, 'Contoh k = 2', { a: 'start', b: 800, z: 15, c: CC }) + tk(136, 60, 'imej = 4 petak', { a: 'start' }) + tk(136, 82, 'objek = 1 petak', { a: 'start' }) + tk(136, 108, 'berlorek = 3 petak', { a: 'start', b: 800 }));
    },
    teselasi() {
      const P = (cx, cy, r, n, a0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((a0 + i * 360 / n) * RAD), cy - r * Math.sin((a0 + i * 360 / n) * RAD)]);
      const wr = [.42, .14];
      let a = ''; const H = P(50, 52, 42, 6, 0); for (let i = 0; i < 6; i++) a += poli([[50, 52], H[i], H[(i + 1) % 6]], { f: CC, fo: wr[i % 2] });
      let b = ''; [[-1, -1], [0, -1], [-1, 0], [0, 0]].forEach(([i, j], k) => { b += `<rect x="${150 + i * 36}" y="${52 + j * 36}" width="36" height="36" fill="currentColor" fill-opacity="${wr[(k === 0 || k === 3) ? 0 : 1]}"/>`; });
      let c = ''; const s = 23; [90, 210, 330].forEach((t, k) => { c += poli(P(250 + s * Math.cos(t * RAD), 52 - s * Math.sin(t * RAD), s, 6, 30), { f: CC, fo: [.42, .14, .27][k] }); });
      return svg(300, 146, 'Enam segi tiga sama sisi, empat segi empat sama atau tiga heksagon bertemu di satu bucu, jumlah sudut 360°', a + b + c + [50, 150, 250].map(x => titik(x, 52, 5, G)).join('') + tk(50, 122, '6 × 60°', { b: 800, z: 15 }) + tk(150, 122, '4 × 90°', { b: 800, z: 15 }) + tk(250, 122, '3 × 120°', { b: 800, z: 15 }) + tk(150, 143, 'Setiap satu = 360° di satu bucu', { z: 13.5 }));
    },
    // ---------- Bab 6 Trigonometri ----------
    segiTigaTegak() {
      const A = [22, 124], B = [184, 124], C = [184, 24], t = Math.atan2(100, 162) / RAD;
      return svg(300, 154, 'Segi tiga bersudut tegak: sisi bertentangan dengan θ, sisi bersebelahan dengan θ dan hipotenus', poli([A, B, C], { f: CC, fo: .1 }) + g('M170 124V110H184', { w: 1.8 }) + lengkok(A[0], A[1], 36, 0, t, { c: CC, w: 2.6 }) + tk(68, 117, 'θ', { z: 18, b: 800, c: CC })
        + ln(...B, ...C, { c: CC, w: 4 }) + tk(192, 71, 'bertentangan', { a: 'start', b: 800, c: CC }) + tk(192, 88, 'dengan θ', { a: 'start', z: 13.5 }) + tk(104, 144, 'bersebelahan', { b: 700 }) + tk(94, 62, 'hipotenus', { b: 700, t: `rotate(${r1(-t)} 94 62)` }));
    },
    bulatanUnit() {
      const cx = 92, cy = 94, r = 70, t = 48, x = cx + r * Math.cos(t * RAD), y = cy - r * Math.sin(t * RAD);
      return svg(300, 186, 'Bulatan unit berjejari 1: koordinat-x ialah kos θ, koordinat-y ialah sin θ', panah(8, cy, 188, cy, { w: 1.6, h: 7 }) + panah(cx, 180, cx, 8, { w: 1.6, h: 7 }) + `<circle cx="${cx}" cy="${cy}" r="${r}"/>` + lengkok(cx, cy, 20, 0, t, { c: CC, w: 2.4 }) + tk(cx + 31, cy - 9, 'θ', { z: 15, b: 800, c: CC })
        + ln(cx, cy, x, y, { w: 2.6 }) + tk(cx + 13, cy - 34, '1', { z: 15, b: 800 }) + ln(cx, cy, x, cy, { c: CC, w: 5 }) + ln(x, cy, x, y, { c: CC, w: 5 }) + titik(x, y, 6, G) + tk(x + 9, y - 6, 'P (x, y)', { a: 'start', b: 800, z: 15 })
        + tk((cx + x) / 2, cy + 18, 'x', { b: 800, c: CC, z: 16 }) + tk(x + 11, (cy + y) / 2 + 6, 'y', { b: 800, c: CC, z: 16 }) + tk(200, 96, 'kos θ = x', { a: 'start', b: 800, z: 17, c: CC }) + tk(200, 122, 'sin θ = y', { a: 'start', b: 800, z: 17, c: CC }));
    },
    sukuanTanda() {
      const k = (x, y, n, s, f) => `<rect x="${x}" y="${y}" width="104" height="58" fill="currentColor" fill-opacity="${f}" stroke="none"/>` + tk(x + 52, y + 22, n, { z: 13.5 }) + tk(x + 52, y + 44, s, { z: 17, b: 800, c: CC });
      return svg(300, 186, 'Sukuan I semua positif, sukuan II sin positif, sukuan III tan positif, sukuan IV kos positif', k(42, 34, 'Sukuan II', 'sin +', .1) + k(150, 34, 'Sukuan I', 'semua +', .24) + k(42, 96, 'Sukuan III', 'tan +', .24) + k(150, 96, 'Sukuan IV', 'kos +', .1) + panah(38, 94, 262, 94, { h: 7 }) + panah(148, 160, 148, 23, { h: 7 }) + tk(151, 16, '90°', { b: 700 }) + tk(34, 99, '180°', { a: 'end', b: 700 }) + tk(151, 178, '270°', { b: 700 }) + tk(267, 91, '0°', { a: 'start', b: 700 }) + tk(265, 110, '360°', { a: 'start', b: 700 }));
    },
    sudutRujukan() { // θ = 210°, α = 30°
      const cx = 132, cy = 82, L = 86, x = cx + L * Math.cos(210 * RAD), y = cy - L * Math.sin(210 * RAD);
      return svg(300, 172, 'θ = 210° di sukuan III, sudut rujukan α = 210° − 180° = 30°', panah(16, cy, 246, cy, { h: 7, w: 1.8 }) + panah(cx, 150, cx, 8, { h: 7, w: 1.8 }) + g(`M${cx} ${cy}` + Array.from({ length: 7 }, (_, i) => { const a = (180 + i * 5) * RAD; return `L${r1(cx + 58 * Math.cos(a))} ${r1(cy - 58 * Math.sin(a))}`; }).join('') + 'Z', { f: CC, fo: .3, s: 1 })
        + lengkok(cx, cy, 30, 0, 200, { w: 2.2 }) + `<path d="M103.8 92.3l7.6 7l-10.2 1.6z" fill="${G}" stroke="${G}" stroke-width="1" transform="rotate(8 104 94)"/>` + ln(cx, cy, x, y, { c: CC, w: 3.6 }) + titik(x, y, 5)
        + tk(cx + 34, cy - 24, 'θ = 210°', { a: 'start', b: 700, z: 15 }) + tk(62, 101, 'α', { z: 18, b: 800, c: CC, a: 'end' }) + tk(30, cy - 8, '180°', { z: 13.5 }) + tk(250, cy + 5, '0°', { a: 'start', z: 13.5 }) + tk(cx + 14, 128, 'α = 210° − 180°', { a: 'start', b: 800, c: CC, z: 15 }) + tk(cx + 32, 149, '= 30°', { a: 'start', b: 800, c: CC, z: 15 }));
    },
    grafSinKos() {
      const X = d => 34 + d * .672, Y = v => 80 - v * 54;
      return svg(300, 172, 'Graf y = sin x dan y = kos x dari 0° hingga 360°', [90, 180, 270, 360].map(d => ln(X(d), Y(1), X(d), 146, { p: '2 5', w: 1.3 }) + tk(X(d), 163, d + '°', { b: 700 })).join('') + tk(34, 163, '0°', { b: 700 }) + panah(34, 80, 296, 80, { h: 7, w: 1.8 }) + panah(34, 148, 34, 6, { h: 7, w: 1.8 }) + [1, -1].map(v => ln(34, Y(v), X(360), Y(v), { p: '2 5', w: 1.3 }) + tk(26, Y(v) + 5, v > 0 ? 1 : '−1', { a: 'end', b: 700 })).join('')
        + keluk(d => Math.cos(d * RAD), 0, 360, X, Y, { w: 2.8, p: '8 5' }) + keluk(d => Math.sin(d * RAD), 0, 360, X, Y, { c: CC, w: 3.6 }) + tk(X(90), 19, 'sin x', { b: 800, c: CC, z: 16 }) + tk(X(346), 19, 'kos x', { b: 800, z: 16 }));
    },
    grafTan() {
      const X = d => 34 + d * .672, Y = v => 80 - v * 15, H = 4.4, t = d => Math.tan(d * RAD), had = Math.atan(H) / RAD;
      return svg(300, 172, 'Graf y = tan x: tidak tertakrif pada 90° dan 270°, berulang setiap 180°', panah(34, 80, 296, 80, { h: 7, w: 1.8 }) + panah(34, 148, 34, 6, { h: 7, w: 1.8 }) + [90, 270].map(d => ln(X(d), 12, X(d), 146, { p: '6 5', w: 2 })).join('') + [180, 360].map(d => ln(X(d), 80, X(d), 146, { p: '2 5', w: 1.3 })).join('') + [0, 90, 180, 270, 360].map(d => tk(X(d), 163, d + '°', { b: d % 180 ? 800 : 600 })).join('')
        + keluk(t, 0, had, X, Y, { c: CC, w: 3.6 }) + keluk(t, 180 - had, 180 + had, X, Y, { c: CC, w: 3.6 }) + keluk(t, 360 - had, 360, X, Y, { c: CC, w: 3.6 }) + tk(X(90) + 8, 24, 'tidak tertakrif', { a: 'start', z: 13 }));
    },
    grafAbc() { // y = 3 sin 2x + 1
      const X = d => 40 + d * .655, Y = v => 116 - v * 19;
      return svg(300, 216, 'Graf y = 3 sin 2x + 1: amplitud 3, tempoh 180°, garis tengah y = 1', tk(168, 17, 'y = 3 sin 2x + 1', { b: 800, z: 16, c: CC }) + [90, 180, 270, 360].map(d => ln(X(d), Y(0), X(d), 162, { p: '2 5', w: 1.3 })).join('') + panah(40, Y(0), 296, Y(0), { h: 7, w: 1.8 }) + panah(40, 164, 40, 22, { h: 7, w: 1.8 }) + ln(40, Y(4), X(360), Y(4), { p: '2 5', w: 1.3 }) + ln(40, Y(1), X(360), Y(1), { p: '7 5', w: 1.8 }) + [4, 1, -2].map(v => tk(32, Y(v) + 5, String(v).replace('-', '−'), { a: 'end', b: 700 }) + ln(37, Y(v), 43, Y(v), { w: 1.8 })).join('')
        + keluk(d => 3 * Math.sin(2 * d * RAD) + 1, 0, 360, X, Y, { c: CC, w: 3.6 }) + panah(X(112), Y(1), X(112), Y(4), { dua: 1, h: 7 }) + tk(X(118), Y(2.7), 'a = 3', { a: 'start', b: 800 }) + tk(X(315), Y(1) - 7, 'c = 1', { b: 800 })
        + [0, 90, 180, 270, 360].map(d => tk(X(d), 178, d + '°', { b: d % 180 ? 600 : 800 })).join('') + panah(40, 192, X(180), 192, { dua: 1, h: 7 }) + tk((40 + X(180)) / 2, 210, 'tempoh 180°', { b: 800 }) + tk(X(200), 210, '= 360° ÷ 2', { a: 'start' }));
    },
    // ---------- Bab 7 Data terkumpul ----------
    selangKelas() { // 11–20
      const X = v => 40 + (v - 10.5) * 22;
      return svg(300, 172, 'Kelas 11–20: had bawah 11, had atas 20, sempadan 10.5 dan 20.5, titik tengah 15.5, saiz 10', `<rect x="40" y="52" width="220" height="40" fill="currentColor" fill-opacity=".2" stroke="currentColor"/>` + tk(150, 77, 'kelas 11–20', { b: 800, z: 16 })
        + [11, 20].map(v => ln(X(v), 44, X(v), 92, { w: 2.2 })).join('') + tk(48, 18, 'had bawah') + tk(51, 36, '11', { b: 800, z: 16 }) + tk(252, 18, 'had atas') + tk(249, 36, '20', { b: 800, z: 16 }) + tk(150, 18, 'titik tengah') + tk(150, 36, '15.5', { b: 800, z: 16 }) + ln(150, 42, 150, 56, { w: 2 })
        + ln(40, 92, 40, 104, { c: CC }) + ln(260, 92, 260, 104, { c: CC }) + tk(24, 119, '10.5', { b: 800, z: 16, c: CC, a: 'start' }) + tk(276, 119, '20.5', { b: 800, z: 16, c: CC, a: 'end' }) + tk(4, 137, 'sempadan bawah', { c: CC, a: 'start' }) + tk(296, 137, 'sempadan atas', { c: CC, a: 'end' }) + panah(64, 113, 236, 113, { dua: 1, h: 7, w: 1.8 }) + tk(150, 164, 'saiz = 20.5 − 10.5 = 10', { b: 800, z: 15 }));
    },
    histogram() { // 11–20: 2, 21–30: 5, 31–40: 3
      const X = v => 38 + (v - .5) * 4.95, Y = f => 134 - f * 21, D = [[10.5, 20.5, 2], [20.5, 30.5, 5], [30.5, 40.5, 3]];
      return svg(300, 178, 'Histogram dengan bar dari sempadan ke sempadan dan poligon kekerapan pada titik tengah', panah(38, 134, 296, 134, { h: 7 }) + panah(38, 134, 38, 12, { h: 7 }) + D.map(([a, b, f]) => `<rect x="${r1(X(a))}" y="${Y(f)}" width="${r1(X(b) - X(a))}" height="${f * 21}" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>`).join('')
        + garis([[5.5, 0], [15.5, 2], [25.5, 5], [35.5, 3], [45.5, 0]].map(([x, f]) => [X(x), Y(f)]), { w: 2.8 }) + [[5.5, 0], [15.5, 2], [25.5, 5], [35.5, 3], [45.5, 0]].map(([x, f]) => titik(X(x), Y(f), 4.6, G)).join('')
        + [10.5, 20.5, 30.5, 40.5].map(v => tk(X(v), 151, v, { z: 13 })).join('') + [2, 3, 5].map(f => tk(30, Y(f) + 5, f, { a: 'end', z: 13 }) + ln(35, Y(f), 41, Y(f), { w: 1.8 })).join('') + tk(46, 16, 'kekerapan', { a: 'start', z: 13.5 }) + tk(167, 172, 'sempadan kelas', { z: 13.5 }) + tk(X(37), Y(4.1), 'poligon', { a: 'start', b: 800 }));
    },
    ogif() { // longgokan 0, 2, 7, 10
      const X = v => 58 + (v - 10.5) * 7, Y = f => 142 - f * 11.6, P = [[10.5, 0], [20.5, 2], [30.5, 7], [40.5, 10]];
      return svg(300, 184, 'Ogif: kekerapan longgokan 0, 2, 7 dan 10 diplot melawan sempadan atas', panah(38, 142, 296, 142, { h: 7 }) + panah(38, 142, 38, 12, { h: 7 }) + P.slice(1).map(([x, f]) => ln(X(x), 142, X(x), Y(f), { p: '3 5', w: 1.5 }) + ln(38, Y(f), X(x), Y(f), { p: '3 5', w: 1.5 })).join('')
        + g(`M${X(10.5)} ${Y(0)}C${X(14.5)} ${Y(.25)} ${X(17.6)} ${Y(.75)} ${X(20.5)} ${Y(2)}S${X(27)} ${Y(5.6)} ${X(30.5)} ${Y(7)}S${X(37)} ${Y(9.7)} ${X(40.5)} ${Y(10)}`, { c: CC, w: 3.6 }) + P.map(([x, f]) => titik(X(x), Y(f), 5, G) + tk(X(x), 159, x, { z: 13 })).join('')
        + [2, 7, 10].map(f => tk(30, Y(f) + 5, f, { a: 'end', z: 13 })).join('') + tk(46, 18, 'kekerapan longgokan', { a: 'start', z: 13.5 }) + tk(167, 180, 'sempadan atas', { z: 13.5 }));
    },
    bacaOgif() {
      const f = x => 1 / (1 + Math.exp(-(x - 170) / 48)), lo = f(52), hi = f(288), y = x => (f(x) - lo) / (hi - lo) * 40, Y = v => 150 - v * 3.1, cari = v => { let a = 52, b = 288; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; y(m) < v ? a = m : b = m; } return a; };
      const q = n => `Q<tspan dy="4" font-size="11.5">${n}</tspan>`, D = [[10, '¼N', q(1)], [20, '½N', 'median'], [30, '¾N', q(3)]];
      return svg(300, 180, 'Baca ogif: dari ¼N, ½N dan ¾N ke lengkung, kemudian turun ke paksi mengufuk untuk Q₁, median dan Q₃', panah(46, 150, 296, 150, { h: 7 }) + panah(46, 150, 46, 10, { h: 7 }) + keluk(y, 52, 288, x => x, Y, { c: CC, w: 3.6 })
        + D.map(([v, a, b]) => { const x = cari(v); return panah(46, Y(v), x, Y(v), { p: '5 4', w: 1.8, h: 7 }) + panah(x, Y(v), x, 148, { p: '5 4', w: 1.8, h: 7 }) + tk(39, Y(v) + 5, a, { a: 'end', b: 800, z: 15 }) + tk(x, 169, b, { b: 800, c: CC, z: 15 }); }).join('') + ln(43, Y(40), 49, Y(40), { w: 1.8 }) + tk(39, Y(40) + 5, 'N', { a: 'end', b: 800, z: 15 }));
    },
    sisihan() {
      const b = (y, P, s) => P.map(([x, n]) => Array.from({ length: n }, (_, i) => titik(150 + x * 15, y - 7 - i * 13, 5.6)).join('')).join('') + ln(14, y, 286, y, { w: 1.8 });
      return svg(300, 170, 'Data yang rapat dengan min mempunyai sisihan piawai kecil, data yang jauh dari min mempunyai sisihan piawai besar', ln(150, 6, 150, 146, { p: '5 5', w: 1.8 }) + b(58, [[-2, 1], [-1, 2], [0, 3], [1, 2], [2, 1]]) + b(136, [[-8, 1], [-6, 1], [-4, 1], [-2, 1], [0, 1], [2, 1], [4, 1], [6, 1], [8, 1]])
        + tk(196, 30, 'σ kecil: rapat', { a: 'start', b: 800, z: 14 }) + tk(196, 106, 'σ besar: jauh', { a: 'start', b: 800, z: 14 }) + tk(150, 163, 'min', { b: 700, z: 15 }));
    },
    // ---------- Bab 8 Pemodelan ----------
    tigaFungsi() {
      const s = (x0, f, nama, extra = '') => paksi(x0, 94, x0 + 82, 12) + keluk(f, 0, 1, x => x0 + x * 70, y => 94 - y * 72, { c: CC, w: 3.6 }) + tk(x0 + 38, 116, nama, { b: 800, z: 15 }) + extra;
      return svg(300, 126, 'Linear garis lurus, kuadratik parabola, eksponen naik dengan mendadak', s(12, x => .14 + .78 * x, 'linear') + s(112, x => .94 - 3.6 * (x - .5) ** 2, 'kuadratik') + s(212, x => .1 * Math.pow(9.4, x), 'eksponen', tk(205, 91, 'C', { z: 13 })));
    }
  };
  window.NOTA_RAJAH = Object.assign(window.NOTA_RAJAH || {}, R);
})();
