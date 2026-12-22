// Cangkuk dan misi bagi setiap tab animasi (satu tab = satu subtopik atau satu kemahiran).
// s = situasi kehidupan sebenar untuk menarik minat, m = misi murid semasa menonton.
(function (G) {
  G.TARIKAN_DATA = {
    // ---------- TINGKATAN 4 ----------
    kuadratik: {
      _: { g: 'basketball', n: 'Fungsi Kuadratik' },
      a: { g: 'basketball', s: 'Bola keranjang yang dilontar naik dahulu, kemudian jatuh. Laluannya ialah parabola, dan nilai a menentukan sama ada graf "senyum" atau "sedih".', m: 'Teka dahulu: kalau a negatif, graf senyum atau sedih?' },
      b: { g: 'left-right-arrow', s: 'Dalam permainan Angry Birds versi kelas, kita cuma tukar arah lontaran. Begitu juga b: ia menggerakkan paksi simetri ke kiri atau ke kanan.', m: 'Perhatikan ke mana paksi simetri bergerak bila b berubah.' },
      c: { g: 'up-down-arrow', s: 'Bayangkan pemain melontar dari atas pentas. Titik mula lebih tinggi, jadi seluruh graf naik. Itulah kerja c.', m: 'Cari titik di mana graf memotong paksi-y.' },
      punca: { g: 'bullseye', s: 'Bila bola mencecah lantai? Itulah punca: tempat graf memotong paksi-x.', m: 'Kira berapa kali graf menyentuh paksi-x: 2, 1 atau 0?' },
      lakar: { g: 'pencil', s: 'Jurutera jambatan melakar lengkungan dahulu sebelum membina. Lima langkah ini cara pantas melakar parabola.', m: 'Ingat urutan 5 langkah. Cuba sebut sebelum animasi tunjuk.' }
    },
    asas: {
      _: { g: 'abacus', n: 'Asas Nombor' },
      nilai: { g: 'robot', s: 'Komputer dan telefon bimbit kamu hanya faham 0 dan 1. Mari terjemah "bahasa robot" kepada nombor biasa.', m: 'Darab setiap digit dengan nilai tempatnya, kemudian tambah.' },
      dari10: { g: 'down-arrow', s: 'Macam memasukkan telur ke dalam kotak: bila kotak penuh, mula kotak baharu. Bahagi berulang dan simpan bakinya.', m: 'Baca baki dari BAWAH ke ATAS. Jangan terbalik!' },
      dualapan: { g: 'shuffle-tracks-button', s: 'Pengaturcara suka jalan pintas: 3 digit asas 2 jadi 1 digit asas 8. Cepat macam sihir!', m: 'Kumpulkan 3 digit dari kanan.' },
      tambah: { g: 'plus', s: 'Dalam asas 2, 1 + 1 bukan 2 tetapi 10. Pelik? Tonton dan kamu akan faham kenapa.', m: 'Perhatikan bila kita "bawa 1" ke kiri.' },
      tolak: { g: 'keycap-10', s: 'Meminjam dalam asas lain macam menukar wang syiling: satu tempat di kiri bernilai b di kanan.', m: 'Berapa nilai yang dipinjam dalam asas ini?' }
    },
    logik: {
      _: { g: 'thinking-face', n: 'Penaakulan Logik' },
      pernyataan: { g: 'speech-balloon', s: 'Detektif hanya percaya ayat yang boleh disemak benar atau palsu. Soalan dan arahan bukan petunjuk!', m: 'Cuba teka: pernyataan atau bukan, sebelum jawapan keluar.' },
      majmuk: { g: 'light-bulb', s: 'Lampu bilik darjah menyala bila suis 1 DAN suis 2 dihidupkan? Atau cukup salah satu? Itulah "dan" lawan "atau".', m: 'Bila "atau" jadi palsu? Cari kesnya.' },
      implikasi: { g: 'right-arrow', s: 'Cikgu berkata: "Jika kamu siap kerja rumah, maka kamu boleh rehat." Bilakah cikgu dikira mungkir janji?', m: 'Akas, songsangan atau kontrapositif: yang manakah sentiasa sama nilai dengan implikasi?' },
      hujah: { g: 'balance-scale', s: 'Peguam di mahkamah guna hujah deduktif: daripada peraturan umum kepada kes khusus.', m: 'Kenal pasti bentuk I, II atau III.' },
      induktif: { g: 'magnifying-glass-tilted-right', s: 'Saintis melihat corak daripada beberapa ujian, kemudian membuat kesimpulan umum.', m: 'Cari corak dan tulis dalam sebutan n.' }
    },
    set: {
      _: { g: 'red-circle', n: 'Operasi Set' },
      persilangan: { g: 'puzzle-piece', s: 'Siapa dalam kelas yang ahli kelab bola DAN kelab catur? Mereka berada di kawasan bertindih.', m: 'Lihat kawasan mana yang menyala untuk ∩.' },
      kesatuan: { g: 'people-hugging', s: 'Jemput semua ahli dua kelab ke satu parti. Kawan yang sama hanya dijemput sekali.', m: 'Kenapa bahagian tengah tidak boleh dikira dua kali?' },
      gabung: { g: 'shuffle-tracks-button', s: 'Macam resipi: buat yang dalam kurungan dahulu, baru gabung yang lain.', m: 'Ramal kawasan berlorek sebelum animasi menunjukkannya.' },
      bilangan: { g: 'busts-in-silhouette', s: 'Penganjur sukan sekolah perlu tahu berapa murid ikut dua acara. Gambar rajah Venn menjawabnya.', m: 'Isi bahagian tengah dahulu, kemudian bahagian "sahaja".' }
    },
    rangkaian: {
      _: { g: 'world-map', n: 'Rangkaian dalam Teori Graf' },
      darjah: { g: 'round-pushpin', s: 'Peta Waze dan Google Maps sebenarnya graf: simpang ialah bucu, jalan ialah tepi.', m: 'Kira darjah setiap bucu. Jumlahnya mesti 2 × bilangan tepi.' },
      lukis: { g: 'pencil', s: 'Media sosial ialah rangkaian: setiap akaun bucu, setiap "kawan" ialah tepi.', m: 'Lukis graf daripada senarai pasangan bucu.' },
      terarah: { g: 'right-arrow', s: 'Jalan sehala di bandar dan "follow" di media sosial ada arah. Itulah graf terarah.', m: 'Perhatikan anak panah: dari mana ke mana?' },
      laluan: { g: 'motorway', s: 'Penghantar makanan mahu jalan paling cepat supaya makanan masih panas.', m: 'Jumlahkan pemberat setiap laluan dan pilih yang paling kecil.' },
      pokok: { g: 'deciduous-tree', s: 'TNB mahu sambung elektrik ke semua rumah dengan kabel paling pendek. Jawapannya ialah pokok.', m: 'Pastikan tiada litar terbentuk.' }
    },
    ketaksamaan: {
      _: { g: 'shopping-cart', n: 'Ketaksamaan Linear' },
      kata: { g: 'speech-balloon', s: 'Iklan berkata "selebih-lebihnya RM20" dan "sekurang-kurangnya 5 orang". Setiap frasa ada simbolnya.', m: 'Sebut simbol sebelum animasi menukarnya.' },
      titik: { g: 'round-pushpin', s: 'Garis lurus macam pagar yang membahagi padang kepada dua. Setiap titik berada di sebelah atas, di sebelah bawah atau tepat pada pagar.', m: 'Teka kedudukan setiap titik sebelum animasi mengiranya.' },
      satu: { g: 'paintbrush', s: 'Kawasan berlorek ialah semua jawapan yang dibenarkan, macam zon selamat dalam permainan.', m: 'Uji titik (0, 0) untuk tentukan sebelah mana dilorek.' },
      sistem: { g: 'puzzle-piece', s: 'Syarat masuk pertandingan: umur, markah DAN kehadiran. Rantau sepunya ialah murid yang lulus SEMUA syarat.', m: 'Lihat rantau mengecil bila setiap syarat ditambah.' },
      cerita: { g: 'busts-in-silhouette', s: 'Kantin mahu untung tetapi bajet terhad. Ketaksamaan membantu membuat keputusan.', m: 'Tukar ayat situasi kepada ketaksamaan.' }
    },
    gerakan: {
      _: { g: 'automobile', n: 'Graf Gerakan' },
      jarak: { g: 'straight-ruler', s: 'Aplikasi e-hailing menjejak perjalanan kereta. Graf jarak-masa menceritakan bila kereta bergerak dan bila berhenti.', m: 'Garis mendatar bermaksud apa? Teka dahulu.' },
      laju: { g: 'racing-car', s: 'Pelumba F1 memecut, laju tetap dan brek sebelum selekoh. Graf laju-masa menunjukkan semuanya.', m: 'Cari bahagian pecutan, laju seragam dan nyahpecutan.' },
      dua: { g: 'left-right-arrow', s: 'Satu perjalanan, dua graf. Garis mendatar dalam kedua-dua graf membawa maksud yang berbeza!', m: 'Bandingkan "berhenti" dengan "laju tetap".' },
      luas: { g: 'triangular-ruler', s: 'Juruterbang perlu tahu jarak landasan yang diperlukan untuk mendarat. Jawapannya ialah luas di bawah graf.', m: 'Pecahkan luas kepada segi tiga, segi empat tepat atau trapezium.' },
      purata: { g: 'stopwatch', s: 'Perjalanan balik kampung ada berhenti rehat. Laju purata mengira masa berhenti juga.', m: 'Lihat kereta pudar tiba serentak dengan kereta sebenar.' }
    },
    serakan: {
      _: { g: 'bar-chart', n: 'Sukatan Serakan Data Tak Terkumpul' },
      julat: { g: 'left-right-arrow', s: 'Pemilih pasukan bola jaring mahu pemain yang konsisten, bukan sekadar markah tinggi sekali-sekala.', m: 'Cari Q₁, Q₂ dan Q₃ dalam data yang sudah disusun.' },
      sisihan: { g: 'bullseye', s: 'Pemanah yang semua anak panahnya rapat di tengah ada sisihan piawai yang kecil.', m: 'Perhatikan jarak setiap data daripada min.' },
      jadual: { g: 'clipboard', s: 'Guru kelas merekod saiz kasut 40 murid. Jadual kekerapan memudahkan kiraan.', m: 'Darab nilai dengan kekerapan sebelum menjumlahkan.' },
      banding: { g: 'balance-scale', s: 'Dua pelari ada masa purata yang sama. Siapa yang lebih konsisten untuk dihantar ke MSSM?', m: 'Pilih set data yang σ lebih kecil.' },
      kesan: { g: 'control-knobs', s: 'Jika cikgu tambah 5 markah kepada semua murid, adakah markah menjadi lebih tersebar?', m: 'Teka: σ berubah atau tidak bila setiap data ditambah k?' }
    },
    kebarangkalian: {
      _: { g: 'game-die', n: 'Kebarangkalian Peristiwa Bergabung' },
      ruang: { g: 'game-die', s: 'Permainan papan guna dadu dan syiling serentak. Berapa banyak kesudahan yang mungkin?', m: 'Senaraikan semua pasangan sebelum mengira.' },
      bersandar: { g: 'candy', s: 'Ambil gula-gula dari balang dan tidak pulangkan. Peluang kali kedua sudah berubah!', m: 'Bandingkan kebarangkalian kedua: berubah atau sama?' },
      pokok: { g: 'deciduous-tree', s: 'Ramalan cuaca dua hari boleh dilukis sebagai cabang-cabang pokok.', m: 'Darab sepanjang cabang, tambah antara cabang.' },
      eksklusif: { g: 'vertical-traffic-light', s: 'Lampu isyarat tidak boleh merah DAN hijau serentak. Itulah peristiwa saling eksklusif.', m: 'Bila perlu tolak bahagian sepunya?' }
    },
    kewangan: {
      _: { g: 'money-bag', n: 'Pengurusan Kewangan' },
      smart: { g: 'bullseye', s: '"Saya mahu kaya" bukan matlamat. "Simpan RM1 200 untuk telefon dalam 12 bulan" ialah matlamat SMART.', m: 'Semak setiap huruf S, M, A, R, T.' },
      proses: { g: 'repeat-button', s: 'Usahawan muda berjaya kerana merancang duit, bukan kerana nasib.', m: 'Ingat 5 langkah mengikut urutan.' },
      aliran: { g: 'money-with-wings', s: 'Duit masuk lebih atau duit keluar lebih? Aliran tunai memberi tahu sama ada poket "sihat".', m: 'Kira pendapatan − perbelanjaan. Positif atau negatif?' },
      pelan: { g: 'clipboard', s: 'Rancang belanja bulanan macam pengurus pasukan bola merancang taktik.', m: 'Asingkan perbelanjaan tetap dan tidak tetap.' },
      simpan: { g: 'money-bag', s: 'Mahu beli kasut sukan baharu? Kira berapa perlu disimpan setiap bulan.', m: 'Kos matlamat ÷ bilangan bulan = simpanan sebulan.' }
    },
    // ---------- TINGKATAN 5 ----------
    ubahan: {
      _: { g: 'chart-increasing', n: 'Ubahan' },
      langsung: { g: 'up-arrow', s: 'Makin banyak jam kerja sambilan, makin banyak gaji. Dua kuantiti naik bersama.', m: 'Perhatikan nisbah y ÷ x yang sentiasa sama.' },
      songsang: { g: 'up-down-arrow', s: 'Makin ramai kawan menolong mengecat dinding, makin cepat siap. Satu naik, satu turun.', m: 'Semak hasil darab x × y yang sentiasa sama.' },
      satu: { g: 'pencil', s: 'Tukang roti tahu berapa tepung untuk 10 biji kek. Untuk 25 biji? Ubahan menjawabnya.', m: 'Cari k dahulu, kemudian kuantiti yang ditanya.' },
      banyak: { g: 'puzzle-piece', s: 'Masa menyiapkan projek bergantung pada saiz projek DAN bilangan pekerja serentak.', m: 'Tentukan kuantiti mana langsung, mana songsang.' }
    },
    matriks: {
      _: { g: 'input-numbers', n: 'Matriks' },
      tambah: { g: 'plus', s: 'Kedai menyusun jualan minggu ini dan minggu lepas dalam jadual. Tambah matriks = jumlah jualan.', m: 'Pastikan peringkat kedua-dua matriks sama.' },
      skalar: { g: 'keycap-10', s: 'Semua harga naik dua kali ganda semasa musim perayaan? Darab setiap unsur dengan nombor yang sama.', m: 'Darab SETIAP unsur, jangan tertinggal satu.' },
      darab: { g: 'handshake', s: 'Baris "bersalam" dengan lajur. Cara ini digunakan dalam grafik permainan video!', m: 'Ikut gerakan baris × lajur, kemudian tambah.' },
      songsang: { g: 'counterclockwise-arrows-button', s: 'Kod rahsia boleh "dibuka" dengan matriks songsang.', m: 'Ingat: kanan tukar tempat, kiri tukar tanda.' },
      kaedah: { g: 'key', s: 'Kaunter tiket menjual tiket dewasa dan kanak-kanak. Matriks menyelesaikan dua persamaan serentak.', m: 'Susun persamaan dalam bentuk AX = B.' }
    },
    insurans: {
      _: { g: 'umbrella', n: 'Matematik Pengguna: Insurans' },
      konsep: { g: 'umbrella', s: 'Insurans macam payung: kita bawa setiap hari, dan sangat berguna pada hari hujan.', m: 'Siapa penanggung insurans, siapa pemegang polisi?' },
      premium: { g: 'heart-suit', s: 'Kenapa premium orang muda lebih murah? Jadual kadar premium menjawabnya.', m: 'Premium = (nilai muka ÷ RM1 000) × kadar.' },
      motor: { g: 'automobile', s: 'Kereta baharu ayah perlu insurans sebelum boleh bergerak di jalan raya.', m: 'Bezakan polisi komprehensif dan pihak ketiga.' },
      tarif: { g: 'receipt', s: 'Pemandu berhemah dapat NCD, iaitu diskaun premium. Berbaloi memandu dengan selamat!', m: 'Tolak NCD selepas kira premium asas.' },
      deduktibel: { g: 'scissors', s: 'Bila kereta rosak, pemegang polisi bayar sedikit dahulu. Itulah deduktibel.', m: 'Kerugian − deduktibel = bayaran syarikat insurans.' },
      koinsurans: { g: 'handshake', s: 'Insurans rumah yang tidak cukup nilai? Ko-insurans memotong pampasan.', m: 'Semak sama ada jumlah insurans cukup.' }
    },
    cukai: {
      _: { g: 'receipt', n: 'Percukaian' },
      kenal: { g: 'classical-building', s: 'Jalan raya, sekolah dan hospital dibina dengan wang cukai. Kamu pun bayar cukai jualan semasa membeli!', m: 'Padankan setiap cukai dengan pihak yang mengutipnya.' },
      bercukai: { g: 'scissors', s: 'Tidak semua gaji dicukai. Pelepasan dan pengecualian "menggunting" pendapatan dahulu.', m: 'Tolak pengecualian dan pelepasan untuk dapat PB.' },
      kadar: { g: 'money-bag', s: 'Cukai pendapatan diisi macam baldi bertingkat: setiap baldi ada kadarnya sendiri.', m: 'Perhatikan baldi mana yang terakhir diisi.' },
      pcb: { g: 'balance-scale', s: 'Gaji dipotong setiap bulan (PCB). Pada akhir tahun, ada yang dapat wang balik!', m: 'Bandingkan PCB setahun dengan cukai sebenar.' },
      lain: { g: 'automobile', s: 'Cukai jalan, cukai pintu dan cukai tanah: setiap rumah dan kereta ada cukainya.', m: 'Kenal pasti asas pengiraan setiap cukai.' }
    },
    transformasi: {
      _: { g: 'mirror', n: 'Kekongruenan, Pembesaran dan Gabungan Transformasi' },
      translasi: { g: 'right-arrow', s: 'Bidak catur menggelongsor di atas papan tanpa berpusing. Itulah translasi.', m: 'Kira unit ke kanan/kiri, kemudian ke atas/bawah.' },
      pantulan: { g: 'mirror', s: 'Lihat cermin: imej sama saiz tetapi terbalik kiri-kanan. Tulisan AMBULANS di depan van pun ditulis terbalik!', m: 'Jarak objek ke cermin = jarak imej ke cermin.' },
      putaran: { g: 'ferris-wheel', s: 'Kipas siling dan roda Ferris berputar pada satu pusat.', m: 'Kenal pasti pusat, sudut dan arah putaran.' },
      pembesaran: { g: 'magnifying-glass-tilted-right', s: 'Zoom gambar di telefon ialah pembesaran: bentuk sama, saiz berubah.', m: 'Lihat garis unjuran dari pusat dan faktor skala k.' },
      gabungan: { g: 'footprints', s: 'Tarian ada langkah berturutan. Dalam AB, langkah B dibuat dahulu!', m: 'Bandingkan AB dengan BA: sama atau berbeza?' }
    },
    trigonometri: {
      _: { g: 'ferris-wheel', n: 'Nisbah dan Graf Fungsi Trigonometri' },
      bina: { g: 'ferris-wheel', s: 'Duduk di roda Ferris: ketinggian kamu naik dan turun berulang. Graf sin lahir daripada putaran ini.', m: 'Perhatikan titik pada bulatan dan titik pada graf bergerak serentak.' },
      a: { g: 'up-down-arrow', s: 'Ombak besar dan ombak kecil: a menentukan ketinggian ombak (amplitud).', m: 'Bandingkan nilai maksimum graf asal dengan graf baharu.' },
      b: { g: 'left-right-arrow', s: 'Bunyi nada tinggi gelombangnya lebih rapat. Begitu juga b merapatkan graf.', m: 'Kira tempoh: 360° ÷ b.' },
      c: { g: 'water-wave', s: 'Air pasang menaikkan seluruh permukaan laut. c menaikkan seluruh graf.', m: 'Lihat garis tengah graf beranjak.' },
      abc: { g: 'control-knobs', s: 'Jurutera bunyi memutar tiga tombol serentak. Mari gabungkan a, b dan c.', m: 'Lihat graf berubah satu langkah demi satu: a, kemudian b, kemudian c.' }
    },
    terkumpul: {
      _: { g: 'chart-increasing', n: 'Sukatan Serakan Data Terkumpul' },
      histogram: { g: 'bar-chart', s: 'Doktor klinik kesihatan mengumpul data tinggi murid dalam selang kelas untuk melihat corak.', m: 'Lebar bar = saiz selang kelas.' },
      bentuk: { g: 'water-wave', s: 'Markah peperiksaan yang terlalu senang atau terlalu susah menghasilkan bentuk taburan yang berbeza.', m: 'Kenal pasti: simetri, pencong ke kiri atau pencong ke kanan?' },
      ogif: { g: 'chart-increasing', s: 'Ogif membantu menjawab soalan seperti "berapa murid dapat kurang daripada 50 markah?"', m: 'Baca Q₁, median dan Q₃ daripada paksi kekerapan longgokan.' },
      sisihan: { g: 'bullseye', s: 'Kilang perlu produk yang saiznya konsisten. Sisihan piawai yang kecil bermaksud kualiti seragam.', m: 'Guna titik tengah kelas sebagai x.' }
    },
    pemodelan: {
      _: { g: 'robot', n: 'Pemodelan Matematik' },
      kitaran: { g: 'repeat-button', s: 'Ahli sains data meramal cuaca, harga dan populasi dengan model matematik.', m: 'Ingat 6 langkah pemodelan mengikut urutan.' },
      beras: { g: 'shopping-cart', s: 'Beras lebih murah di kedai yang jauh, tetapi petrol perlu dibayar juga. Model matematik membantu kita membuat pilihan.', m: 'Bandingkan jimat harga beras (S) dengan tambahan kos petrol (T).' },
      jenis: { g: 'chart-increasing', s: 'Ada corak yang naik sekata, ada yang melengkung, ada yang meletup! Kenali tiga bentuk model.', m: 'Padankan corak data dengan bentuk graf.' },
      linear: { g: 'automobile', s: 'Lebih jauh kereta bergerak, lebih banyak petrol digunakan. Berapa liter perlu diisi sebelum balik kampung?', m: 'Cari k dahulu, kemudian guna model y = kx.' },
      kuadratik: { g: 'water-wave', s: 'Air pancut di taman membentuk lengkungan parabola.', m: 'Kenal pasti titik maksimum dalam model.' },
      eksponen: { g: 'money-bag', s: 'Bakteria membiak dua kali ganda dan simpanan tumbuh dengan faedah kompaun. Itulah pertumbuhan eksponen.', m: 'Perhatikan bagaimana pertumbuhan makin laju.' }
    }
  };
  // Nama dalaman animasi kadang-kadang berbeza daripada data-anim.
  G.TARIKAN_DATA.trig = G.TARIKAN_DATA.trigonometri;
  G.TARIKAN_DATA.mat = G.TARIKAN_DATA.matriks;
  G.TARIKAN_DATA.kua = G.TARIKAN_DATA.kuadratik;
  G.TARIKAN_DATA.ger = G.TARIKAN_DATA.gerakan;
})(typeof window !== 'undefined' ? window : globalThis);
