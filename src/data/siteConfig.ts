import {
  Video,
  Product,
  Testimonial,
  ChannelStats,
  FaqItem,
  LeadMagnetItem,
  LeadMagnetStep,
  RecommendedTools
} from '../types';

// =============================================================================
// KONFIGURASI UTAMA — edit file ini untuk mengubah seluruh konten website.
// =============================================================================

export const TELEGRAM_CONFIG = {
  botUsername: 'MindsetSatuPersenBot',
  channelUrl: 'https://t.me/mindsetsatupersen',
  deepLinks: {
    freeTemplate: 'https://t.me/MindsetSatuPersenBot?start=template_aruskas_tani',
    community: 'https://t.me/MindsetSatuPersenBot?start=join_komunitas',
    playbook: 'https://t.me/MindsetSatuPersenBot?start=beli_sop_lahan',
    bedahLahan: 'https://t.me/MindsetSatuPersenBot?start=jasa_bedah_lahan',
    afiliasiAlat: 'https://t.me/MindsetSatuPersenBot?start=rekomendasi_alat',
    calcResult: 'https://t.me/MindsetSatuPersenBot?start=hasil_kalkulator'
  }
} as const;

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@mindsetsatupersen05';

export const CHANNEL_STATS: ChannelStats = {
  totalViews: '2.097.480+',
  subscribers: '120.000+',
  totalVideos: '150+',
  activeMembers: '8.500+',
  satisfactionRate: '99%'
};

export const FREE_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Atur Gaji UMR 3 Juta Biar Tetap BISA MENABUNG & Gak Stres di Akhir Bulan!',
    category: 'Atur Gaji',
    duration: '14:20',
    views: '342K x ditonton',
    uploadDate: '2 minggu lalu',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    description: 'Panduan praktis metode 50/30/20 yang disesuaikan dengan gaji standar Indonesia tanpa menyiksa diri.',
    isPopular: true
  },
  {
    id: 'v2',
    title: '5 Langkah Bebas Hutang & Pinjol Dalam 6 Bulan (Strategi Snowball)',
    category: 'Bebas Hutang',
    duration: '18:45',
    views: '520K x ditonton',
    uploadDate: '1 bulan lalu',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    description: 'Langkah konkrit keluar dari jeratan hutang konsumtif dan pinjol secara terukur dan disiplin.',
    isPopular: true
  },
  {
    id: 'v3',
    title: 'Investasi Pemula 2026: Reksa Dana vs Emas vs Saham untuk Modal 100 Ribu',
    category: 'Investasi Pemula',
    duration: '16:10',
    views: '215K x ditonton',
    uploadDate: '3 minggu lalu',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    description: 'Perbandingan instrumen investasi dengan risiko rendah cocok untuk yang baru mau mulai investasi.',
    isPopular: false
  },
  {
    id: 'v4',
    title: 'Cara Menabung Dana Darurat 6 Kali Gaji Bagi Pekerja Muda',
    category: 'Tips Menabung',
    duration: '12:35',
    views: '189K x ditonton',
    uploadDate: '1 bulan lalu',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    description: 'Mengapa dana darurat adalah pondasi pertama sebelum investasi dan bagaimana cara membangunnya.',
    isPopular: false
  },
  {
    id: 'v5',
    title: 'Mindset Finansial Kaya: Bedanya Cara Berpikir Kelas Menengah & Bebas Finansial',
    category: 'Mindset Finansial',
    duration: '21:05',
    views: '410K x ditonton',
    uploadDate: '2 bulan lalu',
    thumbnailUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    description: 'Mengubah cara pandang terhadap uang dari alat konsumsi menjadi alat kebebasan.',
    isPopular: true
  },
  {
    id: 'v6',
    title: 'Stop Lakukan 4 Kesalahan Finansial Ini Di Usia 20-an Sebelum Menyesal!',
    category: 'Mindset Finansial',
    duration: '15:50',
    views: '298K x ditonton',
    uploadDate: '2 bulan lalu',
    thumbnailUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    description: 'Jebakan gaya hidup (lifestyle creep) dan cara menghindarinya sejak dini.',
    isPopular: false
  }
];

