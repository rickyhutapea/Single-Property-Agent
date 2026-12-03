import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Copy, 
  Check, 
  Code2, 
  Sparkles, 
  FileCode, 
  Layers, 
  ShieldCheck, 
  Search,
  ExternalLink,
  BookOpen,
  Info
} from 'lucide-react';

export interface FAQItem {
  id: string;
  category: 'Legalitas' | 'Pembiayaan & KPR' | 'Prosedur Transaksi' | 'Layanan Agen';
  question: string;
  shortAnswer: string; // Direct Answer for AEO snippet
  fullAnswer: string;
  elementorNotes: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Legalitas',
    question: 'Apakah seluruh listing properti memiliki legalitas SHM valid dan bebas sengketa?',
    shortAnswer: 'Ya. Sebagai agen tunggal resmi, 100% fisik sertifikat (SHM/HGB) diverifikasi langsung keasliannya di BPN, dilengkapi PBG/IMB resmi, bukti lunas PBB, dan terbebas dari sita jaminan bank.',
    fullAnswer: 'Setiap listing yang kami pasarkan telah melalui tahap Due Diligence (Uji Tuntas) mendalam. Kami memeriksa: 1) Keaslian warkah dan buku tanah di Kantor Pertanahan/BPN setempat; 2) Kesesuaian fisik bangunan dengan IMB/Persetujuan Bangunan Gedung (PBG); 3) Riwayat Pajak Bumi & Bangunan (PBB) lunas 5 tahun terakhir; dan 4) Tidak sedang menjadi objek perkara perdata, sita pengadilan, maupun sengketa waris. Dokumen fisik berada on-hand dan siap divalidasi oleh Notaris/PPAT pilihan pembeli.',
    elementorNotes: 'Elementor Accordion Item 1 · HTML Tag: <h3> · Icon: Chevron Down · Status: Open by default on desktop.'
  },
  {
    id: 'faq-2',
    category: 'Pembiayaan & KPR',
    question: 'Bagaimana prosedur pengajuan KPR dan bank apa saja yang bekerja sama?',
    shortAnswer: 'Pengajuan KPR didampingi penuh tanpa biaya tambahan. Bekerjasama resmi dengan BCA, Mandiri, CIMB Niaga, Permata, dan BNI dengan suku bunga promo fixed mulai 3,75% p.a.',
    fullAnswer: 'Kami memiliki divisi perbankan rekanan resmi (Dedicated Mortgage Loan Officer). Alur prosesnya: 1) Pre-screening berkas penghasilan dan BI Checking / SLIK OJK (1x24 jam); 2) Pemilihan produk KPR terbaik (Fixed bunga 3–5 tahun atau KPR syariah); 3) Pengajuan berkas paralel ke 2–3 bank rekanan agar calon pembeli mendapatkan penawaran plafon dan bunga terbaik; 4) Pendampingan saat SPK (Surat Persetujuan Kredit) terbit hingga akad kredit di hadapan notaris.',
    elementorNotes: 'Elementor Accordion Item 2 · Target snippet kalkulator angsuran KPR bulanan.'
  },
  {
    id: 'faq-3',
    category: 'Layanan Agen',
    question: 'Apakah pembeli dikenakan biaya komisi atau ada mark-up harga properti?',
    shortAnswer: 'Tidak ada biaya komisi dari pihak pembeli (0% Buyer Commission) dan 100% bebas mark-up harga. Seluruh komisi jasa perantara ditanggung oleh pihak penjual.',
    fullAnswer: 'Prinsip utama Sole Property Agent (Agen Tunggal) adalah transparansi etika bisnis. Harga yang tercantum di website adalah harga nett murni langsung dari instruksi pemilik unit. Pembeli tidak dipungut biaya perantara apapun, tidak ada biaya konsultasi survey, dan negosiasi harga dilakukan secara terbuka langsung dengan pemilik unit yang didampingi oleh agen.',
    elementorNotes: 'Elementor Accordion Item 3 · Trust anchor factor untuk conversion rate.'
  },
  {
    id: 'faq-4',
    category: 'Prosedur Transaksi',
    question: 'Biaya dan pajak apa saja yang timbul dalam proses jual beli properti di Notaris/PPAT?',
    shortAnswer: 'Pembeli membayar BPHTB (5% dari NPOP - NPOPTKP) dan biaya balik nama notaris. Penjual membayar PPh Final (2,5% dari nilai transaksi). Jasa Notaris dibagi sesuai kesepakatan.',
    fullAnswer: 'Rincian biaya transaksi resmi di Indonesia meliputi: 1) Pajak Pembeli (BPHTB): 5% x (Nilai Transaksi - Nilai Tidak Kena Pajak daerah setempat); 2) Pajak Penjual (PPh Final PHTB): 2,5% disetorkan ke kas negara sebelum validasi pajak; 3) Biaya Akta Jual Beli (AJB): Maksimal 1% (lazimnya 0,5% dibagi rata 50:50); 4) Biaya Cek Sertifikat (SKPT BPN), Balik Nama Sertifikat, dan PNBP. Agen tunggal akan membuatkan rincian estimasi biaya pra-transaksi tertulis sehingga pembeli terhindar dari biaya kejutan.',
    elementorNotes: 'Elementor Accordion Item 4 · Sangat disukai Google AI Overviews untuk query informasional komersial.'
  },
  {
    id: 'faq-5',
    category: 'Prosedur Transaksi',
    question: 'Bagaimana cara menjadwalkan survey lokasi privat dan apakah bisa di akhir pekan?',
    shortAnswer: 'Survey lokasi privat dapat dijadwalkan setiap hari (termasuk Sabtu & Minggu) pukul 08.00 - 18.00 WIB melalui form website atau chat WhatsApp langsung minimal H-1.',
    fullAnswer: 'Karena seluruh listing kami bersifat eksklusif, kunci unit dipegang langsung oleh agen atau standby bersama pemilik. Calon pembeli cukup mengisi form "Jadwalkan Survey" di halaman listing atau klik tombol WhatsApp Agen. Kami akan menyiapkan kunci, berkas fotokopi sertifikat, denah arsitektur, serta ringkasan riwayat unit saat mendampingi kunjungan privat Anda.',
    elementorNotes: 'Elementor Accordion Item 5 · Terintegrasi dengan Elementor Form webhook.'
  },
  {
    id: 'faq-6',
    category: 'Layanan Agen',
    question: 'Apa perbedaan mendasar antara Agen Tunggal (Sole Agent) dengan broker umum bebas?',
    shortAnswer: 'Agen tunggal memegang surat kuasa pemasaran eksklusif, memiliki kunci unit, menjamin akurasi harga asli, serta melindungi data pemilik dan privasi pembeli secara terpusat.',
    fullAnswer: 'Pada broker bebas (open listing), satu properti diiklankan oleh puluhan calo dengan harga berbeda-beda dan informasi yang sering kali simpang siur demi memancing prospek. Sedangkan pada Sole Property Agent: 1) Legalitas diverifikasi tuntas sebelum tayang; 2) Harga terstandarisasi tanpa spekulasi; 3) Komunikasi satu pintu yang tertib; 4) Pendampingan hukum dan administratif dari awal hingga serah terima kunci.',
    elementorNotes: 'Elementor Accordion Item 6 · Fondasi E-E-A-T persona Sole Agent.'
  }
];

