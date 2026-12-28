// ====== SEMUA ISI WEBSITE ADA DI SINI ======
const SITE = 'https://raflimusthofa.github.io/';
const CONFIG = {
  name: 'Rafli Musthofa', initials: 'RM.',
  roleLeft: 'Fullstack Developer', roleRight: 'Android & AI Builder',
  cv: '',                       // isi mis. 'cv.pdf' -> tombol navbar otomatis jadi "CV ↓"
  email: 'raflimusthofa9@gmail.com', ig: 'msthofaa_', github: 'raflimusthofa',
  city: 'Banyuwangi, Indonesia',
  bio: ['Halo, saya Rafli, mahasiswa Teknik Informatika di Unmuh Jember. Saya senang membuat website dan aplikasi Android yang berangkat dari kebutuhan nyata di sekitar saya, dari kasir kedai sampai website pondok pesantren.',
        'Biasanya saya mengerjakan semuanya sendiri, mulai dari tampilan hingga database-nya. Saya masih terus belajar, dan proyek-proyek di bawah ini adalah bagian dari proses itu.'],
  education: [['S1 Teknik Informatika', 'Universitas Muhammadiyah Jember', '2024 - Sekarang']],
  skills: ['Laravel', 'React', 'Node.js', 'PHP', 'Flutter', 'Java', 'Kotlin', 'TypeScript', 'Python', 'MySQL', 'REST API', 'UI/UX'],
  tools: ['Figma', 'VS Code', 'Android Studio', 'Git', 'GitHub', 'Termux', 'Linux'],
  focus: [['Website & Web App', 'Laravel, PHP, Node.js, React', '13 proyek'],
          ['Aplikasi Android', 'Java native, WebView, Flutter', '7 aplikasi'],
          ['Desain UI/UX', 'Dari wireframe sampai prototipe', 'Figma']],
  software: ['PHP', 'JS', 'TS', 'PY', 'JV', 'KT', 'SQL', 'GIT', 'FIG'],
};

// kartu yang bergeser ke samping: gambar, keterangan kecil, judul, lebar
const HIGHLIGHTS = [
  { mosaic: 1, meta: '2026 · Web & Android', title: '20 proyek yang sudah dibuat' },
  { img: 'w-howhy', meta: 'AI Platform', title: 'HoWhy AI Assistant' },
  { img: 'w-sispena', meta: 'LSP BPPP Banyuwangi', title: 'SISPENA Sertifikasi Profesi' },
  { img: 'w-kedaighani', meta: 'Point of Sale · v3.3.0', title: 'Kasir Kedai Ghani' },
  { img: 'w-unitip', meta: 'Proyek Tim · Laravel', title: 'UniTip Penitipan Mahasiswa' },
  { img: 'w-eastjava', meta: 'UAS Pemrograman Web Lanjut', title: 'Explore EastJava' },
  { img: 'w-soramask', meta: 'Toko Online', title: 'SoRa Mask by Pama' },
  { img: 'w-javaheritagepath', meta: 'Tour & Travel', title: 'Java Heritage Path' },
  { img: 'w-pesantren', meta: 'Website Institusi', title: 'PP Hidayatul Mubtadi-in',
    url: 'pphidayatulmubtadiin.com', desc: 'Website resmi pondok pesantren di Jember.', tags: ['Institusi', 'Pesantren'], link: 'https://pphidayatulmubtadiin.com' },
];

