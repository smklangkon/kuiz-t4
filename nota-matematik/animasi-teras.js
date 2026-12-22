// Teras pemain animasi: tab, galeri contoh, main balik, suara, kuiz "Cam". Dikongsi oleh animasi bab.
// konfig: { tajuk, rujukan, vb:[l,t], tab:[[kunci,ikon,nama]], awal, kes:{tab:[{l,s,z}]}, bina(tab,st) -> A, panel(tab,st,A,bantu) -> html, kuiz:[...], kuizAdegan(q,jawab) -> A }
// A: { F:[{c:kapsyen,d:tempoh}], lukis(i,u) -> svg, atas:html, label }
(function () {
  const IK = { main: '<path d="M7 4.5v15l12.5-7.5z"/>', jeda: '<path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/>', ulang: '<path d="M12 5a7 7 0 1 1-6.7 5H7.6A4.8 4.8 0 1 0 12 7.2V10L7 6l5-4z"/>', undur: '<path d="M17 5v14L7.5 12zM5 5h2.4v14H5z"/>', maju: '<path d="M7 5v14l9.5-7zM16.6 5H19v14h-2.4z"/>', suara: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', senyap: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', penuh: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' };
  const ik = n => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${IK[n]}</svg>`;
  const nm = n => String(Math.round(n * 100) / 100).replace('-', '−');

  function teras(el, N, K, mula) {
    const kaya = s => N.fx(String(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), lamban = matchMedia('(prefers-reduced-motion: reduce)');
    const st = { tab: mula || K.tab[0][0], suara: true, main: false, semua: false, i: 0, u: 0, kes: {}, z: {}, cam: { sus: [], n: 0, betul: 0, jawab: null } };
    for (const [t, a] of Object.entries(K.kes)) { st.kes[t] = 0; st.z[t] = { ...a[0].z }; }
    let A = null, raf = 0, lama = 0, tahan = 0, kap = '';
    el.classList.add('tx', 'tx-lebar');
    el.innerHTML = `<div class="tx-h">${N.pic('cinema')}<div><b>${K.tajuk}</b><small>${K.rujukan}</small></div></div>
      <div class="tx-tabs" role="tablist" aria-label="Pilih animasi">${K.tab.map(([k, g, n]) => `<button type="button" role="tab" class="tx-tab" data-k="${k}">${N.pic(g)}<span>${n}</span></button>`).join('')}</div>
      <div class="tx-galeri"></div>
      <div class="tx-main"><div class="tx-kiri"><div class="tx-pers"></div>
        <div class="tx-satah"><svg viewBox="0 0 ${K.vb[0]} ${K.vb[1]}" role="img"></svg><button type="button" class="tx-mula">${ik('main')}<span>Mula animasi</span></button></div>
        <div class="tx-kawal"><button type="button" class="tx-b" data-a="undur" aria-label="Langkah sebelum">${ik('undur')}</button><button type="button" class="tx-b utama" data-a="main" aria-label="Main">${ik('main')}</button><button type="button" class="tx-b" data-a="maju" aria-label="Langkah seterusnya">${ik('maju')}</button>
          <input type="range" class="tx-garis" min="0" max="1000" value="0" aria-label="Kedudukan animasi">
          <button type="button" class="tx-b" data-a="suara" aria-label="Suara" aria-pressed="true">${ik('suara')}</button>${document.fullscreenEnabled ? `<button type="button" class="tx-b" data-a="penuh" aria-label="Skrin penuh">${ik('penuh')}</button>` : ''}</div></div>
      <div class="tx-kanan"><div class="tx-kap" aria-live="polite"><small></small><p></p></div><div class="tx-panel"></div></div></div>`;
    const $ = s => el.querySelector(s), svg = $('.tx-satah svg'), garis = $('.tx-garis');
    const akhir = () => st.i === A.F.length - 1 && st.u >= 1;

    function lukis() {
      svg.innerHTML = A.lukis(st.i, st.u);
      const at = A.atas ? A.atas(st.i, st.u) : ''; if ($('.tx-pers')._h !== at) { $('.tx-pers')._h = at; $('.tx-pers').innerHTML = at; }
      const f = A.F[st.i], k = st.i + '|' + f.c;
      garis.value = Math.round((st.i + st.u) / A.F.length * 1000);
      if (k !== kap) { kap = k; $('.tx-kap small').textContent = A.tajuk || `Langkah ${st.i + 1} daripada ${A.F.length}`; $('.tx-kap p').innerHTML = kaya(f.c); }
    }
    const sebut = s => (K.sebut ? K.sebut(s) : s).replace(/\*\*/g, '').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/−½/g, 'negatif setengah').replace(/(^|[\s(=])−(?=\d)/g, '$1negatif ');
    const bicara = () => { if (st.suara) N.cakap([{ t: sebut(A.F[st.i].c) }]); };
    const bercakap = () => st.suara && 'speechSynthesis' in window && speechSynthesis.speaking;
    function detik(t) {
      if (!st.main || !el.isConnected) { raf = 0; return; }
      const dt = Math.min(60, t - lama); lama = t;
      if (st.u < 1) { st.u = lamban.matches ? 1 : Math.min(1, st.u + dt / A.F[st.i].d); if (lamban.matches) tahan = -A.F[st.i].d; lukis(); }
      else {
        tahan += dt;
        if (tahan > (st.semua && akhir() ? 1500 : 350) && (!bercakap() || tahan > 14000)) {
          const a = K.kes[st.tab];
          if (!akhir()) { st.i++; st.u = 0; tahan = 0; lukis(); bicara(); }
          else if (st.semua && a && st.kes[st.tab] + 1 < a.length) { pilih(st.kes[st.tab] + 1); st.semua = true; main(); galeri(); return; }
          else { jeda(true); return; }
        }
      }
      raf = requestAnimationFrame(detik);
    }
    function butang() { if (!A) return; const b = $('[data-a=main]'), h = !st.main && akhir(); b.innerHTML = ik(st.main ? 'jeda' : h ? 'ulang' : 'main'); b.setAttribute('aria-label', st.main ? 'Jeda' : h ? 'Ulang' : 'Main'); }
    function main(senyap) { if (akhir()) { st.i = 0; st.u = 0; } st.main = true; tahan = 0; $('.tx-mula').hidden = true; lukis(); if (!senyap) bicara(); butang(); lama = performance.now(); if (!raf) raf = requestAnimationFrame(detik); }
    function jeda(biar) { const s = st.semua; st.main = false; st.semua = false; cancelAnimationFrame(raf); raf = 0; if (s) galeri(); if (!biar) N.henti(); butang(); }
    function pergi(i, u) { jeda(); st.i = Math.max(0, Math.min(A.F.length - 1, i)); st.u = u; $('.tx-mula').hidden = true; lukis(); butang(); }

    const B = {
      kaya, nm,
      langkah: (l, k, v, a, b, d = 1) => `<div class="tx-st"><span>${l}</span><button type="button" data-p="${k}" data-d="${-d}" aria-label="Kurangkan ${l}"${v <= a ? ' disabled' : ''}>−</button><output>${nm(v)}</output><button type="button" data-p="${k}" data-d="${d}" aria-label="Tambah ${l}"${v >= b ? ' disabled' : ''}>+</button></div>`,
      kump: (l, h) => `<div class="tx-kump"><small>${l}</small><div>${h}</div></div>`,
      cip: (k, v, n, on) => `<button type="button" class="tx-cip" data-c="${k}" data-v="${v}" aria-pressed="${on}">${n}</button>`
    };
    function galeri() {
      const g = $('.tx-galeri'), a = K.kes[st.tab]; g.hidden = !a; if (!a) return;
      const k = st.kes[st.tab];
      g.innerHTML = `<div class="tx-gh"><b>Pilih contoh <small>${a.length} contoh</small></b><button type="button" class="tx-semua" data-a="semua">${ik(st.semua ? 'jeda' : 'main')}<span>${st.semua ? 'Berhenti' : 'Main semua'}</span></button></div><div class="tx-kes">${a.map((x, i) => `<button type="button" data-k2="${i}" aria-pressed="${i === k}"><b>${x.l}</b><small>${x.s}</small></button>`).join('')}</div>`;
      const s = g.querySelector('.tx-kes'), b = s.children[k]; if (b) s.scrollLeft = b.offsetLeft - s.offsetLeft - 12;
    }
    const nampak = () => $('.tx-kawal').scrollIntoView({ block: 'nearest', behavior: lamban.matches ? 'auto' : 'smooth' });
    function pilih(i) { st.kes[st.tab] = i; st.z[st.tab] = { ...K.kes[st.tab][i].z }; bina('mula'); }
    function panelKuiz() {
      const c = st.cam, q = c.q;
      let h = `<div class="tx-pilih">${q.opsi.map((o, i) => `<button type="button" data-j="${i}"${c.jawab !== null ? ' disabled' : ''} class="${c.jawab !== null ? (i === q.betul ? 'ok' : i === c.jawab ? 'no' : '') : ''}">${o}</button>`).join('')}</div>`;
      if (c.jawab !== null) h += `<div class="tx-hasil ${c.jawab === q.betul ? 'ok' : 'no'}"><b>${c.jawab === q.betul ? '🎉 Betul!' : '❌ Jawapan: ' + q.opsi[q.betul]}</b> ${kaya(q.sebab)}</div><button type="button" class="tx-lagi" data-a="lagi">${c.n < K.kuiz.length ? 'Soalan seterusnya' : 'Main semula'}</button>`;
      return h + K.kunci + `<p class="tx-nota">Skor: <b>${c.betul}</b> / ${c.n - (c.jawab !== null ? 0 : 1)}</p>`;
    }
    function bina(mod) {
      jeda(); const t = st.tab, kuiz = t === 'cam', c = st.cam;
      if (kuiz) {
        if (!c.sus.length) { c.sus = K.kuiz.map((x, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); c.n = 1; c.betul = 0; c.jawab = null; c.q = null; }
        if (!c.q) { const q = K.kuiz[c.sus[c.n - 1]], o = q.opsi.map((x, i) => [Math.random(), x, i]).sort((a, b) => a[0] - b[0]); c.q = { ...q, opsi: o.map(x => x[1]), betul: o.findIndex(x => x[2] === 0) }; }
        A = K.kuizAdegan(c.q, c.jawab !== null); if (c.jawab === null) A.tajuk = `Soalan ${c.n} daripada ${K.kuiz.length}`;
      } else A = K.bina(t, st.z[t]);
      kap = ''; const h = mod === 'akhir' || (kuiz && c.jawab === null);
      st.i = h ? A.F.length - 1 : 0; st.u = h ? 1 : 0; $('.tx-mula').hidden = h || kuiz;
      svg.setAttribute('aria-label', A.label || K.tajuk);
      $('.tx-kawal').hidden = kuiz && c.jawab === null;
      el.querySelectorAll('.tx-tab').forEach(b => { const on = b.dataset.k === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      galeri(); $('.tx-panel').innerHTML = kuiz ? panelKuiz() : K.panel(t, st.z[t], A, B); lukis(); butang();
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !el.contains(b)) return; const d = b.dataset, c = st.cam;
      if (b.classList.contains('tx-tab')) { st.tab = d.k; bina('mula'); return; }
      if (b.classList.contains('tx-mula')) { main(); return; }
      if (d.j) { c.jawab = +d.j; const ok = c.jawab === c.q.betul; if (ok) c.betul++; bina('mula'); if (st.suara) N.cakap([{ t: sebut((ok ? 'Betul! ' : 'Belum tepat. ') + c.q.sebab) }]); main(true); return; }
      if (d.k2) { pilih(+d.k2); main(); el.querySelector(`[data-k2="${d.k2}"]`)?.focus({ preventScroll: true }); nampak(); return; }
      if (d.a === 'lagi') { c.jawab = null; c.q = null; if (c.n < K.kuiz.length) c.n++; else c.sus = []; bina(); return; }
      if (d.a === 'semua') { if (st.semua) { jeda(); return; } const n = K.kes[st.tab].length, k = st.kes[st.tab]; pilih(k < 0 || k === n - 1 ? 0 : k); st.semua = true; main(); galeri(); nampak(); return; }
      if (d.a === 'main') { st.main ? jeda() : main(); return; }
      if (d.a === 'undur') { st.u > .15 && st.i ? pergi(st.i, 0) : pergi(st.i - 1, 1); return; }
      if (d.a === 'maju') { pergi(st.u < 1 ? st.i : st.i + 1, 1); bicara(); return; }
      if (d.a === 'suara') { st.suara = !st.suara; b.setAttribute('aria-pressed', st.suara); b.innerHTML = ik(st.suara ? 'suara' : 'senyap'); if (!st.suara) N.henti(); return; }
      if (d.a === 'penuh') { document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.().catch(() => { b.hidden = true; }); return; }
      if (d.p || d.c) {
        const z = st.z[st.tab]; if (d.p) z[d.p] = Math.round((z[d.p] + +d.d) * 100) / 100; else z[d.c] = d.v;
        st.kes[st.tab] = -1; bina('akhir');
        el.querySelector(d.p ? `[data-p="${d.p}"][data-d="${d.d}"]` : `[data-c="${d.c}"][data-v="${d.v}"]`)?.focus({ preventScroll: true });
      }
    });
    $('.tx-tabs').addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault();
      const n = (K.tab.findIndex(t => t[0] === st.tab) + d + K.tab.length) % K.tab.length; st.tab = K.tab[n][0]; bina('mula'); el.querySelectorAll('.tx-tab')[n].focus();
    });
    garis.addEventListener('input', () => { const x = garis.value / 1000 * A.F.length, i = Math.min(A.F.length - 1, Math.floor(x)); pergi(i, Math.min(1, x - i)); });
    document.addEventListener('click', e => { if (st.main && e.target.closest('.n-say,.n-main,.n-flip,.n-opt')) jeda(true); });
    if ('IntersectionObserver' in window) new IntersectionObserver(x => { if (!x[0].isIntersecting && st.main) jeda(); }).observe(el);
    bina('mula');
    return { buka: t => { st.tab = t; bina('mula'); } };
  }
  window.ANIM = Object.assign(window.ANIM || {}, { teras });
})();
