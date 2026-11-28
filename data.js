// Sample data for Mizan — Neraca Fatwa & Perbincangan Ilmiah
// Semua kandungan ialah data contoh untuk paparan reka bentuk & prototaip.

export const ROLES = [
  {
    id: 'pengguna',
    name: 'Pengguna Biasa',
    shortName: 'Pengguna',
    avatar: 'MF',
    userName: 'Mohamad Faizul (Tetamu)',
    badge: 'Pengguna Biasa',
    permissions: 'Membaca, menyimpan, bertanya dan berbincang dengan adab',
    canPublishFatwa: false,
    canAnswerQuestions: false,
    canCounterOpinion: false,
    canModerate: false
  },
  {
    id: 'asatizah',
    name: 'Asatizah Verified',
    shortName: 'Asatizah',
    avatar: 'UC',
    userName: 'Ustaz Contoh',
    badge: 'Asatizah Verified',
    permissions: 'Memberi pandangan pada fatwa dan menjawab soalan pengguna',
    canPublishFatwa: false,
    canAnswerQuestions: true,
    canCounterOpinion: true,
    canModerate: false
  },
  {
    id: 'pakar',
    name: 'Pakar / Admin',
    shortName: 'Pakar',
    avatar: 'JF',
    userName: 'Dr. Hakim (Pakar Fatwa)',
    badge: 'Pakar / Admin',
    permissions: 'Mengeluarkan fatwa dan pendapat ilmiah, memberi counter-opinion',
    canPublishFatwa: true,
    canAnswerQuestions: true,
    canCounterOpinion: true,
    canModerate: false
  },
  {
    id: 'moderator',
    name: 'Moderator',
    shortName: 'Moderator',
    avatar: 'MD',
    userName: 'Moderator Adab Mizan',
    badge: 'Moderator',
    permissions: 'Menyemak laporan dan menjaga adab perbincangan',
    canPublishFatwa: false,
    canAnswerQuestions: false,
    canCounterOpinion: false,
    canModerate: true
  }
];

export const SCHOLARS = [
  {
    id: 'ustaz-contoh',
    name: 'Ustaz Contoh',
    initials: 'UC',
    title: 'Pakar Fiqh Muamalat & Halal',
    badge: 'Asatizah Verified',
    institution: 'Panel Rakan Ilmiah Mizan (contoh)',
    followers: 12400,
    opinionsCount: 18,
    answersCount: 46,
    bio: 'Penyelidik fiqh kepenggunaan, industri halal dan qawaid fiqhiyyah. Aktif menulis ringkasan fatwa dan panduan aplikasi fiqh untuk pengamal halal serta orang awam.',
    qualifications: [
      'Ijazah Sarjana Muda Syariah (Fiqh & Usul)',
      'Sarjana Pengurusan Industri Halal',
      'Tauliah Mengajar Negeri (Data Contoh)'
    ],
    specialties: ['Fiqh Halal', 'Muamalat', 'Qawaid Fiqhiyyah', 'Perisa & Ramuan']
  },
  {
    id: 'jawatankuasa-fatwa',
    name: 'Jawatankuasa Fatwa (contoh)',
    initials: 'JF',
    title: 'Institusi Fatwa Rasmi (Data Contoh)',
    badge: 'Institusi Rasmi',
    institution: 'Muzakarah & Portal Fatwa (contoh)',
    followers: 48200,
    opinionsCount: 64,
    answersCount: 12,
    bio: 'Himpunan keputusan fatwa rasmi yang disusun secara berstruktur dengan rujukan, dalil, kaedah fiqh dan sejarah perubahan status bagi tujuan rujukan ilmiah.',
    qualifications: [
      'Himpunan Keputusan Muzakarah Fatwa',
      'Rujukan Terbuka & Semakan Berkala'
    ],
    specialties: ['Fatwa Rasmi', 'Ibadah', 'Industri Halal', 'Kontemporari']
  },
  {
    id: 'dr-aisyah',
    name: 'Dr. Aisyah Mansor',
    initials: 'AM',
    title: 'Pakar Bioteknologi & Fiqh Makanan',
    badge: 'Asatizah Verified',
    institution: 'Felo Penyelidik Halal & Syariah (contoh)',
    followers: 8900,
    opinionsCount: 14,
    answersCount: 31,
    bio: 'Mengkhusus dalam isu istihalah, enzim mikrob, gelatin, serta bahan farmaseutikal dan kosmetik halal dari sudut sains makanan dan syariah.',
    qualifications: [
      'PhD Sains Makanan & Pengurusan Halal',
      'Diploma Lanjutan Fiqh Kontemporari'
    ],
    specialties: ['Istihalah', 'Gelatin & Enzim', 'Kosmetik & Farmasi']
  }
];

