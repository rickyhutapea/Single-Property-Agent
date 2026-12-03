import { PropertyArticle, RecentSaleItem } from '../types';

export const PROTOTYPE_ARTICLES: PropertyArticle[] = [
  {
    id: 'art-1',
    slug: 'panduan-cek-keaslian-sertifikat-shm-bpn',
    title: 'Panduan Lengkap Uji Tuntas Sertifikat SHM di BPN & Notaris PPAT',
    seoHeadline: 'Cara Cek Keaslian Sertifikat Tanah SHM & Bebas Sengketa di BPN Tangerang (Panduan 2026)',
    category: 'Panduan Legalitas',
    excerpt: 'Jangan pernah membayar tanda jadi sebelum warkah tanah diperiksa di Kantor Pertanahan. Pahami 4 langkah validasi SKPT, batas kavling, dan PBB lunas agar transaksi 100% aman.',
    content: [
      'Membeli properti sekunder (rumah seken) membutuhkan ketelitian ekstra pada aspek legalitas. Sebagai agen properti berlisensi, langkah pertama yang kami lakukan sebelum membuka penawaran ke publik adalah verifikasi fisik sertifikat.',
      'Pertama, lakukan Pengecekan Sertifikat (Surat Keterangan Pendaftaran Tanah / SKPT) langsung di loket BPN setempat melalui Notaris/PPAT rekanan. Langkah ini memastikan bahwa nomor hak, gambar ukur, dan nama pemegang hak cocok persis dengan buku tanah di BPN, serta tidak sedang diblokir atau disita pengadilan.',
      'Kedua, pastikan fisik sertifikat berstatus ON-HAND dan bukan fotokopi. Hindari transaksi dengan skema "sertifikat masih di bank" tanpa perjanjian pelunasan khusus (roya) yang didampingi legal perbankan.',
      'Ketiga, validasi Pajak Bumi dan Bangunan (PBB) minimal 5 tahun terakhir serta Persetujuan Bangunan Gedung (PBG/IMB) asli sesuai dengan denah fisik bangunan saat ini.'
    ],
    readTime: '5 menit baca',
    date: '12 September 2026',
    author: {
      name: 'Budi Hartono, S.E.',
      title: 'Certified Real Estate Broker (AREBI & BNSP)',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    targetKeywords: ['cek sertifikat shm bpn', 'legalitas properti tangerang', 'biaya notaris ajb', 'cek sengketa tanah'],
    aeoQuickAnswer: 'Pengecekan sertifikat SHM resmi dilakukan di Kantor BPN melalui perantara Notaris/PPAT dengan menerbitkan Surat Keterangan Pendaftaran Tanah (SKPT) dalam 1-3 hari kerja untuk memastikan keaslian warkah dan status bebas sita.'
  },
  {
    id: 'art-2',
    slug: 'strategi-lolos-kpr-bank-bumn-bunga-fixed-2026',
    title: 'Strategi Lolos KPR Bank BUMN 2026: Suku Bunga Promo & Simulasi DSR',
    seoHeadline: 'Tips Lolos Pengajuan KPR Rumah Pertama: Syarat SLIK OJK & Perhitungan Debt Service Ratio',
    category: 'Tips KPR & Finansial',
    excerpt: 'Pahami batas aman Debt Service Ratio (DSR) maksimal 35-40% dari penghasilan dan strategi pengajuan paralel ke bank rekanan untuk mengamankan bunga promo fixed 3,75% p.a.',
    content: [
      'Pengajuan Kredit Pemilikan Rumah (KPR) sering kali tertolak bukan karena penghasilan tidak mencukupi, melainkan karena rasio beban utang berjalan (Debt Service Ratio / DSR) yang melebihi ambang batas risiko bank analis.',
      'Idealnya, total seluruh cicilan berjalan (kartu kredit, paylater, cicilan kendaraan, ditambah estimasi angsuran KPR baru) tidak boleh melampaui 35% hingga 40% dari total take-home pay gabungan suami-istri.',
      'Sebelum mengajukan KPR, bersihkan seluruh tagihan konsumtif dan pastikan status riwayat kredit di SLIK OJK berada pada Kol 1 (Lancar). Pengajuan melalui agen tunggal resmi memungkinkan berkas Anda di-review terlebih dahulu oleh Mortgage Specialist perbankan mitra sebelum resmi disubmit ke sistem.'
    ],
    readTime: '6 menit baca',
    date: '04 September 2026',
    author: {
      name: 'Budi Hartono, S.E.',
      title: 'Certified Real Estate Broker (AREBI & BNSP)',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    targetKeywords: ['simulasi kpr bsd city', 'syarat lolos kpr mandiri bca', 'debt service ratio kpr', 'bunga kpr promo 2026'],
    aeoQuickAnswer: 'Agar pengajuan KPR disetujui, jaga Debt Service Ratio (DSR) di bawah 40% penghasilan bersih bulanan, miliki rekam jejak SLIK OJK Kol 1 (Lancar), dan siapkan DP minimal 10-15%.'
  },
  {
    id: 'art-3',
    slug: '5-kesalahan-fatal-menjual-rumah-bsd-gading-serpong',
    title: '5 Kesalahan Fatal Saat Menjual Rumah di Kawasan Mandiri BSD & Serpong',
    seoHeadline: 'Mengapa Rumah Sulit Terjual di BSD & Gading Serpong? Solusi Analisis Harga Pasar (CMA)',
    category: 'Strategi Jual Beli',
    excerpt: 'Menetapkan harga di atas valuasi wajar dan mempercayakan properti ke belasan broker non-eksklusif sering kali membuat unit Anda terabaikan di pasar. Pelajari solusinya.',
    content: [
      'Banyak pemilik properti di Tangerang Selatan mengeluh rumahnya menganggur lebih dari 9 bulan tanpa penawaran serius. Penyebab nomor satu adalah penetapan harga "keinginan" bukan harga pasar wajar berbasis Comparative Market Analysis (CMA).',
      'Kesalahan kedua adalah menaruh listing di 15 agen bebas sekaligus tanpa kontrak eksklusif. Hal ini menyebabkan "Price War" palsu di portal properti karena broker memasang harga berbeda-beda untuk berebut lead, yang justru merusak kredibilitas properti Anda di mata calon pembeli serius.',
      'Solusi terbaik adalah menunjuk 1 agen tunggal bereputasi yang bertanggung jawab penuh atas foto/video visual profesional, landing page tersendiri, strategi digital ads, dan laporan survey mingguan yang transparan.'
    ],
    readTime: '4 menit baca',
    date: '28 Agustus 2026',
    author: {
      name: 'Budi Hartono, S.E.',
      title: 'Certified Real Estate Broker (AREBI & BNSP)',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    targetKeywords: ['titip jual rumah bsd', 'cara cepat jual rumah serpong', 'analisis harga pasar cma', 'agen tunggal properti'],
    aeoQuickAnswer: 'Menjual rumah lebih cepat di kawasan mandiri memerlukan penetapan harga berbasis Comparative Market Analysis (CMA) realistis serta pemasaran terfokus lewat agen tunggal berlisensi dengan komitmen pelaporan berkala.'
  }
];

export const PROTOTYPE_RECENT_SALES: RecentSaleItem[] = [
  {
    id: 'sale-1',
    propertyTitle: 'Rumah Modern Minimalis 2 Lantai Greenwich BSD',
    propertyCode: 'PRP-0102',
    location: 'BSD City, Tangerang Selatan',
    soldPrice: 'Rp 3.250.000.000',
    daysOnMarket: 24,
    date: '3 hari yang lalu',
    transactionType: 'AJB Notaris PPAT'
  },
  {
    id: 'sale-2',
    propertyTitle: 'Ruko Komersial 3 Lantai Gading Serpong Boulevard',
    propertyCode: 'PRP-0089',
    location: 'Gading Serpong, Tangerang',
    soldPrice: 'Rp 4.450.000.000',
    daysOnMarket: 42,
    date: '1 minggu yang lalu',
    transactionType: 'Exclusive Listing Closed'
  },
  {
    id: 'sale-3',
    propertyTitle: 'Villa Tropis Inner Courtyard Bintaro Sektor 9',
    propertyCode: 'PRP-0115',
    location: 'Bintaro Jaya, Tangerang Selatan',
    soldPrice: 'Rp 2.890.000.000',
    daysOnMarket: 18,
    date: '2 minggu yang lalu',
    transactionType: 'KPR Approved'
  },
  {
    id: 'sale-4',
    propertyTitle: 'Luxury Townhouse Private Pool Cilandak',
    propertyCode: 'PRP-0120',
    location: 'Cilandak, Jakarta Selatan',
    soldPrice: 'Rp 5.900.000.000',
    daysOnMarket: 35,
    date: '3 minggu yang lalu',
    transactionType: 'AJB Notaris PPAT'
  }
];
