// Nota interaktif Matematik T4/T5: peta minda, suara BM, langkah demi langkah, latihan, kad kata kunci, kuiz.
// Data: modul/nota-t4.json dan modul/nota-t5.json. Dipanggil oleh index.html melalui NOTA.render(...).
(function () {
  const IMG = 'img/';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fx = v => esc(v).replace(/⟦(.*?)⟧/g, (m, c) => '<span class="mx" role="img" aria-label="matriks ' + c.replace(/\//g, ',') + '">' + c.split('/').map(r => '<span class="mr">' + r.trim().split(/\s+/).map(x => '<i>' + x + '</i>').join('') + '</span>').join('') + '</span>');
  const pic = (n, cls = '') => `<img class="n-im ${cls}" src="${IMG}${esc(n)}.webp" alt="" decoding="async">`;
  const tile = g => `<div class="n-tile">${g.split('+').map(x => pic(x)).join('')}</div>`;
  const WARNA = ['#8c1d2c', '#0f6e6a', '#a35a00', '#2f56a6', '#6a3d9a', '#2e7d32', '#b0306a'];
  const SAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  // Isi kad: "1. …" jadi nombor langkah, "Contoh:" dan bahagian sebelum → ditebalkan supaya mudah diimbas
  const isi = y => {
    const n = y.match(/^(\d)\. (.*)$/); if (n) return `<li class="n-num"><i>${n[1]}</i><span>${tebal(n[2])}</span></li>`;
    return `<li>${tebal(y)}</li>`;
  };
  const tebal = y => {
    const c = y.match(/^(Contoh:|Sah =|Kuat =|Munasabah =|Meyakinkan =)(.*)$/); if (c) return `<b>${fx(c[1])}</b>${fx(c[2])}`;
    const a = y.split(' → '); if (a.length === 2 && a[0].length <= 42) return `<b>${fx(a[0])}</b> → ${fx(a[1])}`;
    return fx(y);
  };
  // Tetapan paparan (saiz tulisan, papar semua) disimpan dalam peranti ini sahaja
  const ingat = { baca(k, l) { try { return localStorage.getItem('nota-' + k) ?? l; } catch (e) { return l; } }, simpan(k, v) { try { localStorage.setItem('nota-' + k, v); } catch (e) { } } };
  const SAIZ = [1, 1.15, 1.3, 1.5];
  let saiz = Math.min(SAIZ.length - 1, Math.max(0, +ingat.baca('saiz', 0) || 0)), semua = ingat.baca('semua', '0') === '1';
  const TAB = { nota: ['memo', 'Nota'], anim: ['cinema', 'Animasi'], kira: ['abacus', 'Contoh'], latih: ['pencil', 'Latihan'] };

  // ---------- Suara ----------
  const canSay = 'speechSynthesis' in window;
  let voice = null;
  function pickVoice() {
    if (!canSay) return;
    const v = speechSynthesis.getVoices();
    voice = v.find(x => /^ms/i.test(x.lang)) || v.find(x => /^id/i.test(x.lang)) || null;
  }
  if (canSay) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  function bacaan(t) {
    let s = ' ' + t.replace(/⟦(.*?)⟧/g, (m, c) => ' matriks, ' + c.replace(/\//g, ', ') + ', ') + ' ';
    s = s.replace(/(\d) (\d{3})(?!\d)/g, '$1$2').replace(/(\d) (\d{3})(?!\d)/g, '$1$2');
    s = s.replace(/RM\s?(\d+(?:\.\d+)?)/g, '$1 ringgit');
    s = s.replace(/(\d)([₀-₉]+)/g, (m, a, b) => a + ' asas ' + [...b].map(c => SUB[c]).join(''));
    s = s.replace(/([A-Za-z])([₀-₉]+)/g, (m, a, b) => a + ' ' + [...b].map(c => SUB[c]).join(''));
    s = s.replace(/⁻¹/g, ' songsang').replace(/²/g, ' kuasa dua').replace(/³/g, ' kuasa tiga').replace(/ⁿ/g, ' kuasa n')
      .replace(/[⁰¹⁴-⁹]/g, c => ' kuasa ' + SUP[c]);
    s = s.replace(/km\/j/g, ' kilometer sejam').replace(/m\/s/g, ' meter sesaat').replace(/cm²|cm kuasa dua/g, ' sentimeter persegi')
      .replace(/(\d) ?m kuasa dua/g, '$1 meter persegi');
    s = s.replace(/½/g, ' setengah ').replace(/¼/g, ' suku ').replace(/¾/g, ' tiga suku ').replace(/⅓/g, ' satu pertiga ');
    s = s.replace(/(\d+)\/(\d+)/g, '$1 per $2').replace(/(\d)\/\(/g, '$1 per (');
    s = s.replace(/(\d)\.(\d)/g, '$1 perpuluhan $2');
    const R = [['∣([^∣]+)∣', ' nilai mutlak $1 '], ['√', ' punca kuasa dua '], ['∝', ' berubah dengan '], ['×', ' darab '], ['÷', ' bahagi '],
      ['≠', ' tidak sama dengan '], ['≤', ' kurang daripada atau sama dengan '], ['≥', ' lebih daripada atau sama dengan '],
      [' < ', ' kurang daripada '], [' > ', ' lebih daripada '], ['→', ', '], ['∴', ' maka '], ['∩', ' persilangan '], ['∪', ' kesatuan '],
      ['′', ' pelengkap '], ['ξ', ' set semesta '], ['∅', ' set kosong '], ['Σ', ' hasil tambah '], ['x̄', ' min '], ['σ', ' sigma '],
      ['θ', ' teta '], ['α', ' alfa '], ['°', ' darjah '], ['%', ' peratus '], ['−', ' tolak '], [' - ', ' tolak '], ['\\+', ' tambah '],
      [' = ', ' sama dengan '], ['=', ' sama dengan '], ['✓', ''], ['✗', ''], ['①', 'satu,'], ['②', 'dua,'], ['③', 'tiga,'], ['④', 'empat,'], ['⑤', 'lima,'], ['⑥', 'enam,'],
      ['\\(', ' '], ['\\)', ' '], ['"', ''], ['…', ', ']];
    R.forEach(([a, b]) => { s = s.replace(new RegExp(a, 'g'), b); });
    return s.replace(/\s+/g, ' ').trim();
  }
  let antrian = [], sedang = null;
  function henti() {
    antrian = [];
    if (canSay) speechSynthesis.cancel();
    document.querySelectorAll('.n-on').forEach(e => e.classList.remove('n-on'));
    document.querySelectorAll('.n-main[aria-pressed=true]').forEach(b => { b.setAttribute('aria-pressed', 'false'); b.lastChild.textContent = 'Dengar subtopik ini'; });
    sedang = null;
  }
  function seterusnya() {
    document.querySelectorAll('.n-on').forEach(e => e.classList.remove('n-on'));
    const x = antrian.shift();
    if (!x) { document.querySelectorAll('.n-main[aria-pressed=true]').forEach(b => { b.setAttribute('aria-pressed', 'false'); b.lastChild.textContent = 'Dengar subtopik ini'; }); return; }
    const u = new SpeechSynthesisUtterance(bacaan(x.t));
    u.lang = voice ? voice.lang : 'ms-MY';
    if (voice) u.voice = voice;
    u.rate = 0.9;
    x.el?.classList.add('n-on');
    u.onend = u.onerror = () => { if (sedang === u) seterusnya(); };
    sedang = u;
    speechSynthesis.speak(u);
  }
  function cakap(list) {
    if (!canSay) return false;
    henti();
    antrian = list.filter(x => x.t);
    seterusnya();
    return true;
  }
  const btnSay = (t, label = 'Dengar') => canSay ? `<button type="button" class="n-say" data-say="${esc(t)}" aria-label="${label}">${SAY}</button>` : '';

  // ---------- Semak jawapan ----------
  const nom = s => {
    s = s.replace(/−/g, '-').replace(/,/g, '').trim();
    const f = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    if (f) return +f[1] / +f[2];
    return /^-?\d+(?:\.\d+)?$/.test(s) ? +s : NaN;
  };
  const bersih = s => String(s).toLowerCase().replace(/−/g, '-').replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/\s+/g, '')
    .replace(/^rm/, '').replace(/^[a-z]=/, '');
  function semak(input, kunci) {
    const a = bersih(input), k = bersih(kunci);
    if (!a) return null;
    if (a === k) return true;
    const kn = nom(k);
    if (!isNaN(kn)) {
      let v = nom(a.replace(/(rm|km\/j|m\/s²|m\/s|cm²|m²|hari|orang|unsur|tepi|darjah|°|%|ringgit)$/g, ''));
      if (isNaN(v)) { const m = a.match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g); if (m && m.length === 1) v = nom(m[0]); }
      if (isNaN(v)) return false;
      return Math.abs(v - kn) <= Math.max(0.006, Math.abs(kn) * 0.002);
    }
    return a.replace(/[.!]/g, '') === k.replace(/[.!]/g, '');
  }

  // ---------- Paparan ----------
  function render(box, d, ctx) {
    henti();
    const id = s => 'j-' + s.id.replace('.', '-');
    let h = '';
    // Pembuka
    h += `<section class="n-intro"><div class="n-hero">${d.h.map(x => pic(x)).join('')}</div>
      <div class="n-introtx"><b>Bayangkan…</b><p>${esc(d.inti)}</p></div>${btnSay(d.inti)}</section>`;
    if (!canSay) h += `<p class="n-nosay">Pelayar ini tidak menyokong suara. Cuba buka di Chrome atau Safari.</p>`;
    // Bar navigasi melekat di atas, dan tetapan paparan
    h += `<nav class="n-nav" aria-label="Lompat ke bahagian"><button type="button" class="n-go n-cip" data-j="n-peta">Peta</button>${d.s.map(s => `<button type="button" class="n-go n-cip" data-j="${id(s)}" title="${esc(s.t)}">${esc(s.id)}</button>`).join('')}<button type="button" class="n-go n-cip" data-j="n-kata">Kata kunci</button><button type="button" class="n-go n-cip" data-j="n-kuiz">Kuiz</button></nav>`;
    h += `<div class="n-set"><div role="group" aria-label="Saiz tulisan"><span>Tulisan</span><button type="button" class="n-saiz" data-s="-1" aria-label="Kecilkan tulisan">A−</button><button type="button" class="n-saiz" data-s="1" aria-label="Besarkan tulisan">A+</button></div>
      <button type="button" class="n-semuabtn" aria-pressed="${semua}">Papar semua</button></div>`;
    // Peta minda. Bab yang ada satu subtopik sahaja: setiap kotak ialah satu konsep.
    const satu = d.s.length === 1;
    const nodes = satu
      ? d.s[0].b.map((x, i) => `<button type="button" class="pmn n-go n-pk" data-j="k-0-${i}" style="--c:${WARNA[i % WARNA.length]}">${pic(x.g.split('+')[0])}<h5>${fx(x.h)}</h5></button>`)
      : d.s.map((s, i) => `<button type="button" class="pmn n-go" data-j="${id(s)}" style="--c:${WARNA[i % WARNA.length]}"><h5>${esc(s.id)} ${esc(s.t)}</h5><ul>${s.b.map(x => `<li>${fx(x.h)}</li>`).join('')}</ul></button>`);
    const half = Math.ceil(nodes.length / 2);
    h += `<section class="pm n-peta" id="n-peta"><div class="pmt">Peta minda · tekan satu kotak</div><div class="pmg"><svg class="pml" aria-hidden="true"></svg>
      <div class="pmc pmL">${nodes.slice(0, half).join('')}</div><div class="pmm">${pic(d.e, 'n-pmimg')}<b>Bab ${d.n}</b>${esc(ctx.tajuk)}</div><div class="pmc pmR">${nodes.slice(half).join('')}</div></div></section>`;
    const adaAnim = d.s.find(s => s.anim);
    if (adaAnim) h += `<button type="button" class="tx-animgo" data-tab="">${pic('cinema')}<span>Tonton animasi: ${esc(adaAnim.animT)}</span></button>`;
    // Subtopik
    d.s.forEach((s, i) => {
      const c = WARNA[i % WARNA.length];
      h += `<section class="n-sec" id="${id(s)}" style="--c:${c}"><header class="n-shead"><span class="n-no">${esc(s.id)}</span><h4>${esc(s.t)}${s.hal ? `<small class="n-hal">Buku teks m/s ${esc(s.hal)}</small>` : ''}</h4>
        ${canSay ? `<button type="button" class="n-main" aria-pressed="false">${SAY}<span>Dengar subtopik ini</span></button>` : ''}</header>`;
      const ada = ['nota', (s.anim || s.animgo) && 'anim', s.kira.length && 'kira', s.latih.length && 'latih'].filter(Boolean);
      if (ada.length > 1) h += `<div class="n-tabs" role="tablist" aria-label="Bahagian ${esc(s.id)}" style="--n:${ada.length}">${ada.map((k, j) => `<button type="button" role="tab" class="n-tb" id="t-${i}-${k}" data-p="${k}" aria-controls="p-${i}-${k}" aria-selected="${!j}">${pic(TAB[k][0])}<span>${TAB[k][1]}</span></button>`).join('')}</div>`;
      const buka = k => `<div class="n-pn n-p-${k}" id="p-${i}-${k}" data-p="${k}"${k === 'nota' ? '' : ' hidden'}><p class="n-ph">${pic(TAB[k][0])}${TAB[k][1]}</p>`;
      const tutup = k => { const n = ada[ada.indexOf(k) + 1]; return (n ? `<button type="button" class="n-lagi" data-p="${n}">Seterusnya: ${TAB[n][1]} ▼</button>` : '') + '</div>'; };
      // 1. Nota
      h += buka('nota');
      if (s.bayang) h += `<div class="n-bayang" data-t="${esc('Bayangkan. ' + s.bayang)}">${pic('thought-balloon')}<p><b>Bayangkan: </b>${fx(s.bayang)}</p>${btnSay('Bayangkan. ' + s.bayang)}</div>`;
      h += `<div class="n-grid${s.b.length === 4 || s.b.length === 2 ? ' n-g2' : ''}">`;
      s.b.forEach((x, j) => {
        const t = x.h + '. ' + x.c.join('. ');
        h += `<article class="n-card" id="k-${i}-${j}" data-t="${esc(t)}">${tile(x.g)}<h5>${fx(x.h)}</h5>${btnSay(t)}<div class="n-body">${ctx.fig(x.f)}<ul>${x.c.map(isi).join('')}</ul></div></article>`;
      });
      h += '</div>' + tutup('nota');
      // 2. Animasi
      if (ada.includes('anim')) {
        h += buka('anim');
        if (s.anim) h += `<div class="n-anim" data-anim="${esc(s.anim)}"></div>`;
        if (s.animgo) h += `<button type="button" class="tx-animgo" data-tab="${esc(s.animgo[0])}">${pic('cinema')}<span>${esc(s.animgo[1])}</span></button>`;
        h += tutup('anim');
      }
      // 3. Contoh
      if (s.kira.length) {
        h += buka('kira');
        s.kira.forEach((k, j) => {
          h += `<div class="n-kira" data-n="${k.l.length}"><div class="n-kh">${pic('abacus')}<div><small>Jom kira ${j + 1}</small><b>${fx(k.t)}</b></div></div>
          <div class="n-q"><p>${fx(k.q)}</p>${btnSay(k.q, 'Dengar soalan')}</div>
          <div class="n-rumus">${k.f.map(x => `<div>${fx(x)}</div>`).join('')}</div>
          <ol class="n-step">${k.l.map(x => `<li hidden data-t="${esc(x)}">${fx(x)}</li>`).join('')}</ol>
          <div class="n-ans" hidden data-t="${esc(k.a)}">✅ <b>${fx(k.a)}</b></div>
          <div class="n-acts"><button type="button" class="n-next">Langkah seterusnya ▶</button><button type="button" class="n-all">Tunjuk semua</button><button type="button" class="n-reset" hidden>Ulang</button></div></div>`;
        });
        h += tutup('kira');
      }
      // 4. Latihan
      if (s.latih.length) {
        h += buka('latih') + `<div class="n-latih"><div class="n-kh">${pic('pencil')}<div><small>Giliran kamu</small><b>Cuba sendiri</b></div></div>`;
        s.latih.forEach((t, j) => {
          h += `<div class="n-lq" data-k="${esc(t.k)}"><div class="n-q"><p><b>${j + 1}.</b> ${fx(t.q)}</p>${btnSay(t.q, 'Dengar soalan')}</div>
            <form class="n-cek"><input type="text" inputmode="text" autocomplete="off" aria-label="Jawapan soalan ${j + 1}" placeholder="Taip jawapan"><button type="submit">Semak</button></form>
            <p class="n-fb" aria-live="polite"></p>
            <details><summary>Lihat jalan kira</summary><ol>${t.l.map(x => `<li>${fx(x)}</li>`).join('')}</ol><p class="n-jw">Jawapan: <b>${fx(t.a)}</b></p></details></div>`;
        });
        h += '</div>' + tutup('latih');
      }
      h += '</section>';
    });
    // Kata kunci
    h += `<section class="n-sec n-kata" id="n-kata" style="--c:#a35a00"><header class="n-shead">${pic('old-key', 'n-hic')}<h4>Kata kunci</h4></header><p class="n-tip">Tekan kad untuk lihat maksudnya.</p><div class="n-flips">`;
    d.kata.forEach(k => {
      h += `<button type="button" class="n-flip" data-say="${esc(k.k + '. ' + k.m)}" aria-pressed="false"><span class="n-f1">${pic(k.g)}<b>${fx(k.k)}</b></span><span class="n-f2"><b>${fx(k.k)}</b>${fx(k.m)}</span></button>`;
    });
    h += '</div></section>';
    // Kuiz pantas
    h += `<section class="n-sec n-kuiz" id="n-kuiz" style="--c:#2f56a6"><header class="n-shead">${pic('brain', 'n-hic')}<h4>Kuiz pantas</h4><span class="n-skor" aria-live="polite">0 / ${d.uji.length}</span></header>`;
    d.uji.forEach((u, j) => {
      h += `<div class="n-mcq" data-a="${u.a}" data-e="${esc(u.e)}"><div class="n-q"><p><b>${j + 1}.</b> ${fx(u.q)}</p>${btnSay(u.q + '. ' + u.o.map((o, i) => 'ABCD'[i] + ', ' + o).join('. '), 'Dengar soalan')}</div>
        <div class="n-opts">${u.o.map((o, i) => `<button type="button" class="n-opt" data-i="${i}"><span>${'ABCD'[i]}</span>${fx(o)}</button>`).join('')}</div><p class="n-fb" aria-live="polite"></p></div>`;
    });
    h += '<button type="button" class="n-ulang" hidden>Cuba kuiz sekali lagi</button></section>';
    // Pautan
    h += `<div class="n-end">${ctx.soalan ? `<button type="button" class="pmgo" data-q="${d.n}" data-t="${ctx.t}">Buka soalan modul bab ini</button>` : ''}${d.n > 1 ? `<button type="button" class="n-nextbab n-sblm" data-b="${d.n - 1}">‹ Bab ${d.n - 1}</button>` : ''}${ctx.next ? `<button type="button" class="n-nextbab" data-b="${ctx.next}">Bab ${ctx.next} ›</button>` : ''}</div>`;
    box.innerHTML = h;
    box.classList.add('n-kotak');
    papar(box); bind(box);
    const el = box.querySelector('.n-anim');
    animasi = null;
    try { if (el) animasi = window.ANIM?.[el.dataset.anim]?.(el, window.NOTA) || null; } catch (e) { console.error(e); el.remove(); }
    if (!box.querySelector('.n-atas')) {
      const a = document.createElement('button');
      a.type = 'button'; a.className = 'n-atas'; a.setAttribute('aria-label', 'Kembali ke peta minda'); a.textContent = '⬆️';
      box.append(a);
    }
  }

  function papar(box) {
    box.classList.toggle('n-semua', semua);
    box.style.setProperty('--z', SAIZ[saiz]); box.style.setProperty('--zt', 1 + saiz * 0.09); // --zt untuk telefon
    box.querySelector('.n-semuabtn')?.setAttribute('aria-pressed', semua);
    box.querySelectorAll('.n-saiz').forEach(b => { b.disabled = b.dataset.s < 0 ? saiz === 0 : saiz === SAIZ.length - 1; });
  }
  // Buka satu bahagian subtopik. tambah = buka di bawah bahagian sekarang (butang Seterusnya), jadi tidak bergantung pada skrol.
  function bukaPn(sec, k, tambah) {
    const pn = sec.querySelector(`.n-pn[data-p="${k}"]`); if (!pn) return;
    if (!tambah) sec.querySelectorAll('.n-pn').forEach(p => { p.hidden = p !== pn; });
    pn.hidden = false;
    sec.querySelectorAll('.n-tb').forEach(t => t.setAttribute('aria-selected', t.dataset.p === k));
    sec.querySelectorAll('.n-lagi').forEach(b => { b.hidden = !sec.querySelector(`.n-pn[data-p="${b.dataset.p}"]`).hidden; });
    // Satu animasi dikongsi oleh semua subtopik dalam bab: bawa ke bahagian yang dibuka
    if (k === 'anim' && !pn.querySelector('.n-anim')) { const g = pn.querySelector('.tx-animgo:not([hidden])'); if (g) g.click(); }
  }

  let ikat = false, animasi = null;
  function bind(box) {
    if (ikat) return; ikat = true;
    const scr = el => el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    box.addEventListener('submit', e => {
      const f = e.target.closest('.n-cek'); if (!f) return;
      e.preventDefault();
      const q = f.closest('.n-lq'), fb = q.querySelector('.n-fb'), v = f.querySelector('input').value;
      const r = semak(v, q.dataset.k);
      if (r === null) { fb.textContent = 'Taip jawapan dahulu.'; fb.className = 'n-fb'; return; }
      fb.textContent = r ? '🎉 Betul! Syabas.' : '❌ Belum tepat. Cuba lagi atau lihat jalan kira.';
      fb.className = 'n-fb ' + (r ? 'ok' : 'no');
      if (r) cakap([{ t: 'Betul! Syabas.' }]);
    });
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !box.contains(b)) return;
      if (b.classList.contains('n-say')) {
        const on = b.classList.contains('n-on2');
        henti(); document.querySelectorAll('.n-on2').forEach(x => x.classList.remove('n-on2'));
        if (!on) { b.classList.add('n-on2'); cakap([{ t: b.dataset.say, el: b.closest('.n-card,.n-bayang,.n-q,.n-lq,.n-mcq,.n-intro') }]); const u = sedang; if (u) { const o = u.onend; u.onend = u.onerror = ev => { b.classList.remove('n-on2'); o && o(ev); }; } }
        return;
      }
      if (b.classList.contains('n-tb')) { bukaPn(b.closest('.n-sec'), b.dataset.p); return; }
      if (b.classList.contains('n-lagi')) { bukaPn(b.closest('.n-sec'), b.dataset.p, true); return; }
      if (b.classList.contains('n-saiz')) { saiz = Math.min(SAIZ.length - 1, Math.max(0, saiz + +b.dataset.s)); ingat.simpan('saiz', saiz); papar(box); return; }
      if (b.classList.contains('n-semuabtn')) { semua = !semua; ingat.simpan('semua', semua ? '1' : '0'); papar(box); return; }
      if (b.classList.contains('n-ulang')) {
        const sec = b.closest('.n-kuiz'); henti(); b.hidden = true;
        sec.querySelectorAll('.n-mcq').forEach(m => { delete m.dataset.done; delete m.dataset.ok; const f = m.querySelector('.n-fb'); f.textContent = ''; f.className = 'n-fb'; m.querySelectorAll('.n-opt').forEach(o => { o.disabled = false; o.classList.remove('ok', 'no'); }); });
        sec.querySelector('.n-skor').textContent = '0 / ' + sec.querySelectorAll('.n-mcq').length; scr(sec);
        return;
      }
      if (b.classList.contains('n-main')) {
        const on = b.getAttribute('aria-pressed') === 'true';
        henti();
        if (on) return;
        const sec = b.closest('.n-sec'); bukaPn(sec, 'nota');
        const list = [{ t: 'Subtopik ' + sec.querySelector('.n-no').textContent + '. ' + sec.querySelector('h4').textContent }];
        sec.querySelectorAll('.n-bayang,.n-card').forEach(el => list.push({ t: el.dataset.t, el }));
        if (cakap(list)) { b.setAttribute('aria-pressed', 'true'); b.lastChild.textContent = 'Berhenti'; }
        return;
      }
      if (b.classList.contains('n-next') || b.classList.contains('n-all')) {
        const k = b.closest('.n-kira'), hid = [...k.querySelectorAll('.n-step li[hidden]')];
        const show = b.classList.contains('n-all') ? hid : hid.slice(0, 1);
        show.forEach(li => li.hidden = false);
        const done = !k.querySelector('.n-step li[hidden]');
        if (done) { k.querySelector('.n-ans').hidden = false; k.querySelector('.n-next').hidden = true; k.querySelector('.n-all').hidden = true; k.querySelector('.n-reset').hidden = false; }
        if (show.length === 1) { cakap([{ t: show[0].dataset.t, el: show[0] }].concat(done ? [{ t: 'Jawapan. ' + k.querySelector('.n-ans').dataset.t, el: k.querySelector('.n-ans') }] : [])); }
        else if (done) cakap([{ t: 'Jawapan. ' + k.querySelector('.n-ans').dataset.t, el: k.querySelector('.n-ans') }]);
        return;
      }
      if (b.classList.contains('n-reset')) {
        const k = b.closest('.n-kira'); henti();
        k.querySelectorAll('.n-step li').forEach(li => li.hidden = true);
        k.querySelector('.n-ans').hidden = true; k.querySelector('.n-next').hidden = false; k.querySelector('.n-all').hidden = false; b.hidden = true;
        return;
      }
      if (b.classList.contains('n-flip')) {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on);
        if (on) cakap([{ t: b.dataset.say }]); else henti();
        return;
      }
      if (b.classList.contains('n-opt')) {
        const m = b.closest('.n-mcq'); if (m.dataset.done) return;
        m.dataset.done = 1;
        const ok = +b.dataset.i === +m.dataset.a;
        m.querySelectorAll('.n-opt').forEach(o => { o.disabled = true; if (+o.dataset.i === +m.dataset.a) o.classList.add('ok'); });
        if (!ok) b.classList.add('no');
        const fb = m.querySelector('.n-fb');
        fb.textContent = (ok ? '🎉 Betul! ' : '❌ Jawapan betul: ' + 'ABCD'[+m.dataset.a] + '. ') + m.dataset.e;
        fb.className = 'n-fb ' + (ok ? 'ok' : 'no');
        if (ok) m.dataset.ok = 1;
        const sec = m.closest('.n-kuiz'), all = sec.querySelectorAll('.n-mcq'), dn = sec.querySelectorAll('.n-mcq[data-done]').length, sk = sec.querySelectorAll('.n-mcq[data-ok]').length;
        sec.querySelector('.n-skor').textContent = sk + ' / ' + all.length + (dn === all.length ? (sk === all.length ? ' 🏆' : '') : '');
        if (dn === all.length) sec.querySelector('.n-ulang').hidden = false;
        cakap([{ t: (ok ? 'Betul! ' : 'Jawapan betul ialah ' + 'ABCD'[+m.dataset.a] + '. ') + m.dataset.e }]);
        return;
      }
      if (b.classList.contains('tx-animgo')) { const a = box.querySelector('.n-anim'); if (a) { if (b.dataset.tab) animasi?.buka(b.dataset.tab); scr(a); } return; }
      if (b.classList.contains('n-go')) { const t = document.getElementById(b.dataset.j); if (t?.classList.contains('n-card')) bukaPn(t.closest('.n-sec'), 'nota'); scr(t); return; }
      if (b.classList.contains('n-atas')) { henti(); scr(box.querySelector('.n-peta') || box); return; }
    });
    const atas = () => { const a = box.querySelector('.n-atas'), p = box.querySelector('.n-peta'); if (a && p) a.classList.toggle('show', p.getBoundingClientRect().bottom < 0 && box.getBoundingClientRect().bottom > innerHeight * 0.6);
      // Tanda bahagian yang sedang dibaca pada bar navigasi
      const nav = box.querySelector('.n-nav'); if (!nav) return;
      let kini = null; nav.querySelectorAll('.n-cip').forEach(c => { const t = document.getElementById(c.dataset.j); if (t && t.getBoundingClientRect().top < innerHeight * 0.35) kini = c; });
      nav.querySelectorAll('.n-cip').forEach(c => { if (c === kini) { if (c.getAttribute('aria-current') !== 'true') { c.setAttribute('aria-current', 'true'); nav.scrollTo({ left: c.offsetLeft - nav.clientWidth / 2 + c.offsetWidth / 2 }); } } else c.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', atas, { passive: true });
  }

  window.NOTA = { render, henti, semak, bacaan, cakap, fx, pic };
})();