export const INITIAL_FATWAS = [
  {
    id: 'etanol-perisa',
    credibility: 'Fatwa Rasmi',
    status: 'Terpakai',
    timeAgo: '3 hari lalu',
    dateLabel: '12 Okt 2026',
    reference: 'Rujukan CTH/2026/01',
    category: 'Halal',
    halalZoneId: 'alkohol-etanol',
    title: 'Hukum Penggunaan Etanol dalam Perisa Makanan',
    authorId: 'jawatankuasa-fatwa',
    authorName: 'Jawatankuasa Fatwa (contoh)',
    authorInitials: 'JF',
    authorVerified: true,
    summary: 'Penilaian status etanol bergantung pada sumber, proses dan kadar dalam produk akhir.',
    easySummary: 'Etanol dinilai berdasarkan sumber, kadar dan kesannya dalam produk akhir. Rujuk syarat penuh sebelum mengguna pakai.',
    dalil: [
      'Nas Al-Quran dan hadis berkaitan larangan khamr serta hukum bahan yang memabukkan.',
      'Keputusan muzakarah / mesyuarat jawatankuasa fatwa (contoh) mengenai alkohol industri bukan hasil pembuatan arak.',
      'Pandangan ulama muktabar dalam kitab fiqh mengenai perbezaan antara khamr dan alkohol sintetik/pelarut.'
    ],
    qawaidIds: ['al-yaqin', 'adh-dharar'],
    qawaidLabels: ['Al-Yaqin la yazulu bil-syak', 'Adh-Dharar yuzal'],
    muqaranahId: 'muq-etanol',
    viewsCount: 3,
    statusHistory: [
      { date: '12 Okt 2026', status: 'Terpakai', note: 'Disahkan terpakai dengan penjelasan kadar had pelarut perisa.' },
      { date: '14 Jul 2021', status: 'Dikemas kini', note: 'Penyelarasan istilah antara alkohol industri dan arak minuman.' },
      { date: '10 Mac 2015', status: 'Diterbitkan', note: 'Keputusan awal berkenaan penggunaan etanol sebagai pelarut.' }
    ],
    comments: [
      {
        id: 'c-1',
        authorName: 'Ustaz Contoh',
        authorInitials: 'UC',
        authorId: 'ustaz-contoh',
        roleBadge: 'Asatizah Verified',
        isCounterOpinion: false,
        timeAgo: '2j',
        body: 'Perlu dibezakan antara etanol sebagai pelarut dan hasil sampingan penapaian arak. Bagi pengamal industri halal, semakan sijil analisis (COA) sumber etanol adalah langkah utama.',
        dalilNote: 'Rujukan: Garis Panduan Penilaian Pelarut Perisa (contoh)',
        likes: 18,
        reported: false
      },
      {
        id: 'c-2',
        authorName: 'Dr. Aisyah Mansor',
        authorInitials: 'AM',
        authorId: 'dr-aisyah',
        roleBadge: 'Asatizah Verified',
        isCounterOpinion: true,
        timeAgo: '5j',
        body: 'Dalam konteks produk eksport ke negara tertentu yang mengambil pendekatan Sadd al-Zari\'ah lebih ketat, sesetengah badan pensijilan memilih penggantian pelarut kepada gliserin tumbuhan atau propilena glikol walaupun kadar etanol rendah.',
        dalilNote: 'Kaedah: Sadd al-Zari\'ah & Ihtiyat dalam piawaian antarabangsa',
        likes: 12,
        reported: false
      },
      {
        id: 'c-3',
        authorName: 'Hafiz (Eksekutif Halal)',
        authorInitials: 'HF',
        roleBadge: 'Pengguna Biasa',
        isCounterOpinion: false,
        timeAgo: '1h',
        body: 'Terima kasih atas ringkasan mudah ini. Adakah had peratusan akhir terpakai juga kepada perisa vanila cecair yang digunakan dalam kek bakar?',
        likes: 6,
        reported: false
      }
    ]
  },
  {
    id: 'gelatin-sumber-bercampur',
    credibility: 'Pendapat Ilmiah',
    status: 'Terpakai',
    timeAgo: '1 minggu lalu',
    dateLabel: '5 Okt 2026',
    reference: 'Rujukan ILM/2026/14',
    category: 'Halal',
    halalZoneId: 'gelatin-enzim',
    title: 'Status Gelatin daripada Sumber Bercampur',
    authorId: 'ustaz-contoh',
    authorName: 'Ustaz Contoh',
    authorInitials: 'UC',
    authorVerified: true,
    summary: 'Pendekatan menilai status gelatin apabila sumbernya tidak dapat dipastikan.',
    easySummary: 'Gelatin yang tidak jelas sumber haiwannya atau bercampur sumber syubhah hendaklah dielakkan sehingga disahkan melalui sijil halal yang diiktiraf.',
    dalil: [
      'Hadis riwayat al-Bukhari & Muslim mengenai meninggalkan perkara syubhah demi menjaga agama dan maruah.',
      'Perbahasan fiqh kontemporari mengenai sama ada proses hidrolisis kolagen mencapai tahap istihalah tammah.',
      'Prinsip sembelihan syarie bagi sumber berasaskan lembu atau haiwan darat.'
    ],
    qawaidIds: ['al-yaqin', 'al-umur'],
    qawaidLabels: ['Al-Yaqin la yazulu bil-syak', 'Al-Umur bi Maqasidiha'],
    muqaranahId: 'muq-gelatin',
    viewsCount: 3,
    statusHistory: [
      { date: '5 Okt 2026', status: 'Terpakai', note: 'Pandangan ilmiah diterbitkan beserta perbandingan mazhab.' }
    ],
    comments: [
      {
        id: 'c-4',
        authorName: 'Dr. Aisyah Mansor',
        authorInitials: 'AM',
        authorId: 'dr-aisyah',
        roleBadge: 'Asatizah Verified',
        isCounterOpinion: false,
        timeAgo: '4h',
        body: 'Dari sudut sains makanan, struktur rantaian asid amino gelatin masih mengekalkan DNA/profil sumber asalnya; justeru pendekatan majoriti badan halal di Nusantara tidak menganggapnya istihalah sempurna.',
        dalilNote: 'Kajian analisis FTIR & PCR gelatin industri (contoh)',
        likes: 15,
        reported: false
      }
    ]
  },
  {
    id: 'aset-digital-kripto',
    credibility: 'Fatwa Rasmi',
    status: 'Dikemas kini',
    timeAgo: '2 minggu lalu',
    dateLabel: '28 Sep 2026',
    reference: 'Rujukan CTH/2026/09',
    category: 'Muamalat',
    halalZoneId: null,
    title: 'Hukum Pelaburan Aset Digital & Mata Wang Kripto',
    authorId: 'jawatankuasa-fatwa',
    authorName: 'Jawatankuasa Fatwa (contoh)',
    authorInitials: 'JF',
    authorVerified: true,
    summary: 'Harus berdagang aset digital sebagai komoditi sekiranya dikawal selia, telus dan bebas gharar melampau.',
    easySummary: 'Dagangan aset digital dibenarkan dengan syarat dibuat di platform berlesen, aset mempunyai nilai guna jelas dan bebas unsur riba serta perjudian.',
    dalil: [
      'Firman Allah dalam Surah al-Baqarah ayat 275 mengenai keharusan jual beli dan pengharaman riba.',
      'Resolusi Majlis Penasihat Syariah (contoh) mengenai pengiktirafan aset digital sebagai mal mutaqawwam.',
      'Kaedah al-\'Adah Muhakkamah dalam menilai penerimaan masyarakat terhadap instrumen pertukaran moden.'
    ],
    qawaidIds: ['al-adah', 'adh-dharar'],
    qawaidLabels: ['Al-\'Adah Muhakkamah', 'Adh-Dharar yuzal'],
    muqaranahId: 'muq-kripto',
    viewsCount: 3,
    statusHistory: [
      { date: '28 Sep 2026', status: 'Dikemas kini', note: 'Ditambah garis panduan staking dan token utiliti.' },
      { date: '18 Nov 2023', status: 'Diterbitkan', note: 'Keputusan asas hukum dagangan aset digital di bursa berdaftar.' }
    ],
    comments: [
      {
        id: 'c-5',
        authorName: 'Ustaz Contoh',
        authorInitials: 'UC',
        authorId: 'ustaz-contoh',
        roleBadge: 'Asatizah Verified',
        isCounterOpinion: false,
        timeAgo: '1m',
        body: 'Pengguna perlu membezakan antara dagangan spot yang mematuhi syarat qabd hukmi dengan dagangan derivatif/leveraj yang mengandungi unsur riba dan maisir.',
        likes: 21,
        reported: false
      }
    ]
  },
  {
    id: 'sembelihan-stunner',
    credibility: 'Fatwa Rasmi',
    status: 'Terpakai',
    timeAgo: '3 minggu lalu',
    dateLabel: '19 Sep 2026',
    reference: 'Rujukan CTH/2026/05',
    category: 'Halal',
    halalZoneId: 'sembelihan',
    title: 'Sembelihan Ayam Menggunakan Stunner Elektrik di Loji Industri',
    authorId: 'jawatankuasa-fatwa',
    authorName: 'Jawatankuasa Fatwa (contoh)',
    authorInitials: 'JF',
    authorVerified: true,
    summary: 'Dibenarkan dengan syarat voltan terkawal, tidak mematikan haiwan dan diselia auditor halal bertauliah.',
    easySummary: 'Penggunaan electrical water-bath stunning dibolehkan hanya untuk melemahkan haiwan sementara (hayat mustaqirrah) dan mesti dipantau berkala.',
    dalil: [
      'Hadis sahih riwayat Muslim tentang perintah berlaku ihsan ketika menyembelih.',
      'Piawaian protokol sembelihan halal kebangsaan (contoh) bagi parameter voltan dan tempoh rendaman.',
      'Kaedah Al-Masyaqqah Tajlib al-Taysir bagi operasi penyembelihan berskala besar yang terkawal.'
    ],
    qawaidIds: ['al-masyaqqah', 'adh-dharar'],
    qawaidLabels: ['Al-Masyaqqah Tajlib al-Taysir', 'Adh-Dharar yuzal'],
    muqaranahId: 'muq-sembelihan',
    viewsCount: 2,
    statusHistory: [
      { date: '19 Sep 2026', status: 'Terpakai', note: 'Disahkan dengan jadual parameter arus maksimum yang dibenarkan.' }
    ],
    comments: []
  },
  {
    id: 'enzim-mikrob-keju',
    credibility: 'Pendapat Ilmiah',
    status: 'Terpakai',
    timeAgo: '3 minggu lalu',
    dateLabel: '15 Sep 2026',
    reference: 'Rujukan ILM/2026/11',
    category: 'Halal',
    halalZoneId: 'gelatin-enzim',
    title: 'Hukum Penggunaan Enzim Mikrob & Rennet dalam Pembuatan Keju',
    authorId: 'dr-aisyah',
    authorName: 'Dr. Aisyah Mansor',
    authorInitials: 'AM',
    authorVerified: true,
    summary: 'Enzim mikrob harus digunakan jika media kultur bebas sumber najis dan melalui proses penyucian diiktiraf.',
    easySummary: 'Keju menggunakan enzim mikrob dibenarkan sekiranya bakteria/kulat dibiakkan dalam media halal tanpa bahan berasaskan haiwan tidak disembelih.',
    dalil: [
      'Asal pada makanan dan bahan industri adalah harus sehingga ada dalil pengharaman.',
      'Penilaian rantaian media pertumbuhan (growth media) dalam piawaian pengauditan halal.'
    ],
    qawaidIds: ['al-yaqin', 'al-masyaqqah'],
    qawaidLabels: ['Al-Yaqin la yazulu bil-syak', 'Al-Masyaqqah Tajlib al-Taysir'],
    muqaranahId: 'muq-gelatin',
    viewsCount: 2,
    statusHistory: [
      { date: '15 Sep 2026', status: 'Terpakai', note: 'Pandangan ilmiah rujukan juruaudit halal.' }
    ],
    comments: []
  },
  {
    id: 'kolagen-kosmetik',
    credibility: 'Pendapat Ilmiah',
    status: 'Terpakai',
    timeAgo: '1 bulan lalu',
    dateLabel: '2 Sep 2026',
    reference: 'Rujukan ILM/2026/08',
    category: 'Halal',
    halalZoneId: 'kosmetik-farmasi',
    title: 'Penggunaan Kolagen Marin dan Ekstrak Bahan Aktif dalam Kosmetik',
    authorId: 'dr-aisyah',
    authorName: 'Dr. Aisyah Mansor',
    authorInitials: 'AM',
    authorVerified: true,
    summary: 'Kolagen marin dari ikan halal adalah harus; semakan tambahan diperlukan pada pelarut dan bahan pembawa.',
    easySummary: 'Produk kosmetik berasaskan kolagen ikan adalah halal dan mesra wuduk jika tidak membentuk lapisan kalis air serta bebas najis.',
    dalil: [
      'Hadis mengenai kesucian haiwan laut sebagai sumber bahan halal.',
      'Syarat sah wuduk: air hendaklah sampai ke permukaan kulit tanpa halangan kalis air.'
    ],
    qawaidIds: ['al-yaqin', 'al-umur'],
    qawaidLabels: ['Al-Yaqin la yazulu bil-syak', 'Al-Umur bi Maqasidiha'],
    muqaranahId: 'muq-etanol',
    viewsCount: 2,
    statusHistory: [
      { date: '2 Sep 2026', status: 'Terpakai', note: 'Diterbitkan dalam ruang Zon Halal.' }
    ],
    comments: []
  },
  {
    id: 'adab-berbeza-pendapat',
    credibility: 'Pendapat Ilmiah',
    status: 'Terpakai',
    timeAgo: '2 minggu lalu',
    dateLabel: '22 Sep 2026',
    reference: 'Rujukan ILM/2026/12',
    category: 'Kontemporari',
    halalZoneId: null,
    title: 'Adab Berbeza Pendapat dalam Isu Kontemporari',
    authorId: 'ustaz-contoh',
    authorName: 'Ustaz Contoh',
    authorInitials: 'UC',
    authorVerified: true,
    summary: 'Panduan memahami khilaf muktabar tanpa melabel, mencela atau menafikan autoriti mufti setempat.',
    easySummary: 'Perbezaan fatwa dalam isu ijtihadi adalah rahmat; orang awam digalakkan meraikan adab ikhtilaf dan merujuk autoriti negeri bagi kes khusus.',
    dalil: [
      'Prinsip ulama salaf: "Tiada pengingkaran dalam perkara yang diperselisihkan secara ijtihadi."',
      'Kaedah fiqh: Keputusan pemerintah/autoriti mengangkat khilaf dalam urusan awam.'
    ],
    qawaidIds: ['al-umur', 'al-adah'],
    qawaidLabels: ['Al-Umur bi Maqasidiha', 'Al-\'Adah Muhakkamah'],
    muqaranahId: 'muq-kripto',
    viewsCount: 2,
    statusHistory: [
      { date: '22 Sep 2026', status: 'Terpakai', note: 'Dijadikan rujukan teras adab perbincangan Mizan.' }
    ],
    comments: []
  },
  {
    id: 'solat-jamak-kesesakan',
    credibility: 'Fatwa Rasmi',
    status: 'Dimansuhkan',
    timeAgo: '2 bulan lalu',
    dateLabel: '10 Ogo 2026',
    reference: 'Rujukan CTH/2024/19',
    category: 'Ibadah',
    halalZoneId: null,
    title: 'Hukum Solat Jamak Kerana Kesesakan Lalu Lintas Harian',
    authorId: 'jawatankuasa-fatwa',
    authorName: 'Jawatankuasa Fatwa (contoh)',
    authorInitials: 'JF',
    authorVerified: true,
    summary: 'Nota lama ini telah digantikan dengan penjelasan baharu mengenai syarat darurat dan kesukaran luar biasa.',
    easySummary: 'Kesesakan biasa harian tidak membolehkan jamak; rujuk versi kemas kini bagi garis panduan keadaan luar jangka yang benar-benar mendesak.',
    dalil: [
      'Firman Allah: "Sesungguhnya solat itu adalah kewajipan yang ditentukan waktunya atas orang-orang yang beriman."',
      'Perbahasan syarat masyaqqah yang melampaui kebiasaan dalam mazhab Syafie.'
    ],
    qawaidIds: ['al-masyaqqah'],
    qawaidLabels: ['Al-Masyaqqah Tajlib al-Taysir'],
    muqaranahId: 'muq-sembelihan',
    viewsCount: 2,
    statusHistory: [
      { date: '10 Ogo 2026', status: 'Dimansuhkan', note: 'Digantikan dengan garis panduan baharu CTH/2026/15 untuk mengelakkan kekeliruan.' },
      { date: '15 Jan 2024', status: 'Diterbitkan', note: 'Ringkasan awal perbincangan kesesakan jalan raya.' }
    ],
    comments: []
  },
  {
    id: 'istihalah-cuka',
    credibility: 'Fatwa Rasmi',
    status: 'Terpakai',
    timeAgo: '1 bulan lalu',
    dateLabel: '25 Ogo 2026',
    reference: 'Rujukan CTH/2026/03',
    category: 'Halal',
    halalZoneId: 'istihalah',
    title: 'Konsep Istihalah dalam Penukaran Arak kepada Cuka Makanan',
    authorId: 'jawatankuasa-fatwa',
    authorName: 'Jawatankuasa Fatwa (contoh)',
    authorInitials: 'JF',
    authorVerified: true,
    summary: 'Penukaran sifat kimia sepenuhnya secara semula jadi menjadikan cuka suci dan halal dimakan.',
    easySummary: 'Cuka yang terhasil daripada perubahan semula jadi tanpa campuran bahan asing yang najis adalah halal, manakala penukaran buatan dibincangkan secara terperinci.',
    dalil: [
      'Hadis riwayat Muslim: "Sebaik-baik lauk ialah cuka."',
      'Perbahasan kitab fiqh mengenai takhallul (penukaran khamr kepada cuka) dan syarat istihalah.'
    ],
    qawaidIds: ['al-yaqin', 'al-adah'],
    qawaidLabels: ['Al-Yaqin la yazulu bil-syak', 'Al-\'Adah Muhakkamah'],
    muqaranahId: 'muq-etanol',
    viewsCount: 3,
    statusHistory: [
      { date: '25 Ogo 2026', status: 'Terpakai', note: 'Rujukan teras kategori Istihalah dalam Zon Halal.' }
    ],
    comments: []
  },
  {
    id: 'perisa-aditif-e471',
    credibility: 'Pendapat Ilmiah',
    status: 'Terpakai',
    timeAgo: '3 minggu lalu',
    dateLabel: '14 Sep 2026',
    reference: 'Rujukan ILM/2026/10',
    category: 'Halal',
    halalZoneId: 'perisa-aditif',
    title: 'Status Pengemulsi E471 dan Perisa Sintetik dalam Produk Bakeri',
    authorId: 'ustaz-contoh',
    authorName: 'Ustaz Contoh',
    authorInitials: 'UC',
    authorVerified: true,
    summary: 'E471 boleh berasal daripada sumber tumbuhan atau lemak haiwan; statusnya ditentukan oleh dokumen pengesahan sumber.',
    easySummary: 'Kod E471 bukan automatik haram — jika ia berasaskan minyak kelapa sawit atau soya yang disahkan, ia halal digunakan.',
    dalil: [
      'Kaedah asal bahan makanan adalah harus, namun bahan kritikal (mashbooh) perlu pengesahan rantaian bekalan.',
      'Amalan semakan spesifikasi bahan mentah (spec sheet) oleh juruaudit halal.'
    ],
    qawaidIds: ['al-yaqin'],
    qawaidLabels: ['Al-Yaqin la yazulu bil-syak'],
    muqaranahId: 'muq-gelatin',
    viewsCount: 2,
    statusHistory: [
      { date: '14 Sep 2026', status: 'Terpakai', note: 'Panduan pantas untuk pengamal industri bakeri halal.' }
    ],
    comments: []
  }
];

