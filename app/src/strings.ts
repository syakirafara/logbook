// Every piece of text shown in the app lives in this file (Indonesian and English).
export type Locale = 'id' | 'en';

const LOCALE_KEY = 'paraf-locale';

function readLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    return 'id';
  }
  return 'id';
}

let locale = readLocale();

function saveLocale(next: Locale): void {
  try {
    localStorage.setItem(LOCALE_KEY, next);
  } catch {
    return;
  }
}

function grouped(value: number): string {
  return value.toLocaleString(locale === 'en' ? 'en-US' : 'id-ID');
}

type Feature = { icon: 'clock' | 'pen' | 'hourglass' | 'lock'; title: string; text: string };

export const id = {
  app: {
    name: 'Paraf',
    tagline: 'Logbook magang di blockchain. Pembimbing diam = disetujui.',
    network: 'Devnet',
    title: 'Paraf · Logbook magang di Solana',
    description:
      'Paraf: logbook magang di Solana. Pembimbing diam = disetujui, halaman tidak bisa ditulis mundur, dan siapa saja bisa mengeceknya.',
  },

  language: {
    label: 'Bahasa',
    id: 'Bahasa Indonesia',
    en: 'English',
    proofFile: {
      title: 'File halaman Paraf. Simpan baik-baik: berisi catatan lengkapmu.',
      salt: 'Salt:',
      internship: 'Magang:',
      day: 'Hari:',
      textLine: '--- Catatan lengkap (semua di bawah baris ini) ---',
    },
  },

  hero: {
    eyebrow: 'Logbook magang di Solana',
    titleStart: 'Logbook magang yang jujur, dan ',
    titleMark: 'tidak bisa digantung',
    titleEnd: ' pembimbing.',
    text: 'Magang menulis satu halaman setiap hari. Pembimbing memparaf dalam batas waktu. Kalau pembimbing diam sampai waktunya habis, halaman otomatis disetujui. Semua tercatat di blockchain, jadi siapa saja bisa mengeceknya.',
    ctaIntern: 'Tulis logbook',
    ctaVerify: 'Cek logbook publik',
    replayStamp: 'Klik kertasnya untuk melihat stempel PARAF',
    sample: {
      time: 'Rabu, 08.00',
      line1: 'Membantu input data wajib pajak dan merapikan arsip.',
      line2: 'Belajar membuat laporan bulanan.',
    },
    featuresEyebrow: 'Cara kerja',
    featuresTitle: 'Empat aturan yang dijaga blockchain',
    features: [
      {
        icon: 'clock',
        title: 'Tidak bisa ditulis mundur',
        text: 'Halaman hanya bisa ditulis pada harinya. Jam blockchain yang menentukan "hari ini", bukan jam laptop.',
      },
      {
        icon: 'pen',
        title: 'Diparaf tepat waktu',
        text: 'Pembimbing menyetujui atau menolak setiap halaman di dalam jendela paraf.',
      },
      {
        icon: 'hourglass',
        title: 'Diam = disetujui',
        text: 'Pembimbing sibuk dan tidak sempat memparaf? Setelah waktunya habis, halaman tetap disetujui.',
      },
      {
        icon: 'lock',
        title: 'Uang saku terkunci',
        text: 'Uang saku dikunci sejak awal dan hanya bisa diambil untuk hari yang disetujui.',
      },
    ] as Feature[],
  },

  theme: {
    toDark: 'Ganti ke mode gelap',
    toLight: 'Ganti ke mode terang',
  },

  tabs: {
    label: 'Pilih peranmu',
    eyebrow: 'Coba sekarang',
    title: 'Pilih peranmu',
  },

  roles: {
    register: {
      tab: 'Daftar',
      sub: 'Koordinator',
      label: 'Koordinator',
      title: 'Daftarkan magang',
      intro:
        'Koordinator (misalnya kampus) mendaftarkan magang: siapa magang dan pembimbingnya, berapa lama satu hari, dan berapa lama waktu pembimbing untuk memparaf.',
    },
    intern: {
      tab: 'Magang',
      sub: 'Tulis logbook hari ini',
      label: 'Magang',
      title: 'Logbook-mu',
      intro: 'Tulis satu halaman per hari, pada hari itu juga. Halaman tidak bisa ditulis belakangan, jadi setiap halaman jujur.',
    },
    supervisor: {
      tab: 'Pembimbing',
      sub: 'Paraf atau tolak',
      label: 'Pembimbing',
      title: 'Halaman yang menunggu paraf',
      intro: 'Paraf setiap halaman sebelum waktunya habis. Kalau kamu diam, halaman dihitung disetujui.',
    },
    verify: {
      tab: 'Cek Publik',
      sub: 'Tanpa dompet',
      label: 'Siapa saja',
      title: 'Cek logbook',
      intro: 'Siapa saja bisa mengecek logbook magang langsung dari blockchain. Tidak perlu dompet.',
    },
  },

  common: {
    loading: 'Memuat…',
    copy: 'Salin',
    copied: 'Tersalin',
    day: (day: number) => `Hari ${day}`,
    dayOf: (day: number, total: number) => `Hari ${day} dari ${total}`,
    publicPage: 'Logbook publik',
  },

  wallet: {
    connectIntern: 'Sambungkan dompet magang untuk melihat logbook-mu.',
    connectSupervisor: 'Sambungkan dompet pembimbing untuk melihat halaman yang menunggu paraf.',
    connectCoordinator: 'Sambungkan dompet koordinator. Dompet ini membayar akun magang dan uang saku.',
    phantomHint: 'Pakai Phantom? Buka Settings → Developer Settings → nyalakan Testnet Mode, lalu pilih Solana Devnet.',
    faucetHint: 'Butuh SOL devnet? Gratis di faucet.solana.com.',
    connectedAs: 'Tersambung sebagai',
    switchAccount: 'Ganti akun',
    switchHint: 'Baru ganti akun di Phantom? Klik "Ganti akun" supaya web ikut berganti.',
    modalTitle: 'Pilih dompet Solana untuk melanjutkan',
    button: {
      'change-wallet': 'Ganti dompet',
      connecting: 'Menyambungkan…',
      'copy-address': 'Salin alamat',
      copied: 'Tersalin',
      disconnect: 'Putuskan',
      'has-wallet': 'Sambungkan',
      'no-wallet': 'Pilih Dompet',
    },
  },

  setup: {
    title: 'Perlu diatur: program ID',
    missing: 'VITE_PROGRAM_ID belum diisi, jadi web tidak tahu program mana yang dipakai.',
    invalid: 'VITE_PROGRAM_ID bukan alamat Solana yang valid.',
    placeholder:
      'VITE_PROGRAM_ID masih berisi contoh 1111…1111. Pakai program ID yang muncul di Solana Playground setelah deploy.',
    steps: [
      'Deploy program dari Solana Playground (beta.solpg.io), lalu salin program ID-nya.',
      'Buat file app/.env.local berisi baris VITE_PROGRAM_ID=<program ID-mu> (lihat app/.env.example).',
      'Jalankan ulang npm run dev. Di Vercel, isi VITE_PROGRAM_ID di Environment Variables lalu deploy ulang.',
    ],
    programMissing:
      'Tidak ada program di alamat VITE_PROGRAM_ID di devnet. Cek ID-nya dan pastikan program sudah di-deploy ke devnet.',
    notProgram: 'Alamat VITE_PROGRAM_ID ada di devnet, tapi bukan program.',
  },

  footer: {
    public:
      'Semua yang ditulis ke Solana bersifat publik dan permanen. Tulis ringkasan singkat dan jangan pernah menulis hal rahasia.',
    program: 'Program',
    clockSyncing: 'Jam blockchain: menyinkronkan…',
    clockOffset: (seconds: number) =>
      seconds === 0
        ? 'Jam blockchain: sama dengan perangkatmu'
        : `Jam blockchain: ${Math.abs(seconds)} detik ${seconds > 0 ? 'lebih cepat dari' : 'lebih lambat dari'} perangkatmu`,
  },

  register: {
    internLabel: 'Alamat dompet magang',
    internHelp: 'Dompet yang akan menulis halaman harian.',
    useMyWallet: 'Pakai dompetku',
    supervisorLabel: 'Alamat dompet pembimbing',
    supervisorHelp: 'Dompet yang memparaf atau menolak halaman. Harus berbeda dari dompet magang.',
    hostOrgLabel: 'Tempat magang',
    hostOrgHelp: 'Publik dan permanen.',
    hostOrgPlaceholder: 'Contoh: PT Maju Jaya',
    startLabel: 'Mulai',
    startNow: 'Sekarang',
    startLater: 'Pada waktu tertentu',
    startAtLabel: 'Waktu mulai (waktu lokalmu)',
    startAtHelp: 'Dari sekarang sampai 366 hari ke depan.',
    dayLengthLabel: 'Panjang satu hari',
    dayPresets: {
      real: 'Hari sungguhan (24 jam)',
      demo: 'Demo (3 menit)',
      custom: 'Atur sendiri',
    },
    reviewLabel: 'Jendela paraf',
    reviewHelp: 'Berapa lama pembimbing bisa memparaf sebuah halaman, dihitung sejak halaman dikirim.',
    reviewPresets: {
      twoDays: '2 hari',
      oneDay: '1 hari',
      demo: 'Demo (2 menit)',
      custom: 'Atur sendiri',
    },
    secondsLabel: 'Detik',
    daysLabel: 'Jumlah hari (halaman)',
    stipendLabel: 'Uang saku per hari yang disetujui, dalam SOL (opsional)',
    stipendHelp: 'Kosongkan kalau tidak ada uang saku. Seluruh jumlahnya dikunci dari dompetmu sekarang.',
    stipendPlaceholder: '0.01',
    totalLocked: (sol: string) => `Kamu akan mengunci ${sol} sekarang, ditambah sedikit deposit sewa untuk akun magang.`,
    selfRegistered:
      'Kamu mendaftarkan dompetmu sendiri sebagai magang. Orang yang mengecek akan melihat magang ini sebagai "didaftarkan sendiri (tempat magang belum terverifikasi)".',
    submit: 'Daftarkan magang',
    txLabel: 'Daftarkan magang',
    errors: {
      address: 'Masukkan alamat dompet Solana yang valid.',
      notWallet: 'Ini alamat program (PDA), bukan dompet. Tempel alamat dompet.',
      sameWallet: 'Dompet magang dan pembimbing harus berbeda.',
      hostOrgEmpty: 'Isi tempat magang.',
      hostOrgLong: (bytes: number, max: number) => `Terlalu panjang: ${bytes} dari ${max} byte.`,
      startAt: 'Pilih waktu mulai yang valid.',
      startPast: 'Waktu ini sudah lewat. Pilih waktu mulai dari sekarang, atau pilih "Sekarang".',
      startTooFar: 'Pilih waktu mulai paling lambat 366 hari dari sekarang.',
      seconds: (min: number, max: number) =>
        `Isi detik dalam bilangan bulat dari ${min} sampai ${grouped(max)} (31 hari).`,
      days: (max: number) => `Isi bilangan bulat dari 1 sampai ${max}.`,
      stipend: 'Isi jumlah dalam SOL, misalnya 0.01 (paling banyak 9 angka desimal, pakai titik).',
    },
    successTitle: 'Magang berhasil didaftarkan',
    successText: 'Kirim link ini ke magang dan pembimbing. Siapa saja bisa membukanya untuk mengecek logbook.',
    shareLabel: 'Link untuk dibagikan',
    addressLabel: 'Akun magang (PDA)',
    openVerify: 'Buka di Cek Publik',
    another: 'Daftarkan lagi',
  },

  intern: {
    noneTitle: 'Tidak ada magang untuk dompet ini',
    noneText:
      'Minta koordinatormu mendaftarkan dompet ini sebagai magang. Untuk demo, kamu bisa mendaftarkan dirimu sendiri di tab Daftar (akan ditandai belum terverifikasi).',
    choose: 'Magang',
    notStartedTitle: 'Belum dimulai',
    startsIn: 'Mulai dalam',
    endedTitle: 'Magang sudah selesai',
    endedText: 'Semua hari sudah lewat, jadi tidak ada halaman lagi yang bisa ditulis.',
    timeLeft: 'Sisa waktu hari ini',
    chainClockNote: 'Dihitung dengan jam blockchain, bukan jam perangkatmu.',
    writtenTitle: 'Halaman hari ini sudah ditulis',
    nextDayIn: 'Hari berikutnya mulai dalam',
    summaryLabel: 'Ringkasan publik',
    summaryHelp: 'Disimpan di Solana: publik dan permanen. Jangan tulis hal rahasia.',
    summaryPlaceholder: 'Hari ini kamu mengerjakan apa?',
    bytes: (used: number, max: number) => `${used} / ${max} byte`,
    fullTextLabel: 'Catatan lengkap (opsional, pribadi)',
    fullTextHelp:
      'Tetap di perangkat ini. Yang dikirim ke blockchain hanya sidik jarinya: hash SHA-256 dari catatan yang dicampur "salt" acak, jadi tidak ada yang bisa menebak isinya. Nanti kamu bisa membuktikan catatannya tidak diubah.',
    submit: 'Kirim halaman hari ini',
    tooLate: (seconds: number) =>
      `Sisa waktu hari ini kurang dari ${seconds} detik. Tunggu hari berikutnya: blockchain mungkin sudah menghitung halamanmu sebagai milik besok.`,
    rentNote: 'Setiap halaman butuh sedikit deposit sewa (sekitar 0.003 SOL devnet).',
    saveCopyTitle: 'Simpan file halamanmu',
    saveCopyText:
      'Untuk membuktikan halaman ini nanti, kamu butuh file ini: isinya catatan lengkap dan salt acaknya. Tidak ada yang bisa membuatnya ulang, termasuk web ini, jadi simpan sekarang.',
    saveCopy: 'Simpan sebagai .txt',
    txSubmit: (day: number) => `Kirim halaman hari ${day}`,
    historyTitle: 'Halaman-halamanmu',
    historyEmpty: 'Belum ada hari yang dimulai.',
    reviewLeft: 'Pembimbing masih bisa memparaf selama',
    silentNote: 'Pembimbing diam sampai waktunya habis. Klik Sahkan supaya halaman ini dihitung disetujui.',
    missingNote: 'Tidak ada halaman yang ditulis pada hari ini.',
    todayNotWritten: 'Belum ditulis.',
    stipendTitle: 'Uang saku',
    stipendPerDay: 'Per hari disetujui',
    approvedDays: 'Hari disetujui',
    paidDays: 'Hari dibayar',
    claimable: 'Bisa diambil',
    stillLocked: 'Masih terkunci',
    claim: 'Ambil uang saku',
    txClaim: 'Ambil uang saku',
    finalizeFirst: (count: number) =>
      `${count} halaman yang didiamkan pembimbing siap disahkan. Sahkan dulu supaya ikut dihitung.`,
    backdateTitle: 'Coba curang (demo)',
    backdateText:
      'Minta program menerima halaman untuk hari lain. Ini hanya simulasi: dompetmu tidak diminta tanda tangan dan tidak ada yang dikirim.',
    backdateButton: (day: number) => `Coba tulis mundur ke hari ${day}`,
    futureButton: (day: number) => `Coba tulis hari ${day} duluan`,
    backdateNone: 'Belum ada yang bisa dicoba: tidak ada hari lain yang belum punya halaman.',
    backdateRunning: 'Bertanya ke program…',
    backdateBlocked: 'Ditolak program',
    backdateAllowed: 'Simulasinya lolos. Seharusnya tidak begitu, jadi cek programnya.',
    backdateSummary: 'Halaman mundur (demo)',
    simulationFailed: 'Simulasi gagal',
  },

  supervisor: {
    noneTitle: 'Dompet ini belum menjadi pembimbing di magang mana pun',
    noneText: 'Setelah koordinator mendaftarkanmu sebagai pembimbing, halaman logbook magangmu muncul di sini.',
    queueTitle: 'Menunggu paraf',
    queueEmpty: 'Tidak ada yang perlu diparaf sekarang.',
    timeLeft: 'Sisa waktu paraf',
    submittedAt: 'Dikirim',
    approve: 'Paraf',
    reject: 'Tolak',
    reasonLabel: 'Alasan menolak',
    hasFullText: 'Magang melampirkan catatan lengkap pribadi (sidik jarinya ada di blockchain).',
    noFullText: 'Tidak ada catatan lengkap pribadi.',
    silentTitle: 'Lewat tanpa paraf',
    silentText: 'Kamu diam sampai waktunya habis, jadi halaman ini dihitung disetujui setelah ada yang mengesahkannya.',
    internshipsTitle: 'Magang bimbinganmu',
    internLabel: 'Magang',
    txApprove: (day: number) => `Paraf hari ${day}`,
    txReject: (day: number) => `Tolak hari ${day}`,
  },

  reasons: ['Tanpa alasan', 'Tidak hadir', 'Kurang lengkap', 'Lainnya'],
  unknownReason: (code: number) => `Kode alasan ${code}`,

  verify: {
    lookupLabel: 'Alamat magang',
    lookupHelp: 'Alamat akun magang, seperti di link yang dibagikan (…?i=<alamat>).',
    lookupButton: 'Cek',
    invalid: 'Itu bukan alamat Solana yang valid.',
    notFound: 'Tidak ada magang Paraf di alamat ini di devnet.',
    selfRegistered: 'Didaftarkan sendiri (tempat magang belum terverifikasi)',
    selfRegisteredHelp: 'Magang mendaftarkan magang ini dengan dompetnya sendiri, jadi belum ada yang menjamin tempat magangnya.',
    walletsTitle: 'Dompet',
    internWallet: 'Magang',
    supervisorWallet: 'Pembimbing',
    coordinatorWallet: 'Koordinator',
    scheduleTitle: 'Jadwal',
    startsAt: 'Mulai',
    dayLength: 'Panjang satu hari',
    reviewWindow: 'Jendela paraf',
    progress: 'Progres',
    notStarted: 'Belum dimulai',
    finished: 'Selesai',
    totalsTitle: 'Ringkasan',
    submitted: 'Halaman ditulis',
    approved: 'Disetujui (termasuk karena diam)',
    autoApproved: 'Disetujui karena diam',
    rejected: 'Ditolak',
    missing: 'Hari terlewat',
    stipendPaid: 'Uang saku dibayar',
    calendarTitle: 'Kalender',
    calendarHelp: 'Pilih satu hari untuk melihat halamannya.',
    submittedAt: 'Dikirim',
    reviewedAt: 'Diparaf',
    finalizedAt: 'Disahkan',
    reason: 'Alasan',
    fingerprint: 'Sidik jari catatan lengkap (SHA-256 dengan salt)',
    noFingerprint: 'Tidak ada catatan lengkap pribadi yang dilampirkan.',
    pageAccount: 'Akun halaman',
    internshipAccount: 'Akun magang',
    noPage: 'Tidak ada halaman untuk hari ini.',
    hashTitle: 'Cek catatan lengkap',
    hashHelp:
      'Buka file yang disimpan magang untuk halaman ini, atau tempel isinya. File itu berisi catatan lengkap dan salt acaknya. Keduanya di-hash di browser-mu lalu dibandingkan dengan sidik jari di blockchain. Tidak ada yang diunggah.',
    hashFileLabel: 'File halaman yang disimpan (.txt)',
    hashLabel: 'Isi file',
    hashButton: 'Cek',
    hashMatch: 'Cocok: ini persis catatan yang dulu dikirim.',
    hashNoMatch: 'Tidak cocok: file ini milik halaman lain, atau isinya sudah diubah.',
    hashNotAFile:
      'Ini bukan file halaman Paraf. File harus punya baris "Salt:" dan baris "--- Catatan lengkap (semua di bawah baris ini) ---".',
  },

  status: {
    approved: 'Diparaf',
    autoApproved: 'Disetujui karena diam',
    rejected: 'Ditolak',
    pending: 'Menunggu paraf',
    silent: 'Didiamkan: siap disahkan',
    missing: 'Terlewat',
    today: 'Hari ini',
    upcoming: 'Akan datang',
    legend: 'Keterangan',
  },

  stamp: {
    approved: 'PARAF',
    approvedSub: 'Disetujui pembimbing',
    autoApproved: 'SAH',
    autoApprovedSub: 'Diam = disetujui',
  },

  finalize: {
    button: 'Sahkan (diam = setuju)',
    needWallet: 'Sambungkan dompet apa saja untuk membayar biaya jaringan yang sangat kecil.',
    tx: (day: number) => `Sahkan hari ${day}`,
  },

  tx: {
    simulating: 'Mengecek ke program…',
    signing: 'Menunggu konfirmasi di dompetmu… (klik Confirm dalam 1 menit)',
    confirming: 'Mencatat ke devnet…',
    done: 'Berhasil.',
    failed: 'Tidak berhasil.',
    viewTx: 'Lihat transaksi',
    recent: 'Transaksi terbaru',
    dismiss: 'Tutup',
    logs: 'Log program',
  },

  programErrors: {
    SupervisorIsIntern: 'Dompet pembimbing dan magang harus berbeda.',
    HostOrgTooLong: 'Nama tempat magang terlalu panjang (maksimal 40 byte).',
    InvalidSchedule: 'Jadwal tidak valid: cek waktu mulai, panjang hari, jendela paraf, dan jumlah hari.',
    MathOverflow: 'Angkanya terlalu besar.',
    NotStarted: 'Magang ini belum dimulai.',
    InternshipEnded: 'Magang ini sudah selesai.',
    NotCurrentPeriod: 'Kamu hanya bisa menulis halaman untuk hari ini.',
    InvalidSummary: 'Ringkasan harus 1 sampai 160 byte.',
    NotIntern: 'Hanya magang di magang ini yang bisa melakukannya.',
    NotSupervisor: 'Hanya pembimbing magang ini yang bisa memparaf.',
    WrongInternship: 'Halaman ini milik magang lain.',
    NotPending: 'Halaman ini sudah diparaf.',
    ReviewWindowClosed: 'Waktu paraf sudah habis.',
    ReviewWindowOpen: 'Waktu paraf belum habis.',
    NothingToClaim: 'Belum ada uang saku yang bisa diambil.',
    InsufficientFunds: 'Sisa uang saku di magang ini tidak cukup.',
  } as Record<string, string>,

  errors: {
    programRule: (name: string, code: number) => `Ditolak program Paraf (${name}, error ${code}). Tidak ada yang berubah.`,
    anchorRule: (code: number) => `Ditolak Anchor, framework yang dipakai program ini (error ${code}).`,
    cancelled: 'Kamu membatalkan permintaan di dompetmu.',
    noSol: 'SOL devnet di dompetmu tidak cukup. Minta SOL devnet gratis di faucet.solana.com, lalu coba lagi.',
    alreadyExists: 'Ini sudah ada di blockchain. Satu hari hanya bisa punya satu halaman.',
    programMissing: 'Program Paraf tidak ditemukan di devnet. Cek VITE_PROGRAM_ID.',
    expired: 'Transaksinya kedaluwarsa sebelum tercatat. Silakan coba lagi.',
    tooSlow: 'Kamu terlalu lama sebelum klik Confirm di dompet.',
    tooSlowHint: 'Transaksi Solana hanya berlaku sekitar 1 menit. Klik tombolnya lagi, lalu langsung klik Confirm.',
    rateLimited: 'Server devnet sedang sibuk (terlalu banyak permintaan). Tunggu beberapa detik lalu coba lagi.',
    network: 'Tidak bisa terhubung ke server Solana devnet. Cek koneksi internetmu.',
    wallet: 'Dompetmu tidak bisa mengirim transaksinya.',
    walletHint: 'Kalau pakai Phantom, pastikan Testnet Mode menyala dan Solana Devnet dipilih.',
    connectFirst: 'Sambungkan dompetmu dulu.',
    insecureHash: 'Browser-mu hanya mengizinkan hashing di halaman aman (https atau localhost).',
    txFailed: 'Jaringan menolak transaksi ini.',
    unknown: 'Terjadi kesalahan.',
  },

  time: {
    day: (n: number) => `${n} hari`,
    hour: (n: number) => `${n} jam`,
    minute: (n: number) => `${n} menit`,
    second: (n: number) => `${n} detik`,
    short: { d: ' hari', h: ' jam', m: ' mnt', s: ' dtk' },
  },
};