export const LEAD_MAGNET = {
  badge: 'GRATIS — Starter Kit Arus Kas Tani & Lahan Sempit',
  title: 'Starter Kit Arus Kas Tani & Lahan Sempit (Gratis)',
  description:
    'Alat bantu praktis untuk petani, peternak, dan perintis lahan sempit: rapiin catatan modal & hasil panen, pisahkan uang dapur dari putaran modal, dan siapkan jaring aman saat paceklik.',
  items: [
    {
      title: 'Template Google Sheets Arus Kas Tani',
      description:
        'Catat modal bibit/pakan, hasil panen, dan pemasukan rutin. Dilengkapi pemisahan tegas antara uang dapur dan putaran modal.'
    },
    {
      title: 'Checklist 10 Usaha Sampingan Lahan Sempit',
      description:
        'Ide usaha tambahan yang realistis untuk lahan terbatas — dari kolam nila/bioflok, pepaya, sayuran, hingga ayam petelur/puyuh.'
    }
  ] as LeadMagnetItem[],
  steps: [
    { title: 'Klik tombol', description: 'Buka Bot Telegram resmi Mindset Satu Persen.' },
    { title: 'Bot kirim file otomatis', description: 'Template arus kas & checklist langsung dikirim ke chat kamu.' },
    { title: 'Masuk grup diskusi', description: 'Tanya jawab soal lahan, modal, dan paceklik bareng komunitas.' }
  ] as LeadMagnetStep[],
  ctaText: 'Ambil Starter Kit Arus Kas Gratis via Telegram',
  ctaUrl: TELEGRAM_CONFIG.deepLinks.freeTemplate,
  footnote: 'Pengiriman template & checklist otomatis 24/7 oleh Bot Telegram — tanpa perlu daftar akun.'
};

export const PRODUCTS: Product[] = [
  {
    id: 'starter-kit',
    icon: 'gift',
    badge: 'GRATIS',
    name: 'Starter Kit Arus Kas Tani & Ternak',
    price: 'Rp0',
    priceNote: 'selamanya',
    description:
      'Langkah pertama merapikan keuangan usaha tani & ternak: catat modal, hasil panen, dan pisahkan uang dapur dari modal.',
    features: [
      'Template Google Sheets: Modal bibit/pakan, hasil panen, pemisahan uang dapur & putaran modal',
      'Checklist Dana Darurat & Persiapan Paceklik',
      'Langsung dikirim otomatis oleh Bot Telegram'
    ],
    ctaText: 'Ambil Gratis di Telegram',
    ctaUrl: TELEGRAM_CONFIG.deepLinks.freeTemplate
  },
  {
    id: 'playbook',
    icon: 'book',
    badge: 'PALING LARIS',
    name: 'Playbook & Paket SOP Lahan Sempit (PDF)',
    price: 'Rp29.000',
    priceNote: 'sekali bayar',
    description:
      'Blueprint praktis memaksimalkan lahan terbatas — termasuk contoh nyata lahan 10×15m dan 25×8m — agar dapur tetap aman saat paceklik.',
    features: [
      'Blueprint integrasi lahan terbatas (contoh 10×15m & 25×8m: ikan nila, pepaya, sayuran, unggas)',
      'Strategi lahan minim air & minim matahari saat kemarau',
      'SOP racik pakan & pemupukan dasar',
      'Cara kelola hasil panen agar dapur aman saat paceklik'
    ],
    ctaText: 'Ambil Playbook via Telegram',
    ctaUrl: TELEGRAM_CONFIG.deepLinks.playbook,
    highlight: true
  },
  {
    id: 'bedah-lahan',
    icon: 'map',
    badge: 'JASA KONSULTASI',
    name: 'Jasa Bedah Lahan & Hitung Modal',
    price: 'Rp49.000',
    priceNote: '/ sesi',
    description:
      'Kirim kondisi lahanmu, dapatkan arahan tata letak, estimasi modal, dan peringatan risiko utama dari tim kami via Bot Telegram.',
    features: [
      'Kirim ukuran lahan, foto lokasi, dan batas modal via Bot Telegram',
      '1 halaman rangkuman ide tata letak komoditas',
      'Estimasi kasar kebutuhan air, pakan, dan bibit',
      'Peringatan risiko utama (via PDF singkat / voice note 5 menit)'
    ],
    ctaText: 'Pesan Bedah Lahan',
    ctaUrl: TELEGRAM_CONFIG.deepLinks.bedahLahan
  }
];