export const MUQARANAH_ISSUES = [
  {
    id: 'muq-etanol',
    title: 'Etanol dalam Perisa Makanan',
    category: 'Halal · Alkohol & Etanol',
    qawaidCount: 3,
    summary: 'Perbandingan pendekatan antara institusi fatwa dan asatizah dalam menilai penggunaan etanol sebagai pelarut perisa makanan.',
    viewpoints: [
      {
        label: 'Pandangan 1',
        source: 'Institusi A (contoh)',
        ruling: 'Dibenarkan dengan syarat',
        rulingTone: 'allowed',
        explanation: 'Dibenarkan jika bukan hasil pembuatan arak dan kadar dalam produk akhir tidak memabukkan.',
        dalil: 'Perbezaan hukum antara khamr minuman dengan alkohol industri sebagai pelarut teknikal.',
        qawaidId: 'al-yaqin',
        qawaidLabel: 'Al-Yaqin la yazulu bil-syak'
      },
      {
        label: 'Pandangan 2',
        source: 'Institusi B (contoh)',
        ruling: 'Tidak dibenarkan',
        rulingTone: 'prohibited',
        explanation: 'Pendekatan berhati-hati dengan mengelak bahan yang berkait rapat dengan arak sekiranya wujud alternatif pelarut lain.',
        dalil: 'Menutup pintu keraguan dan mengelak normalisasi bahan berasaskan alkohol dalam makanan.',
        qawaidId: 'sadd-zariah',
        qawaidLabel: 'Sadd al-Zari\'ah'
      },
      {
        label: 'Pandangan 3',
        source: 'Asatizah (contoh)',
        ruling: 'Bergantung kes',
        rulingTone: 'conditional',
        explanation: 'Penilaian mengikut sumber, proses pengewapan semasa pemanasan dan kadar sebenar produk akhir melalui ujian makmal.',
        dalil: 'Gabungan analisis makmal (COA) bersama prinsip menghilangkan kemudaratan dan kesukaran.',
        qawaidId: 'adh-dharar',
        qawaidLabel: 'Adh-Dharar yuzal'
      }
    ]
  },
  {
    id: 'muq-gelatin',
    title: 'Status Gelatin Sumber Bercampur',
    category: 'Halal · Gelatin & Enzim',
    qawaidCount: 3,
    summary: 'Perbandingan pandangan mengenai konsep istihalah terhadap gelatin serta keperluan pengesahan sumber haiwan.',
    viewpoints: [
      {
        label: 'Pandangan 1',
        source: 'Institusi Halal Nusantara (contoh)',
        ruling: 'Tidak dibenarkan',
        rulingTone: 'prohibited',
        explanation: 'Gelatin dari sumber tidak disahkan halal atau bercampur syubhah tidak dibenarkan kerana tidak dianggap istihalah sempurna.',
        dalil: 'Hadis meninggalkan perkara syubhah dan prinsip berhati-hati dalam makanan.',
        qawaidId: 'al-yaqin',
        qawaidLabel: 'Al-Yaqin la yazulu bil-syak'
      },
      {
        label: 'Pandangan 2',
        source: 'Sebahagian Majlis Fiqh Antarabangsa (contoh)',
        ruling: 'Dibenarkan dengan syarat',
        rulingTone: 'allowed',
        explanation: 'Sebahagian sarjana membenarkan jika berlaku perubahan struktur kimia sepenuhnya (istihalah tammah) kecuali dari sumber khinzir.',
        dalil: 'Qiyas kepada proses istihalah pada cuka dan penyamakan kulit.',
        qawaidId: 'al-masyaqqah',
        qawaidLabel: 'Al-Masyaqqah Tajlib al-Taysir'
      },
      {
        label: 'Pandangan 3',
        source: 'Asatizah Penyelidik (contoh)',
        ruling: 'Bergantung kes',
        rulingTone: 'conditional',
        explanation: 'Mengutamakan alternatif gelatin ikan/lembu bersijil halal bagi makanan, manakala bagi kapsul ubat darurat dinilai mengikut keperluan rawatan.',
        dalil: 'Prinsip dharurat membolehkan perkara terlarang mengikut kadar keperluan.',
        qawaidId: 'adh-dharar',
        qawaidLabel: 'Adh-Dharar yuzal'
      }
    ]
  },
  {
    id: 'muq-kripto',
    title: 'Pelaburan Aset Digital & Kripto',
    category: 'Muamalat · Kewangan Digital',
    qawaidCount: 3,
    summary: 'Perbandingan hukum pemilikan dan dagangan aset digital dalam kalangan badan penasihat syariah dan ulama kontemporari.',
    viewpoints: [
      {
        label: 'Pandangan 1',
        source: 'Institusi Kewangan Islam A (contoh)',
        ruling: 'Dibenarkan dengan syarat',
        rulingTone: 'allowed',
        explanation: 'Harus didagangkan sebagai aset digital / komoditi di platform berlesen dan bebas unsur gharar melampau.',
        dalil: 'Pengiktirafan \'uruf pasaran moden terhadap harta digital yang mempunyai nilai.',
        qawaidId: 'al-adah',
        qawaidLabel: 'Al-\'Adah Muhakkamah'
      },
      {
        label: 'Pandangan 2',
        source: 'Institusi Fatwa B (contoh)',
        ruling: 'Tidak dibenarkan',
        rulingTone: 'prohibited',
        explanation: 'Tidak dibenarkan sekiranya tidak disandarkan pada aset nyata, terlalu spekulatif dan tiada perlindungan kawal selia.',
        dalil: 'Larangan gharar dan risiko kemudaratan harta terhadap pengguna awam.',
        qawaidId: 'adh-dharar',
        qawaidLabel: 'Adh-Dharar yuzal'
      },
      {
        label: 'Pandangan 3',
        source: 'Ustaz Contoh (contoh)',
        ruling: 'Bergantung kes',
        rulingTone: 'conditional',
        explanation: 'Perlu meneliti projek di sebalik token (utiliti, patuh syariah, tiada riba) dan mengelak token meme spekulatif.',
        dalil: 'Penilaian akad berdasarkan hakikat dan tujuan sebenar transaksi.',
        qawaidId: 'al-umur',
        qawaidLabel: 'Al-Umur bi Maqasidiha'
      }
    ]
  },
  {
    id: 'muq-sembelihan',
    title: 'Stunner Elektrik dalam Sembelihan Industri',
    category: 'Halal · Sembelihan',
    qawaidCount: 2,
    summary: 'Perbandingan pandangan terhadap penggunaan kejutan elektrik terkawal sebelum penyembelihan ayam di loji.',
    viewpoints: [
      {
        label: 'Pandangan 1',
        source: 'Jawatankuasa Fatwa Kebangsaan (contoh)',
        ruling: 'Dibenarkan dengan syarat',
        rulingTone: 'allowed',
        explanation: 'Harus jika voltan diselia rapi agar ayam hanya pengsan seketika (reversible) dan masih bernyawa ketika disembelih.',
        dalil: 'Kemudahan untuk skala industri tanpa menjejaskan syarat sah sembelihan.',
        qawaidId: 'al-masyaqqah',
        qawaidLabel: 'Al-Masyaqqah Tajlib al-Taysir'
      },
      {
        label: 'Pandangan 2',
        source: 'Institusi Konservatif (contoh)',
        ruling: 'Tidak dibenarkan',
        rulingTone: 'prohibited',
        explanation: 'Memilih sembelihan manual tanpa stunning bagi mengelakkan risiko haiwan mati sebelum pisau mengenai leher.',
        dalil: 'Sadd al-Zari\'ah untuk menjamin keyakinan 100% haiwan hidup semasa disembelih.',
        qawaidId: 'sadd-zariah',
        qawaidLabel: 'Sadd al-Zari\'ah'
      }
    ]
  }
];

