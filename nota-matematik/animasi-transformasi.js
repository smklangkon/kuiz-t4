// Animasi 4 jenis transformasi + gabungan (Matematik T5 Bab 5).
// Rujukan utama: Buku Teks Matematik KSSM Tingkatan 5, m/s 137–158.
// Dipanggil oleh nota.js: ANIM.transformasi(elemen, NOTA, tabMula)
(function () {
  const r2 = n => Math.round(n * 100) / 100;
  const nm = n => String(r2(n)).replace('-', '−');
  const pecah = k => ({ '0.5': '½', '-0.5': '−½' }[k] ?? nm(k));
  const kd = (x, y) => `(${nm(x)}, ${nm(y)})`;
  const ease = u => u <= 0 ? 0 : u >= 1 ? 1 : u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
  const RAD = Math.PI / 180;
  const ada = (P, k) => P(k) > 0;

  // ---------- 4 jenis transformasi ----------
  // at(p,t): kedudukan titik p semasa t (0 = objek, 1 = imej)
  const T = {
    translasi: (a, b) => ({
      j: 'translasi', a, b,
      at: (p, t) => a && b ? [p[0] + a * Math.min(1, t * 2), p[1] + b * Math.max(0, t * 2 - 1)] : [p[0] + a * t, p[1] + b * t],
      h: `Translasi ⟦${nm(a)} / ${nm(b)}⟧`
    }),
    pantulan: (nama, q, d) => {
      const L = Math.hypot(...d), e = [d[0] / L, d[1] / L];
      const kaki = p => { const s = (p[0] - q[0]) * e[0] + (p[1] - q[1]) * e[1]; return [q[0] + s * e[0], q[1] + s * e[1]]; };
      return { j: 'pantulan', nama, q, e, kaki, h: `Pantulan pada ${/^paksi/.test(nama) ? nama : 'garis ' + nama}`,
        at: (p, t) => { const f = kaki(p), c = Math.cos(Math.PI * t); return [f[0] + (p[0] - f[0]) * c, f[1] + (p[1] - f[1]) * c]; } };
    },
    putaran: (s, arah, c) => {
      const z = (arah === 'ikut' ? -1 : 1) * s * RAD;
      return { j: 'putaran', s, arah, c, z, h: `Putaran ${s}°${s === 180 ? '' : arah === 'ikut' ? ' ikut arah jam' : ' lawan arah jam'} pada pusat ${kd(...c)}`,
        at: (p, t) => { const x = p[0] - c[0], y = p[1] - c[1], C = Math.cos(z * t), S = Math.sin(z * t); return [c[0] + x * C - y * S, c[1] + x * S + y * C]; } };
    },
    pembesaran: (k, c) => ({
      j: 'pembesaran', k, c, h: `Pembesaran pada pusat ${kd(...c)} dengan faktor skala ${pecah(k)}`,
      at: (p, t) => { const m = 1 + (k - 1) * t; return [c[0] + m * (p[0] - c[0]), c[1] + m * (p[1] - c[1])]; }
    })
  };
  const imej = (t, pts) => pts.map(p => t.at(p, 1).map(r2));
  const luas = v => Math.abs(v.reduce((s, p, i) => { const q = v[(i + 1) % v.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const CERMIN = { 'x = 5': [[5, 0], [0, 1]], 'paksi-y': [[0, 0], [0, 1]], 'paksi-x': [[0, 0], [1, 0]], 'y = 1': [[0, 1], [1, 0]], 'y = x': [[0, 0], [1, 1]] };
  const cermin = n => T.pantulan(n, ...CERMIN[n]);

  // ---------- Satah Cartes ----------
  const S = 400, M = 12;
  function satah(titik, id) {
    const X = titik.map(p => p[0]).concat(0), Y = titik.map(p => p[1]).concat(0);
    let x0 = Math.floor(Math.min(...X)) - 1, x1 = Math.ceil(Math.max(...X)) + 1, y0 = Math.floor(Math.min(...Y)) - 1, y1 = Math.ceil(Math.max(...Y)) + 1;
    const n = Math.max(x1 - x0, y1 - y0, 11), lebih = (a, b, v) => { const g = n - (b - a), kiri = v < -1 || g > 6 ? Math.floor(g / 2) : 0; return [a - kiri, b + g - kiri]; };
    [x0, x1] = lebih(x0, x1, Math.min(...X)); [y0, y1] = lebih(y0, y1, Math.min(...Y));
    const u = (S - 2 * M) / n, px = x => M + (x - x0) * u, py = y => S - M - (y - y0) * u, f = v => v.toFixed(1);
    const st = n <= 25 ? 2 : 5;
    let g = '';
    for (let i = 0; i <= n; i++) g += `M${f(px(x0 + i))} ${M}V${S - M}M${M} ${f(py(y0 + i))}H${S - M}`;
    let s = `<path class="tx-grid" d="${g}"/><path class="tx-paksi" d="M${M} ${f(py(0))}H${S - M + 6}M${f(px(0))} ${S - M}V${M - 6}"/>
      <path class="tx-hujung" d="M${S - 1} ${f(py(0))}l-9 -4.5v9zM${f(px(0))} 1l-4.5 9h9z"/>`;
    for (let i = Math.ceil(x0 / st) * st; i < x1; i += st) if (i) s += `<text class="tx-tik" x="${f(px(i))}" y="${f(py(0) + 15)}" text-anchor="middle">${nm(i)}</text>`;
    for (let i = Math.ceil(y0 / st) * st; i < y1; i += st) if (i) s += `<text class="tx-tik" x="${f(px(0) - 6)}" y="${f(py(i) + 4.5)}" text-anchor="end">${nm(i)}</text>`;
    s += `<text class="tx-tik" x="${f(px(0) - 6)}" y="${f(py(0) + 15)}" text-anchor="end">O</text><text class="tx-tik i" x="${S - 6}" y="${f(py(0) - 8)}" text-anchor="middle">x</text><text class="tx-tik i" x="${f(px(0) + 12)}" y="11" text-anchor="middle">y</text>`;
    return { u, px, py, f, asas: s, klip: `<clipPath id="${id}"><rect x="${M}" y="${M}" width="${S - 2 * M}" height="${S - 2 * M}"/></clipPath>`, id };
  }

  // ---------- Alat lukis ----------
  function pena(v) {
    const { px, py, f } = v, D = p => f(px(p[0])) + ' ' + f(py(p[1]));
    const o = {
      teks: (x, y, t, c = '', a = 'middle') => `<text class="tx-t ${c}" x="${f(x)}" y="${f(y)}" text-anchor="${a}">${t}</text>`,
      garis: (a, b, c = '') => `<path class="${c}" d="M${D(a)}L${D(b)}"/>`,
      panah(a, b, c = 'tx-anak') {
        const X = px(b[0]) - px(a[0]), Y = py(b[1]) - py(a[1]), L = Math.hypot(X, Y); if (L < 3) return '';
        const h = Math.min(11, L * .6), ux = X / L, uy = Y / L, ex = px(b[0]), ey = py(b[1]), bx = ex - ux * h, by = ey - uy * h;
        return `<g class="${c}"><path d="M${D(a)}L${f(bx)} ${f(by)}"/><path class="isi" d="M${f(ex)} ${f(ey)}L${f(bx - uy * h * .5)} ${f(by + ux * h * .5)}L${f(bx + uy * h * .5)} ${f(by - ux * h * .5)}Z"/></g>`;
      },
      // bentuk: poligon atau satu titik
      bentuk(pts, c, nama, huruf, ak = '', kabur = 1) {
        if (pts.length === 1) return `<g class="${c}" opacity="${kabur}"><circle class="isi" cx="${f(px(pts[0][0]))}" cy="${f(py(pts[0][1]))}" r="7"/>${nama ? o.teks(px(pts[0][0]) + 11, py(pts[0][1]) - 9, `${nama}${ak ? ' ' + kd(...pts[0]) : ''}`, 'b', px(pts[0][0]) > S - 95 ? 'end' : 'start') : ''}</g>`;
        const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
        let s = `<g class="${c}" opacity="${kabur}"><path class="pol" d="M${pts.map(D).join('L')}Z"/>`;
        if (huruf) pts.forEach((p, i) => { const w = pts.length === 6 && i === 3 ? pts[0] : [cx, cy], X = px(p[0]) - px(w[0]), Y = py(p[1]) - py(w[1]), L = Math.hypot(X, Y) || 1; s += `<circle class="isi" cx="${f(px(p[0]))}" cy="${f(py(p[1]))}" r="3.6"/>` + o.teks(px(p[0]) + X / L * 14, py(p[1]) + Y / L * 14 + 5, huruf[i] + ak, 'k'); });
        if (nama) { let [nx, ny] = pusatDalam(pts); s += o.teks(px(nx), py(ny) + 7, nama, 'n'); }
        return s + '</g>';
      },
      pusat: (c, p = 1, lab = true) => `<g class="tx-pusat" opacity="${Math.min(1, p * 2)}"><circle class="gelang" cx="${f(px(c[0]))}" cy="${f(py(c[1]))}" r="${f(6 + 12 * (1 - Math.min(1, p)))}"/><circle class="isi" cx="${f(px(c[0]))}" cy="${f(py(c[1]))}" r="5"/>${lab ? o.teks(px(c[0]) + (px(c[0]) > S - 110 ? -10 : 10), py(c[1]) - 11, 'Pusat ' + kd(...c), 'b', px(c[0]) > S - 110 ? 'end' : 'start') : ''}</g>`
    };
    return o;
  }
  // Titik di dalam poligon untuk letak nama (bentuk L tidak cembung).
  function pusatDalam(p) {
    if (p.length === 3) return [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3];
    return [(p[0][0] + p[3][0]) / 2, (p[0][1] + p[3][1]) / 2];
  }

  // Alat bantu setiap transformasi: a = kemajuan alat muncul, t = kemajuan gerakan, w = bucu wakil
  const wakil = pts => pts.length > 3 ? pts.slice(0, 3) : pts;
  function bantu(tr, v, q, pts, a, t, ringkas) {
    if (a <= 0 && t <= 0) return '';
    const { px, py, f, u } = v; let s = '';
    if (tr.j === 'translasi') {
      const p = pts[0], x = tr.b && tr.a ? Math.min(1, t * 2) : tr.a ? t : 0, y = tr.a && tr.b ? Math.max(0, t * 2 - 1) : tr.b ? t : 0;
      if (tr.a && x > 0) { const e = [p[0] + tr.a * x, p[1]]; s += q.panah(p, e) + q.teks((px(p[0]) + px(e[0])) / 2, py(p[1]) + (tr.b < 0 ? -9 : 20), nm(Math.abs(r2(Math.floor(Math.abs(tr.a) * x + .001)))) + ' unit', 'b o'); }
      if (tr.b && y > 0) { const m = [p[0] + tr.a, p[1]], e = [m[0], m[1] + tr.b * y], kanan = tr.a >= 0; s += q.panah(m, e) + q.teks(px(m[0]) + (kanan ? -8 : 8), (py(m[1]) + py(e[1])) / 2 + 5, nm(Math.floor(Math.abs(tr.b) * y + .001)) + ' unit', 'b o', kanan ? 'end' : 'start'); }
    }
    if (tr.j === 'pantulan') {
      const L = 60 * Math.min(1, a), c = [tr.q[0], tr.q[1]], A = [c[0] - tr.e[0] * L, c[1] - tr.e[1] * L], B = [c[0] + tr.e[0] * L, c[1] + tr.e[1] * L];
      s += `<g clip-path="url(#${v.id})">${q.garis(A, B, 'tx-cermin')}</g>`;
      if (a >= 1) { // label paksi berhampiran tepi satah
        let P = null; for (let r = 60; r > 0; r -= .5) { const z = [c[0] + tr.e[0] * r, c[1] + tr.e[1] * r]; if (px(z[0]) < S - 60 && px(z[0]) > 14 && py(z[1]) > 32 && py(z[1]) < S - 20) { P = z; break; } }
        if (P) s += tr.e[0] > .9 ? q.teks(S - 16, py(P[1]) - 8, tr.nama, 'b o', 'end') : q.teks(px(P[0]) + (Math.abs(tr.e[0]) > .1 ? 6 : 8), py(P[1]) + (Math.abs(tr.e[0]) > .1 ? 22 : 2), tr.nama, 'b o', 'start');
      }
    }
    if (tr.j === 'putaran') {
      if (a > 0 || t > 0) s += q.pusat(tr.c, a || 1, !(t > 0));
      if (t > 0) {
        const r = 24, z0 = Math.atan2(pts[0][1] - tr.c[1], pts[0][0] - tr.c[0]);
        wakil(pts).forEach(p => { const R = Math.hypot(p[0] - tr.c[0], p[1] - tr.c[1]); if (R < .01) return; let d = ''; const n = 40; for (let i = 0; i <= n; i++) { const e = tr.at(p, t * i / n); d += (i ? 'L' : 'M') + f(px(e[0])) + ' ' + f(py(e[1])); } s += `<path class="tx-jejak" d="${d}"/>`; });
        let d = `M${f(px(tr.c[0]))} ${f(py(tr.c[1]))}`; for (let i = 0; i <= 30; i++) { const z = z0 + tr.z * t * i / 30; d += `L${f(px(tr.c[0]) + r * Math.cos(z))} ${f(py(tr.c[1]) - r * Math.sin(z))}`; }
        const zm = z0 + tr.z * t / 2; s += `<path class="tx-sudut" d="${d}Z"/>` + q.teks(px(tr.c[0]) + 44 * Math.cos(zm), py(tr.c[1]) - 44 * Math.sin(zm) + 5, Math.round(tr.s * t) + '°', 'b o');
      }
    }
    if (tr.j === 'pembesaran' && a > 0) s += q.pusat(tr.c, a);
    return s;
  }
  // Garis unjuran / jejari dari pusat
  function sinar(tr, v, q, pts, p) {
    if (p <= 0) return ''; let s = '';
    wakil(pts).forEach((x, i) => {
      if (Math.hypot(x[0] - tr.c[0], x[1] - tr.c[1]) < .01) return;
      const m = tr.j === 'putaran' ? 1 : tr.k > 0 ? Math.max(1, tr.k) : 1, e = [tr.c[0] + (x[0] - tr.c[0]) * m * p, tr.c[1] + (x[1] - tr.c[1]) * m * p];
      s += q.garis(tr.c, e, 'tx-sinar' + (i ? '' : ' u'));
      if (tr.k < 0) s += q.garis(tr.c, [tr.c[0] + (x[0] - tr.c[0]) * tr.k * p, tr.c[1] + (x[1] - tr.c[1]) * tr.k * p], 'tx-sinar' + (i ? '' : ' u'));
    });
    return s;
  }
  // Jarak bucu ke cermin
  function jarak(tr, v, q, pts, p, dua) {
    if (p <= 0) return ''; let s = '', guna = [];
    pts.forEach(x => {
      const k = tr.kaki(x), d = Math.hypot(x[0] - k[0], x[1] - k[1]), pos = r2(k[0] * tr.e[0] + k[1] * tr.e[1]);
      if (d < .01 || guna.some(g => Math.abs(g - pos) < .5) || guna.length > 2) return; guna.push(pos);
      const e = [x[0] + (k[0] - x[0]) * p, x[1] + (k[1] - x[1]) * p], bulat = Math.abs(d - Math.round(d)) < .001;
      s += q.garis(x, e, 'tx-ukur');
      const tanda = (a, b) => { const mx = (v.px(a[0]) + v.px(b[0])) / 2, my = (v.py(a[1]) + v.py(b[1])) / 2, teg = Math.abs(tr.e[1]) > .9; if (d * v.u < 26 && !bulat) return ''; if (bulat) return q.teks(mx + (teg ? 0 : 9), my - (teg ? 6 : -5), nm(Math.round(d)), 'b o', teg ? 'middle' : 'start'); const ux = tr.e[0] * 6, uy = -tr.e[1] * 6; return `<path class="tx-tanda" d="M${v.f(mx - ux)} ${v.f(my - uy)}L${v.f(mx + ux)} ${v.f(my + uy)}"/>`; };
      if (p >= 1) {
        // tanda sudut tegak
        const n = [(x[0] - k[0]) / d, (x[1] - k[1]) / d], h = 9 / v.u, a1 = [k[0] + n[0] * h, k[1] + n[1] * h], a2 = [a1[0] + tr.e[0] * h, a1[1] + tr.e[1] * h], a3 = [k[0] + tr.e[0] * h, k[1] + tr.e[1] * h], D = z => v.f(v.px(z[0])) + ' ' + v.f(v.py(z[1]));
        if (d * v.u > 14) s += `<path class="tx-siku" d="M${D(a1)}L${D(a2)}L${D(a3)}"/>`;
        s += tanda(x, k);
      }
      if (dua > 0) { const b = tr.at(x, 1), z = [k[0] + (b[0] - k[0]) * dua, k[1] + (b[1] - k[1]) * dua]; s += q.garis(k, z, 'tx-ukur'); if (dua >= 1) s += tanda(k, b); }
    });
    return s;
  }

  // ---------- Bentuk objek ----------
  const BENTUK = {
    tiga: { n: 'Segi tiga', h: ['A', 'B', 'C'], v: [[0, 0], [2, 0], [0, 3]], p: [[0, 0], [3, 1], [1, 4]], k: [[0, 0], [1, 0], [0, 2]] },
    L: { n: 'Bentuk L', h: ['A', 'B', 'C', 'D', 'E', 'F'], v: [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], p: [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], k: [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]] }
  };
  const objek = (b, jenis, o) => BENTUK[b][jenis].map(p => [p[0] + o[0], p[1] + o[1]]);
  const sebelah = (n, a, b) => Math.abs(n) + ' unit ke ' + (n > 0 ? a : b);

  // ---------- Adegan bagi satu transformasi ----------
  function tunggal(tr, pts, huruf, id) {
    const im = imej(tr, pts), v = satah([...pts, ...im, ...(tr.c ? [tr.c] : []), ...(tr.j === 'pantulan' && !/^y = x$/.test(tr.nama) ? [tr.kaki(pts[0])] : [])], id), q = pena(v);
    let F, k = tr.k;
    if (tr.j === 'translasi') F = [
      ['obj', 'Ini objek **P**. Translasi macam **menggelongsor**: bentuk tidak berpusing dan tidak terbalik.', 2200],
      tr.a && ['x', `Nombor atas ialah **${nm(tr.a)}**: gerak **${sebelah(tr.a, 'kanan', 'kiri')}**.`, 2600],
      tr.b && ['y', `Nombor bawah ialah **${nm(tr.b)}**: gerak **${sebelah(tr.b, 'atas', 'bawah')}**.`, 2600],
      ['sama', 'Semua titik bergerak **jarak yang sama** ke **arah yang sama**.', 2400],
      ['akhir', '**P′** ialah imej. Bentuk, saiz dan orientasi sama. Imej **kongruen** dengan objek.', 2000]];
    if (tr.j === 'pantulan') F = [
      ['obj', 'Ini objek **P**. Pantulan macam melihat **cermin**.', 2000],
      ['alat', `Cerminnya ialah **${tr.nama}**. Kita panggil garis ini **paksi pantulan**.`, 2400],
      ['ukur', 'Ukur jarak setiap bucu ke cermin. Garis ukur mesti **bersudut tegak (90°)** dengan cermin.', 2800],
      ['gerak', '**Terbalikkan** objek ke sebelah cermin.', 2600],
      ['akhir', 'Jarak objek = jarak imej dari cermin. Saiz sama, tetapi orientasi **songsang** macam tangan kiri dan kanan.', 2600]];
    if (tr.j === 'putaran') F = [
      ['obj', 'Ini objek **P**. Putaran macam **jarum jam**: bentuk berpusing pada satu titik.', 2200],
      ['alat', `Pusat putaran ialah **${kd(...tr.c)}**. Titik ini **tidak bergerak**.`, 2200],
      ['sinar', 'Sambungkan pusat ke setiap bucu. Bayangkan garis ini tali yang tegang.', 2200],
      ['gerak', `Pusing **${tr.s}° ${tr.arah === 'ikut' ? 'ikut' : 'lawan'} arah jam**. Panjang tali tidak berubah.`, 3200],
      ['akhir', 'Setiap bucu berpusing pada **sudut yang sama**. Bentuk dan saiz sama, jadi imej **kongruen** dengan objek.', 2200]];
    if (tr.j === 'pembesaran') {
      const a = Math.abs(k), L0 = luas(pts), L1 = luas(im), saiz = a > 1 ? '**lebih besar** daripada objek' : a < 1 ? '**lebih kecil** daripada objek' : '**sama saiz** dengan objek';
      F = [
        ['obj', 'Ini objek **P**. Pembesaran macam **zum gambar**: bentuk sama, saiz boleh berubah.', 2200],
        ['alat', `Pusat pembesaran ialah **${kd(...tr.c)}**. Titik ini tetap.`, 2000],
        ['sinar', k > 0 ? 'Lukis **unjuran garis** dari pusat melalui setiap bucu.' : 'Faktor skala negatif: garis dari setiap bucu menembusi pusat ke **sebelah yang bertentangan**.', 2400],
        ['gerak', k === 1 ? 'Faktor skala 1: imej berada tepat di atas objek.' : `Faktor skala **k = ${pecah(k)}**: jarak imej dari pusat ialah **${pecah(a)} kali** jarak objek dari pusat.`, 3200],
        ['akhir', `Imej ${saiz}, di sebelah pusat yang **${k > 0 ? 'sama' : 'bertentangan'}** dengan objek${k < 0 ? ' dan **songsang**' : ''}. Luas imej = k² × luas objek = ${nm(r2(k * k))} × ${nm(L0)} = **${nm(r2(L1))} unit²**.`, 3000]];
    }
    F = F.filter(Boolean).map(([k, c, d]) => ({ k, c, d }));
    const lukis = P => {
      const g = tr.j === 'translasi' ? (tr.a && tr.b ? (P('x') < 1 ? ease(P('x')) / 2 : .5 + ease(P('y')) / 2) : ease(P(tr.a ? 'x' : 'y'))) : ease(P('gerak'));
      const jalan = tr.j === 'translasi' ? (ada(P, 'x') || ada(P, 'y')) : ada(P, 'gerak'), siap = ada(P, 'akhir') || (tr.j === 'translasi' && ada(P, 'sama')) || P('gerak') >= 1;
      let s = v.klip + v.asas;
      if (tr.c) s += sinar(tr, v, q, pts, ease(P('sinar')));
      if (tr.j === 'putaran' && jalan) s += q.garis(tr.c, tr.at(pts[0], g), 'tx-sinar u im');
      s += q.bentuk(pts, 'tx-obj', 'P', huruf, '', jalan ? .55 : 1);
      if (tr.j === 'pantulan') s += jarak(tr, v, q, pts, ease(P('ukur')), siap ? 1 : 0);
      if (tr.j === 'translasi' && ada(P, 'sama')) pts.forEach(p => { const m = ease(P('sama')), e = im[pts.indexOf(p)]; s += q.panah(p, [p[0] + (e[0] - p[0]) * m, p[1] + (e[1] - p[1]) * m], 'tx-anak h'); });
      s += tr.j === 'translasi' ? (ada(P, 'sama') ? '' : bantu(tr, v, q, pts, 1, g)) : bantu(tr, v, q, pts, ease(P('alat')), g);
      if (jalan) s += q.bentuk(pts.map(p => tr.at(p, g)), 'tx-im', siap ? 'P′' : '', siap ? huruf : null, '′');
      if (tr.j === 'pembesaran' && jalan) s += `<g class="tx-kira"><rect x="${S - 150}" y="${S - 42}" width="138" height="30" rx="8"/>${q.teks(S - 81, S - 21, `jarak × ${nm(Math.round((1 + (k - 1) * g) * 10) / 10)}`, 'b')}</g>`;
      return s;
    };
    return { F, lukis, pts, im, tr, huruf };
  }

  // ---------- Gabungan ----------
  const pantulYX = () => cermin('y = x');
  const GAB = [
    { id: 'AB', n: 'AB', s: 'Contoh 17(a)(i), m/s 152', o: [[6, 4]], tr: { A: T.translasi(-5, 2), B: pantulYX() }, u: ['B', 'A'], akhir: 'Imej titik P di bawah **AB** ialah **P″(−1, 8)**.' },
    { id: 'BC', n: 'BC', s: 'Contoh 17(a)(ii), m/s 153', o: [[6, 4]], tr: { B: pantulYX(), C: T.putaran(90, 'ikut', [5, 8]) }, u: ['C', 'B'], akhir: 'Imej titik P di bawah **BC** ialah **P″(7, 1)**.' },
    { id: 'ST', n: 'ST', s: 'Ikut Contoh 19, m/s 157', o: [[-5, 7], [-4, 7], [-5, 9]], tr: { S: T.pembesaran(2, [1, 6]), T: T.putaran(180, 'lawan', [-2, 6]) }, u: ['T', 'S'], setara: T.pembesaran(-2, [-3, 6]), akhir: 'Putaran 180° diikuti pembesaran ini **setara** dengan satu transformasi tunggal: **Pembesaran pada pusat (−3, 6) dengan faktor skala −2**.' },
    { id: 'k1', n: 'AB = BA?', s: 'Ikut Contoh 18(a), m/s 156', o: [[4, 1], [6, 1], [4, 4]], tr: { A: T.translasi(3, 2), B: cermin('paksi-y') }, banding: 1, akhir: 'Dua imej **tidak sama tempat**. Jadi AB **tidak mematuhi** sifat kalis tukar tertib. Tertib penting!' },
    { id: 'k2', n: 'BC = CB?', s: 'Ikut Contoh 18(b), m/s 156', o: [[2, 2], [5, 2], [2, 6]], tr: { B: cermin('paksi-y'), C: T.putaran(180, 'lawan', [0, 0]) }, banding: 1, akhir: 'Kedua-dua laluan berakhir di **tempat yang sama**. Jadi BC **mematuhi** sifat kalis tukar tertib.' }
  ];
  const HB = ['A', 'B', 'C'];
  function gabungan(G, id) {
    const huruf = G.o.length > 1 ? HB.slice(0, G.o.length) : null, L = Object.keys(G.tr);
    const jalur = (u) => { const a = G.tr[u[0]], b = G.tr[u[1]], i1 = imej(a, G.o), i2 = imej(b, i1); return { u, a, b, i1, i2 }; };
    const J = G.banding ? [jalur([L[1], L[0]]), jalur([L[0], L[1]])] : [jalur(G.u)];
    const v = satah([...G.o, ...J.flatMap(j => [...j.i1, ...j.i2]), ...L.map(l => G.tr[l].c).filter(Boolean), ...(G.setara ? [G.setara.c] : [])], id), q = pena(v);
    const nama = j => j.u[1] + j.u[0], F = [];
    const tk = t => (t.h[0].toLowerCase() + t.h.slice(1));
    F.push({ k: 'obj', c: G.banding ? `**${L[0]}** = ${tk(G.tr[L[0]])}. **${L[1]}** = ${tk(G.tr[L[1]])}. Mari banding **${nama(J[0])}** dengan **${nama(J[1])}**.` : `**${L[0]}** = ${tk(G.tr[L[0]])}. **${L[1]}** = ${tk(G.tr[L[1]])}. Cari imej di bawah **${nama(J[0])}**.`, d: 3600 });
    J.forEach((j, n) => {
      const [p, z] = j.u;
      F.push({ k: 'a' + n, c: `**${z}${p}** bermaksud **${p} dahulu**, kemudian ${z}. Baca dari **kanan ke kiri**.`, d: 2400, t: [nama(j), 1] });
      F.push({ k: 'g' + n, c: `Langkah 1: buat **${p}** (${tk(j.a)}).${G.o.length === 1 ? ` P ${kd(...G.o[0])} → P′ ${kd(...j.i1[0])}.` : ''}`, d: 2800, t: [nama(j), 1] });
      F.push({ k: 'h' + n, c: `Langkah 2: buat **${z}** (${tk(j.b)}) pada imej pertama.${G.o.length === 1 ? ` P′ ${kd(...j.i1[0])} → P″ ${kd(...j.i2[0])}.` : ''}`, d: 3000, t: [nama(j), 0] });
    });
    F.push({ k: 'akhir', c: G.akhir, d: 3200, t: [nama(J[J.length - 1]), 2] });
    const lukis = P => {
      let s = v.klip + v.asas;
      const satu = G.o.length === 1;
      J.forEach((j, n) => {
        const g = ease(P('g' + n)), h = ease(P('h' + n)), lalu = J[n + 1] && ada(P, 'a' + (n + 1)), kini = !lalu && !(ada(P, 'akhir') && G.banding);
        if (kini) { // alat bantu hanya untuk laluan semasa
          if (ada(P, 'a' + n) && !ada(P, 'h' + n)) { s += j.a.j === 'translasi' ? bantu(j.a, v, q, G.o, 0, g) : bantu(j.a, v, q, G.o, ease(P('a' + n)), g); if (j.a.c && ada(P, 'g' + n)) s += sinar(j.a, v, q, G.o, 1); if (j.a.j === 'pantulan' && ada(P, 'g' + n)) s += jarak(j.a, v, q, G.o, 1, g >= 1 ? 1 : 0); }
          if (ada(P, 'h' + n) && !(ada(P, 'akhir') && G.setara)) { s += j.b.j === 'translasi' ? bantu(j.b, v, q, j.i1, 0, h) : bantu(j.b, v, q, j.i1, 1, h); if (j.b.c) s += sinar(j.b, v, q, j.i1, 1); if (j.b.j === 'pantulan') s += jarak(j.b, v, q, j.i1, 1, h >= 1 ? 1 : 0); }
        }
        const w = G.banding ? ['tx-im', 'tx-im2'][n] : 'tx-im';
        if (ada(P, 'g' + n)) s += q.bentuk(G.o.map(p => j.a.at(p, g)), 'tx-tengah', g >= 1 && kini ? 'P′' : '', g >= 1 && kini ? huruf : null, '′', kini ? (ada(P, 'h' + n) ? .6 : 1) : .3);
        if (ada(P, 'h' + n)) s += q.bentuk(j.i1.map(p => j.b.at(p, h)), w, h >= 1 ? (G.banding && !kini ? (G.id === 'k2' && ada(P, 'akhir') ? '' : nama(j)) : 'P″') : '', h >= 1 && kini ? huruf : null, '″');
      });
      if (G.setara && ada(P, 'akhir')) s += sinar(G.setara, v, q, G.o, ease(P('akhir'))) + q.pusat(G.setara.c, 1);
      if (G.banding && ada(P, 'akhir') && G.id === 'k2') { const c = pusatDalam(J[0].i2); s += q.teks(v.px(c[0]), v.py(c[1]) + 6, 'BC = CB', 'b'); }
      s += q.bentuk(G.o, 'tx-obj', 'P', huruf, satu ? ' ' : '', ada(P, 'g0') ? .75 : 1).replace(/> +</g, '><');
      return s;
    };
    return { F, lukis, G, J };
  }

  // ---------- Cam transformasi ----------
  const CAM = [
    [T.translasi(-6, 3), [[4, 1], [6, 1], [4, 4]]], [T.translasi(4, -6), [[1, 7], [4, 7], [3, 9]]],
    [T.pantulan('x = 5', [5, 0], [0, 1]), [[1, 3], [4, 4], [2, 7]]], [T.pantulan('y = 4', [0, 4], [1, 0]), [[2, 5], [6, 6], [3, 9]]],
    [T.putaran(90, 'ikut', [4, 4]), [[1, 5], [3, 5], [1, 8]]], [T.putaran(90, 'lawan', [4, 3]), [[5, 1], [8, 1], [8, 3]]],
    [T.pembesaran(2, [1, 1]), [[2, 2], [4, 2], [2, 5]]], [T.pembesaran(-2, [3, 4]), [[4, 5], [5, 5], [4, 7]]]
  ];
  const JENIS = ['translasi', 'pantulan', 'putaran', 'pembesaran'], NAMA = { translasi: 'Translasi', pantulan: 'Pantulan', putaran: 'Putaran', pembesaran: 'Pembesaran' };
  const SEBAB = {
    translasi: 'Saiz sama, tidak songsang, dan jarak setiap pasang titik sepadan **sama**.',
    pantulan: 'Saiz sama, tetapi orientasi **songsang** macam cermin.',
    putaran: 'Saiz sama, tidak songsang, tetapi jarak titik sepadan **berbeza** kerana bentuk berpusing.',
    pembesaran: 'Bentuk serupa tetapi **saiz berubah**. Imej bukan kongruen.'
  };
  const FAKTA = {
    translasi: ['✓ Bentuk sama', '✓ Saiz sama', '✓ Orientasi sama', '✓ Kongruen'],
    pantulan: ['✓ Bentuk sama', '✓ Saiz sama', '✗ Orientasi songsang', '✓ Kongruen'],
    putaran: ['✓ Bentuk sama', '✓ Saiz sama', '✓ Orientasi sama', '✓ Kongruen']
  };
  const WAJIB = { translasi: 'vektor translasi', pantulan: 'paksi pantulan', putaran: 'sudut, arah dan pusat putaran', pembesaran: 'pusat pembesaran dan faktor skala' };
  const TAB = [['translasi', 'right-arrow', 'Translasi'], ['pantulan', 'mirror', 'Pantulan'], ['putaran', 'ferris-wheel', 'Putaran'], ['pembesaran', 'magnifying-glass-tilted-right', 'Pembesaran'], ['gabungan', 'footprints', 'Gabungan'], ['cam', 'thinking-face', 'Cam yang mana?']];
  const IK = { main: '<path d="M7 4.5v15l12.5-7.5z"/>', jeda: '<path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/>', ulang: '<path d="M12 5a7 7 0 1 1-6.7 5H7.6A4.8 4.8 0 1 0 12 7.2V10L7 6l5-4z"/>', undur: '<path d="M17 5v14L7.5 12zM5 5h2.4v14H5z"/>', maju: '<path d="M7 5v14l9.5-7zM16.6 5H19v14h-2.4z"/>', suara: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', senyap: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', penuh: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' };
  const ik = n => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${IK[n]}</svg>`;
  let bil = 0;

  function pasang(el, N, mula) {
    const uid = 'tx' + (++bil), fx = N.fx, kaya = s => fx(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), lamban = matchMedia('(prefers-reduced-motion: reduce)');
    const st = {
      tab: mula || 'translasi', suara: true, bentuk: 'tiga', main: false, i: 0, u: 0, sentuh: false,
      translasi: { a: 4, b: -3 }, pantulan: { g: 'x = 5' }, putaran: { s: 90, r: 'lawan', x: 6, y: 5 }, pembesaran: { k: 3, x: 1, y: 9 },
      gab: 'AB', cam: { sus: [], n: 0, betul: 0, jawab: null }
    };
    let A = null;
    el.classList.add('tx');
    el.innerHTML = `<div class="tx-h">${N.pic('cinema')}<div><b>Animasi: 4 jenis transformasi</b><small>Rujukan: Buku Teks Matematik T5, m/s 137–158</small></div></div>
      <div class="tx-tabs" role="tablist" aria-label="Pilih animasi">${TAB.map(([k, g, n]) => `<button type="button" role="tab" class="tx-tab" data-k="${k}">${N.pic(g)}<span>${n}</span></button>`).join('')}</div>
      <div class="tx-main"><div class="tx-kiri"><div class="tx-tertib" hidden></div>
        <div class="tx-satah"><svg viewBox="0 0 ${S} ${S}" role="img"></svg><button type="button" class="tx-mula">${ik('main')}<span>Mula animasi</span></button></div>
        <div class="tx-kawal"><button type="button" class="tx-b" data-a="undur" aria-label="Langkah sebelum">${ik('undur')}</button><button type="button" class="tx-b utama" data-a="main" aria-label="Main">${ik('main')}</button><button type="button" class="tx-b" data-a="maju" aria-label="Langkah seterusnya">${ik('maju')}</button>
          <input type="range" class="tx-garis" min="0" max="1000" value="0" aria-label="Kedudukan animasi">
          <button type="button" class="tx-b" data-a="suara" aria-label="Suara" aria-pressed="true">${ik('suara')}</button>${document.fullscreenEnabled ? `<button type="button" class="tx-b" data-a="penuh" aria-label="Skrin penuh">${ik('penuh')}</button>` : ''}</div></div>
      <div class="tx-kanan"><div class="tx-kap" aria-live="polite"><small></small><p></p></div><div class="tx-panel"></div></div></div>`;
    const $ = s => el.querySelector(s), svg = $('.tx-satah svg'), garis = $('.tx-garis');

    // ---- Main balik ----
    const P = k => { const n = A.F.findIndex(f => f.k === k); return n < 0 ? 0 : n < st.i ? 1 : n === st.i ? st.u : 0; };
    let kapLama = '';
    function lukis() {
      svg.innerHTML = A.lukis(P);
      const f = A.F[st.i], kunci = st.tab + st.i + f.c;
      garis.value = Math.round((st.i + st.u) / A.F.length * 1000);
      if (kapLama !== kunci) {
        kapLama = kunci;
        $('.tx-kap small').textContent = A.senyap ? A.senyap : `Langkah ${st.i + 1} daripada ${A.F.length}`;
        $('.tx-kap p').innerHTML = kaya(f.c);
        const t = $('.tx-tertib');
        t.hidden = !A.G;
        if (A.G) { const [n, z] = f.t || [A.J[0].u[1] + A.J[0].u[0], -1]; t.innerHTML = `<span>${[...n].map((c, i) => `<i class="${z === i || z === 2 ? 'on' : ''}">${c}</i>`).join('')}</span><small>${A.G.s}</small>`; }
      }
    }
    const sebut = s => s.replace(/\*\*/g, '').replace(/⟦\s*(\S+)\s*\/\s*(\S+)\s*⟧/g, 'vektor $1, $2').replace(/P″/g, 'imej akhir').replace(/P′/g, 'imej').replace(/→/g, ' menjadi ').replace(/k²/g, 'k kuasa dua').replace(/unit²/g, 'unit persegi').replace(/−½/g, 'negatif setengah').replace(/−(?=\d)/g, 'negatif ').replace(/paksi-/g, 'paksi ');
    const bicara = () => { if (st.suara) N.cakap([{ t: sebut(A.F[st.i].c) }]); };
    const bercakap = () => st.suara && 'speechSynthesis' in window && speechSynthesis.speaking;
    let raf = 0, lama = 0, tahan = 0;
    function detik(t) {
      if (!st.main || !el.isConnected) { raf = 0; return; }
      const dt = Math.min(60, t - lama); lama = t;
      if (st.u < 1) { st.u = lamban.matches ? 1 : Math.min(1, st.u + dt / A.F[st.i].d); if (lamban.matches) tahan = -A.F[st.i].d; lukis(); }
      else {
        tahan += dt;
        if (tahan > 350 && (!bercakap() || tahan > 12000)) {
          if (st.i < A.F.length - 1) { st.i++; st.u = 0; tahan = 0; lukis(); bicara(); } else { jeda(true); return; }
        }
      }
      raf = requestAnimationFrame(detik);
    }
    function butang() { if (!A) return; const b = $('[data-a=main]'), habis = !st.main && st.i === A.F.length - 1 && st.u >= 1; b.innerHTML = ik(st.main ? 'jeda' : habis ? 'ulang' : 'main'); b.setAttribute('aria-label', st.main ? 'Jeda' : habis ? 'Ulang' : 'Main'); }
    function main() {
      if (st.i === A.F.length - 1 && st.u >= 1) { st.i = 0; st.u = 0; }
      st.main = true; st.sentuh = true; tahan = 0; $('.tx-mula').hidden = true; lukis(); bicara(); butang();
      lama = performance.now(); if (!raf) raf = requestAnimationFrame(detik);
    }
    function jeda(biar) { st.main = false; cancelAnimationFrame(raf); raf = 0; if (!biar) N.henti(); butang(); }
    function pergi(i, u) { jeda(); st.i = Math.max(0, Math.min(A.F.length - 1, i)); st.u = u; st.sentuh = true; $('.tx-mula').hidden = true; lukis(); butang(); }

    // ---- Panel kanan ----
    const langkah = (l, k, v, a, b) => `<div class="tx-st"><span>${l}</span><button type="button" data-p="${k}" data-d="-1" aria-label="Kurangkan ${l}"${v <= a ? ' disabled' : ''}>−</button><output>${nm(v)}</output><button type="button" data-p="${k}" data-d="1" aria-label="Tambah ${l}"${v >= b ? ' disabled' : ''}>+</button></div>`;
    const cip = (k, v, n, on) => `<button type="button" class="tx-cip" data-c="${k}" data-v="${v}" aria-pressed="${on}">${n}</button>`;
    const kump = (l, h) => `<div class="tx-kump"><small>${l}</small><div>${h}</div></div>`;
    function panel() {
      const p = $('.tx-panel'), t = st.tab, z = st[t]; let h = '';
      if (t === 'gabungan') {
        h = kump('Pilih gabungan', GAB.map(g => cip('gab', g.id, g.n, st.gab === g.id)).join(''));
        const G = A.G;
        h += `<ul class="tx-senarai">${Object.entries(G.tr).map(([l, x]) => `<li><b>${l}</b> ${kaya(x.h)}</li>`).join('')}</ul>`;
        h += `<div class="tx-ingat"><b>Ingat:</b> AB bermaksud <b>B dahulu</b>, kemudian A. Macam pakai stoking dahulu, baru kasut.</div>`;
        h += `<div class="tx-ingat"><b>Cari objek daripada imej?</b> Undur ke belakang: buat songsangan A dahulu, kemudian songsangan B (m/s 150).</div>`;
      } else if (t === 'cam') {
        const c = st.cam, tr = A.tr;
        h = `<div class="tx-pilih">${JENIS.map(j => `<button type="button" data-j="${j}"${c.jawab ? ' disabled' : ''} class="${c.jawab ? (j === tr.j ? 'ok' : j === c.jawab ? 'no' : '') : ''}">${N.pic(TAB.find(x => x[0] === j)[1])}${NAMA[j]}</button>`).join('')}</div>`;
        if (c.jawab) h += `<div class="tx-hasil ${c.jawab === tr.j ? 'ok' : 'no'}"><b>${c.jawab === tr.j ? '🎉 Betul!' : '❌ Jawapan: ' + NAMA[tr.j]}</b> ${kaya(SEBAB[tr.j])}<p>${kaya(tr.h)}</p></div><button type="button" class="tx-lagi" data-a="lagi">${c.n < CAM.length ? 'Soalan seterusnya' : 'Main semula'}</button>`;
        h += `<ol class="tx-kunci"><li>Saiz berubah? <b>Ya → Pembesaran</b></li><li>Songsang macam cermin? <b>Ya → Pantulan</b></li><li>Jarak setiap pasang titik sepadan sama? <b>Ya → Translasi. Tidak → Putaran</b></li></ol><p class="tx-nota">Skor: <b>${c.betul}</b> / ${c.n - (c.jawab ? 0 : 1)} · Kekunci perihal transformasi, m/s 157</p>`;
      } else {
        const tr = A.tr;
        h = `<div class="tx-huraian"><small>Huraian selengkapnya</small><b>${kaya(tr.h)}</b><span>Wajib nyatakan: ${WAJIB[t]}</span></div>`;
        if (t === 'translasi') h += `<div class="tx-ubah">${langkah('Kanan / kiri', 'a', z.a, -8, 8)}${langkah('Atas / bawah', 'b', z.b, -8, 8)}</div>`;
        if (t === 'pantulan') h += kump('Pilih cermin', Object.keys(CERMIN).map(c => cip('g', c, c, z.g === c)).join(''));
        if (t === 'putaran') h += kump('Sudut', [90, 180, 270].map(c => cip('s', c, c + '°', z.s === c)).join('')) + kump('Arah', cip('r', 'lawan', '↺ Lawan arah jam', z.r === 'lawan') + cip('r', 'ikut', '↻ Ikut arah jam', z.r === 'ikut')) + `<div class="tx-ubah">${langkah('Pusat x', 'x', z.x, -2, 10)}${langkah('Pusat y', 'y', z.y, -2, 10)}</div>`;
        if (t === 'pembesaran') h += kump('Faktor skala, k', [-3, -2, -1, -.5, .5, 1, 2, 3].map(c => cip('k', c, pecah(c), z.k === c)).join('')) + `<div class="tx-ubah">${langkah('Pusat x', 'x', z.x, -2, 10)}${langkah('Pusat y', 'y', z.y, -2, 10)}</div>`;
        const a = Math.abs(z.k), fk = t === 'pembesaran' ? ['✓ Bentuk sama (serupa)', a === 1 ? '✓ Saiz sama' : '✗ Saiz ' + (a > 1 ? 'lebih besar' : 'lebih kecil'), z.k < 0 ? '✗ Imej songsang' : '✓ Tidak songsang', a === 1 ? '✓ Kongruen' : '✗ Bukan kongruen'] : FAKTA[t];
        h += `<div class="tx-fakta">${fk.map(x => `<span class="${x[0] === '✓' ? 'y' : 't'}">${x}</span>`).join('')}</div>`;
        const op = (n, d) => `${nm(n)} ${d < 0 ? '−' : '+'} ${Math.abs(d)}`;
        h += `<table class="tx-jad"><thead><tr><th>Objek</th>${t === 'translasi' ? '<th>Kira</th>' : ''}<th>Imej</th></tr></thead><tbody>${A.pts.map((x, i) => `<tr><td>${A.huruf[i]} ${kd(...x)}</td>${t === 'translasi' ? `<td>(${op(x[0], z.a)}, ${op(x[1], z.b)})</td>` : ''}<td>${A.huruf[i]}′ ${kd(...A.im[i])}</td></tr>`).join('')}</tbody></table>`;
        h += kump('Bentuk objek', Object.entries(BENTUK).map(([k, b]) => cip('bentuk', k, b.n, st.bentuk === k)).join('') + `<button type="button" class="tx-cip" data-a="asal">Contoh m/s 149</button>`);
      }
      p.innerHTML = h;
    }

    // ---- Bina adegan ----
    const ASAL = { translasi: { a: 4, b: -3 }, pantulan: { g: 'x = 5' }, putaran: { s: 90, r: 'lawan', x: 6, y: 5 }, pembesaran: { k: 3, x: 1, y: 9 } };
    function bina(mod) { // mod: 'mula' = sebelum main, 'akhir' = terus tunjuk hasil
      jeda();
      const t = st.tab, z = st[t], h = BENTUK[st.bentuk].h;
      if (t === 'translasi') A = tunggal(T.translasi(z.a, z.b), objek(st.bentuk, 'v', [1, 5]), h, uid);
      if (t === 'pantulan') A = tunggal(cermin(z.g), objek(st.bentuk, 'p', [1, 2]), h, uid);
      if (t === 'putaran') A = tunggal(T.putaran(z.s, z.r, [z.x, z.y]), objek(st.bentuk, 'v', [7, 2]), h, uid);
      if (t === 'pembesaran') A = tunggal(T.pembesaran(z.k, [z.x, z.y]), objek(st.bentuk, 'k', [2, 6]), h, uid);
      if (t === 'gabungan') A = gabungan(GAB.find(g => g.id === st.gab), uid);
      if (t === 'cam') { soalan(); }
      kapLama = '';
      if (t !== 'cam') { st.i = mod === 'akhir' ? A.F.length - 1 : 0; st.u = mod === 'akhir' ? 1 : 0; $('.tx-mula').hidden = mod === 'akhir'; }
      svg.setAttribute('aria-label', t === 'cam' ? 'Objek P dan imej P′ pada satah Cartes' : 'Satah Cartes: ' + (A.tr ? A.tr.h.replace(/[⟦⟧]/g, '') : 'gabungan transformasi ' + A.G.n));
      $('.tx-kawal').hidden = t === 'cam' && !st.cam.jawab;
      el.querySelectorAll('.tx-tab').forEach(b => { const on = b.dataset.k === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      panel(); lukis(); butang();
    }
    function soalan() {
      const c = st.cam;
      if (!c.sus.length) { c.sus = [...CAM.keys()].map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); c.n = 1; c.betul = 0; c.jawab = null; }
      const [tr, o] = CAM[c.sus[c.n - 1]];
      A = tunggal(tr, o, HB, uid);
      if (!c.jawab) { A.senyap = `Soalan ${c.n} daripada ${CAM.length}`; A.F = [{ k: 'cam', c: '**P′** ialah imej bagi **P**. Transformasi apakah ini?', d: 1 }]; const v = satah([...o, ...A.im, ...(tr.c ? [tr.c] : [])], uid), q = pena(v); A.lukis = () => v.asas + q.bentuk(o, 'tx-obj', 'P', HB) + q.bentuk(A.im, 'tx-im', 'P′', HB, '′'); st.i = 0; st.u = 1; }
      $('.tx-mula').hidden = true;
    }

    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !el.contains(b)) return; const d = b.dataset;
      if (b.classList.contains('tx-tab')) { st.tab = d.k; bina('mula'); b.scrollIntoView({ block: 'nearest', inline: 'center' }); return; }
      if (b.classList.contains('tx-mula')) { main(); return; }
      if (d.j) { const c = st.cam; c.jawab = d.j; if (d.j === A.tr.j) c.betul++; bina(); st.i = 0; st.u = 0; if (st.suara) { N.cakap([{ t: (d.j === A.tr.j ? 'Betul! ' : 'Belum tepat. ') + 'Ini ' + sebut(A.tr.h) }]); } A.F.shift(); st.main = true; tahan = 0; lukis(); butang(); lama = performance.now(); raf = requestAnimationFrame(detik); return; }
      if (d.a === 'lagi') { const c = st.cam; c.jawab = null; if (c.n < CAM.length) c.n++; else c.sus = []; bina(); return; }
      if (d.a === 'main') { st.main ? jeda() : main(); return; }
      if (d.a === 'undur') { pergi(st.u > .15 && st.i ? st.i : st.i - 1, st.u > .15 && st.i ? 0 : 1); if (st.i === 0) { st.u = 1; lukis(); } return; }
      if (d.a === 'maju') { pergi(st.u < 1 ? st.i : st.i + 1, 1); bicara(); return; }
      if (d.a === 'suara') { st.suara = !st.suara; b.setAttribute('aria-pressed', st.suara); b.innerHTML = ik(st.suara ? 'suara' : 'senyap'); if (!st.suara) N.henti(); return; }
      if (d.a === 'penuh') { document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.().catch(() => { b.hidden = true; }); return; }
      if (d.a === 'asal') { st[st.tab] = { ...ASAL[st.tab] }; st.bentuk = 'tiga'; bina('mula'); return; }
      if (d.p) { st[st.tab][d.p] += +d.d; const k = d.p, dd = d.d; bina('akhir'); el.querySelector(`[data-p="${k}"][data-d="${dd}"]`)?.focus({ preventScroll: true }); return; }
      if (d.c) {
        const k = d.c, v = d.v;
        if (k === 'gab') { st.gab = v; bina('mula'); } else if (k === 'bentuk') { st.bentuk = v; bina('mula'); } else { st[st.tab][k] = k === 's' || k === 'k' ? +v : v; bina('akhir'); }
        el.querySelector(`[data-c="${k}"][data-v="${v}"]`)?.focus({ preventScroll: true });
      }
    });
    el.querySelector('.tx-tabs').addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault();
      const n = (TAB.findIndex(t => t[0] === st.tab) + d + TAB.length) % TAB.length; st.tab = TAB[n][0]; bina('mula'); el.querySelectorAll('.tx-tab')[n].focus();
    });
    garis.addEventListener('input', () => { const x = garis.value / 1000 * A.F.length, i = Math.min(A.F.length - 1, Math.floor(x)); pergi(i, Math.min(1, x - i)); });
    // Berhenti jika butang suara nota lain ditekan atau animasi keluar daripada skrin.
    document.addEventListener('click', e => { if (st.main && e.target.closest('.n-say,.n-main,.n-flip,.n-opt')) jeda(true); });
    if ('IntersectionObserver' in window) new IntersectionObserver(x => { if (!x[0].isIntersecting && st.main) jeda(); }).observe(el);
    bina('mula');
    return { buka: t => { st.tab = t; bina('mula'); } };
  }
  window.ANIM = Object.assign(window.ANIM || {}, { transformasi: pasang, _uji: { T, cermin, imej, luas, GAB, CAM, gabungan, tunggal } });
})();
