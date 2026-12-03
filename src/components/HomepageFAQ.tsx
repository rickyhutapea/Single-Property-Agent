import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Sparkles, 
  Code2, 
  Copy, 
  Check, 
  MessageCircle, 
  ShieldCheck, 
  FileCheck,
  Building,
  DollarSign
} from 'lucide-react';

interface FAQEntry {
  id: string;
  category: 'buyer' | 'seller' | 'legal';
  categoryLabel: string;
  question: string;
  directAnswer: string;
  detailedAnswer: string[];
  keyFacts: { label: string; val: string }[];
}

const HOMEPAGE_FAQS: FAQEntry[] = [
  {
    id: 'hfaq-1',
    category: 'legal',
    categoryLabel: 'Legalitas & Uji Tuntas',
    question: 'Bagaimana cara memastikan rumah seken di BSD/Serpong 100% bebas sengketa sebelum membayar tanda jadi?',
    directAnswer: 'Keaslian sertifikat (SHM/HGB) diverifikasi langsung ke loket BPN melalui Notaris/PPAT rekanan resmi dengan penerbitan SKPT (Surat Keterangan Pendaftaran Tanah), memastikan buku tanah bebas sita jaminan dan fisik sertifikat berada on-hand.',
    detailedAnswer: [
      'Sebagai agen tunggal resmi, kami melakukan tahapan Due Diligence ketat sebelum properti ditawarkan ke publik:',
      '1. Validasi Warkah & Buku Tanah di Kantor Pertanahan setempat untuk memastikan tidak ada sengketa ganda atau blokir pengadilan.',
      '2. Pengecekan Persetujuan Bangunan Gedung (PBG/IMB) asli sesuai dengan denah dan luas fisik aktual.',
      '3. Pengecekan Surat Tanda Terima Setoran (STTS) PBB minimal 5 tahun terakhir untuk menjamin tidak ada tunggakan pajak.',
      'Seluruh dokumen legalitas fisik dapat Anda periksa langsung di hadapan Notaris rekanan sebelum transaksi uang muka dilakukan.'
    ],
    keyFacts: [
      { label: 'Waktu Validasi BPN', val: '1–2 Hari Kerja' },
      { label: 'Biaya Cek Sertifikat', val: 'Termasuk Layanan Agen' },
      { label: 'Status Sertifikat', val: '100% On-Hand' }
    ]
  },
  {
    id: 'hfaq-2',
    category: 'seller',
    categoryLabel: 'Pemilik / Titip Jual',
    question: 'Berapa lama rata-rata waktu yang dibutuhkan untuk menjual properti lewat sistem Agen Tunggal (Exclusive Listing)?',
    directAnswer: 'Rata-rata waktu penjualan unit melalui perjanjian Exclusive Listing adalah 30 hingga 45 hari, jauh lebih cepat dibanding rata-rata pasar umum (6–9 bulan), berkat strategi penetapan harga berbasis CMA akurat dan kampanye pemasaran digital terfokus.',
    detailedAnswer: [
      'Pemasaran lewat agen tunggal memberikan efisiensi maksimal bagi pemilik properti karena:',
      '1. Dibuatkan landing page spesifik dengan foto arsitektural HDR, video virtual tour, dan penulisan deskripsi berbasis SEO.',
      '2. Ditayangkan pada kampanye iklan Meta & Google Ads berbayar tertarget ke profil pembeli potensial di Jabodetabek.',
      '3. Tidak terjadi perang harga semu antarbroler bebas yang sering membuat pembeli ragu dan menunda transaksi.',
      'Setiap hari Senin, pemilik menerima laporan analitik transparan mengenai jumlah tayangan, jumlah inquiry, dan jadwal survei lapangan.'
    ],
    keyFacts: [
      { label: 'Rata-rata Terjual', val: '30–45 Hari' },
      { label: 'Laporan Progres', val: 'Mingguan (Senin)' },
      { label: 'Biaya Promosi Digital', val: '100% Ditanggung Agen' }
    ]
  },
  {
    id: 'hfaq-3',
    category: 'buyer',
    categoryLabel: 'Panduan Pembeli',
    question: 'Apakah calon pembeli dikenakan biaya komisi agen atau ada mark-up harga di atas pemilik?',
    directAnswer: 'Tidak ada biaya komisi dari pihak pembeli (0% Buyer Commission) dan 100% bebas mark-up harga. Seluruh komisi jasa perantara properti ditanggung penuh oleh pemilik unit sesuai kode etik AREBI.',
    detailedAnswer: [
      'Kami menjunjung tinggi integritas transaksi perantara:',
      '• Harga yang tertera pada website adalah harga nett instruksi resmi pemilik properti.',
      '• Pendampingan survei lokasi, konsultasi legalitas, hingga pengurusan KPR ke bank rekanan diberikan gratis tanpa biaya tersembunyi.',
      '• Negosiasi harga dilakukan secara terbuka, adil, dan transparan di hadapan agen atau langsung bersama pemilik unit saat minat serius terkonfirmasi.'
    ],
    keyFacts: [
      { label: 'Komisi Pembeli', val: 'Rp 0 (Gratis)' },
      { label: 'Transparansi Harga', val: 'Nett dari Pemilik' },
      { label: 'Pendampingan KPR', val: 'Didampingi s/d Akad' }
    ]
  },
  {
    id: 'hfaq-4',
    category: 'legal',
    categoryLabel: 'Legalitas & Pajak',
    question: 'Pajak dan biaya apa saja yang wajib disiapkan pembeli dan penjual saat penandatanganan AJB di Notaris/PPAT?',
    directAnswer: 'Pembeli membayar BPHTB (5% dari nilai transaksi dikurangi NPOPTKP daerah) dan biaya balik nama notaris. Penjual membayar PPh Final (2,5% dari nilai transaksi). Biaya Akta Jual Beli (AJB) lazimnya dibagi rata 50:50.',
    detailedAnswer: [
      'Rincian pembagian biaya formal saat transaksi di hadapan Notaris/PPAT:',
      '• Komponen Pembeli: BPHTB = 5% x (Harga Transaksi - NPOPTKP Tangerang Selatan Rp 80 Juta) + Biaya Cek Sertifikat & Balik Nama (BBN) BPN.',
      '• Komponen Penjual: PPh Final PHTB = 2,5% dari bruto nilai transaksi yang disetorkan ke kas negara via billing DJP.',
      '• Jasa Notaris/PPAT: Maksimal 1% dari nilai transaksi (biasanya dinegosiasikan 0,5%–0,75% dan ditanggung bersama kedua belah pihak).',
      'Kami selalu membuatkan Simulasi Biaya Pra-Transaksi tertulis sebelum penandatanganan agar tidak ada biaya kejutan di hari H.'
    ],
    keyFacts: [
      { label: 'Pajak Pembeli (BPHTB)', val: '5% (netto NPOPTKP)' },
      { label: 'Pajak Penjual (PPh)', val: '2,5% Final' },
      { label: 'Biaya AJB Notaris', val: 'Dibagi Rata (50:50)' }
    ]
  },
  {
    id: 'hfaq-5',
    category: 'buyer',
    categoryLabel: 'Panduan Pembeli',
    question: 'Bagaimana jika pengajuan KPR saya ditolak oleh bank rekanan? Apakah uang tanda jadi (UTJ) bisa dikembalikan?',
    directAnswer: 'Ya, dengan klausul perlindungan KPR tertulis dalam Surat Pesanan Properti (SPP), uang tanda jadi (UTJ) dapat dikembalikan penuh jika penolakan KPR disebabkan oleh kebijakan plafon bank dan bukan kelalaian pemohon.',
    detailedAnswer: [
      'Untuk melindungi hak calon pembeli yang menggunakan skema fasilitas KPR:',
      '1. Kami mencantumkan klausul bersyarat "Subject to KPR Approval" pada kesepakatan pemesanan awal antara penjual dan pembeli.',
      '2. Sebelum pengajuan resmi, berkas Anda akan melalui pre-screening SLIK OJK dan perhitungan DSR oleh tim mortgage partner kami untuk meminimalisasi risiko penolakan hingga di bawah 3%.',
      '3. Berkas akan diajukan paralel ke 2 bank rekanan utama (misal BCA & Mandiri) untuk menjamin kepastian persetujuan plafon.'
    ],
    keyFacts: [
      { label: 'Klausul Perlindungan', val: 'Subject to KPR' },
      { label: 'Pre-Screening OJK', val: '1x24 Jam Kerja' },
      { label: 'Bank Rekanan', val: 'BCA, Mandiri, CIMB, BNI' }
    ]
  }
];