const APPS = [
  { name: 'LAGZERO', chip: 'Asisten Gaming Android', icon: 'bolt', color: '#19c45a', screen: 'a-lagzero', bar: '#080a09', shots: 's-lagzero',
    about: ['Mengukur ping, jitter, packet loss, kecepatan internet, suhu baterai, dan RAM secara nyata, tanpa angka palsu.', 'Dibuat dengan Java native dan WebView yang dihubungkan lewat bridge JavaScript.'],
    label: 'Status:', text: 'Versi 1.8.0, hanya 84 KB, jalan di Android 7 ke atas.',
    tags: ['Java', 'WebView', 'JavaScript'], apk: SITE + 'apk/LAGZERO.apk', apkInfo: 'v1.8.0 · 84 KB', link: 'demo/lagzero/index.html', repo: 'lagzero' },
  { name: 'DRAFTPICK', chip: 'Asisten Draft MLBB', icon: 'sword', color: '#3d7bff', screen: 'a-draftpick', bar: '#0d1120', shots: 's-draftpick',
    about: ['Menghitung perkiraan peluang menang setiap kali hero dipilih, lalu menyarankan pick dan ban berikutnya lengkap dengan alasannya.', 'Aplikasi ini tidak berafiliasi dengan Moonton.'],
    label: 'Data:', text: 'Statistik 133 hero di enam tingkat rank, bisa diperbarui langsung dari aplikasi.',
    tags: ['Java', 'IndexedDB', 'Statistik'], apk: SITE + 'apk/DraftPick.apk', apkInfo: 'v1.4.0 · 516 KB', link: 'demo/draftpick/index.html?demo=1', repo: 'draftpick' },
  { name: 'FINORA', chip: 'Pencatat Keuangan', icon: 'wallet', color: '#3f9d6c', screen: 'a-finora', bar: '#f5f6f1', shots: 's-finora',
    about: ['Catat pemasukan dan pengeluaran, atur anggaran per kategori dengan peringatan, lalu lihat arus kasnya dalam grafik.', 'Datanya tersimpan offline di HP dengan SQLite.'],
    label: 'Dibuat dengan:', text: 'Flutter, Riverpod, dan Material 3, lengkap dengan mode terang dan gelap.',
    tags: ['Flutter', 'Riverpod', 'SQLite'], apk: 'https://github.com/raflimusthofa/finora/releases/latest/download/FINORA.apk', apkInfo: 'v1.0.0 · 20 MB', link: 'demo/finora/index.html', repo: 'finora' },
  { name: 'PATUNGAN', chip: 'Split Bill App', icon: 'coins', color: '#e8b33a', screen: 'a-patungan', bar: '#f4f2ee', shots: 's-patungan',
    about: ['Catat pengeluaran bersama saat trip, di kos, atau nongkrong, lalu aplikasi menghitung siapa transfer ke siapa.', 'Bisa dibagi rata, per nominal, atau per porsi.'],
    label: 'Algoritma:', text: 'Jumlah transfer dibuat sesedikit mungkin supaya tidak bolak-balik.',
    tags: ['Flutter', 'SQLite', 'Algoritma'], apk: 'https://github.com/raflimusthofa/arenix/releases/latest/download/Patungan.apk', apkInfo: 'v1.0.0 · 20 MB', link: 'demo/patungan/index.html', repo: 'arenix' },
  { name: 'LOKALIN', chip: 'Etalase UMKM Lokal', icon: 'store', color: '#c65f30', screen: 'a-lokalin', bar: '#221c17', shots: 's-lokalin',
    about: ['Tempat mendaftarkan dan mencari UMKM di sekitar, mulai dari batik, kuliner, kopi, sampai kerajinan.', 'Pembeli bisa langsung menghubungi penjual lewat WhatsApp. Data UMKM di dalamnya masih contoh.'],
    label: 'Alur:', text: 'Pemilik usaha mengisi profil dan katalog lewat formulir 4 langkah.',
    tags: ['Flutter', 'Material 3', 'Dart'], apk: 'https://github.com/raflimusthofa/lokalin/releases/latest/download/LOKALIN.apk', apkInfo: 'v1.0.0 · 18 MB', link: 'demo/lokalin/index.html', repo: 'lokalin' },
  { name: 'SIBERSIH', chip: 'PWA Kampus UIMSYA', icon: 'leaf', color: '#1f9a4b', screen: 'a-sibersih', bar: '#0d6233',
    about: ['Tempat sampah penuh? Pindai QR-nya dan laporan langsung masuk, lengkap dengan foto bukti.', 'Tetap jalan saat offline, datanya terkirim sendiri begitu online lagi.'],
    label: 'Untuk pengelola:', text: 'Dashboard berisi grafik, peta kondisi, dan ekspor CSV.',
    tags: ['React', 'Supabase', 'PWA'], site: 'https://sampah-kampus.vercel.app', repo: 'sampah-kampus' },
  { name: 'DYNAMIC ISLAND', chip: 'Android System UI', icon: 'pill', color: '#8b5cf6', island: 1,
    about: ['Pil hitam di sekitar kamera yang melebar saat notifikasi masuk dan bisa ditekan, dibuat untuk Poco F7.', 'Sembunyi otomatis saat bermain game atau menonton video.'],
    label: 'Status:', text: 'APK terbaru dibangun otomatis lewat GitHub Actions.',
    tags: ['Java', 'Accessibility', 'Overlay'], apk: 'https://github.com/raflimusthofa/DynamicIsland/releases/latest/download/DynamicIsland.apk', apkInfo: 'Android 8+', repo: 'DynamicIsland' },
];

