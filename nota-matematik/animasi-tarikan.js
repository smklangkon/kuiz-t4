// Lapisan daya tarik untuk semua animasi nota (enjin teras dan transformasi).
// Menambah: kad "Tahukah kamu? + Misi" bagi setiap tab, maskot Robo yang memberi semangat,
// bintang bagi setiap tab yang ditonton sampai habis, lencana bab, konfeti, kesan bunyi,
// rentetan jawapan betul dan trofi di akhir kuiz. Tidak mengubah enjin animasi.
(function (G) {
  if (typeof document === 'undefined') return;
  const D = () => G.TARIKAN_DATA || {};
  const lamban = matchMedia('(prefers-reduced-motion: reduce)');
  const ambil = (a, n) => a[Math.floor(Math.random() * a.length)].replace('{n}', n);
  const baca = k => { try { const v = JSON.parse(localStorage.getItem('tarikan:' + k)); if (v && Array.isArray(v.t)) return v; } catch (e) { } return { t: [], k: 0, j: 0 }; };
  const simpan = (k, v) => { try { localStorage.setItem('tarikan:' + k, JSON.stringify(v)); } catch (e) { } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Bunyi pendek (Web Audio, tiada fail) ----------
  let ac = null;
  function nada(f, t0, dur, jenis = 'sine', vol = .16) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0;
    o.type = jenis; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .05);
  }
  const LAGU = {
    ok: [[784, 0, .14], [1047, .1, .22]],
    no: [[262, 0, .18, 'triangle', .12], [208, .14, .26, 'triangle', .12]],
    bintang: [[659, 0, .12], [784, .09, .12], [988, .18, .14], [1319, .28, .3]],
    juara: [[523, 0, .14], [659, .12, .14], [784, .24, .14], [1047, .36, .2], [784, .56, .12], [1047, .66, .45]]
  };
  function bunyi(el, j) {
    const s = el.querySelector('[data-a=suara]'); if (s && s.getAttribute('aria-pressed') === 'false') return;
    try { ac = ac || new (G.AudioContext || G.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); LAGU[j].forEach(x => nada(...x)); } catch (e) { }
  }

  // ---------- Konfeti ----------
  const WARNA = ['#ffc23d', '#ff6b6b', '#4dabf7', '#51cf66', '#cc5de8', '#ff922b'];
  function konfeti(host, n = 26) {
    if (lamban.matches || !host) return;
    const w = document.createElement('div'); w.className = 'tk-konfeti'; w.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.style.cssText = `--x:${(Math.random() * 2 - 1).toFixed(2)};--y:${(.55 + Math.random() * .45).toFixed(2)};--r:${Math.round(Math.random() * 720 - 360)}deg;--d:${(Math.random() * .25).toFixed(2)}s;--w:${6 + Math.round(Math.random() * 6)}px;background:${WARNA[i % WARNA.length]}`;
      w.appendChild(s);
    }
    host.appendChild(w); setTimeout(() => w.remove(), 1900);
  }

  const MULA = ['Jom! Perhatikan setiap langkah dengan teliti.', 'Cuba teka jawapan sebelum animasi menunjukkannya.', 'Kamu boleh jeda atau undur bila-bila masa.', 'Fokus! Bintang menanti di hujung animasi.', 'Dengar suara dan baca kapsyen bersama-sama.'];
  const BETUL = ['Betul! Otak kamu panas! 🔥', 'Tepat sekali! Teruskan.', 'Hebat! Kamu memang faham.', 'Syabas! Satu lagi markah.'];
  const SALAH = ['Tak apa! Baca sebabnya, kemudian cuba yang seterusnya.', 'Hampir! Silap ialah sebahagian daripada belajar.', 'Jangan putus asa. Tonton penerangannya sekali lagi.'];

  function pasang(el) {
    if (el._tk || !el.querySelector('.tx-tabs')) return; el._tk = true;
    const kunci = el.closest('.n-anim')?.dataset.anim || el.dataset.anim || 'umum', data = D()[kunci] || {};
    const img = el.querySelector('.tx-h img'), asas = img ? img.getAttribute('src').replace(/[^/]*$/, '') : '';
    const pic = (n, c = '') => `<img class="n-im ${c}" src="${asas}${esc(n)}.webp" alt="" decoding="async">`;
    const tabBtn = [...el.querySelectorAll('.tx-tab')];
    const nama = k => (tabBtn.find(b => b.dataset.k === k)?.textContent || '').trim();
    const tabs = tabBtn.map(b => b.dataset.k).filter(k => k !== 'cam');
    const rek = baca(kunci); rek.t = rek.t.filter(t => tabs.includes(t));

    // Dulang bintang dalam tajuk
    const dulang = document.createElement('div'); dulang.className = 'tk-dulang';
    el.querySelector('.tx-h').appendChild(dulang);
    // Kad misi selepas tab
    const misi = document.createElement('div'); misi.className = 'tk-misi';
    el.querySelector('.tx-tabs').after(misi);
    // Maskot di atas kapsyen
    const maskot = document.createElement('div'); maskot.className = 'tk-maskot';
    maskot.innerHTML = `${pic('robot', 'tk-robo')}<p aria-live="polite"></p>`;
    const kanan = el.querySelector('.tx-kanan'); kanan.insertBefore(maskot, kanan.firstChild);
    const satah = el.querySelector('.tx-satah');

    let lalu = '';
    function cakap(s, gaya = '') {
      const p = maskot.querySelector('p'); if (p.textContent === s) return;
      p.textContent = s; maskot.className = 'tk-maskot ' + gaya;
      if (!lamban.matches) { maskot.classList.remove('tk-lompat'); void maskot.offsetWidth; maskot.classList.add('tk-lompat'); }
    }
    function lukisDulang() {
      const n = rek.t.length, N = tabs.length, penuh = n >= N && N > 0;
      dulang.innerHTML = `<div class="tk-bil" title="Bintang bab ini">${pic(penuh ? '1st-place-medal' : 'star')}<b>${n}</b><small>/ ${N}</small></div><div class="tk-bar" role="progressbar" aria-label="Bintang dikumpul" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${n}"><i style="width:${N ? n / N * 100 : 0}%"></i></div>`;
      dulang.classList.toggle('tk-penuh', penuh);
      tabBtn.forEach(b => b.classList.toggle('tk-siap', rek.t.includes(b.dataset.k)));
    }
    const tabKini = () => el.querySelector('.tx-tab[aria-selected=true]')?.dataset.k;
    function lukisMisi() {
      const t = tabKini(); if (!t || t === misi._t) return; misi._t = t;
      if (t === 'cam') {
        const r = rek.k ? `Rekod terbaik kamu: <b>${rek.k} / ${rek.j}</b>.` : 'Belum ada rekod. Jadilah juara pertama!';
        misi.innerHTML = `${pic('trophy')}<div><p><b>Cabaran kuiz!</b> Jawab semua soalan dan kumpul trofi. ${r}</p><p class="tk-m">🎯 Jawab betul berturut-turut untuk menyalakan api 🔥.</p></div>`;
        cakap('Sedia? Baca soalan, kemudian pilih jawapan kamu.');
      } else {
        const x = data[t];
        misi.innerHTML = x ? `${pic(x.g)}<div><p><b>Tahukah kamu?</b> ${esc(x.s)}</p><p class="tk-m">🎯 <b>Misi:</b> ${esc(x.m)}</p></div>` : `${pic('bullseye')}<div><p class="tk-m">🎯 <b>Misi:</b> tonton "${esc(nama(t))}" sampai habis untuk dapat bintang.</p></div>`;
        cakap(rek.t.includes(t) ? `Kamu sudah dapat ⭐ untuk "${nama(t)}". Tonton lagi untuk ulang kaji!` : `Tonton "${nama(t)}" sampai habis untuk dapat ⭐!`, rek.t.includes(t) ? 'tk-ceria' : '');
      }
      if (!lamban.matches) { misi.classList.remove('tk-muncul'); void misi.offsetWidth; misi.classList.add('tk-muncul'); }
    }
    function selesai(t) {
      if (!t || t === 'cam') return;
      if (rek.t.includes(t)) { cakap(ambil(['Bagus! Ulang kaji menguatkan ingatan.', 'Lagi sekali, lagi faham!'], ''), 'tk-ceria'); return; }
      rek.t.push(t); simpan(kunci, rek); lukisDulang();
      const n = rek.t.length, N = tabs.length;
      if (n >= N) {
        cakap(`🏅 Lencana bab dibuka! Kamu tonton semua ${N} animasi${data._ ? ' ' + data._.n : ''}. Cuba kuiz pula!`, 'tk-juara');
        konfeti(satah, 60); bunyi(el, 'juara');
      } else {
        const lagi = tabs.find(k => !rek.t.includes(k));
        cakap(`Hebat! ⭐ untuk "${nama(t)}". ${n} daripada ${N} bintang.${lagi ? ` Seterusnya: "${nama(lagi)}".` : ''}`, 'tk-ceria');
        konfeti(satah, 30); bunyi(el, 'bintang');
      }
    }

    // Main/jeda/ulang: bintang hanya bila animasi dimainkan sampai habis
    const mb = el.querySelector('.tx-kawal [data-a=main]');
    if (mb) {
      lalu = mb.getAttribute('aria-label');
      new MutationObserver(() => {
        const s = mb.getAttribute('aria-label'); if (s === lalu) return; const p = lalu; lalu = s;
        const t = tabKini();
        if (s === 'Jeda' && p !== 'Jeda' && t !== 'cam') cakap(ambil(MULA));
        if (s === 'Ulang' && p === 'Jeda') selesai(t);
      }).observe(mb, { attributes: true, attributeFilter: ['aria-label'] });
    }

    // Kuiz: rentetan, bunyi, konfeti dan trofi
    const panel = el.querySelector('.tx-panel'); let siri = 0, kunciH = null;
    new MutationObserver(() => {
      if (tabKini() !== 'cam') return;
      const h = panel.querySelector('.tx-hasil'); if (!h) { kunciH = null; return; }
      const nota = panel.querySelector('.tx-nota')?.textContent || '', k = h.textContent + '|' + nota;
      if (k === kunciH) return; kunciH = k;
      const ok = h.classList.contains('ok'); siri = ok ? siri + 1 : 0;
      if (ok) { konfeti(satah, 22); bunyi(el, 'ok'); cakap(siri >= 2 ? `🔥 ${siri} betul berturut-turut! ${ambil(['Jangan berhenti!', 'Kamu sedang panas!', 'Luar biasa!'])}` : ambil(BETUL), 'tk-ceria'); }
      else { bunyi(el, 'no'); cakap(ambil(SALAH), 'tk-sedih'); }
      const m = nota.match(/(\d+)\s*\/\s*(\d+)/), lagi = panel.querySelector('.tx-lagi');
      if (m && lagi && /semula/i.test(lagi.textContent)) {
        const b = +m[1], j = +m[2], p = j ? b / j : 0, bin = p >= .875 ? 3 : p >= .6 ? 2 : p > 0 ? 1 : 0;
        const baru = b > (rek.k || 0); if (baru) { rek.k = b; rek.j = j; simpan(kunci, rek); }
        const pesan = bin === 3 ? 'Juara! Kamu menguasai bab ini.' : bin === 2 ? 'Bagus! Sedikit lagi untuk 3 bintang.' : 'Permulaan yang baik. Tonton semula animasi, kemudian cuba lagi!';
        const tr = document.createElement('div'); tr.className = 'tk-trofi';
        tr.innerHTML = `${pic(bin === 3 ? 'trophy' : bin === 2 ? '1st-place-medal' : 'star')}<div><b>${b} / ${j} betul</b><p class="tk-tiga" aria-label="${bin} bintang daripada 3">${[0, 1, 2].map(i => `<span class="${i < bin ? 'on' : ''}">★</span>`).join('')}</p><p>${pesan}${baru && b ? ' <b>Rekod baharu!</b>' : ''}</p></div>`;
        lagi.before(tr);
        if (bin === 3) { konfeti(satah, 70); bunyi(el, 'juara'); }
        cakap(pesan, bin === 3 ? 'tk-juara' : 'tk-ceria');
      }
    }).observe(panel, { childList: true, subtree: true });

    new MutationObserver(lukisMisi).observe(el.querySelector('.tx-tabs'), { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    lukisDulang(); lukisMisi();
  }

  // ---------- Butang "Tonton animasi": bawa animasi ke bawah butang ----------
  // Sesetengah paparan dalam app (contohnya app Claude di Android) tidak menatal ke animasi.
  // Jadi animasi dipindahkan ke tempat murid sedang melihat, kemudian dimainkan.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.tx-animgo'); if (!b) return;
    const box = b.closest('.n-wrap,.mod,#app,body') || document.body, a = box.querySelector('.n-anim');
    if (!a || !a.querySelector('.tx-tabs')) {
      if (!b.nextElementSibling || !b.nextElementSibling.classList.contains('tk-ralat')) {
        const m = document.createElement('p'); m.className = 'tk-ralat';
        m.textContent = 'Animasi tidak dapat dimuatkan dalam paparan ini' + (ralat.length ? ' (' + ralat[0] + ')' : '') + '. Cuba muat semula halaman atau buka di Chrome.';
        b.after(m);
      }
      return;
    }
    if (b.nextElementSibling !== a) {
      if (!a._asal) {
        const t = document.createElement('button'); t.type = 'button'; t.className = 'tx-animgo tk-tempat'; t.dataset.tab = '';
        t.innerHTML = b.innerHTML; a._asal = t; a.before(t);
      }
      a._asal.hidden = b === a._asal; b.after(a);
      a.querySelectorAll('.tk-ralat').forEach(x => x.remove());
    }
    setTimeout(() => {
      try { a.scrollIntoView({ block: 'nearest' }); } catch (x) { }
      const m = a.querySelector('.tx-mula'); if (m && !m.hidden) m.click();
      if (!lamban.matches) { a.classList.remove('tk-sorot'); void a.offsetWidth; a.classList.add('tk-sorot'); }
    }, 60);
  }, true);

  // Catat ralat skrip animasi supaya mudah dikesan
  const ralat = [];
  G.addEventListener('error', e => { if (e && /animasi|nota/.test(e.filename || '')) ralat.push((e.filename || '').split('/').pop().split('?')[0] + ': ' + (e.message || 'ralat')); });

  let tunggu = 0;
  const imbas = () => { tunggu = 0; document.querySelectorAll('.tx').forEach(pasang); };
  const ada = n => n.nodeType === 1 && (n.classList.contains('tx-tabs') || (n.tagName !== 'svg' && n.querySelector && n.querySelector('.tx-tabs')));
  new MutationObserver(ms => {
    if (tunggu) return;
    for (const m of ms) { if (m.target.closest && m.target.closest('svg,.tx-panel,.tx-kap,.tx-galeri')) continue; for (const n of m.addedNodes) if (ada(n)) { tunggu = requestAnimationFrame(imbas); return; } }
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', imbas); else imbas();
})(window);