export const INITIAL_QUESTIONS = [
  {
    id: 'q-1',
    topic: 'Halal',
    question: 'Bolehkah gelatin lembu import digunakan jika tiada sijil halal?',
    askedBy: 'Pengguna',
    timeAgo: '2 jam lalu',
    status: 'answered',
    isMine: false,
    answer: {
      scholarId: 'ustaz-contoh',
      scholarName: 'Ustaz Contoh',
      scholarInitials: 'UC',
      badge: 'Asatizah Verified',
      preview: 'Sumber dan penyembelihan perlu disahkan terlebih dahulu. Tanpa pengesahan, elakkan sehingga dapat dibuktikan.',
      fullText: 'Gelatin lembu import dikategorikan sebagai bahan kritikal kerana melibatkan hukum sembelihan haiwan darat. Sekiranya tiada sijil halal daripada badan pensijilan luar negara yang diiktiraf, pengguna dan pengeluar makanan hendaklah mengelakkannya sehingga sumber dan proses penyembelihan dapat dibuktikan secara sah. Alternatif terbaik ialah gelatin bersijil halal atau agen pemekat tumbuhan seperti agar-agar dan pektin.',
      dalil: 'Hadis meninggalkan syubhah & Kaedah Al-Yaqin la yazulu bil-syak.',
      qawaidLabel: 'Al-Yaqin la yazulu bil-syak'
    }
  },
  {
    id: 'q-2',
    topic: 'Halal',
    question: 'Adakah ekstrak vanila boleh digunakan dalam produk bakeri halal?',
    askedBy: 'Pengguna',
    timeAgo: '5 jam lalu',
    status: 'pending',
    isMine: false,
    answer: null
  },
  {
    id: 'q-3',
    topic: 'Muamalat',
    question: 'Bagaimana hukum menggunakan ciri "Beli Sekarang Bayar Kemudian" (BNPL) yang mengenakan caj lewat?',
    askedBy: 'Ahmad Zaki',
    timeAgo: '1 hari lalu',
    status: 'answered',
    isMine: false,
    answer: {
      scholarId: 'ustaz-contoh',
      scholarName: 'Ustaz Contoh',
      scholarInitials: 'UC',
      badge: 'Asatizah Verified',
      preview: 'Perlu semak sama ada penyedia BNPL mempunyai perakuan patuh syariah dan struktur ta\'widh yang sah.',
      fullText: 'Skim BNPL yang diiktiraf patuh syariah membezakan antara caj ganti rugi sebenar (ta\'widh) yang dibenarkan dengan denda berganda berbentuk riba. Pengguna disaran memilih penyedia BNPL yang mempunyai pengesahan penasihat syariah bertauliah serta berdisiplin membayar tepat pada waktunya.',
      dalil: 'Larangan riba al-nasi\'ah & Kaedah Adh-Dharar yuzal.',
      qawaidLabel: 'Adh-Dharar yuzal'
    }
  },
  {
    id: 'q-4',
    topic: 'Ibadah',
    question: 'Adakah sah solat memakai pakaian yang terkena sedikit minyak wangi beralkohol sintetik?',
    askedBy: 'Siti Nurhaliza (contoh)',
    timeAgo: '2 hari lalu',
    status: 'answered',
    isMine: true,
    answer: {
      scholarId: 'dr-aisyah',
      scholarName: 'Dr. Aisyah Mansor',
      scholarInitials: 'AM',
      badge: 'Asatizah Verified',
      preview: 'Sah solat kerana alkohol sintetik untuk wangian bukan daripada proses pembuatan arak dan tidak dihukum najis.',
      fullText: 'Menurut pandangan yang muktamad dalam banyak fatwa kontemporari di Malaysia, alkohol industri/sintetik yang dihasilkan bukan daripada proses pembuatan khamr adalah tidak najis. Oleh itu, minyak wangi berasaskan alkohol sintetik harus digunakan dan sah dibawa solat.',
      dalil: 'Keputusan Muzakarah mengenai alkohol dalam pewangi & Kaedah Al-Masyaqqah Tajlib al-Taysir.',
      qawaidLabel: 'Al-Masyaqqah Tajlib al-Taysir'
    }
  }
];