const WEBS = [
  { img: 'w-howhy', a: 'HoWhy', b: 'AI', url: 'howhyai.me', desc: 'Platform AI multi-model dalam satu akun: chat, merangkum dokumen, bantuan coding, sampai ngobrol lewat suara.', tags: ['AI', 'Node.js', 'MySQL'], link: 'https://howhyai.me' },
  { img: 'w-sispena', a: 'SIS', b: 'PENA', url: 'bpppbanyuwangi.com/sispena', desc: 'Sistem informasi sertifikasi profesi kelautan dan perikanan: lacak status dengan NIK, cek sertifikat, dan daftar online.', tags: ['Web App', 'Database', 'Dark Mode'], link: 'https://bpppbanyuwangi.com/sispena/' },
  { img: 'w-kedaighani', a: 'Kedai', b: 'Ghani', url: 'kedaighani.web.id', desc: 'Kasir untuk warung makan: tekan menu, terima uang, cetak nota. Stok dan laporan tercatat otomatis.', tags: ['POS', 'PWA', 'Inventory'], link: 'https://kedaighani.web.id' },
  { img: 'w-unitip', a: 'Uni', b: 'Tip', url: 'unitip.ct.ws', desc: 'Penitipan barang untuk mahasiswa yang mudik, KKN, atau pindah kos, dengan biaya otomatis dan pengambilan lewat kode QR. Dikerjakan bertiga, saya memegang bagian tampilan.', tags: ['Laravel 13', 'MySQL', 'Tailwind', 'QR Code'], link: 'https://unitip.ct.ws' },
  { img: 'w-eastjava', a: 'Explore', b: 'EastJava', url: 'explore-eastjava', desc: 'Website paket wisata alam Jawa Timur dengan 47 destinasi, peta satelit, pemesanan online, dan dashboard admin.', tags: ['Laravel 12', 'MySQL', 'Tailwind'], link: SITE + 'demo/eastjava/', repo: 'explore-eastjava' },
  { img: 'w-soramask', a: 'SoRa', b: 'Mask', url: 'soramask', desc: 'Toko online masker beras dan kopi dengan kuis jenis kulit, voucher, dan pelacakan pesanan.', tags: ['Laravel 12', 'Chart.js', 'Blade'], link: SITE + 'demo/sora/', repo: 'soramask' },
  { img: 'w-simsurat', a: 'SIM', b: 'Surat', url: 'sim-surat', desc: 'Arsip surat masuk dan keluar dengan peran petugas dan pembaca, lampiran, pencarian, serta filter.', tags: ['Laravel 12', 'SQLite', 'Vite'], link: SITE + 'demo/simsurat/', repo: 'Projek_laravel' },
  { img: 'w-griya', a: 'Si', b: 'Griya', url: 'sigriya', desc: 'Sistem informasi klinik: janji temu, antrean, rekam medis, resep, sampai kasir. Masih terus saya kerjakan.', tags: ['Node.js', 'SQLite', 'RBAC'], link: SITE + 'demo/griya/', repo: 'griya' },
  { img: 'w-javaheritagepath', a: 'Java Heritage', b: 'Path', url: 'javaheritagepath.com', desc: 'Website agen tour dan travel: paket wisata Pulau Jawa, peta wilayah interaktif, 133 bahasa, pemesanan lewat WhatsApp, dan panel admin.', tags: ['PHP', 'SQLite', 'Multi-language'], link: 'https://javaheritagepath.com', repo: 'javaheritagepath' },
];
const WEBS_MORE = [
  ['Inventaris SMAN Ambulu', 'PHP native · aset sekolah', SITE + 'demo/inventaris/'],
  ['JekPin Si Pintar', 'Website layanan jasa', SITE + 'JekPinSiPintar/'],
  ['Trooper Banyuwangi', 'Website wisata jeep', SITE + 'wisata-banyuwangi/'],
  ['PP Hidayatul Mubtadi-in', 'Website pondok pesantren', 'https://pphidayatulmubtadiin.com'],
];