export const HomepageFAQ: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('hfaq-1');
  const [activeCategory, setActiveCategory] = useState<'all' | 'buyer' | 'seller' | 'legal'>('all');
  const [copiedSchema, setCopiedSchema] = useState(false);

  const filteredFaqs = HOMEPAGE_FAQS.filter(faq => {
    if (activeCategory === 'all') return true;
    return faq.category === activeCategory;
  });

  const toggleAccordion = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const handleCopySchemaJson = () => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOMEPAGE_FAQS.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.directAnswer
        }
      }))
    };
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <div id="homepage-faq-section" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Tanya Jawab Seputar Jual Beli Properti</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            Jawaban transparan dan terukur mengenai legalitas SHM, prosedur KPR, estimasi pajak notaris, dan mekanisme titip jual di kawasan BSD &amp; Serpong.
          </p>
        </div>

        {/* Copy Schema.org Button */}
        <button
          onClick={handleCopySchemaJson}
          className="self-start md:self-auto px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium flex items-center space-x-2 transition cursor-pointer"
          title="Salin Schema.org FAQPage JSON-LD"
        >
          {copiedSchema ? <Check className="w-4 h-4 text-emerald-400" /> : <Code2 className="w-4 h-4 text-amber-400" />}
          <span>{copiedSchema ? 'Schema Tersalin!' : 'Salin FAQ Schema.org'}</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 pt-1 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Semua Pertanyaan ({HOMEPAGE_FAQS.length})
        </button>
        <button
          onClick={() => setActiveCategory('buyer')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeCategory === 'buyer'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Panduan Pembeli &amp; KPR
        </button>
        <button
          onClick={() => setActiveCategory('seller')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeCategory === 'seller'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Pemilik / Titip Jual
        </button>
        <button
          onClick={() => setActiveCategory('legal')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeCategory === 'legal'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Legalitas, Pajak &amp; Notaris
        </button>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openFaqId === faq.id;
          return (
            <div
              key={faq.id}
              id={`faq-item-${faq.id}`}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen 
                  ? 'bg-slate-900/90 border-amber-500/40 shadow-lg shadow-amber-500/5' 
                  : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleAccordion(faq.id)}
                className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-amber-400 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                      {faq.categoryLabel}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {faq.question}
                  </h3>
                </div>

                <div className={`p-2 rounded-xl bg-slate-800/80 text-slate-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 text-amber-400 bg-amber-500/10' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Accordion Body */}
              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 space-y-4 border-t border-slate-800/80 animate-fadeIn">
                  {/* Direct Answer AEO Box */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1.5">
                    <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                      <Sparkles className="w-4 h-4" />
                      <span>Jawaban Ringkas Langsung (AEO &amp; AI Overviews):</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                      {faq.directAnswer}
                    </p>
                  </div>

                  {/* Key Fact Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {faq.keyFacts.map((fact, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs">
                        <div className="text-[10px] text-slate-400 uppercase font-mono">{fact.label}</div>
                        <div className="font-bold text-white mt-0.5">{fact.val}</div>
                      </div>
                    ))}
                  </div>

                  {/* Detailed Explanation */}
                  <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                    {faq.detailedAnswer.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still Have Questions CTA */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-sm font-bold text-white">
            Punya Pertanyaan Hukum atau Teknis Properti Lainnya?
          </h4>
          <p className="text-xs text-slate-400">
            Dapatkan klarifikasi langsung bersama tim legal rekanan dan agen bersertifikat AREBI.
          </p>
        </div>

        <a
          href="https://wa.me/6281234567890?text=Halo%20Pak%20Budi%2C%20saya%20ingin%20konsultasi%20pertanyaan%20seputar%20transaksi%20properti."
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center space-x-2 shadow-md shadow-emerald-600/20 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Tanya Langsung via WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