interface PropertyFAQSectionProps {
  initialOpenId?: string;
  showSchemaInspector?: boolean;
}

export const PropertyFAQSection: React.FC<PropertyFAQSectionProps> = ({
  initialOpenId = 'faq-1',
  showSchemaInspector = true
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(initialOpenId);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [copiedSchema, setCopiedSchema] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'accordion' | 'schema' | 'elementor-guide'>('accordion');

  const categories = ['Semua', 'Legalitas', 'Pembiayaan & KPR', 'Prosedur Transaksi', 'Layanan Agen'];

  const filteredFaqs = FAQ_DATA.filter(item => {
    if (activeCategory === 'Semua') return true;
    return item.category === activeCategory;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(prev => prev === id ? null : id);
  };

  // Generate Google-Compliant Schema.org/FAQPage JSON-LD
  const faqSchemaJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://agenproperti.com/#faq",
    "mainEntity": FAQ_DATA.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": `${item.shortAnswer} ${item.fullAnswer}`
      }
    }))
  };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${JSON.stringify(faqSchemaJson, null, 2)}\n</script>`);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2500);
  };

  return (
    <section id="property-faq-section" className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
      {/* Header & AEO Badge */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AEO / GEO Knowledge Base · Elementor Accordion &amp; FAQPage Schema</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Pertanyaan Umum &amp; Panduan Transaksi Properti
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Jawaban langsung terstruktur yang dirancang untuk mempermudah calon pembeli sekaligus memberikan sinyal entitas otoritas kepada <strong>Google AI Overviews</strong>, <strong>ChatGPT Search</strong>, dan <strong>Perplexity</strong>.
          </p>
        </div>

        {/* View Switcher: Interactive Accordion vs Schema JSON-LD vs Elementor Guide */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('accordion')}
            className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'accordion' 
                ? 'bg-amber-500 text-slate-950 font-bold shadow' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Accordion
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'schema' 
                ? 'bg-amber-500 text-slate-950 font-bold shadow' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>FAQ Schema JSON-LD</span>
          </button>
          <button
            onClick={() => setActiveTab('elementor-guide')}
            className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'elementor-guide' 
                ? 'bg-amber-500 text-slate-950 font-bold shadow' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Elementor Specs</span>
          </button>
        </div>
      </div>

      {/* ================= TAB 1: INTERACTIVE ELEMENTOR ACCORDION UI ================= */}
      {activeTab === 'accordion' && (
        <div className="space-y-5">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-mono text-[11px] mr-1">Kategori:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer font-medium ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion List Container */}
          <div className="space-y-3" role="region" aria-label="Pertanyaan Umum Properti">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-slate-950 border-amber-500/50 shadow-lg shadow-amber-500/5'
                      : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-700'
                  }`}
                >
                  {/* Accordion Trigger (Summary) */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {faq.category}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          AEO Query ID: #{faq.id}
                        </span>
                      </div>
                      <h3 className={`text-sm sm:text-base font-bold transition-colors ${
                        isOpen ? 'text-amber-400' : 'text-white group-hover:text-amber-300'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>

                    <div className={`mt-1 p-1.5 rounded-lg border transition-all duration-300 flex-shrink-0 ${
                      isOpen 
                        ? 'bg-amber-500 text-slate-950 border-amber-400 rotate-180' 
                        : 'bg-slate-900 text-slate-400 border-slate-800 group-hover:text-white group-hover:border-slate-700'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Content Panel */}
                  {isOpen && (
                    <div 
                      id={`faq-answer-${faq.id}`}
                      className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-800/80 space-y-3.5 animate-fadeIn text-xs text-slate-300 leading-relaxed"
                    >
                      {/* Direct Answer Highlighting (For GEO & AI Search Overviews) */}
                      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-slate-200 space-y-1">
                        <div className="flex items-center space-x-1.5 text-amber-400 font-bold text-[11px] font-mono uppercase tracking-wider">
                          <Sparkles className="w-3 h-3" />
                          <span>Direct Answer Summary (AI Overviews Extraction):</span>
                        </div>
                        <p className="font-semibold text-white">
                          "{faq.shortAnswer}"
                        </p>
                      </div>

                      {/* Detailed Answer */}
                      <p className="text-slate-300">
                        {faq.fullAnswer}
                      </p>

                      {/* Technical Elementor Info Strip */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-500 border-t border-slate-800/60">
                        <span>Konfigurasi Elementor: {faq.elementorNotes}</span>
                        <span className="text-emerald-400 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Schema.org Valid
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= TAB 2: FAQ SCHEMA JSON-LD GENERATOR ================= */}
      {activeTab === 'schema' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800">
            <div>
              <span className="text-xs font-bold text-white block">
                Schema.org FAQPage (JSON-LD) Terstruktur
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Markup ini disematkan di <code>&lt;head&gt;</code> halaman untuk memicu Rich Snippets FAQ di Google SERP dan diumpankan ke AI Overviews.
              </p>
            </div>

            <button
              onClick={handleCopySchema}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer shadow-md shadow-amber-500/20 flex-shrink-0"
            >
              {copiedSchema ? (
                <>
                  <Check className="w-4 h-4 text-slate-950 font-bold" />
                  <span>Script Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Script JSON-LD</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto max-h-[480px]">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed">
              <code>{`<script type="application/ld+json">\n${JSON.stringify(faqSchemaJson, null, 2)}\n</script>`}</code>
            </pre>
          </div>

          <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
            <h4 className="font-bold text-amber-400 flex items-center space-x-1.5">
              <Info className="w-4 h-4" />
              <span>Bagaimana Mesin Pencari Generatif (GEO &amp; AEO) Memproses Data Ini:</span>
            </h4>
            <p className="text-slate-400 leading-relaxed">
              Mesin pencari seperti <strong>ChatGPT Search</strong>, <strong>Google Gemini</strong>, dan <strong>Perplexity</strong> mengekstrak pasangan <code>Question</code> dan <code>acceptedAnswer</code> secara langsung dari pohon JSON-LD untuk membentuk sintesis jawaban instan (*Zero-Click Searches*), menautkan domain agen tunggal Anda sebagai rujukan utama (*Citations Source*).
            </p>
          </div>
        </div>
      )}

      {/* ================= TAB 3: ELEMENTOR IMPLEMENTATION SPECIFICATIONS ================= */}
      {activeTab === 'elementor-guide' && (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Elementor Setup Card */}
            <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                <Layers className="w-4 h-4" />
                <h3>Panduan Konfigurasi Widget di Elementor Pro</h3>
              </div>
              <ul className="space-y-2 text-slate-300 leading-relaxed">
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Gunakan Widget "Nested Accordion":</strong> (Elementor 3.15+) yang menggunakan Flexbox container di setiap panel, memungkinkan layout jawaban bebas seperti menyisipkan tombol WhatsApp atau form jadwal survey.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>HTML Tag:</strong> Atur Title HTML Tag menjadi <code>&lt;h3&gt;</code> atau <code>&lt;h4&gt;</code> untuk menjaga hierarki heading semantik tanpa menyaingi <code>&lt;h1&gt;</code> halaman.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Icons:</strong> Active Icon: <code>chevron-up</code>, Normal Icon: <code>chevron-down</code> dengan CSS transisi <code>transform 0.3s ease</code>.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Default State:</strong> Buka item pertama (FAQ 1) secara default pada desktop untuk meningkatkan engagement, dan tutup semua secara default pada viewport mobile guna menghemat ruang vertikal layar.</span>
                </li>
              </ul>
            </div>

            {/* SEO & AEO Automation Card */}
            <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <h3>Integrasi Otomatis Schema di WordPress</h3>
              </div>
              <ul className="space-y-2 text-slate-300 leading-relaxed">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span><strong>Opsi 1 (Yoast SEO / Rank Math):</strong> Aktifkan toggle <em>"Generate FAQ Schema"</em> pada pengaturan blok atau gunakan Schema Generator kustom untuk memetakan FAQ ke halaman.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span><strong>Opsi 2 (Elementor Custom Code / functions.php):</strong> Sisipkan script JSON-LD di atas ke dalam hook <code>wp_head</code> dengan kondisi hanya dimuat pada halaman <code>is_front_page()</code> atau <code>is_singular('properti')</code>.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span><strong>Validasi Google Search Console:</strong> Uji URL menggunakan alat <em>Google Rich Results Test</em> untuk memastikan tidak ada peringatan pada properti <code>mainEntity</code> dan <code>text</code>.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