export type Strings = typeof id;

export const en: Strings = {
  app: {
    name: 'Paraf',
    tagline: 'Internship logbook on the blockchain. A silent supervisor counts as approval.',
    network: 'Devnet',
    title: 'Paraf · Internship logbook on Solana',
    description:
      'Paraf: an internship logbook on Solana. A silent supervisor counts as approval, pages cannot be backdated, and anyone can check the record.',
  },

  language: {
    label: 'Language',
    id: 'Bahasa Indonesia',
    en: 'English',
    proofFile: {
      title: 'Paraf page file. Keep it private: it holds your full text.',
      salt: 'Salt:',
      internship: 'Internship:',
      day: 'Day:',
      textLine: '--- Full text (everything below this line) ---',
    },
  },

  hero: {
    eyebrow: 'Internship logbook on Solana',
    titleStart: 'An internship logbook that is honest, and ',
    titleMark: 'cannot be left hanging',
    titleEnd: ' by a supervisor.',
    text: 'Interns write one page every day. Supervisors sign within a set window. If a supervisor stays silent until the window closes, the page is approved automatically. Everything is recorded on the blockchain, so anyone can check it.',
    ctaIntern: 'Write logbook',
    ctaVerify: 'Check public logbook',
    replayStamp: 'Click the paper to replay the SIGNED stamp',
    sample: {
      time: 'Wed, 08:00',
      line1: 'Helped enter tax data and tidy the archive.',
      line2: 'Learned to prepare the monthly report.',
    },
    featuresEyebrow: 'How it works',
    featuresTitle: 'Four rules enforced by the blockchain',
    features: [
      {
        icon: 'clock',
        title: 'No backdating',
        text: 'A page can only be written on its own day. The blockchain clock decides what "today" is, not the laptop clock.',
      },
      {
        icon: 'pen',
        title: 'Signed on time',
        text: 'Supervisors approve or reject every page inside the review window.',
      },
      {
        icon: 'hourglass',
        title: 'Silence means approval',
        text: 'Supervisor too busy to sign? Once the window closes, the page is approved anyway.',
      },
      {
        icon: 'lock',
        title: 'Stipend locked',
        text: 'The stipend is locked up front and can only be claimed for approved days.',
      },
    ] as Feature[],
  },

  theme: {
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },

  tabs: {
    label: 'Choose your role',
    eyebrow: 'Try it now',
    title: 'Choose your role',
  },

  roles: {
    register: {
      tab: 'Register',
      sub: 'Coordinator',
      label: 'Coordinator',
      title: 'Register an internship',
      intro:
        'The coordinator (for example, a university) registers the internship: who the intern and supervisor are, how long one day lasts, and how long the supervisor has to sign.',
    },
    intern: {
      tab: 'Intern',
      sub: "Write today's page",
      label: 'Intern',
      title: 'Your logbook',
      intro: 'Write one page per day, on that same day. Pages cannot be written later, so every page is honest.',
    },
    supervisor: {
      tab: 'Supervisor',
      sub: 'Approve or reject',
      label: 'Supervisor',
      title: 'Pages waiting for signature',
      intro: 'Sign each page before the window closes. If you stay silent, the page counts as approved.',
    },
    verify: {
      tab: 'Public check',
      sub: 'No wallet needed',
      label: 'Anyone',
      title: 'Check logbook',
      intro: 'Anyone can check an internship logbook straight from the blockchain. No wallet needed.',
    },
  },

  common: {
    loading: 'Loading…',
    copy: 'Copy',
    copied: 'Copied',
    day: (day: number) => `Day ${day}`,
    dayOf: (day: number, total: number) => `Day ${day} of ${total}`,
    publicPage: 'Public logbook',
  },

  wallet: {
    connectIntern: 'Connect the intern wallet to see your logbook.',
    connectSupervisor: 'Connect the supervisor wallet to see pages waiting for signature.',
    connectCoordinator: 'Connect the coordinator wallet. This wallet pays for the internship account and the stipend.',
    phantomHint: 'Using Phantom? Open Settings → Developer Settings → turn on Testnet Mode, then choose Solana Devnet.',
    faucetHint: 'Need devnet SOL? Get it free at faucet.solana.com.',
    connectedAs: 'Connected as',
    switchAccount: 'Switch account',
    switchHint: 'Just switched accounts in Phantom? Click "Switch account" so the web app follows.',
    modalTitle: 'Select a Solana wallet to continue',
    button: {
      'change-wallet': 'Change wallet',
      connecting: 'Connecting…',
      'copy-address': 'Copy address',
      copied: 'Copied',
      disconnect: 'Disconnect',
      'has-wallet': 'Connect',
      'no-wallet': 'Select Wallet',
    },
  },

  setup: {
    title: 'Needs setup: program ID',
    missing: 'VITE_PROGRAM_ID is not set, so the app does not know which program to use.',
    invalid: 'VITE_PROGRAM_ID is not a valid Solana address.',
    placeholder: 'VITE_PROGRAM_ID still contains the 1111…1111 example. Use the program ID shown in Solana Playground after deployment.',
    steps: [
      'Deploy the program from Solana Playground (beta.solpg.io), then copy its program ID.',
      'Create app/.env.local with the line VITE_PROGRAM_ID=<your program ID> (see app/.env.example).',
      'Restart npm run dev. On Vercel, set VITE_PROGRAM_ID under Environment Variables and redeploy.',
    ],
    programMissing: 'No program exists at the VITE_PROGRAM_ID address on devnet. Check the ID and make sure the program is deployed to devnet.',
    notProgram: 'The VITE_PROGRAM_ID address exists on devnet, but it is not a program.',
  },

  footer: {
    public: 'Everything written to Solana is public and permanent. Write a short summary and never include secrets.',
    program: 'Program',
    clockSyncing: 'Blockchain clock: syncing…',
    clockOffset: (seconds: number) =>
      seconds === 0
        ? 'Blockchain clock: same as this device'
        : `Blockchain clock: ${Math.abs(seconds)} seconds ${seconds > 0 ? 'ahead of' : 'behind'} this device`,
  },

  register: {
    internLabel: 'Intern wallet address',
    internHelp: 'The wallet that will write the daily pages.',
    useMyWallet: 'Use my wallet',
    supervisorLabel: 'Supervisor wallet address',
    supervisorHelp: 'The wallet that signs or rejects pages. Must be different from the intern wallet.',
    hostOrgLabel: 'Host organisation',
    hostOrgHelp: 'Public and permanent.',
    hostOrgPlaceholder: 'Example: Acme Corp',
    startLabel: 'Start',
    startNow: 'Now',
    startLater: 'At a set time',
    startAtLabel: 'Start time (your local time)',
    startAtHelp: 'From now up to 366 days ahead.',
    dayLengthLabel: 'Length of one day',
    dayPresets: {
      real: 'Real day (24 hours)',
      demo: 'Demo (3 minutes)',
      custom: 'Custom',
    },
    reviewLabel: 'Review window',
    reviewHelp: 'How long the supervisor has to sign a page, counted from when the page is submitted.',
    reviewPresets: {
      twoDays: '2 days',
      oneDay: '1 day',
      demo: 'Demo (2 minutes)',
      custom: 'Custom',
    },
    secondsLabel: 'Seconds',
    daysLabel: 'Number of days (pages)',
    stipendLabel: 'Stipend per approved day, in SOL (optional)',
    stipendHelp: 'Leave empty if there is no stipend. The whole amount is locked from your wallet now.',
    stipendPlaceholder: '0.01',
    totalLocked: (sol: string) => `You will lock ${sol} now, plus a small rent deposit for the internship account.`,
    selfRegistered:
      'You are registering your own wallet as the intern. Checkers will see this internship as "self-registered (host organisation unverified)".',
    submit: 'Register internship',
    txLabel: 'Register internship',
    errors: {
      address: 'Enter a valid Solana wallet address.',
      notWallet: 'This is a program address (PDA), not a wallet. Paste a wallet address.',
      sameWallet: 'Intern and supervisor wallets must be different.',
      hostOrgEmpty: 'Enter the host organisation.',
      hostOrgLong: (bytes: number, max: number) => `Too long: ${bytes} of ${max} bytes.`,
      startAt: 'Choose a valid start time.',
      startPast: 'That time has already passed. Choose a start time from now on, or pick "Now".',
      startTooFar: 'Choose a start time at most 366 days from now.',
      seconds: (min: number, max: number) =>
        `Enter a whole number of seconds from ${min} to ${grouped(max)} (31 days).`,
      days: (max: number) => `Enter a whole number from 1 to ${max}.`,
      stipend: 'Enter an amount in SOL, for example 0.01 (at most 9 decimal places, use a dot).',
    },
    successTitle: 'Internship registered',
    successText: 'Send this link to the intern and supervisor. Anyone can open it to check the logbook.',
    shareLabel: 'Link to share',
    addressLabel: 'Internship account (PDA)',
    openVerify: 'Open in Public check',
    another: 'Register another',
  },

  intern: {
    noneTitle: 'No internship for this wallet',
    noneText: 'Ask your coordinator to register this wallet as the intern. For a demo, you can register yourself in the Register tab (it will be marked unverified).',
    choose: 'Internship',
    notStartedTitle: 'Not started yet',
    startsIn: 'Starts in',
    endedTitle: 'Internship has ended',
    endedText: 'All days have passed, so there are no pages left to write.',
    timeLeft: 'Time left today',
    chainClockNote: 'Calculated with the blockchain clock, not your device clock.',
    writtenTitle: "Today's page has been written",
    nextDayIn: 'Next day starts in',
    summaryLabel: 'Public summary',
    summaryHelp: 'Stored on Solana: public and permanent. Do not include secrets.',
    summaryPlaceholder: 'What did you work on today?',
    bytes: (used: number, max: number) => `${used} / ${max} bytes`,
    fullTextLabel: 'Full note (optional, private)',
    fullTextHelp:
      'Stays on this device. Only its fingerprint is sent to the blockchain: a SHA-256 hash of the note mixed with a random "salt", so nobody can guess its contents. Later you can prove the note was not changed.',
    submit: "Submit today's page",
    tooLate: (seconds: number) =>
      `Less than ${seconds} seconds left today. Wait for the next day: the blockchain may already count your page as tomorrow's.`,
    rentNote: 'Each page needs a small rent deposit (about 0.003 devnet SOL).',
    saveCopyTitle: 'Save your page file',
    saveCopyText:
      'To prove this page later, you need this file: it contains the full note and its random salt. Nobody can recreate it, including this app, so save it now.',
    saveCopy: 'Save as .txt',
    txSubmit: (day: number) => `Submit day ${day} page`,
    historyTitle: 'Your pages',
    historyEmpty: 'No day has started yet.',
    reviewLeft: 'Supervisor can still sign for',
    silentNote: 'The supervisor stayed silent until the window closed. Click Finalize to count this page as approved.',
    missingNote: 'No page was written today.',
    todayNotWritten: 'Not written.',
    stipendTitle: 'Stipend',
    stipendPerDay: 'Per approved day',
    approvedDays: 'Approved days',
    paidDays: 'Paid days',
    claimable: 'Claimable',
    stillLocked: 'Still locked',
    claim: 'Claim stipend',
    txClaim: 'Claim stipend',
    finalizeFirst: (count: number) =>
      `${count} pages left silent by the supervisor are ready to finalize. Finalize them first to include them.`,
    backdateTitle: 'Try cheating (demo)',
    backdateText:
      'Ask the program to accept a page for another day. This is only a simulation: your wallet is not asked to sign and nothing is sent.',
    backdateButton: (day: number) => `Try backdating to day ${day}`,
    futureButton: (day: number) => `Try writing day ${day} early`,
    backdateNone: 'Nothing to try: there is no other day without a page.',
    backdateRunning: 'Asking the program…',
    backdateBlocked: 'Rejected by program',
    backdateAllowed: 'The simulation passed. It should not have, so check the program.',
    backdateSummary: 'Backdated page (demo)',
    simulationFailed: 'Simulation failed',
  },

  supervisor: {
    noneTitle: 'This wallet is not a supervisor in any internship',
    noneText: "After a coordinator registers you as a supervisor, your interns' logbook pages appear here.",
    queueTitle: 'Waiting for signature',
    queueEmpty: 'Nothing needs signing right now.',
    timeLeft: 'Time left to sign',
    submittedAt: 'Submitted',
    approve: 'Approve',
    reject: 'Reject',
    reasonLabel: 'Reason for rejection',
    hasFullText: 'The intern attached a private full note (its fingerprint is on the blockchain).',
    noFullText: 'No private full note attached.',
    silentTitle: 'Passed without signature',
    silentText: 'You stayed silent until the window closed, so this page counts as approved once someone finalizes it.',
    internshipsTitle: 'Your supervised internships',
    internLabel: 'Intern',
    txApprove: (day: number) => `Approve day ${day}`,
    txReject: (day: number) => `Reject day ${day}`,
  },

  reasons: ['No reason', 'Absent', 'Incomplete', 'Other'],
  unknownReason: (code: number) => `Reason code ${code}`,

  verify: {
    lookupLabel: 'Internship address',
    lookupHelp: 'The internship account address, like the one in a shared link (…?i=<address>).',
    lookupButton: 'Check',
    invalid: 'That is not a valid Solana address.',
    notFound: 'No Paraf internship at this address on devnet.',
    selfRegistered: 'Self-registered (host organisation unverified)',
    selfRegisteredHelp: 'The intern registered this internship with their own wallet, so nobody has verified the host organisation.',
    walletsTitle: 'Wallets',
    internWallet: 'Intern',
    supervisorWallet: 'Supervisor',
    coordinatorWallet: 'Coordinator',
    scheduleTitle: 'Schedule',
    startsAt: 'Starts',
    dayLength: 'Length of one day',
    reviewWindow: 'Review window',
    progress: 'Progress',
    notStarted: 'Not started',
    finished: 'Finished',
    totalsTitle: 'Summary',
    submitted: 'Pages written',
    approved: 'Approved (including by silence)',
    autoApproved: 'Approved by silence',
    rejected: 'Rejected',
    missing: 'Days missed',
    stipendPaid: 'Stipend paid',
    calendarTitle: 'Calendar',
    calendarHelp: 'Pick a day to see its page.',
    submittedAt: 'Submitted',
    reviewedAt: 'Signed',
    finalizedAt: 'Finalized',
    reason: 'Reason',
    fingerprint: 'Fingerprint of full note (SHA-256 with salt)',
    noFingerprint: 'No private full note attached.',
    pageAccount: 'Page account',
    internshipAccount: 'Internship account',
    noPage: 'No page for this day.',
    hashTitle: 'Check the full note',
    hashHelp:
      'Open the file the intern saved for this page, or paste its contents. The file contains the full note and its random salt. Both are hashed in your browser and compared with the fingerprint on the blockchain. Nothing is uploaded.',
    hashFileLabel: 'Saved page file (.txt)',
    hashLabel: 'File contents',
    hashButton: 'Check',
    hashMatch: 'Match: this is exactly the note that was submitted.',
    hashNoMatch: 'No match: this file belongs to another page, or its contents were changed.',
    hashNotAFile:
      'This is not a Paraf page file. The file must contain a "Salt:" line and a "--- Full text (everything below this line) ---" line.',
  },

  status: {
    approved: 'Signed',
    autoApproved: 'Approved by silence',
    rejected: 'Rejected',
    pending: 'Waiting for signature',
    silent: 'Silent: ready to finalize',
    missing: 'Missed',
    today: 'Today',
    upcoming: 'Upcoming',
    legend: 'Legend',
  },

  stamp: {
    approved: 'SIGNED',
    approvedSub: 'Approved by supervisor',
    autoApproved: 'AUTO',
    autoApprovedSub: 'Silence = approval',
  },

  finalize: {
    button: 'Finalize (silence = approval)',
    needWallet: 'Connect any wallet to pay the very small network fee.',
    tx: (day: number) => `Finalize day ${day}`,
  },

  tx: {
    simulating: 'Checking with the program…',
    signing: 'Waiting for confirmation in your wallet… (click Confirm within 1 minute)',
    confirming: 'Recording on devnet…',
    done: 'Done.',
    failed: 'Failed.',
    viewTx: 'View transaction',
    recent: 'Recent transactions',
    dismiss: 'Close',
    logs: 'Program logs',
  },

  programErrors: {
    SupervisorIsIntern: 'Supervisor and intern wallets must be different.',
    HostOrgTooLong: 'Host organisation name is too long (max 40 bytes).',
    InvalidSchedule: 'Invalid schedule: check the start time, day length, review window, and number of days.',
    MathOverflow: 'The number is too large.',
    NotStarted: 'This internship has not started.',
    InternshipEnded: 'This internship has ended.',
    NotCurrentPeriod: 'You can only write the page for today.',
    InvalidSummary: 'Summary must be 1 to 160 bytes.',
    NotIntern: 'Only the intern in this internship can do that.',
    NotSupervisor: "Only this internship's supervisor can sign.",
    WrongInternship: 'This page belongs to another internship.',
    NotPending: 'This page has already been signed.',
    ReviewWindowClosed: 'The review window has closed.',
    ReviewWindowOpen: 'The review window is still open.',
    NothingToClaim: 'There is no stipend to claim yet.',
    InsufficientFunds: 'The remaining stipend in this internship is not enough.',
  } as Record<string, string>,

  errors: {
    programRule: (name: string, code: number) => `Rejected by the Paraf program (${name}, error ${code}). Nothing changed.`,
    anchorRule: (code: number) => `Rejected by Anchor, the framework the program uses (error ${code}).`,
    cancelled: 'You cancelled the request in your wallet.',
    noSol: 'Not enough devnet SOL in your wallet. Get free devnet SOL at faucet.solana.com, then try again.',
    alreadyExists: 'This already exists on the blockchain. A day can have only one page.',
    programMissing: 'The Paraf program was not found on devnet. Check VITE_PROGRAM_ID.',
    expired: 'The transaction expired before it was recorded. Please try again.',
    tooSlow: 'You waited too long before clicking Confirm in your wallet.',
    tooSlowHint: 'Solana transactions are valid for about 1 minute. Click the button again, then click Confirm right away.',
    rateLimited: 'The devnet server is busy (too many requests). Wait a few seconds and try again.',
    network: 'Cannot connect to the Solana devnet server. Check your internet connection.',
    wallet: 'Your wallet could not send the transaction.',
    walletHint: 'If using Phantom, make sure Testnet Mode is on and Solana Devnet is selected.',
    connectFirst: 'Connect your wallet first.',
    insecureHash: 'Your browser only allows hashing on secure pages (https or localhost).',
    txFailed: 'The network rejected this transaction.',
    unknown: 'Something went wrong.',
  },

  time: {
    day: (n: number) => `${n} days`,
    hour: (n: number) => `${n} hours`,
    minute: (n: number) => `${n} minutes`,
    second: (n: number) => `${n} seconds`,
    short: { d: 'd', h: 'h', m: 'm', s: 's' },
  },
};

const dictionaries: Record<Locale, Strings> = { id, en };
const listeners = new Set<() => void>();

function applyDocumentText(next: Locale): void {
  document.documentElement.lang = next;
  document.title = dictionaries[next].app.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', dictionaries[next].app.description);
  document.documentElement.style.setProperty('--wallet-modal-title', dictionaries[next].wallet.modalTitle);
}

export function getLocale(): Locale {
  return locale;
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLocale(next: Locale): void {
  if (next === locale) return;
  locale = next;
  saveLocale(next);
  applyDocumentText(next);
  listeners.forEach((listener) => listener());
}

const proxyHandler: ProxyHandler<Strings> = {
  get(_target, key) {
    return (dictionaries[locale] as unknown as Record<string, unknown>)[String(key)];
  },
};

export const t: Strings = new Proxy({} as Strings, proxyHandler);

applyDocumentText(locale);