export const KNOWLEDGE_LIBRARY = {
  qawaid: [
    {
      id: 'al-umur',
      number: 1,
      title: 'Al-Umur bi Maqasidiha',
      arabic: 'الأمور بمقاصدها',
      shortDesc: 'Setiap perkara dinilai berdasarkan tujuannya.',
      fatwaCount: 14,
      explanation: 'Kaedah asas pertama dalam fiqh Islam yang menetapkan bahawa hukum sesuatu perbuatan atau akad bergantung kepada niat dan matlamat pelakunya.',
      example: 'Dalam industri halal dan muamalat, penamaan produk atau akad dinilai berdasarkan hakikat kandungan serta tujuan sebenar, bukan sekadar label luaran.',
      relatedFatwaIds: ['gelatin-sumber-bercampur', 'kolagen-kosmetik', 'adab-berbeza-pendapat']
    },
    {
      id: 'al-yaqin',
      number: 2,
      title: 'Al-Yaqin la Yazulu bil-Syak',
      arabic: 'اليقين لا يزول بالشك',
      shortDesc: 'Keyakinan tidak hilang dengan keraguan.',
      fatwaCount: 22,
      explanation: 'Sesuatu hukum yang telah sabit dengan yakin tidak berubah hanya disebabkan sangkaan atau keraguan semata-mata sehingga ada bukti yang jelas.',
      example: 'Bahan makanan daripada sumber tumbuhan pada asalnya halal dan suci sehingga dibuktikan sebaliknya melalui bukti bahan mentah atau pencemaran najis.',
      relatedFatwaIds: ['etanol-perisa', 'gelatin-sumber-bercampur', 'enzim-mikrob-keju', 'perisa-aditif-e471']
    },
    {
      id: 'al-masyaqqah',
      number: 3,
      title: 'Al-Masyaqqah Tajlib al-Taysir',
      arabic: 'المشقة تجلب التيسير',
      shortDesc: 'Kesukaran membawa kepada kemudahan.',
      fatwaCount: 9,
      explanation: 'Apabila wujud kesukaran luar biasa yang melampaui kadar biasa, syariat menyediakan keringanan (rukhsah) agar hukum Islam kekal praktikal dan rahmah.',
      example: 'Kelonggaran penggunaan teknik sembelihan industri terkawal dan kelonggaran perubatan dalam keadaan darurat apabila tiada alternatif halal.',
      relatedFatwaIds: ['sembelihan-stunner', 'enzim-mikrob-keju', 'solat-jamak-kesesakan']
    },
    {
      id: 'adh-dharar',
      number: 4,
      title: 'Adh-Dharar Yuzal',
      arabic: 'الضرر يزال',
      shortDesc: 'Kemudaratan hendaklah dihilangkan.',
      fatwaCount: 17,
      explanation: 'Segala bentuk mudarat terhadap agama, nyawa, akal, kesihatan atau harta hendaklah dicegah dan dihapuskan tanpa menimbulkan mudarat yang lebih besar.',
      example: 'Penetapan had keselamatan bahan kimia/etanol dalam produk makanan serta larangan skim pelaburan yang menindas dan penuh penipuan.',
      relatedFatwaIds: ['etanol-perisa', 'aset-digital-kripto', 'sembelihan-stunner']
    },
    {
      id: 'al-adah',
      number: 5,
      title: 'Al-\'Adah Muhakkamah',
      arabic: 'العادة محكمة',
      shortDesc: 'Adat atau \'uruf boleh dijadikan asas hukum.',
      fatwaCount: 11,
      explanation: 'Amalan kebiasaan masyarakat (\'uruf) yang baik dan tidak bercanggah dengan nas syarak boleh dirujuk untuk menentukan hukum transaksi dan tafsiran istilah.',
      example: 'Pengiktirafan \'uruf perdagangan digital, pemilikan rekod elektronik (qabd hukmi) dan piawaian kontrak moden.',
      relatedFatwaIds: ['aset-digital-kripto', 'istihalah-cuka', 'adab-berbeza-pendapat']
    }
  ],
  usul: [
    {
      id: 'sadd-zariah',
      number: 1,
      title: 'Sadd al-Zari\'ah',
      arabic: 'سد الذريعة',
      shortDesc: 'Menutup jalan yang boleh membawa kepada perkara haram.',
      fatwaCount: 8,
      explanation: 'Prinsip pencegahan dalam Usul Fiqh yang melarang perbuatan yang pada asalnya harus apabila ia jelas membuka ruang kepada kemudaratan atau maksiat.',
      example: 'Mengelakkan penggunaan perisa beralkohol atau penamaan makanan yang menyerupai minuman arak walaupun kadar alkoholnya rendah.',
      relatedFatwaIds: ['etanol-perisa']
    },
    {
      id: 'maslahah',
      number: 2,
      title: 'Maslahah Mursalah',
      arabic: 'المصلحة المرسلة',
      shortDesc: 'Mengambil kira kemaslahatan umum yang selari dengan syarak.',
      fatwaCount: 12,
      explanation: 'Penetapan hukum berasaskan manfaat awam yang tidak disebut secara khusus dalam nas, tetapi menepati objektif syariah.',
      example: 'Mewujudkan sistem pensijilan halal berpusat, pelabelan ramuan dan kawal selia bursa aset digital.',
      relatedFatwaIds: ['aset-digital-kripto', 'sembelihan-stunner']
    },
    {
      id: 'istishab',
      number: 3,
      title: 'Al-Istishab',
      arabic: 'الاستصحاب',
      shortDesc: 'Mengekalkan hukum asal sehingga wujud dalil yang mengubahnya.',
      fatwaCount: 10,
      explanation: 'Kaedah Usul Fiqh yang mengekalkan keadaan asal sesuatu perkara (seperti keharusan bahan makanan tumbuhan) selagi tiada bukti perubahan hukum.',
      example: 'Digunakan dalam semakan bahan mentah baharu yang tidak berasal daripada sumber haiwan atau najis.',
      relatedFatwaIds: ['perisa-aditif-e471', 'kolagen-kosmetik']
    },
    {
      id: 'istihsan',
      number: 4,
      title: 'Al-Istihsan',
      arabic: 'الاستحسان',
      shortDesc: 'Beralih kepada dalil lebih kuat demi keadilan dan kemudahan.',
      fatwaCount: 6,
      explanation: 'Pengecualian daripada hukum umum kepada hukum khusus berdasarkan nas, ijmak, darurat atau maslahah yang lebih kukuh.',
      example: 'Aplikasi kontrak tempahan (istisna\') dan transaksi perdagangan moden dalam rantaian bekalan halal.',
      relatedFatwaIds: ['aset-digital-kripto']
    }
  ],
  maqasid: [
    {
      id: 'hifz-din',
      number: 1,
      title: 'Hifz al-Din (Memelihara Agama)',
      arabic: 'حفظ الدين',
      shortDesc: 'Menjaga kesucian akidah, ibadah dan panduan syariah umat.',
      fatwaCount: 19,
      explanation: 'Keutamaan tertinggi dalam Maqasid Syariah bagi memastikan umat Islam dapat beramal dengan ilmu yang sahih, beradab dan jelas sumbernya.',
      example: 'Menyediakan sumber fatwa yang disahkan dan mengelakkan kekeliruan hukum di media sosial.',
      relatedFatwaIds: ['adab-berbeza-pendapat', 'solat-jamak-kesesakan']
    },
    {
      id: 'hifz-nafs',
      number: 2,
      title: 'Hifz al-Nafs (Memelihara Nyawa & Kesihatan)',
      arabic: 'حفظ النفس',
      shortDesc: 'Menjamin keselamatan makanan, ubat-ubatan dan kesejahteraan fizikal.',
      fatwaCount: 15,
      explanation: 'Syariat sangat menekankan aspek halalan tayyiban — bukan sekadar halal dari sudut hukum, malah bersih, selamat dan berkhasiat.',
      example: 'Kawalan bahan aditif, sembelihan bersih dan semakan keselamatan kosmetik serta farmaseutikal.',
      relatedFatwaIds: ['kolagen-kosmetik', 'sembelihan-stunner']
    },
    {
      id: 'hifz-aql',
      number: 3,
      title: 'Hifz al-\'Aql (Memelihara Akal)',
      arabic: 'حفظ العقل',
      shortDesc: 'Melindungi akal daripada bahan memabukkan dan maklumat palsu.',
      fatwaCount: 11,
      explanation: 'Menjadi asas pengharaman arak dan bahan memabukkan serta galakan perbincangan ilmiah berpandukan dalil.',
      example: 'Garis panduan ketat terhadap etanol dan bahan penapaian dalam makanan serta minuman.',
      relatedFatwaIds: ['etanol-perisa', 'istihalah-cuka']
    },
    {
      id: 'hifz-mal',
      number: 4,
      title: 'Hifz al-Mal (Memelihara Harta)',
      arabic: 'حفظ المال',
      shortDesc: 'Melindungi transaksi ekonomi daripada riba, gharar dan penipuan.',
      fatwaCount: 13,
      explanation: 'Menjamin keadilan dalam urus niaga, pelaburan dan industri halal agar harta diperoleh serta dibelanjakan secara berkat.',
      example: 'Fatwa pelaburan aset digital dan garis panduan pembiayaan pengguna patuh syariah.',
      relatedFatwaIds: ['aset-digital-kripto']
    }
  ]
};

