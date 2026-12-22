// "Teka dahulu": soalan ramalan sebelum menonton setiap animasi. Murid meneka, menonton, kemudian jawapannya didedahkan.
// Lapisan berasingan. Tidak mengubah enjin animasi atau lapisan tarikan (Robo, misi, bintang).
(function (G) {
  // [soalan, [jawapan betul, salah…], sebab]
  const D = {
    kuadratik: {
      a: ["a berubah daripada 1 kepada 2. Lengkok x² menjadi…",["lebih sempit","lebih lebar","terbalik"],"Makin jauh a daripada 0, makin **sempit** lengkoknya."],
      b: ["f (x) = x² + 4x. Paksi simetrinya pergi ke…",["kiri paksi-y","kanan paksi-y","tidak bergerak"],"a dan b **sama tanda**, jadi paksi simetri ke **kiri**: x = −2."],
      c: ["c = 3. Graf memotong paksi-y pada…",["3","0","−3"],"Bila x = 0, tinggal **c** sahaja. Pintasan-y ialah 3."],
      punca: ["Di punca, nilai y ialah…",["0","1","paling tinggi"],"Punca ialah tempat graf memotong **paksi-x**, iaitu y = 0."],
      lakar: ["x² − 4x + 3. Apakah bentuk grafnya?",["Senyum ∪","Masam ∩","Garis lurus"],"a = 1, iaitu **positif**. Positif, graf senyum!"]
    },
    asas: {
      nilai: ["Nilai tempat asas dua, dari kanan, ialah…",["1, 2, 4, 8, 16","1, 10, 100, 1 000","2, 4, 6, 8, 10"],"Setiap langkah ke kiri **didarab 2**."],
      dari10: ["Baki dibaca dari…",["bawah ke atas","atas ke bawah","besar ke kecil"],"Baki terakhir ialah digit paling **kiri**. Jadi baca dari bawah."],
      dualapan: ["111 dalam asas dua ialah digit apa dalam asas lapan?",["7","3","1"],"4 + 2 + 1 = **7**."],
      tambah: ["1 + 1 dalam asas dua ditulis…",["10","2","11"],"Cukup 2, jadi satu kumpulan. Tulis 0, **bawa 1**."],
      tolak: ["Dalam asas enam, pinjam 1 bersamaan dengan…",["6","10","1"],"Ikut asasnya. Asas enam, pinjam **6**. Bukan 10!"]
    },
    logik: {
      pernyataan: ["\"−6 < −8\" adalah palsu. Adakah ia pernyataan?",["Ya, pernyataan palsu","Bukan pernyataan"],"Pernyataan ialah ayat yang boleh ditentukan **benar atau palsu**."],
      majmuk: ["p benar, q palsu. \"p dan q\" ialah…",["palsu","benar","separuh benar"],"\"Dan\" perlukan **kedua-duanya benar**."],
      implikasi: ["Akas diperoleh dengan…",["menukar tempat p dan q","menafikan p dan q","membuang p"],"Akas: **tukar tempat** sahaja. \"Jika q, maka p.\""],
      hujah: ["Semua kucing suka tidur. Si Comot ialah kucing. Jadi…",["Comot suka tidur","Comot bukan kucing","tidak boleh disimpulkan"],"Comot berada **di dalam** bulatan kucing, jadi ia ikut sekali."],
      induktif: ["1, 3, 5, 7, … Nombor seterusnya?",["9","8","11"],"Bertambah 2 setiap kali. Coraknya **2n + 1**."]
    },
    set: {
      persilangan: ["P ∩ Q ialah kawasan…",["bertindih sahaja","semua bulatan","luar bulatan"],"∩ bermaksud ada dalam **kedua-dua** set."],
      kesatuan: ["Unsur yang ada dalam P sahaja. Masuk dalam P ∪ Q?",["Masuk","Tidak masuk"],"∪ bermaksud ada dalam P **atau** Q, atau kedua-duanya."],
      gabung: ["(P ∪ Q) ∩ R. Mana satu dibuat dahulu?",["P ∪ Q","∩ R","mana-mana pun boleh"],"**Kurungan dahulu**, sama seperti pengiraan biasa."],
      bilangan: ["65 orang pilih Bahasa Melayu dan 70 orang pilih Sejarah. Kenapa jumlahnya bukan 135 orang?",["50 orang dikira dua kali","50 orang ponteng","50 orang tersalah kelas"],"50 orang memilih **kedua-duanya**. Sebab itu mula mengisi dari tengah."]
    },
    rangkaian: {
      darjah: ["Graf ini ada 7 tepi. Jumlah semua darjah ialah…",["14","7","49"],"Setiap tepi ada **dua hujung**, jadi 2 × 7 = 14."],
      lukis: ["(1, 2) dalam senarai tepi bermaksud…",["sambung 1 dengan 2","x = 1, y = 2","1 tolak 2"],"Ini bukan koordinat! Ia **pasangan bucu** yang disambung."],
      terarah: ["(B, A) bermaksud anak panah…",["dari B ke A","dari A ke B","dua hala"],"Baca ikut tertib: **yang pertama ke yang kedua**."],
      laluan: ["Laluan terpendek ialah laluan yang…",["jumlah jaraknya paling kecil","nampak paling lurus","bucunya paling banyak"],"Tambah semua **pemberat**, kemudian bandingkan."],
      pokok: ["Pokok dengan 5 bucu mempunyai berapa tepi?",["4","5","6"],"Tepi = **bucu − 1**."]
    },
    ketaksamaan: {
      kata: ["Syarat permainan: tinggi (t) sekurang-kurangnya 120 cm. Murid yang tepat 120 cm…",["Boleh naik","Tidak boleh naik"],"Tepat pun dikira! Sebab itu ada tanda \"=\": t **≥** 120."],
      titik: ["Titik (2, 6) dan garis y = −2x + 6. Titik itu berada…",["di atas garis","pada garis","di bawah garis"],"Garis di x = 2 ialah y = 2. Titik ini y = 6, jadi **lebih tinggi**."],
      satu: ["Tanda > tanpa \"sama dengan\". Garisnya…",["sempang","padu","tidak perlu dilukis"],"Titik pada garis **tidak termasuk**, jadi guna garis sempang."],
      sistem: ["Dua rantau dilorek. Jawapannya ialah…",["kawasan bertindih","semua kawasan","kawasan kosong"],"Mesti memenuhi **semua syarat serentak**."],
      cerita: ["\"Selebih-lebihnya 20 orang\" ditulis…",["x + y ≤ 20","x + y ≥ 20","x + y < 20"],"Paling banyak 20, dan **20 pun boleh**."]
    },
    gerakan: {
      jarak: ["Garis graf jarak-masa yang lebih curam bermaksud…",["lebih laju","lebih perlahan","sedang berhenti"],"Kecerunan graf jarak-masa ialah **laju**."],
      laju: ["Garis turun pada graf laju-masa bermaksud…",["makin perlahan","berpatah balik","menuruni bukit"],"Laju berkurang, tetapi kenderaan **masih ke hadapan**."],
      dua: ["Laju tetap. Graf laju-masa kelihatan seperti…",["garis mendatar","garis naik","lengkung"],"Nilainya tidak berubah, jadi garisnya **mendatar**."],
      luas: ["Laju 50 km/j selama 4 jam. Luas di bawah graf ialah…",["200 km","54 km","12.5 km"],"Luas = 4 × 50 = **200 km**, sama dengan jarak."],
      purata: ["80 km dalam 1.5 jam. Laju purata ialah…",["80 ÷ 1.5","80 × 1.5","1.5 ÷ 80"],"**Jumlah jarak ÷ jumlah masa**. Masa berhenti pun dikira."]
    },
    serakan: {
      julat: ["Apakah langkah pertama sebelum mencari median?",["Susun data","Tambah semua data","Cari min"],"**Susun dari kecil ke besar** dahulu."],
      sisihan: ["Sisihan piawai besar bermaksud data…",["berselerak jauh","rapat-rapat","semuanya besar"],"Sisihan piawai mengukur **jauhnya data daripada min**."],
      jadual: ["5 orang, setiap orang baca 1 buku. fx = …",["5 × 1 = 5","5 + 1 = 6","1 ÷ 5 = 0.2"],"f × x: **bilangan orang × nilai**."],
      banding: ["Kita pilih murid yang sisihan piawainya…",["lebih kecil","lebih besar","tidak penting"],"Lebih kecil bermaksud lebih **konsisten**."],
      kesan: ["Setiap data ditambah 2. Sisihan piawainya…",["tidak berubah","bertambah 2","didarab 2"],"Semua beranjak bersama. **Jarak antara data kekal**."]
    },
    kebarangkalian: {
      ruang: ["Dua keping syiling. Berapa kesudahan semuanya?",["4","2","3"],"AA, AG, GA, GG. **2 × 2 = 4**."],
      bersandar: ["Kad pertama tidak dipulangkan. Kebarangkalian kad kedua…",["berubah","sama sahaja","menjadi 0"],"Bilangan kad berkurang, jadi peristiwa kedua **bersandar** pada yang pertama."],
      pokok: ["Sepanjang satu cabang, kebarangkalian mesti…",["didarab","ditambah","ditolak"],"Sepanjang cabang **darab**. Antara hujung cabang **tambah**."],
      eksklusif: ["A dan B tidak boleh berlaku serentak. P(A atau B) = …",["P(A) + P(B)","P(A) × P(B)","P(A) − P(B)"],"Tiada yang bertindih, jadi **terus tambah**."]
    },
    kewangan: {
      smart: ["\"Saya nak kaya.\" Adakah ini matlamat SMART?",["Belum","Sudah"],"Tiada **jumlah** dan tiada **tempoh**."],
      proses: ["Apakah langkah pertama?",["Tetapkan matlamat","Terus berbelanja","Buat pinjaman"],"Tahu dahulu **mahu ke mana**."],
      aliran: ["Masuk RM4 000, keluar RM2 000. Aliran tunai ialah…",["RM2 000","−RM2 000","RM6 000"],"**Masuk − keluar**. Hasilnya positif, ada lebihan!"],
      pelan: ["Selepas menerima gaji, langkah pertama ialah…",["simpan dahulu","belanja dahulu","bayar makan kawan"],"**Simpan dahulu, baru belanja.**"],
      simpan: ["Perlu RM1 500 dalam 6 bulan. Simpan sebulan…",["RM250","RM150","RM900"],"1 500 ÷ 6 = **250**."]
    },
    ubahan: {
      langsung: ["Pemberat didarab 2. Pemanjangan spring…",["didarab 2","dibahagi 2","tidak berubah"],"Naik **bersama-sama** dengan kadar yang sama."],
      songsang: ["Bilangan pekerja didarab 2. Masa menjadi…",["separuh","2 kali ganda","sama sahaja"],"Satu naik, satu **turun**. Hasil darabnya tetap."],
      satu: ["Selepas menulis y ∝ x, kita…",["tukar ∝ kepada = k","terus meneka y","tambah x dan y"],"y = **k**x. Kemudian ganti nilai untuk mencari k."],
      banyak: ["I berubah secara langsung dengan p dan t. Tulis…",["I ∝ pt","I ∝ p + t","I ∝ p/t"],"Dua-dua langsung, jadi **didarab** bersama."]
    },
    matriks: {
      tambah: ["1 (baris 1, lajur 1) + 5 (baris 1, lajur 1). Jawapan ditulis di…",["baris 1, lajur 1","baris 2, lajur 2","mana-mana petak"],"Unsur **sepadan** bertemu pasangannya di tempat yang sama."],
      skalar: ["2 × matriks 2 × 2. Berapa unsur yang didarab?",["4, semuanya","1 sahaja","2, baris atas"],"Jangan tinggal seorang pun. **Semua** didarab."],
      darab: ["Baris (1 2) bertemu lajur (5 6). Hasilnya…",["1×5 + 2×6 = 17","1×5 = 5","3 × 11 = 33"],"**Baris jabat tangan lajur**: darab berpasangan, kemudian tambah."],
      songsang: ["A × A⁻¹ menjadi…",["matriks identiti, I","matriks sifar","A²"],"Sama seperti 5 × 1/5 = 1. Dalam matriks, \"1\" ialah **I**."],
      kaedah: ["AX = B. Untuk mencari X, letak apa di hadapan B?",["A⁻¹","A","B⁻¹"],"X = **A⁻¹**B. Tertibnya penting."]
    },
    insurans: {
      konsep: ["Siapa yang membayar premium?",["Pemegang polisi","Syarikat insurans","Hospital"],"Pemegang polisi bayar **premium**. Syarikat bayar **pampasan**."],
      premium: ["RM100 000 ada berapa \"RM1 000\"?",["100","10","1 000"],"100 000 ÷ 1 000 = **100**. Kemudian darab dengan kadar."],
      motor: ["Polisi manakah yang melindungi paling banyak?",["Komprehensif","Akta","Pihak ketiga"],"Komprehensif melindungi orang lain **dan kereta sendiri**."],
      tarif: ["NCD ialah…",["diskaun kerana tiada tuntutan","denda kerana kemalangan","cukai jalan"],"NCD: **No Claim Discount**."],
      deduktibel: ["Kerugian RM2 800, deduktibel RM300. Syarikat bayar…",["RM2 500","RM2 800","RM300"],"2 800 − 300 = **2 500**."],
      koinsurans: ["Rumah RM350 000, ko-insurans 80%. Insurans yang harus dibeli…",["RM280 000","RM350 000","RM70 000"],"80% × 350 000 = **280 000**."]
    },
    cukai: {
      kenal: ["Kemudahan awam dibiayai terutamanya oleh…",["cukai","jualan tiket","derma sahaja"],"Cukai ialah **sumber pendapatan kerajaan**."],
      bercukai: ["Pendapatan RM125 300 setahun. Semuanya dikenakan cukai?",["Tidak, tolak dahulu","Ya, semuanya"],"Tolak **pengecualian** dan **pelepasan** dahulu."],
      kadar: ["Kadar 8% dikenakan pada…",["baldi terakhir sahaja","seluruh pendapatan","gaji sebulan"],"Baldi yang penuh sudah ada **cukai dasar**."],
      pcb: ["PCB RM2 160, cukai sebenar RM2 419.50. Encik Lim…",["bayar lagi","dapat wang balik","tidak perlu buat apa-apa"],"PCB **kurang** daripada cukai, jadi tambah bakinya."],
      lain: ["Cukai jalan sebuah kereta bergantung pada…",["kapasiti enjin (cc)","warna kereta","umur pemandu"],"Enjin lebih besar, **cukai lebih tinggi**."]
    },
    transformasi: {
      translasi: ["Selepas translasi, saiz objek…",["sama","lebih besar","lebih kecil"],"Hanya **tempat** yang berubah. Bentuk, saiz dan arah kekal."],
      pantulan: ["Objek 3 unit dari cermin. Imejnya berapa unit dari cermin?",["3 unit","6 unit","0 unit"],"Jarak ke cermin **sama** di kedua-dua belah."],
      putaran: ["Titik yang tidak bergerak semasa putaran ialah…",["pusat putaran","bucu A","semua titik"],"Semua titik berpusing mengelilingi **pusat**."],
      pembesaran: ["Faktor skala k = 2. Sisi 3 cm menjadi…",["6 cm","5 cm","9 cm"],"Panjang imej = **k × panjang objek** = 2 × 3."],
      gabungan: ["Gabungan AB bermaksud…",["B dahulu, kemudian A","A dahulu, kemudian B","kedua-duanya serentak"],"Baca dari **kanan ke kiri**."]
    },
    trigonometri: {
      bina: ["Selepas satu pusingan penuh 360°, nilai sin ialah…",["0","1","360"],"Balik ke **tempat asal**. sin 360° = 0."],
      a: ["y = 2 sin x. Berbanding sin x, grafnya…",["2 kali lebih tinggi","2 kali lebih rapat","beranjak 2 ke atas"],"a mengubah **amplitud** sahaja."],
      b: ["y = sin 2x. Berapa kitaran dari 0° hingga 360°?",["2","1","4"],"b ialah **bilangan kitaran**. Tempoh = 360° ÷ 2."],
      c: ["y = sin x + 1. Nilai maksimumnya ialah…",["2","1","3"],"Semua titik naik 1 unit: 1 + 1 = **2**."],
      abc: ["y = 2 sin 2x. Nilai maksimum dan tempohnya…",["2 dan 180°","2 dan 360°","1 dan 180°"],"a = 2 memberi maksimum **2**. b = 2 memberi tempoh **180°**."]
    },
    terkumpul: {
      histogram: ["Kelas 70–79. Sempadannya ialah…",["69.5 dan 79.5","70 dan 79","70.5 dan 78.5"],"Tolak **0.5** di bawah, tambah **0.5** di atas."],
      bentuk: ["Tinggi murid satu tingkatan. Palang paling tinggi di…",["tengah","hujung kiri","hujung kanan"],"Kebanyakan murid **sederhana tinggi**. Itulah bentuk loceng."],
      ogif: ["60 data. Median dibaca pada longgokan…",["30","15","60"],"Separuh daripada 60 ialah **30**."],
      sisihan: ["Wakil bagi kelas 150–159 ialah…",["154.5","150","159"],"Guna **titik tengah**: (150 + 159) ÷ 2."]
    },
    pemodelan: {
      kitaran: ["Jawapan model tidak masuk akal. Kita…",["murnikan model","terus lapor sahaja","berhenti"],"Ubah **andaian**, kemudian cuba lagi."],
      beras: ["Berbaloikah pergi ke kedai jauh?",["Bandingkan dengan kos petrol","Sentiasa berbaloi","Tidak pernah berbaloi"],"Berbaloi jika **jimat beras > kos petrol**."],
      jenis: ["Titik tersusun hampir lurus. Modelnya…",["linear","kuadratik","eksponen"],"Bertambah **hampir sama banyak** setiap kali: linear."],
      linear: ["45 liter untuk 405 km. Satu liter untuk…",["9 km","45 km","360 km"],"405 ÷ 45 = **9**."],
      kuadratik: ["Sungai selebar 30 m. Tempat paling dalam lebih kurang di…",["15 m dari tebing","tepi tebing","30 m dari tebing"],"Paling dalam berada di **tengah-tengah** dua punca."],
      eksponen: ["Bertambah 4% setahun sama dengan didarab…",["1.04","0.04","4"],"100% + 4% = 104% = **1.04**."]
    }
  };
  G.TEKA_DATA = D;
  if (typeof document === 'undefined') return;
  const kaya = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  function pasang(el) {
    if (el._tq || !el.querySelector('.tx-tabs')) return;
    const data = D[el.closest('.n-anim')?.dataset.anim || el.dataset.anim]; if (!data) return; el._tq = true;
    const kad = document.createElement('div'), hasil = document.createElement('div'), st = {};
    kad.className = 'tq'; hasil.className = 'tq-hasil'; hasil.hidden = true; hasil.setAttribute('aria-live', 'polite');
    (el.querySelector('.tk-misi') || el.querySelector('.tx-tabs')).after(kad); el.querySelector('.tx-kap').after(hasil);
    const kini = () => el.querySelector('.tx-tab[aria-selected=true]')?.dataset.k;
    function lukis() {
      const t = kini(), x = data[t]; kad.hidden = !x; if (!x) return;
      const z = st[t] = st[t] || { o: x[1].map((a, i) => [Math.random(), a, i]).sort((a, b) => a[0] - b[0]), j: null, d: false };
      kad.innerHTML = `<p><b class="tq-l">Teka dahulu</b> ${kaya(x[0])}</p><div class="tq-ops">${z.o.map(([, a, i]) => `<button type="button" data-tq="${i}" class="${z.d ? (i === 0 ? 'ok' : i === z.j ? 'no' : '') : i === z.j ? 'pilih' : ''}"${z.j === null ? '' : ' disabled'}>${kaya(a)}</button>`).join('')}</div>${z.j === null ? '' : `<small>${z.d ? kaya(x[2]) : 'Tekaan disimpan. Semak jawapannya dalam animasi!'}</small>`}`;
    }
    function dedah() {
      const t = kini(), x = data[t], z = st[t]; if (!x || !z || z.j === null || z.d) return;
      z.d = true; lukis(); const ok = z.j === 0;
      hasil.className = 'tq-hasil ' + (ok ? 'ok' : 'no'); hasil.hidden = false;
      hasil.innerHTML = `<b>${ok ? '🎉 Tekaan kamu tepat!' : 'Belum tepat, tetapi sekarang kamu tahu!'}</b> ${ok ? '' : 'Jawapannya <b>' + kaya(x[1][0]) + '</b>. '}${kaya(x[2])}`;
    }
    kad.addEventListener('click', e => {
      const b = e.target.closest('[data-tq]'), t = kini(); if (!b || st[t].j !== null) return;
      st[t].j = +b.dataset.tq; hasil.hidden = true; lukis();
      const k = el.querySelector('.tx-kes button'), m = el.querySelector('.tx-kawal [data-a=main]');
      if (k && k.offsetParent) k.click(); else if (m && m.getAttribute('aria-label') !== 'Jeda') { m.click(); el.querySelector('.tx-kawal').scrollIntoView({ block: 'nearest' }); }
    });
    const mb = el.querySelector('.tx-kawal [data-a=main]');
    new MutationObserver(() => { const s = mb.getAttribute('aria-label'); if (s === 'Ulang') dedah(); else if (s === 'Jeda') hasil.hidden = true; }).observe(mb, { attributes: true, attributeFilter: ['aria-label'] });
    let lalu = kini();
    new MutationObserver(() => { const t = kini(); if (t && t !== lalu) { lalu = t; hasil.hidden = true; lukis(); } }).observe(el.querySelector('.tx-tabs'), { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    lukis();
  }
  let tunggu = 0;
  const imbas = () => { tunggu = 0; document.querySelectorAll('.tx').forEach(pasang); };
  new MutationObserver(ms => {
    if (tunggu) return;
    for (const m of ms) { if (m.target.closest && m.target.closest('svg,.tx')) continue; for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches('.tx,.tx-tabs') || (n.querySelector && n.querySelector('.tx-tabs')))) { tunggu = requestAnimationFrame(imbas); return; } }
    if (document.querySelector('.tx') && [...document.querySelectorAll('.tx')].some(x => !x._tq && x.querySelector('.tx-tabs'))) tunggu = requestAnimationFrame(imbas);
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', imbas); else imbas();
})(window);