// sel ke-5 = bintang, sel ke-9 = foto yang membesar
const FACTS = [
  ['20', 'PROYEK', 'WEB & ANDROID', 'Semuanya bisa dibuka di halaman ini'],
  ['13', 'WEBSITE', 'DARI KASIR SAMPAI KLINIK', ''],
  ['7', 'APLIKASI', 'JAVA, FLUTTER & PWA', ''],
  ['133', 'HERO DIANALISIS', 'DRAFTPICK', 'Enam tingkat rank'],
  ['*'],
  ['35+', 'AI TOOLS', 'HOWHY AI', 'Dalam satu akun'],
  ['47', 'DESTINASI WISATA', 'EXPLORE EASTJAVA', '13 kabupaten/kota'],
  ['8', 'PERAN PENGGUNA', 'SIGRIYA', 'Hak akses dicek di server'],
];
const CASES = [
  { name: 'HOWHY AI', img: 'w-howhy', quote: '“Satu tempat untuk semua rasa penasaranmu.”', text: 'Chat, rangkum dokumen, bantuan coding, suara, hologram, sampai HoWhy Scholar untuk menulis skripsi dan jurnal dengan referensi terverifikasi.', foot: 'Node.js, Express, MySQL · Gemini, Claude, ChatGPT & OpenRouter', pics: ['w-howhy-2', 'w-howhy-3', 'w-howhy-4'] },
  { name: 'EXPLORE EASTJAVA', img: 'w-eastjava', quote: '“Dari Bromo sampai Gili Labak, tinggal pilih paket.”', text: 'Open trip atau private trip dengan harga bertingkat, unggah bukti transfer, e-voucher, ulasan, sampai laporan pendapatan untuk admin.', foot: 'Laravel 12, MySQL, Tailwind · UAS Pemrograman Web Lanjut', pics: ['w-eastjava-2', 'w-eastjava-3', 'w-eastjava-4'] },
  { name: 'JAVA HERITAGE PATH', img: 'w-javaheritagepath', quote: '“Pilih wilayah di peta, lihat paketnya, lalu pesan lewat WhatsApp.”', text: 'Website agen tour dengan peta wilayah interaktif, jadwal paket per hari, dan 133 bahasa. Tulisan, foto, paket, sampai testimoni bisa diganti sendiri lewat panel admin.', foot: 'PHP, SQLite, JavaScript · Dipakai klien di javaheritagepath.com', pics: ['w-javaheritagepath-2', 'w-javaheritagepath-3', 'w-javaheritagepath-4'] },
];

