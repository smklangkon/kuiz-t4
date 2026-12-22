// Alat lukisan yang dikongsi oleh animasi bab (SVG). Dimuatkan sebelum animasi bab.
(function (G) {
  const asas = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') + 'img/' : 'img/';
  const f1 = v => (Math.round(v * 10) / 10).toString(), bul = n => Math.round(n * 1e9) / 1e9 + 0, ngam = (n, d = 2) => Math.abs(n * 10 ** d - Math.round(n * 10 ** d)) < 1e-6;
  const nm = (n, d = 2) => { let s = String(bul(Math.round(n * 10 ** d + (n >= 0 ? 1e-7 : -1e-7)) / 10 ** d)); const [a, b] = s.replace('-', '').split('.'); return (n < 0 && s !== '0' ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, a.length > 3 ? ' ' : '') + (b ? '.' + b : ''); };
  const rm = n => { const s = Math.abs(n).toFixed(2), [a, b] = s.split('.'); return (n < 0 ? '−' : '') + 'RM' + a.replace(/\B(?=(\d{3})+$)/g, a.length > 3 ? ' ' : '') + (b === '00' ? '' : '.' + b); };
  const kr = (n, d) => n < 0 ? `(${nm(n, d)})` : nm(n, d), had = (x, a, b) => Math.max(a, Math.min(b, x)), lembut = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), sel = (u, a, b) => lembut((u - a) / (b - a)), lp = (a, b, t) => a + (b - a) * t;
  const op = o => o < 1 ? ` opacity="${Math.round(o * 100) / 100}"` : '', bawah = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const teks = (x, y, t, c = '', sz = 17, o = 1, a = 'middle') => o <= 0 ? '' : `<text class="tx-t ${c}" x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="font-size:${f1(sz)}px"${op(o)}>${t}</text>`;
  const pjg = (t, sz) => String(t).replace(/<[^>]+>/g, '').replace(/&\w+;/g, 'x').replace(/\s+/g, ' ').length * sz * .57, muat = (t, w, sz) => Math.min(sz, w / (pjg(t, 1) || 1));
  const teksM = (x, y, t, c, sz, w, o = 1, a = 'middle') => teks(x, y, t, c, muat(t, w, sz), o, a);
  const ln = (a, b, c, d, k, o = 1) => o <= 0 ? '' : `<path class="${k}" d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}"${op(o)}/>`, lalu = (d, k, o = 1) => o <= 0 ? '' : `<path class="${k}" d="${d}"${op(o)}/>`;
  const petak = (x, y, w, h, k, o = 1, r = 8) => o <= 0 || w <= 0 || h <= 0 ? '' : `<rect class="${k}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}"${op(o)}/>`;
  const bulat = (x, y, r, k, o = 1) => o <= 0 || r <= 0 ? '' : `<circle class="${k}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"${op(o)}/>`;
  const gbr = (n, x, y, s, o = 1) => o <= 0 ? '' : `<image href="${asas}${n}.webp" x="${f1(x - s / 2)}" y="${f1(y - s / 2)}" width="${f1(s)}" height="${f1(s)}"${op(o)}/>`;
  const panah = (x1, y1, x2, y2, k = '', o = 1) => { if (o <= 0) return ''; const a = Math.atan2(y2 - y1, x2 - x1), q = (d, r) => `${f1(x2 + Math.cos(a + d) * r)} ${f1(y2 + Math.sin(a + d) * r)}`; return `<g class="pn ${k}"${op(o)}><path d="M${f1(x1)} ${f1(y1)}L${f1(x2 - Math.cos(a) * 7)} ${f1(y2 - Math.sin(a) * 7)}"/><path class="hj" d="M${f1(x2)} ${f1(y2)}L${q(2.65, 13)}L${q(-2.65, 13)}Z"/></g>`; };
  // satah Cartes atau graf: kotak [x0,y0,x1,y1] piksel, julat X dan Y, selang sx dan sy
  let bil = 0;
  function satah({ k: [a, b, c, d], X, Y, sx = 1, sy = 1, nx = 'x', ny = 'y', tik = true, grid = true, tx, ty }) {
    const px = x => a + (x - X[0]) / (X[1] - X[0]) * (c - a), py = y => d - (y - Y[0]) / (Y[1] - Y[0]) * (d - b), id = 'sa' + (++bil % 90), ox = had(0, X[0], X[1]), oy = had(0, Y[0], Y[1]); let g = '', t = '';
    for (let x = Math.ceil(X[0] / sx - 1e-9) * sx; x <= X[1] + 1e-9; x += sx) { g += `M${f1(px(x))} ${f1(b)}V${f1(d)}`; if (tik && Math.abs(x - ox) > 1e-9) t += `<text class="tx-tik" x="${f1(px(x))}" y="${f1(py(oy) + 16)}" text-anchor="middle">${tx ? tx(bul(x)) : nm(x)}</text>`; }
    for (let y = Math.ceil(Y[0] / sy - 1e-9) * sy; y <= Y[1] + 1e-9; y += sy) { g += `M${f1(a)} ${f1(py(y))}H${f1(c)}`; if (tik && Math.abs(y - oy) > 1e-9) t += `<text class="tx-tik" x="${f1(px(ox) - 6)}" y="${f1(py(y) + 4.5)}" text-anchor="end">${ty ? ty(bul(y)) : nm(y)}</text>`; }
    const ax = px(ox), ay = py(oy);
    return { px, py, X, Y, id, k: [a, b, c, d], klip: `<clipPath id="${id}"><rect x="${f1(a)}" y="${f1(b)}" width="${f1(c - a)}" height="${f1(d - b)}"/></clipPath>`, s: (grid ? `<path class="tx-grid" d="${g}"/>` : '') + `<path class="tx-paksi" d="M${f1(a)} ${f1(ay)}H${f1(c + 8)}M${f1(ax)} ${f1(d)}V${f1(b - 8)}"/><path class="tx-hujung" d="M${f1(c + 14)} ${f1(ay)}l-9 -4.5v9zM${f1(ax)} ${f1(b - 14)}l-4.5 9h9z"/>${t}${ox === 0 && oy === 0 ? `<text class="tx-tik" x="${f1(ax - 6)}" y="${f1(ay + 15)}" text-anchor="end">O</text>` : ''}` + (nx.length < 2 ? `<text class="tx-tik i" x="${f1(c + 8)}" y="${f1(ay - 9)}" text-anchor="middle">${nx}</text>` : teks(c + 12, ay + 33, nx, 'gr-pk', 13.5, 1, 'end')) + (ny.length < 2 ? `<text class="tx-tik i" x="${f1(ax + 12)}" y="${f1(b - 3)}" text-anchor="middle">${ny}</text>` : teks(ax + 9, b - 4, ny, 'gr-pk', 13.5, 1, 'start')) };
  }
  // baris dengan pecahan: T = 'teks' atau senarai token; token ['a','b'] = a per b, {t,c} = token berwarna
  const aks = t => typeof t === 'string' ? t : t.t, lebar = (T, sz) => (Array.isArray(T) ? T : [T]).reduce((w, t) => w + (Array.isArray(t) ? Math.max(pjg(aks(t[0]), sz * .82), pjg(aks(t[1]), sz * .82)) + sz * .3 : pjg(aks(t), sz)), 0);
  function baris(cx, y, T, c, sz, w = 456, o = 1, a = 'middle') {
    if (o <= 0) return ''; if (!Array.isArray(T)) return teksM(cx, y, T, c, sz, w, o, a); const l0 = lebar(T, sz); if (l0 > w) sz *= w / l0; let x = a === 'middle' ? cx - lebar(T, sz) / 2 : a === 'end' ? cx - lebar(T, sz) : cx, s = '';
    T.forEach(t => { const l = lebar([t], sz), m = x + l / 2, k = q => (typeof q === 'string' ? c : q.c); if (Array.isArray(t)) s += teks(m, y - sz * .42, aks(t[0]), k(t[0]), sz * .82) + ln(x + sz * .1, y - sz * .3, x + l - sz * .1, y - sz * .3, 'pc-g ' + c) + teks(m, y + sz * .5, aks(t[1]), k(t[1]), sz * .82); else s += teks(m, y, aks(t), k(t), sz); x += l; }); return o < 1 ? `<g${op(o)}>${s}</g>` : s;
  }
  // jalan kerja: baris teks muncul satu demi satu. B: [[teks, kelas, langkah]]
  const kerja = (B, i, u, { x = 240, y = 60, j = 44, sz = 26, w = 456 } = {}) => B.map(([t, c = '', k], n) => { const q = k === undefined ? n : k, o = i > q ? 1 : i === q ? sel(u, .05, .4) : 0; return baris(x, y + n * j + (1 - o) * 10, t, c + (i > q && c !== 'r' ? ' lama' : ''), sz, w, o); }).join('');
  // teks berbilang baris, ditengahkan pada (x, y)
  const lilit = (t, w, sz) => { const o = []; let b = ''; String(t).split(' ').forEach(k => { const c = b ? b + ' ' + k : k; if (b && pjg(c, sz) > w) { o.push(b); b = k; } else b = c; }); if (b) o.push(b); return o; };
  const teksL = (x, y, t, c, sz, w, o = 1, a = 'middle', maks = 3) => { let L = lilit(t, w, sz); while (L.length > maks && sz > 11) { sz -= 1; L = lilit(t, w, sz); } const h = sz * 1.28; return L.map((l, i) => teks(x, y + (i - (L.length - 1) / 2) * h + sz * .35, l, c, sz, o, a)).join(''); };
  const ing = s => `<div class="tx-ingat">${s}</div>`, jad = (R, kepala) => `<table class="tx-jad">${kepala ? `<thead><tr>${kepala.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${R.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const kunci = a => `<ol class="tx-kunci">${a.map(x => `<li>${x}</li>`).join('')}</ol>`, kes = (l, s, z) => ({ l, s, z });
  const ep = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
  const lukisSoal = (q, W, H, L) => ({ F: [{ c: 'Fikir dahulu, kemudian pilih jawapan.', d: 1 }], lukis: () => L ? L() : teks(W / 2, H / 2 + 40, '?', 'o', 120), atas: () => `<span class="tx-soal">${q}</span>`, label: 'Soalan' });
  // carta air terjun: R = [{t, v, j: 'm' jumlah | 't' tolak | 'b' baki, k: langkah}]
  const terjun = (R, i, u, { y = 16, h = 44, x0 = 176, x1 = 364, wl = 160 } = {}) => {
    let b = 0, lo = 0, hi = 1; const P = R.map(r => { const a = r.j === 'm' ? 0 : r.j === 't' ? b : 0; b = r.j === 'm' ? r.v : r.j === 't' ? b - r.v : b; if (r.j === 'b') r.v = bul(b); lo = Math.min(lo, b); hi = Math.max(hi, b); return r.j === 't' ? [b, a] : [0, b]; }), px = v => x0 + (v - lo) / (hi - lo) * (x1 - x0); let s = '';
    R.forEach((r, q) => { const S = R.filter(e => e.k === r.k), n = S.indexOf(r), t = i > r.k ? 1 : i === r.k ? sel(u, n / S.length * .75, n / S.length * .75 + .22) : 0; if (t <= 0) return; const Y = y + q * h, [a, c] = P[q].map(px).sort((e, f) => e - f), k = r.j === 't' ? 'tj-t' : r.j === 'm' ? 'tj-m' : r.v < 0 ? 'tj-n' : 'tj-b', w = (c - a) * t; s += teksM(x0 - 10, Y + h * .5 + 5, r.t, r.j === 'b' ? 'h' : '', 16, wl, t, 'end') + petak(r.j === 't' ? c - w : a, Y + 5, Math.max(w, 1.5), h - 12, k, 1, 5) + teksM(472, Y + h * .5 + 6, (r.j === 't' ? '− ' : '') + rm(r.v), r.j === 't' ? 'r' : r.j === 'b' ? (r.v < 0 ? 'r' : 'h') : 'o1', 17, 88, t, 'end') + (q && r.j !== 'm' ? ln(px(r.j === 't' ? P[q][1] : P[q][1]), Y - 7, px(P[q][1]), Y + 5, 'tj-g', t) : ''); }); return s;
  };
  const sen = v => Math.round(v * 100 + 1e-6) / 100, sebutRM = s => s.replace(/RM(\d+(?:\s\d{3})*)(?:\.(\d\d))?/g, (_, a, b) => a.replace(/\s/g, '') + ' ringgit' + (b && b !== '00' ? ` ${+b} sen` : ''));
  G.ALAT = { f1, bul, ngam, nm, rm, kr, had, lembut, sel, lp, bawah, teks, teksM, muat, pjg, ln, lalu, petak, bulat, gbr, panah, satah, kerja, lilit, teksL, baris, lebar, ing, jad, kunci, kes, ep, lukisSoal, terjun, sen, sebutRM };
  G.ANIM = G.ANIM || {};
  G.ALAT.daftar = (nama, K, lain) => { G.ANIM[nama] = (el, N, t) => G.ANIM.teras(el, N, K, t); G.ANIM['_' + nama] = { K, ...lain }; };
})(typeof window !== 'undefined' ? window : globalThis);
