import { PropertyItem } from '../types';

export const PROTOTYPE_PROPERTIES: PropertyItem[] = [
  {
    id: 'prop-1',
    code: 'PRP-0102',
    title: 'Rumah Modern Minimalis 2 Lantai BSD City',
    slug: 'rumah-modern-minimalis-2-lantai-bsd-city',
    price: 2850000000,
    priceDisplay: 'Rp 2,85 Miliar',
    priceNote: 'Nego Langsung Pemilik',
    type: 'Rumah',
    status: 'Tersedia',
    certificate: 'SHM',
    location: 'Cluster Greenwich Park, BSD City, Tangerang Selatan',
    area: 'BSD City',
    landArea: 120,
    buildingArea: 150,
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    electricity: '3500 VA',
    facing: 'Utara',
    isExclusive: true,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6981cf35b6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Rumah tinggal modern 2 lantai siap huni di kawasan paling prestisius BSD City. Desain tropis kontemporer dengan pencahayaan alami optimal dan sirkulasi udara silang. Struktur bangunan kokoh beton bertulang, lantai granit 60x60, sanitary TOTO, serta instalasi solar water heater terpasang.',
    features: [
      'Smart Door Lock & CCTV 4 Titik Terpasang',
      'Kitchen Set Lengkap dengan Kompor Tanam Modena',
      'Taman Belakang Terbuka untuk Sirkulasi Udara',
      'Kawasan One-Gate System dengan Security 24 Jam',
      'Clubhouse Eksklusif (Kolam Renang, Gym, Lapangan Tenis)'
    ],
    legalChecks: [
      { label: 'Sertifikat Hak Milik (SHM) On-Hand (Bukan Agunan Bank)', verified: true },
      { label: 'Persetujuan Bangunan Gedung (PBG/IMB) Terbit Resmi', verified: true },
      { label: 'Pajak Bumi & Bangunan (PBB) Lunas Tahun Berjalan', verified: true },
      { label: 'Siap Langsung Proses Tanda Tangan AJB di Notaris PPAT', verified: true }
    ],
    accessPoints: [
      { label: 'Gerbang Tol BSD Timur 2', time: '5 Menit (2,1 km)' },
      { label: 'Stasiun KRL Rawa Buntu', time: '8 Menit (3,4 km)' },
      { label: 'AEON Mall BSD & The Breeze', time: '7 Menit (3,0 km)' },
      { label: 'Eka Hospital & RS Medika BSD', time: '9 Menit (3,8 km)' }
    ],
    coordinates: '-6.302482, 106.652194'
  },
  {
    id: 'prop-2',
    code: 'PRP-0089',
    title: 'Ruko Komersial 3 Lantai Gading Serpong Boulevard',
    slug: 'ruko-komersial-3-lantai-gading-serpong-boulevard',
    price: 4500000000,
    priceDisplay: 'Rp 4,50 Miliar',
    priceNote: 'Sangat Potensial untuk Usaha',
    type: 'Ruko',
    status: 'Tersedia',
    certificate: 'HGB',
    location: 'Jl. Boulevard Raya Gading Serpong, Tangerang',
    area: 'Gading Serpong',
    landArea: 90,
    buildingArea: 240,
    bedrooms: 2,
    bathrooms: 3,
    carport: 4,
    electricity: '5500 VA',
    facing: 'Timur',
    isExclusive: true,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Ruko strategis di jalan utama Boulevard Gading Serpong dengan lalu lintas padat 24 jam. Parkir on-street luas tanpa portal berbayar, sangat cocok untuk kantor cabang, klinik kecantikan, cafe/resto, maupun lembaga pendidikan.',
    features: [
      'Lebar Muka 5 Meter x Panjang 18 Meter',
      'Parkir Depan Luas untuk 4-6 Mobil',
      'Lantai 1-3 Open Space Bebas Sekat',
      'Instalasi Listrik 5500 VA & Air PAM Mandiri'
    ],
    legalChecks: [
      { label: 'HGB Murni s/d Tahun 2043 (Bisa Ditingkatkan ke SHM)', verified: true },
      { label: 'Izin Komersial & Zonasi Usaha Resmi Pemda', verified: true },
      { label: 'Bebas Sengketa Legal & Siap Serah Terima', verified: true }
    ],
    accessPoints: [
      { label: 'Summarecon Mall Serpong (SMS)', time: '3 Menit' },
      { label: 'Gerbang Tol Jakarta-Merak', time: '6 Menit' },
      { label: 'Universitas Multimedia Nusantara (UMN)', time: '5 Menit' }
    ],
    coordinates: '-6.241512, 106.628312'
  },
  {
    id: 'prop-3',
    code: 'PRP-0115',
    title: 'Villa Tropis Modern Bintaro Jaya Sektor 9',
    slug: 'villa-tropis-modern-bintaro-jaya-sektor-9',
    price: 3650000000,
    priceDisplay: 'Rp 3,65 Miliar',
    priceNote: 'Furnished Istimewa',
    type: 'Rumah',
    status: 'Tersedia',
    certificate: 'SHM',
    location: 'Sektor 9 Bintaro Jaya, Tangerang Selatan',
    area: 'Bintaro Jaya',
    landArea: 160,
    buildingArea: 185,
    bedrooms: 4,
    bathrooms: 3,
    carport: 2,
    electricity: '4400 VA',
    facing: 'Selatan',
    isExclusive: true,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Rumah bernuansa resort di lingkungan Bintaro Jaya Sektor 9 yang tenang dan rindang. Memiliki taman dalam (inner courtyard) yang menyejukkan suhu ruangan secara alami.',
    features: [
      'Inner Courtyard dengan Kolam Ikan Koi Minimalis',
      'Semi-Furnished: Kitchen Set Mewah & Wardrobe Built-in',
      'Kamar Tidur Utama Luas di Lantai 1 dengan Walk-in Closet',
      'Jalan Depan Lebar 8 Meter (Bisa Papasan 3 Mobil)'
    ],
    legalChecks: [
      { label: 'Sertifikat Hak Milik (SHM) Sudah Pecah', verified: true },
      { label: 'IMB Rumah Tinggal 2 Lantai Lengkap', verified: true },
      { label: 'Bebas Banjir Terbukti Riwayat 20 Tahun', verified: true }
    ],
    accessPoints: [
      { label: 'Stasiun KRL Jurang Mangu', time: '6 Menit' },
      { label: 'Bintaro Jaya Xchange Mall', time: '7 Menit' },
      { label: 'Pintu Tol Bintaro-Pondok Indah', time: '8 Menit' }
    ],
    coordinates: '-6.284210, 106.712430'
  },
  {
    id: 'prop-4',
    code: 'PRP-0120',
    title: 'Luxury Townhouse Modern Cilandak Jakarta Selatan',
    slug: 'luxury-townhouse-modern-cilandak-jakarta-selatan',
    price: 5900000000,
    priceDisplay: 'Rp 5,90 Miliar',
    priceNote: 'Private Pool & Rooftop',
    type: 'Rumah',
    status: 'Tersedia',
    certificate: 'SHM',
    location: 'Dekat Cilandak Town Square (Citos), Jakarta Selatan',
    area: 'Jakarta Selatan',
    landArea: 180,
    buildingArea: 220,
    bedrooms: 4,
    bathrooms: 4,
    carport: 2,
    electricity: '7700 VA',
    facing: 'Timur',
    isExclusive: true,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Townhouse eksklusif hanya 8 unit di kawasan favorit ekspatriat Cilandak. Dilengkapi private plunge pool dan rooftop garden dengan pemandangan kota Jakarta Selatan.',
    features: [
      'Private Plunge Pool di Halaman Belakang',
      'Rooftop Lounge untuk Barbeque & Relaksasi',
      'Smart Home System Terintegrasi ke Smartphone',
      'Underground Utility Kabel Listrik & Fiber Optic'
    ],
    legalChecks: [
      { label: 'Sertifikat Hak Milik (SHM) Per Unit', verified: true },
      { label: 'Persetujuan Bangunan Gedung (PBG) Terbit', verified: true }
    ],
    accessPoints: [
      { label: 'Stasiun MRT Fatmawati / Cipete', time: '5 Menit' },
      { label: 'Cilandak Town Square (Citos)', time: '4 Menit' },
      { label: 'Jakarta Intercultural School (JIS)', time: '8 Menit' }
    ],
    coordinates: '-6.295412, 106.799412'
  }
];