const SERVICES = [
  { title: 'WEB & BACKEND', chip: 'Laravel, Node.js & React', icon: 'laptop', about: 'Website yang cepat, responsif, dan rapi di HP maupun laptop, lengkap dengan database dan API-nya.',
    list: [['Sistem informasi', 'login, peran pengguna, laporan, ekspor data'], ['Toko & kasir', 'keranjang, stok, nota, verifikasi pembayaran'], ['Website profil', 'usaha, institusi, dan wisata'], ['PWA', 'bisa dipasang di HP seperti aplikasi']],
    grid: ['w-simsurat', 'w-inventaris', 'w-griya', 'w-sispena', 'w-soramask', 'w-kedaighani', 'w-simsurat-2', 'w-inventaris-2', 'w-griya-2'], pics: [['w-inventaris-3', 'Data ruang · Inventaris'], ['w-griya-3', 'Layanan · SIGRIYA'], ['w-simsurat-3', 'Detail surat · SIM-Surat']] },
  { title: 'WISATA & USAHA', chip: 'Website untuk usaha lokal', icon: 'rocket', about: 'Membantu usaha dan institusi di sekitar Banyuwangi dan Jember supaya mudah ditemukan orang.',
    list: [['Java Heritage Path', 'agen tour & travel'], ['Trooper', 'wisata jeep Banyuwangi'], ['JekPin', 'layanan jasa serba bisa'], ['PP Hidayatul Mubtadi-in', 'pondok pesantren di Jember']],
    grid: ['w-javaheritagepath', 'w-trooper', 'w-pesantren', 'w-jekpin', 'w-javaheritagepath-2', 'w-trooper-2', 'w-pesantren-2', 'w-eastjava-2', 'w-jekpin-2'], pics: [['w-javaheritagepath-3', 'Java Heritage Path'], ['w-pesantren-3', 'PP Hidayatul Mubtadi-in'], ['w-trooper-3', 'Trooper Banyuwangi']] },
];
const GALLERY = ['w-howhy', 'w-eastjava-3', 'w-trooper', 'w-soramask', 'w-unitip', 'w-javaheritagepath-4', 'w-sispena', 'w-pesantren', 'w-jekpin', 'w-kedaighani', 'w-eastjava', 'w-griya', 'w-trooper-4', 'w-soramask-3', 'w-inventaris', 'w-javaheritagepath', 'w-pesantren-4', 'w-simsurat', 'w-howhy-4', 'w-unitip-4', 'w-eastjava-4', 'w-soramask-4'];

// ====== CHAT DI HALAMAN AWAL ====== 'me' = pengunjung (kanan), 'r' = Rafli (kiri). img = nama gambar di folder img
const CHAT = [
  ['me', 'Halo, ini siapa ya?'],
  ['r', 'Halo! Saya Rafli Musthofa 👋'],
  ['me', 'Asalnya dari mana?'],
  ['r', 'Dari Banyuwangi, Jawa Timur.'],
  ['me', 'Kuliah di mana? Prodi apa?'],
  ['r', 'Prodi Teknik Informatika, Universitas Muhammadiyah Jember 🎓'],
  ['me', 'Biasanya bikin apa?'],
  ['r', 'Website dan aplikasi Android. Ini salah satunya:'],
  ['r', 'HoWhy AI, bisa dibuka di howhyai.me', 'w-howhy-s'],
  ['me', 'Wih, keren. Boleh lihat karya lainnya?'],
  ['r', 'Boleh banget, geser ke bawah ya 👇'],
];
const HOBBY = [
  { art: 'pubg', dev: 'KRAFTON / Level Infinite', name: 'PUBG Mobile', kind: 'Battle royale', text: 'Turun, cari loot, lalu bertahan sampai zona terakhir.' },
  { art: 'ml', dev: 'Moonton', name: 'Mobile Legends', kind: 'MOBA 5v5', text: 'Dari hobi ini lahir DraftPick, asisten draft hero buatan saya.' },
];