export const HALAL_CATEGORIES = [
  { id: 'alkohol-etanol', name: 'Alkohol & Etanol', count: 14, icon: 'droplet', sampleIngredients: ['Etanol pelarut', 'Perisa vanila', 'Cuka penapaian'] },
  { id: 'istihalah', name: 'Istihalah', count: 9, icon: 'refresh', sampleIngredients: ['Cuka arak', 'Sabun lemak', 'Transformasi kimia'] },
  { id: 'sembelihan', name: 'Sembelihan', count: 21, icon: 'shield', sampleIngredients: ['Stunner elektrik', 'Sembelihan mekanikal', 'Loji import'] },
  { id: 'gelatin-enzim', name: 'Gelatin & Enzim', count: 11, icon: 'flask', sampleIngredients: ['Gelatin lembu', 'Rennet keju', 'Enzim mikrob'] },
  { id: 'perisa-aditif', name: 'Perisa & Aditif', count: 16, icon: 'sparkle', sampleIngredients: ['E471', 'L-Sisteina', 'Carmine E120'] },
  { id: 'kosmetik-farmasi', name: 'Kosmetik & Farmasi', count: 8, icon: 'plusCircle', sampleIngredients: ['Kolagen marin', 'Gliserin', 'Kapsul ubat'] }
];