export const TOOLS_RECOMMENDATION: RecommendedTools = {
  title: 'Rekomendasi Alat & Sarana Rumahan',
  description: 'Perlengkapan hemat yang biasa dipakai member untuk kolam, kebun, dan kandang skala rumahan.',
  items: [
    'Aerator / pompa celup',
    'Benih eceran',
    'Selang irigasi tetes',
    'Tempat pakan otomatis',
    'Buku catatan saku'
  ],
  ctaText: 'Lihat Daftar Alat Rekomendasi',
  ctaUrl: TELEGRAM_CONFIG.deepLinks.afiliasiAlat
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Budi Pratama',
    role: 'Karyawan Swasta (27 tahun)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=200',
    story:
      'Dulu gaji selalu habis di pertengahan bulan. Setelah menerapkan metode 50/30/20 dari Mindset Satu Persen, sekarang saya punya dana darurat 6 bulan gaji dan sudah mulai investasi saham!',
    metric: 'Berhasil Kumpul Dana Darurat 6x Gaji'
  },
  {
    id: 't2',
    name: 'Siti Rahmawati',
    role: 'Freelancer & Ibu Rumah Tangga',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=200',
    story:
      'Video strategi keluar dari hutang benar-benar menyelamatkan keluarga kami dari jeratan pinjol. Bahasanya sangat sederhana dan tidak berbelit-belit.',
    metric: 'Lunas Hutang Rp 45 Juta dalam 10 Bulan'
  },
  {
    id: 't3',
    name: 'Dicky Kurniawan',
    role: 'First Jobber (23 tahun)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=200',
    story:
      'Channel keuangan paling adem dan realistis. Tidak muluk-muluk langsung suruh kaya mendadak, tapi mengajarkan proses 1% konsisten setiap hari.',
    metric: 'Portofolio Investasi Tumbuh 18%'
  }
];

export const FAQS: FaqItem[] = [
  {
    q: 'Apakah cocok untuk pemula yang lahannya sempit atau modal pas-pasan?',
    a: 'Sangat cocok. Semua materi dan template dirancang untuk lahan terbatas (misalnya 10×15m atau 25×8m) dan modal kecil. Kita mulai dari langkah 1%: mencatat modal bibit/pakan, memisahkan uang dapur dari putaran modal, lalu mencoba usaha sampingan yang paling realistis dengan lahan dan tenaga yang ada.'
  },
  {
    q: 'Bagaimana cara menerima template Google Sheets gratis dan panduan SOP?',
    a: 'Klik tombol "Ambil Gratis di Telegram" atau "Ambil Template Arus Kas Gratis" di halaman ini. Kamu akan diarahkan ke Bot Telegram resmi Mindset Satu Persen; bot langsung mengirim template Google Sheets arus kas tani dan checklist usaha sampingan secara otomatis. Untuk Playbook & Paket SOP Lahan Sempit (Rp29.000), bot akan memberi link pembayaran lalu mengirim file PDF setelah pembayaran terkonfirmasi.'
  },
  {
    q: 'Bagaimana alur jasa Bedah Lahan & Hitung Modal via Telegram?',
    a: 'Setelah klik "Pesan Bedah Lahan", bot akan meminta tiga hal: ukuran lahan, foto lokasi, dan batas modal yang kamu siapkan. Tim kami membalas dengan rangkuman 1 halaman berisi ide tata letak komoditas, estimasi kasar kebutuhan air/pakan/bibit, dan peringatan risiko utama — dikirim dalam bentuk PDF singkat atau voice note 5 menit, sesuai kebutuhanmu.'
  },
  {
    q: 'Apakah grup Telegram aktif dan ada pembahasan rutin?',
    a: 'Aktif. Grup diskusi dipakai untuk tanya jawab harian seputar lahan sempit, harga pakan, perawatan kolam nila/bioflok, pepaya, unggas, hingga bedah studi kasus member dan persiapan menghadapi paceklik. Setelah mengambil Starter Kit lewat bot, kamu akan diarahkan untuk bergabung ke grup.'
  }
];
