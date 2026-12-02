/**
 * Portal Kampus Poliban — Main Interactive Script
 * Vanilla JavaScript (tanpa framework & tanpa PHP)
 * Mengelola data Program Studi, Berita Kampus, PMB, navigasi responsif,
 * pencarian, filter kategori, dan modal detail interaktif.
 */

(function () {
  'use strict';

  /* ========================================================================
     1. DATA ARRAY PROGRAM STUDI & BERITA KAMPUS (Sesuai Ketentuan Soal #4)
     ======================================================================== */

  const programStudiData = [
    {
      id: 'd3-teknik-informatika',
      kode: 'TI-D3-01',
      nama: 'D3 Teknik Informatika',
      jenjang: 'D3',
      labelJenjang: 'Diploma III',
      jurusan: 'Teknik Elektro & Informatika',
      akreditasi: 'Unggul',
      lamaStudi: '6 Semester (3 Tahun)',
      gelar: 'A.Md.Kom.',
      ikon: 'code',
      unggulan: true,
      deskripsi:
        'Mempersiapkan ahli madya terampil di bidang pengembangan aplikasi web, rekayasa perangkat lunak, dan infrastruktur jaringan komputer.',
      kompetensiUtama: [
        'Pengembangan aplikasi web dan mobile berbasis standar industri',
        'Administrasi jaringan komputer, cloud server, dan keamanan siber dasar',
        'Perancangan basis data relasional dan integrasi API terapan'
      ],
      prospekKarier: [
        'Software Developer',
        'Web & Mobile Engineer',
        'Network Administrator',
        'IT Support Specialist'
      ],
      keywords: 'teknik informatika perangkat lunak jaringan komputer web programming coding'
    },
    {
      id: 'd4-sistem-informasi-kota-cerdas',
      kode: 'SIKC-D4-02',
      nama: 'D4 Sistem Informasi Kota Cerdas',
      jenjang: 'D4',
      labelJenjang: 'Diploma IV',
      jurusan: 'Teknik Elektro & Informatika',
      akreditasi: 'Baik Sekali',
      lamaStudi: '8 Semester (4 Tahun)',
      gelar: 'S.Tr.Kom.',
      ikon: 'location_city',
      unggulan: true,
      deskripsi:
        'Mencetak sarjana terapan yang ahli merancang sistem informasi terintegrasi, analitik data perkotaan, dan layanan digital publik.',
      kompetensiUtama: [
        'Arsitektur sistem informasi enterprise dan layanan pemerintahan digital',
        'Integrasi Internet of Things (IoT) dan analitik data kota cerdas',
        'Manajemen proyek teknologi informasi dan tata kelola UI/UX'
      ],
      prospekKarier: [
        'System Analyst',
        'Smart City Solution Architect',
        'Data & BI Analyst',
        'IT Project Manager'
      ],
      keywords: 'sistem informasi kota cerdas smart city data analisis enterprise iot'
    },
    {
      id: 'd3-teknik-mesin',
      kode: 'TM-D3-03',
      nama: 'D3 Teknik Mesin',
      jenjang: 'D3',
      labelJenjang: 'Diploma III',
      jurusan: 'Teknik Mesin',
      akreditasi: 'Unggul',
      lamaStudi: '6 Semester (3 Tahun)',
      gelar: 'A.Md.T.',
      ikon: 'precision_manufacturing',
      unggulan: true,
      deskripsi:
        'Menguasai teknologi manufaktur CNC, pemeliharaan mesin industri, dan sistem mekanikal terapan dengan standar keselamatan kerja tinggi.',
      kompetensiUtama: [
        'Pemrograman dan pengoperasian mesin produksi CNC dan CAD/CAM',
        'Perawatan sistem mekanikal, hidrolik, pneumatik, dan alat berat',
        'Pengujian material serta penerapan standar K3 industri manufaktur'
      ],
      prospekKarier: [
        'Manufacturing Technician',
        'Maintenance Engineer',
        'CAD/CAM Designer',
        'Quality Control Inspector'
      ],
      keywords: 'teknik mesin manufaktur alat berat otomasi cnc mekanik'
    },
    {
      id: 'd4-rekayasa-jalan-jembatan',
      kode: 'TRKJJ-D4-04',
      nama: 'D4 Teknologi Rekayasa Konstruksi Jalan & Jembatan',
      jenjang: 'D4',
      labelJenjang: 'Diploma IV',
      jurusan: 'Teknik Sipil & Kebumian',
      akreditasi: 'Baik Sekali',
      lamaStudi: '8 Semester (4 Tahun)',
      gelar: 'S.Tr.T.',
      ikon: 'engineering',
      unggulan: false,
      deskripsi:
        'Fokus pada perencanaan infrastruktur transportasi, teknologi material konstruksi berkelanjutan, dan manajemen proyek sipil modern.',
      kompetensiUtama: [
        'Perancangan geometrik jalan raya dan struktur jembatan berbasis BIM',
        'Pengujian laboratorium beton, aspal, dan geoteknik lahan basah',
        'Estimasi biaya, pengendalian mutu, dan manajemen proyek konstruksi'
      ],
      prospekKarier: [
        'Highway & Bridge Engineer',
        'Site Manager Konstruksi',
        'BIM Coordinator',
        'Quantity Surveyor'
      ],
      keywords: 'teknik sipil konstruksi jalan jembatan infrastruktur proyek bim'
    },
    {
      id: 'd3-akuntansi',
      kode: 'AK-D3-05',
      nama: 'D3 Akuntansi',
      jenjang: 'D3',
      labelJenjang: 'Diploma III',
      jurusan: 'Akuntansi',
      akreditasi: 'Unggul',
      lamaStudi: '6 Semester (3 Tahun)',
      gelar: 'A.Md.Ak.',
      ikon: 'account_balance',
      unggulan: false,
      deskripsi:
        'Melatih penyusunan laporan keuangan berbasis standar akuntansi terkini, audit internal, serta sistem informasi perpajakan digital.',
      kompetensiUtama: [
        'Penyusunan laporan keuangan komersial dan sektor publik (SAK/SAP)',
        'Audit internal serta pengendalian sistem informasi akuntansi',
        'Perhitungan dan pelaporan perpajakan elektronik terpadu'
      ],
      prospekKarier: [
        'Staf Akuntansi & Keuangan',
        'Internal Auditor',
        'Tax Specialist',
        'Analis Anggaran Instansi'
      ],
      keywords: 'akuntansi keuangan audit perpajakan laporan pajak'
    },
    {
      id: 'd4-bisnis-digital',
      kode: 'BD-D4-06',
      nama: 'D4 Bisnis Digital',
      jenjang: 'D4',
      labelJenjang: 'Diploma IV',
      jurusan: 'Administrasi Bisnis',
      akreditasi: 'Baik Sekali',
      lamaStudi: '8 Semester (4 Tahun)',
      gelar: 'S.Tr.Bns.',
      ikon: 'trending_up',
      unggulan: false,
      deskripsi:
        'Mengintegrasikan strategi manajemen bisnis, analitik pemasaran digital, dan pengembangan model niaga elektronik yang adaptif.',
      kompetensiUtama: [
        'Strategi pemasaran digital, SEO/SEM, dan analitik perilaku konsumen',
        'Perancangan model bisnis e-commerce dan transformasi UMKM digital',
        'Manajemen operasional bisnis berbasis data dan CRM modern'
      ],
      prospekKarier: [
        'Digital Marketing Strategist',
        'E-Commerce Manager',
        'Business Development Analyst',
        'Product Operations Specialist'
      ],
      keywords: 'bisnis digital pemasaran niaga elektronik manajemen ecommerce'
    },
    {
      id: 'd3-teknik-listrik',
      kode: 'TL-D3-07',
      nama: 'D3 Teknik Listrik',
      jenjang: 'D3',
      labelJenjang: 'Diploma III',
      jurusan: 'Teknik Elektro & Informatika',
      akreditasi: 'Unggul',
      lamaStudi: '6 Semester (3 Tahun)',
      gelar: 'A.Md.T.',
      ikon: 'bolt',
      unggulan: false,
      deskripsi:
        'Menyiapkan teknisi ahli di bidang instalasi tenaga listrik industri, sistem otomasi PLC, dan pemeliharaan jaringan distribusi energi.',
      kompetensiUtama: [
        'Perancangan dan instalasi sistem tenaga listrik bangunan & industri',
        'Pemrograman PLC, kontrol motor listrik, dan panel distribusi',
        'Audit efisiensi energi serta pengenalan pembangkit energi terbarukan'
      ],
      prospekKarier: [
        'Electrical Maintenance Technician',
        'PLC & Automation Specialist',
        'Power Distribution Supervisor',
        'Inspektur Ketenagalistrikan'
      ],
      keywords: 'teknik listrik elektro tenaga energi plc otomasi instalasi'
    },
    {
      id: 'd4-teknologi-rekayasa-otomotif',
      kode: 'TRO-D4-08',
      nama: 'D4 Teknologi Rekayasa Otomotif',
      jenjang: 'D4',
      labelJenjang: 'Diploma IV',
      jurusan: 'Teknik Mesin',
      akreditasi: 'Baik Sekali',
      lamaStudi: '8 Semester (4 Tahun)',
      gelar: 'S.Tr.T.',
      ikon: 'directions_car',
      unggulan: false,
      deskripsi:
        'Mengembangkan keahlian diagnostik sistem kendaraan modern, elektronika otomotif, alat berat pertambangan, dan teknologi kendaraan listrik.',
      kompetensiUtama: [
        'Diagnostik sistem injeksi elektronik, ECU, dan kendaraan hibrida/listrik',
        'Manajemen bengkel modern dan pemeliharaan armada alat berat',
        'Rekayasa sistem keselamatan, emisi, dan efisiensi mesin otomotif'
      ],
      prospekKarier: [
        'Automotive Service Engineer',
        'Heavy Equipment Specialist',
        'Workshop Operations Manager',
        'Technical Trainer Otomotif'
      ],
      keywords: 'otomotif alat berat kendaraan listrik mesin ecu diagnostik'
    },
    {
      id: 'd3-administrasi-bisnis',
      kode: 'AB-D3-09',
      nama: 'D3 Administrasi Bisnis',
      jenjang: 'D3',
      labelJenjang: 'Diploma III',
      jurusan: 'Administrasi Bisnis',
      akreditasi: 'Unggul',
      lamaStudi: '6 Semester (3 Tahun)',
      gelar: 'A.Md.A.B.',
      ikon: 'business_center',
      unggulan: false,
      deskripsi:
        'Membekali mahasiswa keterampilan tata kelola perkantoran modern, korespondensi bisnis, pengadaan, dan manajemen sumber daya manusia.',
      kompetensiUtama: [
        'Manajemen perkantoran digital, kearsipan elektronik, dan kesekretariatan',
        'Administrasi ekspor-impor, logistik, dan pengadaan barang/jasa',
        'Komunikasi bisnis profesional dan pengelolaan layanan pelanggan'
      ],
      prospekKarier: [
        'Executive Secretary',
        'HR & General Affairs Officer',
        'Procurement Administrator',
        'Corporate Operations Coordinator'
      ],
      keywords: 'administrasi bisnis perkantoran manajemen sdm sekretaris logistik'
    }
  ];

  const beritaKampusData = [
    {
      id: 'berita-lab-inovasi',
      judul: 'Poliban Resmikan Laboratorium Inovasi Digital dan Kota Cerdas',
      kategori: 'Akademik',
      tanggal: '18 November 2026',
      penulis: 'Humas & Kerjasama Poliban',
      gambar: 'assets/images/berita-lab.jpg',
      altGambar: 'Mahasiswa Poliban berdiskusi di laboratorium inovasi digital',
      unggulan: true,
      ringkasan:
        'Fasilitas riset terbaru ini dilengkapi perangkat komputasi awan untuk mendukung proyek terapan mahasiswa informatika.',
      konten: [
        'Politeknik Negeri Banjarmasin resmi mengoperasikan Laboratorium Inovasi Digital dan Kota Cerdas di Gedung Kuliah Terpadu. Fasilitas ini dirancang sebagai ruang kolaborasi lintas program studi, khususnya bagi mahasiswa D3 Teknik Informatika dan D4 Sistem Informasi Kota Cerdas.',
        'Laboratorium ini dilengkapi dengan 48 stasiun kerja performa tinggi, perangkat simulasi Internet of Things (IoT), serta klaster server komputasi awan lokal untuk mendukung proyek akhir dan riset terapan bersama pemerintah daerah maupun mitra industri.'
      ]
    },
    {
      id: 'berita-kemitraan-industri',
      judul: 'Sinergi Kemitraan Industri Nasional untuk Program Magang Vokasi',
      kategori: 'Kemitraan',
      tanggal: '12 November 2026',
      penulis: 'Unit Kerjasama Industri',
      gambar: 'assets/images/berita-industri.jpg',
      altGambar: 'Praktikum mahasiswa teknik mesin di bengkel manufaktur',
      unggulan: true,
      ringkasan:
        'Lebih dari 40 perusahaan manufaktur dan energi menandatangani kerja sama penyerapan lulusan Teknik Mesin dan Elektro.',
      konten: [
        'Sebanyak 42 perusahaan nasional di sektor manufaktur, pertambangan, energi, dan teknologi informasi memperbarui nota kesepahaman program magang industri terstruktur bersama Politeknik Negeri Banjarmasin.',
        'Melalui skema magang satu hingga dua semester penuh, mahasiswa mendapatkan pendampingan langsung dari mentor industri serta peluang rekrutmen dini sebelum prosesi wisuda.'
      ]
    },
    {
      id: 'berita-wisuda-38',
      judul: 'Wisuda ke-38 Poliban Kukuhkan 1.120 Lulusan Siap Kerja',
      kategori: 'Kemahasiswaan',
      tanggal: '04 November 2026',
      penulis: 'Biro Akademik Poliban',
      gambar: 'assets/images/berita-wisuda.jpg',
      altGambar: 'Wisudawan Politeknik Negeri Banjarmasin merayakan kelulusan',
      unggulan: true,
      ringkasan:
        'Sebanyak 78% lulusan tahun ini telah memperoleh sertifikasi kompetensi profesi sebelum prosesi kelulusan berlangsung.',
      konten: [
        'Sidang Senat Terbuka Wisuda ke-38 Politeknik Negeri Banjarmasin mengukuhkan 1.120 lulusan program Diploma III dan Sarjana Terapan (Diploma IV) dari seluruh jurusan.',
        'Direktur Poliban menyampaikan bahwa 78% wisudawan telah mengantongi sertifikat kompetensi resmi dari BNSP melalui Lembaga Sertifikasi Profesi (LSP) Poliban sebagai bukti kesiapan bersaing di dunia kerja.'
      ]
    },
    {
      id: 'berita-pmb-2027',
      judul: 'Sosialisasi Jalur Seleksi Nasional dan Mandiri Poliban Tahun Akademik Baru',
      kategori: 'Akademik',
      tanggal: '28 Oktober 2026',
      penulis: 'Panitia PMB Poliban',
      gambar: 'assets/images/pmb-kampus.jpg',
      altGambar: 'Konsultasi pendaftaran mahasiswa baru di meja layanan kampus Poliban',
      unggulan: false,
      ringkasan:
        'Calon mahasiswa dapat memilih hingga dua program studi vokasi melalui jalur SNBP, SNBT, maupun Seleksi Mandiri Poliban.',
      konten: [
        'Politeknik Negeri Banjarmasin membuka layanan informasi terpadu bagi siswa SMA/SMK/MA sederajat mengenai tata cara pendaftaran jalur SNBP, SNBT, serta Seleksi Mandiri Vokasi.',
        'Tim sosialisasi juga menyediakan konsultasi pemilihan program studi dan informasi program beasiswa KIP-Kuliah maupun beasiswa mitra industri Kalimantan Selatan.'
      ]
    },
    {
      id: 'berita-inkubator-wirausaha',
      judul: 'Mahasiswa Poliban Raih Pendanaan Nasional Program Wirausaha Vokasi',
      kategori: 'Kemahasiswaan',
      tanggal: '19 Oktober 2026',
      penulis: 'Pusat Inkubator Bisnis',
      gambar: 'assets/images/tentang-poliban.jpg',
      altGambar: 'Mahasiswa Poliban berkolaborasi mengembangkan produk inovasi di ruang belajar',
      unggulan: false,
      ringkasan:
        'Lima tim mahasiswa lintas jurusan lolos pendanaan inovasi produk digital dan manufaktur tepat guna tingkat nasional.',
      konten: [
        'Lima tim mahasiswa dari Jurusan Administrasi Bisnis, Akuntansi, dan Teknik Elektro & Informatika berhasil meraih hibah pengembangan usaha rintisan vokasi.',
        'Produk yang dikembangkan meliputi sistem pemantauan kualitas air berbasis IoT serta platform pemasaran produk kerajinan lokal Kalimantan Selatan.'
      ]
    },
    {
      id: 'berita-kampus-hijau',
      judul: 'Modernisasi Gedung Kuliah Terpadu dan Kawasan Ramah Pejalan Kaki',
      kategori: 'Kemitraan',
      tanggal: '09 Oktober 2026',
      penulis: 'Bagian Umum & Sarpras',
      gambar: 'assets/images/hero-kampus.jpg',
      altGambar: 'Gedung utama kampus Politeknik Negeri Banjarmasin yang modern dan asri',
      unggulan: false,
      ringkasan:
        'Penataan lingkungan kampus mengutamakan aksesibilitas disabilitas, ruang terbuka hijau, dan efisiensi energi bangunan.',
      konten: [
        'Kawasan utama kampus Poliban di Jalan Brigjen H. Hasan Basri kini dilengkapi jalur pedestrian terpadu, ruang diskusi terbuka, serta panel surya pendukung penerangan area publik.',
        'Pembaruan infrastruktur ini menjadi bagian dari rencana strategis Poliban mewujudkan kampus vokasi modern yang nyaman, inklusif, dan berkelanjutan.'
      ]
    }
  ];

  const jalurPmbData = [
    {
      id: 'snbp',
      nama: 'SNBP (Seleksi Nasional Berdasarkan Prestasi)',
      badge: 'Jalur Prestasi',
      periode: 'Februari – Maret',
      biaya: 'Gratis (Ditanggung Pemerintah)',
      ikon: 'workspace_premium',
      deskripsi:
        'Seleksi nasional tanpa tes tertulis berdasarkan nilai rapor semester 1–5 dan prestasi akademik maupun non-akademik terbaik siswa SMA/SMK/MA.',
      persyaratan: [
        'Siswa kelas XII SMA/SMK/MA yang tercatat sebagai peserta eligible sekolah',
        'Memiliki akun SNPMB permanen yang telah diverifikasi',
        'Mengunggah portofolio prestasi (jika dimiliki)'
      ]
    },
    {
      id: 'snbt',
      nama: 'SNBT (Seleksi Nasional Berdasarkan Tes)',
      badge: 'Jalur UTBK',
      periode: 'Maret – Mei',
      biaya: 'Sesuai Ketentuan SNPMB',
      ikon: 'edit_document',
      deskripsi:
        'Seleksi nasional berbasis Ujian Tulis Berbasis Komputer (UTBK) yang mengukur potensi skolastik, literasi, dan penalaran matematika calon mahasiswa.',
      persyaratan: [
        'Lulusan SMA/SMK/MA sederajat maksimal 3 tahun terakhir atau Paket C',
        'Mengikuti UTBK pada pusat UTBK terdekat (termasuk lokasi ULM/Poliban)',
        'Memilih program studi D3 atau D4 Politeknik Negeri Banjarmasin'
      ]
    },
    {
      id: 'mandiri',
      nama: 'Seleksi Mandiri Vokasi Poliban',
      badge: 'Jalur Mandiri',
      periode: 'Mei – Juli',
      biaya: 'Rp 250.000',
      ikon: 'how_to_reg',
      deskripsi:
        'Jalur penerimaan langsung yang diselenggarakan oleh Politeknik Negeri Banjarmasin melalui tes potensi vokasi berbasis komputer dan wawancara minat.',
      persyaratan: [
        'Lulusan SMA/SMK/MA/MAK semua jurusan (batas usia sesuai ketentuan)',
        'Mengisi formulir pendaftaran daring dan memilih maksimal 2 program studi',
        'Mengikuti ujian seleksi komputer di kampus Poliban atau secara daring'
      ]
    }
  ];

  const faqPmbData = [
    {
      tanya: 'Apa perbedaan jenjang Diploma III (D3) dan Diploma IV (D4) di Poliban?',
      jawab:
        'Diploma III ditempuh selama 6 semester (3 tahun) dengan gelar Ahli Madya (A.Md.) yang berfokus pada penguasaan keterampilan teknis siap kerja. Diploma IV atau Sarjana Terapan ditempuh selama 8 semester (4 tahun) dengan gelar S.Tr. yang setara dengan S1 dalam KKNI, namun tetap mengedepankan porsi praktik terapan hingga 70%.'
    },
    {
      tanya: 'Apakah tersedia program beasiswa untuk mahasiswa baru Poliban?',
      jawab:
        'Ya. Politeknik Negeri Banjarmasin menyalurkan beasiswa KIP-Kuliah dari pemerintah, beasiswa prestasi akademik dan non-akademik, serta beasiswa dukungan mitra industri bagi mahasiswa yang memenuhi syarat.'
    },
    {
      tanya: 'Apakah lulusan SMK non-teknik bisa mendaftar ke program studi teknik?',
      jawab:
        'Calon mahasiswa dari SMA (IPA/IPS) maupun SMK berbagai jurusan dapat mendaftar pada seluruh program studi di Poliban sesuai ketentuan daya tampung dan hasil ujian seleksi masing-masing jalur.'
    },
    {
      tanya: 'Bagaimana cara memantau status pendaftaran setelah mengisi formulir?',
      jawab:
        'Setelah melakukan registrasi melalui portal PMB, pendaftar memperoleh nomor registrasi resmi untuk memantau jadwal ujian, lokasi ruang tes, dan pengumuman kelulusan secara langsung.'
    }
  ];

  /* ========================================================================
     2. HELPER UTILITIES
     ======================================================================== */

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProgramById(id) {
    return programStudiData.find(function (item) {
      return item.id === id;
    });
  }

  function getNewsById(id) {
    return beritaKampusData.find(function (item) {
      return item.id === id;
    });
  }

  function getQueryParam(key) {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get(key) || '';
    } catch (e) {
      return '';
    }
  }

  /* ========================================================================
     3. GLOBAL INTERACTION: STICKY HEADER & HAMBURGER MENU
     ======================================================================== */

  function initHeaderAndMobileNav() {
    var header = document.querySelector('.site-header');
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var mobilePanel = document.getElementById('mobile-menu-panel');
    var toggleIcon = document.getElementById('mobile-menu-icon');

    if (header) {
      var onScroll = function () {
        if (window.scrollY > 8) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (!toggleBtn || !mobilePanel) {
      return;
    }

    function setMenuOpen(open) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      if (toggleIcon) {
        toggleIcon.textContent = open ? 'close' : 'menu';
      }
      if (open) {
        mobilePanel.classList.remove('hidden');
        requestAnimationFrame(function () {
          mobilePanel.classList.remove('is-hidden');
        });
      } else {
        mobilePanel.classList.add('is-hidden');
        mobilePanel.classList.add('hidden');
      }
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    // Tutup drawer saat klik tautan di dalamnya
    var mobileLinks = mobilePanel.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    // Tutup drawer dengan tombol Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* ========================================================================
     4. MODAL DETAIL (PROGRAM STUDI, BERITA, & LAYANAN AKADEMIK)
     ======================================================================== */

  function ensureModalContainer() {
    var existing = document.getElementById('portal-modal-backdrop');
    if (existing) {
      return existing;
    }

    var backdrop = document.createElement('div');
    backdrop.id = 'portal-modal-backdrop';
    backdrop.className =
      'fixed inset-0 z-[100] hidden bg-light-primary/60 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto flex items-center justify-center';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'portal-modal-title');

    backdrop.innerHTML =
      '<div id="portal-modal-card" class="surface-enter relative w-full max-w-2xl bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-xl overflow-hidden my-auto">' +
      '  <div class="flex items-start justify-between gap-4 px-6 py-5 border-b border-light-outline-variant bg-light-surface">' +
      '    <div id="portal-modal-header-meta" class="flex flex-col gap-1.5"></div>' +
      '    <button id="portal-modal-close" type="button" aria-label="Tutup jendela detail" class="inline-flex items-center justify-center w-10 h-10 rounded text-light-on-surface bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change shrink-0">' +
      '      <span class="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>' +
      '    </button>' +
      '  </div>' +
      '  <div id="portal-modal-body" class="p-6 max-h-[70vh] overflow-y-auto"></div>' +
      '  <div id="portal-modal-footer" class="px-6 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-3"></div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var closeBtn = document.getElementById('portal-modal-close');
    closeBtn.addEventListener('click', closeModal);

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
        closeModal();
      }
    });

    return backdrop;
  }

  function closeModal() {
    var backdrop = document.getElementById('portal-modal-backdrop');
    if (!backdrop) return;
    backdrop.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openProgramModal(prodiId) {
    var prodi = getProgramById(prodiId);
    if (!prodi) return;

    var backdrop = ensureModalContainer();
    var headerMeta = document.getElementById('portal-modal-header-meta');
    var bodyEl = document.getElementById('portal-modal-body');
    var footerEl = document.getElementById('portal-modal-footer');

    var badgeClass =
      prodi.jenjang === 'D4'
        ? 'bg-light-primary text-light-on-primary'
        : 'bg-light-secondary-container text-light-on-secondary-container';

    headerMeta.innerHTML =
      '<div class="flex flex-wrap items-center gap-2">' +
      '  <span class="inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm ' +
      badgeClass +
      '">' +
      escapeHtml(prodi.labelJenjang) +
      '</span>' +
      '  <span class="font-mono text-mono-md text-light-secondary">' +
      escapeHtml(prodi.kode) +
      '</span>' +
      '</div>' +
      '<h2 id="portal-modal-title" class="font-headline text-headline-md text-light-primary">' +
      escapeHtml(prodi.nama) +
      '</h2>';

    var kompetensiHtml = prodi.kompetensiUtama
      .map(function (item) {
        return (
          '<li class="flex items-start gap-2.5">' +
          '  <span class="material-symbols-outlined text-title-md text-light-secondary mt-0.5 shrink-0" aria-hidden="true">check_circle</span>' +
          '  <span class="font-body text-body-sm text-light-on-surface-variant">' +
          escapeHtml(item) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    var karierHtml = prodi.prospekKarier
      .map(function (role) {
        return (
          '<span class="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">' +
          escapeHtml(role) +
          '</span>'
        );
      })
      .join('');

    bodyEl.innerHTML =
      '<div class="flex flex-col gap-6">' +
      '  <p class="font-body text-body-md text-light-on-surface-variant text-pretty">' +
      escapeHtml(prodi.deskripsi) +
      '</p>' +
      '  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
      '    <div class="p-4 rounded-md bg-light-surface border border-light-outline-variant">' +
      '      <span class="font-label text-label-sm text-light-outline block">Jurusan</span>' +
      '      <span class="font-title text-title-md text-light-primary">' +
      escapeHtml(prodi.jurusan) +
      '</span>' +
      '    </div>' +
      '    <div class="p-4 rounded-md bg-light-surface border border-light-outline-variant">' +
      '      <span class="font-label text-label-sm text-light-outline block">Akreditasi &amp; Gelar</span>' +
      '      <span class="font-title text-title-md text-light-primary">' +
      escapeHtml(prodi.akreditasi + ' (' + prodi.gelar + ')') +
      '</span>' +
      '    </div>' +
      '    <div class="p-4 rounded-md bg-light-surface border border-light-outline-variant sm:col-span-2">' +
      '      <span class="font-label text-label-sm text-light-outline block">Masa Studi Normal</span>' +
      '      <span class="font-title text-title-md text-light-primary">' +
      escapeHtml(prodi.lamaStudi) +
      '</span>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex flex-col gap-2.5">' +
      '    <h3 class="font-title text-title-md text-light-primary">Kompetensi Utama Lulusan</h3>' +
      '    <ul class="flex flex-col gap-2">' +
      kompetensiHtml +
      '</ul>' +
      '  </div>' +
      '  <div class="flex flex-col gap-2.5">' +
      '    <h3 class="font-title text-title-md text-light-primary">Prospek Karier</h3>' +
      '    <div class="flex flex-wrap gap-2">' +
      karierHtml +
      '</div>' +
      '  </div>' +
      '</div>';

    footerEl.innerHTML =
      '<button type="button" data-close-modal class="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change">Tutup</button>' +
      '<a href="pmb.html?prodi=' +
      encodeURIComponent(prodi.id) +
      '" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shadow-sm">' +
      '  <span>Daftar Program Studi Ini</span>' +
      '  <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>' +
      '</a>';

    footerEl.querySelector('[data-close-modal]').addEventListener('click', closeModal);

    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openNewsModal(newsId) {
    var news = getNewsById(newsId);
    if (!news) return;

    var backdrop = ensureModalContainer();
    var headerMeta = document.getElementById('portal-modal-header-meta');
    var bodyEl = document.getElementById('portal-modal-body');
    var footerEl = document.getElementById('portal-modal-footer');

    headerMeta.innerHTML =
      '<div class="flex flex-wrap items-center gap-2">' +
      '  <span class="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">' +
      escapeHtml(news.kategori) +
      '</span>' +
      '  <span class="font-label text-label-sm text-light-outline">' +
      escapeHtml(news.tanggal) +
      '</span>' +
      '</div>' +
      '<h2 id="portal-modal-title" class="font-headline text-headline-md text-light-primary text-balance">' +
      escapeHtml(news.judul) +
      '</h2>';

    var paragraphsHtml = news.konten
      .map(function (p) {
        return '<p class="font-body text-body-md text-light-on-surface-variant text-pretty">' + escapeHtml(p) + '</p>';
      })
      .join('');

    bodyEl.innerHTML =
      '<div class="flex flex-col gap-5">' +
      '  <div class="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-high">' +
      '    <img src="' +
      escapeHtml(news.gambar) +
      '" alt="' +
      escapeHtml(news.altGambar) +
      '" class="w-full h-64 object-cover">' +
      '  </div>' +
      '  <div class="flex items-center gap-2 text-light-secondary">' +
      '    <span class="material-symbols-outlined text-body-md" aria-hidden="true">person</span>' +
      '    <span class="font-label text-label-sm">' +
      escapeHtml(news.penulis) +
      '</span>' +
      '  </div>' +
      '  <div class="flex flex-col gap-3">' +
      paragraphsHtml +
      '</div>' +
      '</div>';

    footerEl.innerHTML =
      '<button type="button" data-close-modal class="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">Tutup Berita</button>';

    footerEl.querySelector('[data-close-modal]').addEventListener('click', closeModal);

    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openInfoServiceModal(title, badge, description, points) {
    var backdrop = ensureModalContainer();
    var headerMeta = document.getElementById('portal-modal-header-meta');
    var bodyEl = document.getElementById('portal-modal-body');
    var footerEl = document.getElementById('portal-modal-footer');

    headerMeta.innerHTML =
      '<span class="inline-flex items-center self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">' +
      escapeHtml(badge) +
      '</span>' +
      '<h2 id="portal-modal-title" class="font-headline text-headline-md text-light-primary">' +
      escapeHtml(title) +
      '</h2>';

    var listHtml = points
      .map(function (pt) {
        return (
          '<li class="flex items-start gap-2.5">' +
          '  <span class="material-symbols-outlined text-title-md text-light-secondary mt-0.5 shrink-0" aria-hidden="true">check_circle</span>' +
          '  <span class="font-body text-body-sm text-light-on-surface-variant">' +
          escapeHtml(pt) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    bodyEl.innerHTML =
      '<div class="flex flex-col gap-4">' +
      '  <p class="font-body text-body-md text-light-on-surface-variant">' +
      escapeHtml(description) +
      '</p>' +
      '  <ul class="flex flex-col gap-2">' +
      listHtml +
      '</ul>' +
      '</div>';

    footerEl.innerHTML =
      '<button type="button" data-close-modal class="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">Mengerti</button>';

    footerEl.querySelector('[data-close-modal]').addEventListener('click', closeModal);

    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  /* ========================================================================
     5. RENDER KARTU PROGRAM STUDI & BERITA KAMPUS SECARA DINAMIS
     ======================================================================== */

  function createProgramCardHtml(prodi) {
    var badgeClass =
      prodi.jenjang === 'D4'
        ? 'bg-light-primary text-light-on-primary'
        : 'bg-light-secondary-container text-light-on-secondary-container';

    return (
      '<article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="program-card card-ambient card-ambient-hover bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-6 flex flex-col justify-between gap-6 h-full">' +
      '  <div class="flex flex-col gap-4">' +
      '    <header class="flex items-start justify-between gap-4">' +
      '      <div class="w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">' +
      '        <span class="material-symbols-outlined text-headline-md" aria-hidden="true">' +
      escapeHtml(prodi.ikon) +
      '</span>' +
      '      </div>' +
      '      <span data-design-text-token="label-sm" class="inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm ' +
      badgeClass +
      '">' +
      escapeHtml(prodi.labelJenjang) +
      '</span>' +
      '    </header>' +
      '    <div class="flex flex-col gap-2">' +
      '      <span class="font-mono text-mono-md text-light-secondary">' +
      escapeHtml(prodi.kode) +
      ' · ' +
      escapeHtml(prodi.jurusan) +
      '</span>' +
      '      <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-light-primary">' +
      escapeHtml(prodi.nama) +
      '</h3>' +
      '      <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant text-pretty">' +
      escapeHtml(prodi.deskripsi) +
      '</p>' +
      '    </div>' +
      '  </div>' +
      '  <footer class="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">' +
      '    <button type="button" data-open-prodi="' +
      escapeHtml(prodi.id) +
      '" class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded">' +
      '      <span data-design-text-token="label-lg">Lihat Detail</span>' +
      '      <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>' +
      '    </button>' +
      '    <span class="font-label text-label-sm text-light-outline">Akreditasi ' +
      escapeHtml(prodi.akreditasi) +
      '</span>' +
      '  </footer>' +
      '</article>'
    );
  }

  function createNewsCardHtml(news) {
    return (
      '<article data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="group card-ambient card-ambient-hover bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden flex flex-col h-full">' +
      '  <div class="relative overflow-hidden bg-light-surface-container-high h-48">' +
      '    <img src="' +
      escapeHtml(news.gambar) +
      '" alt="' +
      escapeHtml(news.altGambar) +
      '" loading="lazy" class="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105">' +
      '    <span class="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-lowest/95 text-light-primary font-label text-label-sm shadow-sm">' +
      escapeHtml(news.kategori) +
      '</span>' +
      '  </div>' +
      '  <div class="p-6 flex flex-col justify-between gap-4 flex-1">' +
      '    <div class="flex flex-col gap-2.5">' +
      '      <div class="flex items-center gap-2 text-light-secondary">' +
      '        <span class="material-symbols-outlined text-body-sm" aria-hidden="true">calendar_today</span>' +
      '        <span data-design-text-token="label-sm" class="font-label text-label-sm">' +
      escapeHtml(news.tanggal) +
      '</span>' +
      '      </div>' +
      '      <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-light-primary group-hover:text-light-secondary transition-colors duration-state-change text-balance">' +
      escapeHtml(news.judul) +
      '</h3>' +
      '      <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant text-pretty">' +
      escapeHtml(news.ringkasan) +
      '</p>' +
      '    </div>' +
      '    <div class="pt-3 border-t border-light-outline-variant">' +
      '      <button type="button" data-open-news="' +
      escapeHtml(news.id) +
      '" class="inline-flex items-center gap-1.5 font-label text-label-md text-light-secondary hover:text-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded">' +
      '        <span>Baca Selengkapnya</span>' +
      '        <span class="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  /* ========================================================================
     6. HALAMAN BERANDA (index.html)
     ======================================================================== */

  function initHomePage() {
    var featuredContainer = document.getElementById('featured-programs-grid');
    if (featuredContainer) {
      var featuredHtml = '';
      // Perulangan JavaScript menampilkan Program Studi Unggulan
      for (var i = 0; i < programStudiData.length; i++) {
        if (programStudiData[i].unggulan) {
          featuredHtml += createProgramCardHtml(programStudiData[i]);
        }
      }
      featuredContainer.innerHTML = featuredHtml;
    }

    var newsContainer = document.getElementById('latest-news-grid');
    var toggleAllNewsBtn = document.getElementById('toggle-all-news-btn');
    var newsCategoryBtns = document.querySelectorAll('.news-filter-chip');
    var showAllNews = false;
    var activeNewsCategory = 'all';

    function renderHomeNews() {
      if (!newsContainer) return;
      var filtered = [];
      for (var j = 0; j < beritaKampusData.length; j++) {
        var item = beritaKampusData[j];
        var matchCat = activeNewsCategory === 'all' || item.kategori === activeNewsCategory;
        if (matchCat) {
          filtered.push(item);
        }
      }

      var limit = showAllNews ? filtered.length : Math.min(3, filtered.length);
      var newsHtml = '';
      for (var k = 0; k < limit; k++) {
        newsHtml += createNewsCardHtml(filtered[k]);
      }
      newsContainer.innerHTML = newsHtml;

      if (toggleAllNewsBtn) {
        var btnText = toggleAllNewsBtn.querySelector('span[data-btn-label]');
        if (btnText) {
          btnText.textContent = showAllNews ? 'Tampilkan 3 Berita Utama' : 'Semua Berita';
        }
      }
    }

    if (newsContainer) {
      renderHomeNews();
    }

    if (toggleAllNewsBtn) {
      toggleAllNewsBtn.addEventListener('click', function () {
        showAllNews = !showAllNews;
        renderHomeNews();
      });
    }

    if (newsCategoryBtns.length > 0) {
      newsCategoryBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeNewsCategory = btn.getAttribute('data-news-category') || 'all';
          showAllNews = activeNewsCategory !== 'all';
          newsCategoryBtns.forEach(function (other) {
            var isSelected = other === btn;
            other.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
            if (isSelected) {
              other.classList.remove(
                'bg-light-surface-container-lowest',
                'text-light-on-surface',
                'border',
                'border-light-outline-variant'
              );
              other.classList.add('bg-light-primary', 'text-light-on-primary');
            } else {
              other.classList.remove('bg-light-primary', 'text-light-on-primary');
              other.classList.add(
                'bg-light-surface-container-lowest',
                'text-light-on-surface',
                'border',
                'border-light-outline-variant'
              );
            }
          });
          renderHomeNews();
        });
      });
    }
  }

  /* ========================================================================
     7. HALAMAN PROGRAM STUDI (prodi.html)
     ======================================================================== */

  function initProgramStudiPage() {
    var grid = document.getElementById('program-grid');
    if (!grid) return;

    var searchInput = document.getElementById('program-search-input');
    var searchForm = document.getElementById('program-search-form');
    var suggestionsBox = document.getElementById('search-suggestions-list');
    var filterButtons = document.querySelectorAll('.filter-chip');
    var countEl = document.getElementById('program-count');
    var emptyState = document.getElementById('program-empty-state');
    var resetBtn = document.getElementById('reset-filter-btn');

    var activeLevel = getQueryParam('jenjang') || 'all';
    if (searchInput && getQueryParam('q')) {
      searchInput.value = getQueryParam('q');
    }

    function updateFilterChipStyles() {
      filterButtons.forEach(function (btn) {
        var filterVal = btn.getAttribute('data-filter') || 'all';
        var isSelected = filterVal === activeLevel;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        if (isSelected) {
          btn.classList.remove(
            'bg-light-surface-container-lowest',
            'text-light-on-surface',
            'border',
            'border-light-outline-variant'
          );
          btn.classList.add('bg-light-primary', 'text-light-on-primary');
        } else {
          btn.classList.remove('bg-light-primary', 'text-light-on-primary');
          btn.classList.add(
            'bg-light-surface-container-lowest',
            'text-light-on-surface',
            'border',
            'border-light-outline-variant'
          );
        }
      });
    }

    function renderProgramGrid() {
      var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      var html = '';
      var count = 0;

      // Perulangan dinamis melalui array programStudiData
      for (var i = 0; i < programStudiData.length; i++) {
        var prodi = programStudiData[i];
        var matchesLevel = activeLevel === 'all' || prodi.jenjang === activeLevel;
        var haystack = (
          prodi.nama +
          ' ' +
          prodi.jurusan +
          ' ' +
          prodi.deskripsi +
          ' ' +
          prodi.keywords +
          ' ' +
          prodi.kode
        ).toLowerCase();
        var matchesQuery = !query || haystack.indexOf(query) !== -1;

        if (matchesLevel && matchesQuery) {
          html += createProgramCardHtml(prodi);
          count += 1;
        }
      }

      grid.innerHTML = html;

      if (countEl) {
        countEl.textContent = 'Menampilkan ' + count + ' dari ' + programStudiData.length + ' program studi';
      }

      if (emptyState) {
        if (count === 0) {
          emptyState.classList.remove('hidden');
        } else {
          emptyState.classList.add('hidden');
        }
      }
    }

    function renderSearchSuggestions() {
      if (!suggestionsBox || !searchInput) return;
      var query = searchInput.value.trim().toLowerCase();
      if (!query) {
        suggestionsBox.classList.add('hidden');
        searchInput.setAttribute('aria-expanded', 'false');
        suggestionsBox.innerHTML = '';
        return;
      }

      var matches = [];
      for (var i = 0; i < programStudiData.length; i++) {
        var p = programStudiData[i];
        if (p.nama.toLowerCase().indexOf(query) !== -1 || p.keywords.toLowerCase().indexOf(query) !== -1) {
          matches.push(p);
        }
        if (matches.length >= 4) break;
      }

      if (matches.length === 0) {
        suggestionsBox.classList.add('hidden');
        searchInput.setAttribute('aria-expanded', 'false');
        return;
      }

      suggestionsBox.innerHTML = matches
        .map(function (item) {
          return (
            '<li role="option" data-suggestion-name="' +
            escapeHtml(item.nama) +
            '" class="px-4 py-2.5 font-body text-body-md text-light-on-surface hover:bg-light-secondary-container cursor-pointer flex items-center justify-between gap-2">' +
            '  <span>' +
            escapeHtml(item.nama) +
            '</span>' +
            '  <span class="font-label text-label-sm text-light-secondary">' +
            escapeHtml(item.labelJenjang) +
            '</span>' +
            '</li>'
          );
        })
        .join('');

      suggestionsBox.classList.remove('hidden');
      searchInput.setAttribute('aria-expanded', 'true');
    }

    if (suggestionsBox && searchInput) {
      suggestionsBox.addEventListener('click', function (e) {
        var option = e.target.closest('[data-suggestion-name]');
        if (!option) return;
        searchInput.value = option.getAttribute('data-suggestion-name') || '';
        suggestionsBox.classList.add('hidden');
        searchInput.setAttribute('aria-expanded', 'false');
        renderProgramGrid();
      });

      document.addEventListener('click', function (e) {
        if (!searchForm || !searchForm.contains(e.target)) {
          suggestionsBox.classList.add('hidden');
          searchInput.setAttribute('aria-expanded', 'false');
        }
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeLevel = btn.getAttribute('data-filter') || 'all';
        updateFilterChipStyles();
        renderProgramGrid();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderSearchSuggestions();
        renderProgramGrid();
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (suggestionsBox) {
          suggestionsBox.classList.add('hidden');
        }
        renderProgramGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeLevel = 'all';
        if (searchInput) searchInput.value = '';
        if (suggestionsBox) suggestionsBox.classList.add('hidden');
        updateFilterChipStyles();
        renderProgramGrid();
      });
    }

    updateFilterChipStyles();
    renderProgramGrid();
  }

  /* ========================================================================
     8. HALAMAN PENERIMAAN MAHASISWA BARU (pmb.html)
     ======================================================================== */

  function initPmbPage() {
    var jalurGrid = document.getElementById('pmb-jalur-grid');
    if (jalurGrid) {
      var jalurHtml = '';
      for (var i = 0; i < jalurPmbData.length; i++) {
        var j = jalurPmbData[i];
        var reqList = j.persyaratan
          .map(function (req) {
            return (
              '<li class="flex items-start gap-2">' +
              '  <span class="material-symbols-outlined text-title-md text-light-secondary mt-0.5 shrink-0" aria-hidden="true">check_circle</span>' +
              '  <span class="font-body text-body-sm text-light-on-surface-variant">' +
              escapeHtml(req) +
              '</span>' +
              '</li>'
            );
          })
          .join('');

        jalurHtml +=
          '<article data-component-id="card-action" class="card-ambient card-ambient-hover bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-6 flex flex-col justify-between gap-5 h-full">' +
          '  <div class="flex flex-col gap-4">' +
          '    <header class="flex items-start justify-between gap-3">' +
          '      <div class="w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">' +
          '        <span class="material-symbols-outlined text-headline-md" aria-hidden="true">' +
          escapeHtml(j.ikon) +
          '</span>' +
          '      </div>' +
          '      <span class="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">' +
          escapeHtml(j.badge) +
          '</span>' +
          '    </header>' +
          '    <div class="flex flex-col gap-2">' +
          '      <h3 class="font-title text-title-lg text-light-primary">' +
          escapeHtml(j.nama) +
          '</h3>' +
          '      <p class="font-body text-body-sm text-light-on-surface-variant">' +
          escapeHtml(j.deskripsi) +
          '</p>' +
          '    </div>' +
          '    <div class="grid grid-cols-2 gap-3 p-3 rounded-md bg-light-surface border border-light-outline-variant">' +
          '      <div><span class="font-label text-label-sm text-light-outline block">Periode</span><span class="font-label text-label-md text-light-primary">' +
          escapeHtml(j.periode) +
          '</span></div>' +
          '      <div><span class="font-label text-label-sm text-light-outline block">Biaya Seleksi</span><span class="font-label text-label-md text-light-primary">' +
          escapeHtml(j.biaya) +
          '</span></div>' +
          '    </div>' +
          '    <ul class="flex flex-col gap-2">' +
          reqList +
          '</ul>' +
          '  </div>' +
          '  <footer class="pt-4 border-t border-light-outline-variant">' +
          '    <button type="button" data-select-jalur="' +
          escapeHtml(j.id) +
          '" class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change">' +
          '      <span>Pilih Jalur Ini</span>' +
          '      <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>' +
          '    </button>' +
          '  </footer>' +
          '</article>';
      }
      jalurGrid.innerHTML = jalurHtml;
    }

    // Populasi pilihan program studi secara dinamis pada formulir PMB
    var prodiSelect1 = document.getElementById('pmb-prodi-1');
    var prodiSelect2 = document.getElementById('pmb-prodi-2');
    var jalurSelect = document.getElementById('pmb-jalur');

    if (prodiSelect1 && prodiSelect2) {
      var optionsHtml = '<option value="">-- Pilih Program Studi --</option>';
      for (var p = 0; p < programStudiData.length; p++) {
        var pr = programStudiData[p];
        optionsHtml +=
          '<option value="' +
          escapeHtml(pr.id) +
          '">' +
          escapeHtml(pr.nama + ' (' + pr.labelJenjang + ')') +
          '</option>';
      }
      prodiSelect1.innerHTML = optionsHtml;
      prodiSelect2.innerHTML = optionsHtml;

      var preselectedProdi = getQueryParam('prodi');
      if (preselectedProdi && getProgramById(preselectedProdi)) {
        prodiSelect1.value = preselectedProdi;
      }
    }

    // Tombol "Pilih Jalur Ini" pada kartu jalur langsung mengisi select jalur & scroll ke form
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-select-jalur]');
      if (!btn || !jalurSelect) return;
      jalurSelect.value = btn.getAttribute('data-select-jalur') || '';
      var formSection = document.getElementById('formulir-pmb');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Render FAQ Accordion secara dinamis
    var faqContainer = document.getElementById('pmb-faq-list');
    if (faqContainer) {
      var faqHtml = '';
      for (var f = 0; f < faqPmbData.length; f++) {
        var faq = faqPmbData[f];
        var isFirst = f === 0;
        faqHtml +=
          '<div class="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden shadow-sm">' +
          '  <button type="button" class="accordion-trigger w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-light-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary" aria-expanded="' +
          (isFirst ? 'true' : 'false') +
          '" aria-controls="faq-panel-' +
          f +
          '">' +
          '    <span class="font-title text-title-md text-light-primary">' +
          escapeHtml(faq.tanya) +
          '</span>' +
          '    <span class="material-symbols-outlined accordion-icon text-light-secondary shrink-0" aria-hidden="true">expand_more</span>' +
          '  </button>' +
          '  <div id="faq-panel-' +
          f +
          '" class="' +
          (isFirst ? '' : 'hidden ') +
          'px-6 pb-5 pt-1 border-t border-light-outline-variant/60">' +
          '    <p class="font-body text-body-md text-light-on-surface-variant text-pretty">' +
          escapeHtml(faq.jawab) +
          '</p>' +
          '  </div>' +
          '</div>';
      }
      faqContainer.innerHTML = faqHtml;

      faqContainer.addEventListener('click', function (e) {
        var trigger = e.target.closest('.accordion-trigger');
        if (!trigger) return;
        var panelId = trigger.getAttribute('aria-controls');
        var panel = document.getElementById(panelId);
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) {
          panel.classList.toggle('hidden', expanded);
        }
      });
    }

    // Validasi & Simulasi Pengiriman Formulir Pendaftaran (Client-side)
    var pmbForm = document.getElementById('pmb-registration-form');
    var formFeedback = document.getElementById('pmb-form-feedback');
    if (pmbForm && formFeedback) {
      pmbForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nama = (document.getElementById('pmb-nama').value || '').trim();
        var nisn = (document.getElementById('pmb-nisn').value || '').trim();
        var email = (document.getElementById('pmb-email').value || '').trim();
        var sekolah = (document.getElementById('pmb-sekolah').value || '').trim();
        var jalur = jalurSelect ? jalurSelect.value : '';
        var p1 = prodiSelect1 ? prodiSelect1.value : '';
        var p2 = prodiSelect2 ? prodiSelect2.value : '';
        var agree = document.getElementById('pmb-agree').checked;

        if (!nama || !nisn || !email || !sekolah || !jalur || !p1 || !agree) {
          formFeedback.className =
            'p-4 rounded-md bg-light-error-container text-light-on-error-container border border-light-error/30 font-body text-body-sm';
          formFeedback.textContent =
            'Mohon lengkapi seluruh kolom wajib dan centang pernyataan kebenaran data sebelum mengirim pendaftaran.';
          formFeedback.classList.remove('hidden');
          return;
        }

        if (p2 && p1 === p2) {
          formFeedback.className =
            'p-4 rounded-md bg-light-error-container text-light-on-error-container border border-light-error/30 font-body text-body-sm';
          formFeedback.textContent =
            'Pilihan Program Studi 1 dan Pilihan Program Studi 2 tidak boleh sama.';
          formFeedback.classList.remove('hidden');
          return;
        }

        var regNumber = 'PMB-2026-' + String(Math.floor(1000 + Math.random() * 9000));
        var prodiObj1 = getProgramById(p1);
        var prodiName1 = prodiObj1 ? prodiObj1.nama : p1;

        formFeedback.className =
          'surface-enter p-5 rounded-lg bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/30 flex flex-col gap-2';
        formFeedback.innerHTML =
          '<div class="flex items-center gap-2 font-title text-title-md text-light-primary">' +
          '  <span class="material-symbols-outlined text-success" aria-hidden="true">verified</span>' +
          '  <span>Prapendaftaran Berhasil Tercatat</span>' +
          '</div>' +
          '<p class="font-body text-body-sm">Terima kasih, <strong>' +
          escapeHtml(nama) +
          '</strong>. Nomor registrasi sementara Anda adalah <strong class="font-mono">' +
          escapeHtml(regNumber) +
          '</strong> untuk pilihan utama <strong>' +
          escapeHtml(prodiName1) +
          '</strong>. Detail jadwal seleksi dikirim ke <strong>' +
          escapeHtml(email) +
          '</strong>.</p>';
        formFeedback.classList.remove('hidden');
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  /* ========================================================================
     9. EVENT DELEGATION GLOBAL (DETAIL MODAL & LAYANAN AKADEMIK)
     ======================================================================== */

  function initGlobalDelegation() {
    document.addEventListener('click', function (e) {
      var prodiBtn = e.target.closest('[data-open-prodi]');
      if (prodiBtn) {
        openProgramModal(prodiBtn.getAttribute('data-open-prodi'));
        return;
      }

      var newsBtn = e.target.closest('[data-open-news]');
      if (newsBtn) {
        openNewsModal(newsBtn.getAttribute('data-open-news'));
        return;
      }

      var serviceBtn = e.target.closest('[data-service-modal]');
      if (serviceBtn) {
        e.preventDefault();
        var key = serviceBtn.getAttribute('data-service-modal');
        if (key === 'kalender') {
          openInfoServiceModal(
            'Kalender Akademik Poliban 2026/2027',
            'Layanan Akademik',
            'Ringkasan agenda akademik semester ganjil dan genap Politeknik Negeri Banjarmasin.',
            [
              'Registrasi Ulang & Pengisian KRS Semester Ganjil: Agustus 2026',
              'Pengenalan Kehidupan Kampus bagi Mahasiswa Baru (PKKMB): Awal September 2026',
              'Ujian Tengah Semester (UTS) & Praktikum Lapangan: November 2026',
              'Sidang Tugas Akhir & Wisuda Vokasi: Oktober – November 2026'
            ]
          );
        } else if (key === 'perpustakaan') {
          openInfoServiceModal(
            'Perpustakaan Digital Poliban',
            'Sumber Belajar',
            'Akses koleksi buku teks vokasi, repositori tugas akhir, dan jurnal ilmiah terapan.',
            [
              'Lebih dari 18.000 koleksi buku cetak dan e-book teknik serta bisnis',
              'Repositori tugas akhir mahasiswa Diploma III dan Sarjana Terapan',
              'Ruang baca kolaboratif berkecepatan internet tinggi di Kampus Kayutangi'
            ]
          );
        } else if (key === 'karir') {
          openInfoServiceModal(
            'Pusat Karier & Alumni (Poliban Career Center)',
            'Kemitraan & Karier',
            'Menjembatani mahasiswa tingkat akhir dan alumni dengan lebih dari 40 mitra industri nasional.',
            [
              'Program bursa kerja vokasi tahunan bersama perusahaan BUMN dan swasta',
              'Pendampingan penyusunan CV teknis dan simulasi wawancara kerja',
              'Pemantauan rekam jejak alumni (Tracer Study) terintegrasi'
            ]
          );
        }
      }
    });
  }

  /* ========================================================================
     10. BOOTSTRAP SAAT DOM SIAP
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndMobileNav();
    initHomePage();
    initProgramStudiPage();
    initPmbPage();
    initGlobalDelegation();
  });
})();