export const INITIAL_REPORTS = [
  {
    id: 'rep-1',
    fatwaTitle: 'Hukum Pelaburan Aset Digital & Mata Wang Kripto',
    commentAuthor: 'Pengguna #842',
    commentText: 'Siapa yang kata harus tu jelas tak faham agama langsung!',
    reason: 'Melanggar Adab Ikhtilaf (serangan peribadi)',
    timeAgo: '45 minit lalu',
    status: 'pending'
  },
  {
    id: 'rep-2',
    fatwaTitle: 'Hukum Penggunaan Etanol dalam Perisa Makanan',
    commentAuthor: 'Akaun Promosi',
    commentText: 'Beli produk kami 100% dijamin tanpa perlu semak sijil...',
    reason: 'Kandungan promosi / tiada sandaran dalil',
    timeAgo: '3 jam lalu',
    status: 'pending'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'Jawapan baharu daripada Ustaz Contoh',
    body: 'Soalan berkaitan gelatin lembu import telah dijawab dengan rujukan kaedah fiqh.',
    timeAgo: '2 jam lalu',
    unread: true,
    targetTab: 'tanya'
  },
  {
    id: 'n-2',
    title: 'Kemas kini Status Fatwa',
    body: 'Hukum Pelaburan Aset Digital & Kripto telah dikemas kini dengan nota staking.',
    timeAgo: '1 hari lalu',
    unread: true,
    targetFatwaId: 'aset-digital-kripto'
  },
  {
    id: 'n-3',
    title: 'Zon Halal · Rujukan Industri',
    body: '6 kategori rujukan bahan mentah halal kini sedia diterokai oleh pengamal industri.',
    timeAgo: '3 hari lalu',
    unread: false,
    targetTab: 'halal'
  }
];
