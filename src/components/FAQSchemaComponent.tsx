import React, { useState } from 'react';
import { 
  HelpCircle, 
  Copy, 
  Check, 
  Code2, 
  Sparkles, 
  FileCode, 
  ShieldCheck, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  Edit3, 
  RotateCcw, 
  Globe, 
  Layers, 
  BookOpen,
  Filter,
  Sliders,
  Eye
} from 'lucide-react';

export interface RegulationFAQItem {
  id: string;
  category: 'Legalitas Sertifikat' | 'Pajak Transaksi' | 'Aturan WNA' | 'Perizinan Bangunan' | 'Waris & Zonasi';
  question: string;
  answer: string;
  legalReference: string;
  isIncluded: boolean;
}

const DEFAULT_REGULATION_FAQS: RegulationFAQItem[] = [
  {
    id: 'reg-1',
    category: 'Legalitas Sertifikat',
    question: 'Apa perbedaan hukum Sertifikat Hak Milik (SHM) dan Hak Guna Bangunan (HGB), serta bagaimana cara meningkatkan HGB ke SHM?',
    answer: 'Sertifikat Hak Milik (SHM) adalah hak turun-temurun, terkuat, dan terpenuhi yang dapat dimiliki perorangan WNI tanpa batas waktu (UU No. 5/1960 UUPA). Sedangkan HGB memiliki batas waktu maksimal 30 tahun dan dapat diperpanjang 20 tahun. Untuk rumah tinggal perorangan, HGB dapat ditingkatkan statusnya menjadi SHM di Kantor Pertanahan (BPN) dengan mengajukan: 1) Sertifikat Asli HGB; 2) Fotokopi PBG/IMB yang menerangkan fungsi rumah tinggal; 3) SPPT dan bukti lunas PBB tahun berjalan; 4) KTP & KK pemohon; 5) Membayar PNBP peningkatan hak di kasir BPN/loket perbankan.',
    legalReference: 'UU No. 5 Tahun 1960 (UUPA) & Keputusan Menteri Negara Agraria/BPN No. 6 Tahun 1998',
    isIncluded: true
  },
  {
    id: 'reg-2',
    category: 'Pajak Transaksi',
    question: 'Berapa besaran pajak dan biaya resmi yang timbul saat transaksi jual beli properti di hadapan Notaris/PPAT?',
    answer: 'Pihak Penjual wajib membayar PPh Final sebesar 2,5% dari nilai bruto transaksi atau NJOP (mana yang lebih tinggi) sesuai PP No. 34/2016. Pihak Pembeli wajib membayar BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan) sebesar 5% x (Nilai Transaksi - NPOPTKP daerah setempat). Biaya jasa pembuatan Akta Jual Beli (AJB) Notaris/PPAT maksimal 1% (lazimnya 0,5% dibagi rata), serta biaya validasi pajak dan PNBP Cek Sertifikat di BPN.',
    legalReference: 'PP No. 34 Tahun 2016 & UU No. 1 Tahun 2022 (Hubungan Keuangan Pusat dan Daerah)',
    isIncluded: true
  },
  {
    id: 'reg-3',
    category: 'Aturan WNA',
    question: 'Apakah Warga Negara Asing (WNA) diperbolehkan membeli properti residensial di Indonesia dan apa syarat batas harganya?',
    answer: 'Ya, WNA pemegang paspor, visa, atau izin tinggal (KITAS/KITAP) kini diperbolehkan memiliki properti residensial di Indonesia berdasarkan PP No. 18/2021. WNA dapat memiliki: 1) Rumah Tapak dengan status Hak Pakai di atas Tanah Negara atau Hak Milik; 2) Satuan Rumah Susun/Apartemen yang berdiri di atas Hak Pakai atau Hak Pengelolaan. Kepemilikan dibatasi minimal harga per wilayah, misalnya di DKI Jakarta dan Banten batas minimal harga rumah tapak adalah Rp 5 Miliar dan apartemen Rp 3 Miliar.',
    legalReference: 'PP No. 18 Tahun 2021 & Keputusan Menteri ATR/BPN No. 1241/SK-HK.02/IX/2022',
    isIncluded: true
  },
  {
    id: 'reg-4',
    category: 'Perizinan Bangunan',
    question: 'Apakah dokumen IMB lama masih berlaku sah setelah berlakunya regulasi PBG (Persetujuan Bangunan Gedung)?',
    answer: 'Dokumen Izin Mendirikan Bangunan (IMB) yang diterbitkan sebelum berlakunya PP No. 16/2021 tetap sah dan diakui secara hukum sepanjang bangunan tidak mengalami perubahan struktur, penambahan lantai, atau perubahan fungsi bangunan. Apabila pemilik ingin merenovasi total atau mengubah fungsi rumah, pengurusan izin baru wajib menggunakan sistem PBG (Persetujuan Bangunan Gedung) melalui portal Sistem Informasi Manajemen Bangunan Gedung (SIMBG).',
    legalReference: 'PP No. 16 Tahun 2021 tentang Peraturan Pelaksanaan UU Bangunan Gedung',
    isIncluded: true
  },
  {
    id: 'reg-5',
    category: 'Legalitas Sertifikat',
    question: 'Apa saja dokumen wajib yang harus diverifikasi Notaris/PPAT sebelum penandatanganan Akta Jual Beli (AJB)?',
    answer: 'Sebelum penandatanganan AJB resmi, Notaris/PPAT wajib melakukan uji tuntas (Due Diligence): 1) Cek keaslian Sertifikat di BPN secara elektronik (Plotting & SKPT) untuk memastikan tidak ada sengketa atau blokir sita jaminan; 2) Validasi SSP PPh Final di KPP Pratama; 3) Validasi Surat Setoran BPHTB di Bapenda Pemda setempat; 4) Surat Tanda Terima Setoran (STTS) PBB lunas minimal 5 tahun terakhir; 5) KTP, KK, Surat Nikah, dan persetujuan tertulis suami/istri penjual.',
    legalReference: 'Peraturan Menteri ATR/Kepala BPN No. 16 Tahun 2021 tentang Tata Cara Pendaftaran Tanah',
    isIncluded: true
  },
  {
    id: 'reg-6',
    category: 'Pajak Transaksi',
    question: 'Bagaimana jika nilai riil transaksi kesepakatan berada di bawah NJOP dalam penghitungan pajak jual beli?',
    answer: 'Berdasarkan ketentuan perpajakan di Indonesia, dasar pengenaan PPh Final dan BPHTB wajib menggunakan nilai mana yang lebih tinggi antara Nilai Transaksi Kesepakatan atau Nilai Jual Objek Pajak (NJOP). Apabila rumah ditransaksikan seharga Rp 2 Miliar namun NJOP tercatat Rp 2,5 Miliar, maka dasar perhitungan PPh 2,5% dan BPHTB 5% wajib dihitung dari angka Rp 2,5 Miliar untuk mencegah sanksi denda kurang bayar pajak dari otoritas fiskal.',
    legalReference: 'Peraturan Dirjen Pajak No. PER-18/PJ/2017 & UU PPh Pasal 4 Ayat 2',
    isIncluded: true
  },
  {
    id: 'reg-7',
    category: 'Waris & Zonasi',
    question: 'Bagaimana prosedur peralihan hak (balik nama sertifikat) properti karena pewarisan dan apakah ada keringanan pajak?',
    answer: 'Peralihan hak karena waris membutuhkan: 1) Surat Keterangan Hak Waris (SKW) yang dibuat oleh Notaris/Kelurahan; 2) Akta Kematian pewaris; 3) Persetujuan pelepasan hak atau Akta Pembagian Hak Bersama (APHB) jika dibagikan ke salah satu ahli waris; 4) Sertifikat asli. Untuk pajak BPHTB Waris, pemerintah daerah memberikan keringanan berupa Nilai Perolehan Objek Pajak Tidak Kena Pajak (NPOPTKP Waris) yang jauh lebih tinggi, umumnya berkisar antara Rp 300 Juta hingga Rp 400 Juta.',
    legalReference: 'PP No. 24 Tahun 1997 tentang Pendaftaran Tanah & Perda BPHTB Pemda',
    isIncluded: true
  }
];

export const FAQSchemaComponent: React.FC = () => {
  // Config & Customizer State
  const [faqs, setFaqs] = useState<RegulationFAQItem[]>(DEFAULT_REGULATION_FAQS);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [agentName, setAgentName] = useState('Budi Hartono – Sole Property Agent');
  const [regionTarget, setRegionTarget] = useState('Tangerang Selatan, BSD City & Banten');
  const [canonicalUrl, setCanonicalUrl] = useState('https://agenproperti.com/faq-regulasi-properti/');
  
  // UI State
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // New Custom FAQ Input State
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newCategory, setNewCategory] = useState<RegulationFAQItem['category']>('Legalitas Sertifikat');
  const [newRef, setNewRef] = useState('');

  // Filtering
  const filteredFaqs = faqs.filter(item => {
    if (selectedCategory === 'Semua') return true;
    return item.category === selectedCategory;
  });

  const includedFaqs = faqs.filter(item => item.isIncluded);

  // Generate valid Schema.org FAQPage JSON-LD Object
  const generatedSchemaObject = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    "mainEntity": includedFaqs.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  const schemaJsonString = JSON.stringify(generatedSchemaObject, null, 2);
  const schemaScriptTag = `<script type="application/ld+json">\n${schemaJsonString}\n</script>`;

  // Toggle Included
  const handleToggleInclude = (id: string) => {
    setFaqs(faqs.map(item => item.id === id ? { ...item, isIncluded: !item.isIncluded } : item));
  };

  // Select all or none
  const handleSelectAll = (select: boolean) => {
    setFaqs(faqs.map(item => ({ ...item, isIncluded: select })));
  };

  // Reset to default
  const handleResetToDefault = () => {
    setFaqs(DEFAULT_REGULATION_FAQS);
  };

  // Copy Handlers
  const handleCopyScript = () => {
    navigator.clipboard.writeText(schemaScriptTag);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(schemaJsonString);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2500);
  };

  // Add Custom FAQ
  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    const newItem: RegulationFAQItem = {
      id: `custom-reg-${Date.now()}`,
      category: newCategory,
      question: newQuestion,
      answer: newAnswer,
      legalReference: newRef || 'Regulasi Daerah / Perda Setempat',
      isIncluded: true
    };

    setFaqs([newItem, ...faqs]);
    setNewQuestion('');
    setNewAnswer('');
    setNewRef('');
    setShowAddModal(false);
  };

  // Delete FAQ
  const handleDeleteFaq = (id: string) => {
    setFaqs(faqs.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Google Rich Results &amp; AEO Optimization</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              FAQSchemaComponent: Generator Schema JSON-LD Regulasi Properti
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Buat dan salin struktur data <strong>Schema.org/FAQPage</strong> berbasis tanya-jawab regulasi hukum properti lokal Indonesia (SHM/HGB, PPh Final, BPHTB, PBG, &amp; Aturan WNA) untuk mendominasi Google Rich Snippet dan AI Overviews.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <button
              onClick={handleCopyScript}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center space-x-2 cursor-pointer shadow-lg shadow-amber-500/25"
            >
              {copiedScript ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Script Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Script JSON-LD</span>
                </>
              )}
            </button>

            <a
              href="https://search.google.com/test/rich-results"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition flex items-center space-x-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Google Rich Results Test</span>
            </a>
          </div>
        </div>
      </div>

      {/* SEO & Search Visibility Advantage Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-amber-400 font-mono font-bold text-lg block">+25% - 35%</span>
          <span className="text-white font-semibold block mt-0.5">Peningkatan CTR Organik</span>
          <span className="text-slate-400 text-[10px] block mt-0.5">Tampilan accordion snippet memperbesar area klik di Google SERP</span>
        </div>
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-emerald-400 font-mono font-bold text-lg block">Top Cited</span>
          <span className="text-white font-semibold block mt-0.5">Google AI Overviews</span>
          <span className="text-slate-400 text-[10px] block mt-0.5">Jawaban ringkas bersumber Schema.org diprioritaskan LLM</span>
        </div>
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-blue-400 font-mono font-bold text-lg block">E-E-A-T Valid</span>
          <span className="text-white font-semibold block mt-0.5">Otoritas Legalitas Agen</span>
          <span className="text-slate-400 text-[10px] block mt-0.5">Membuktikan keahlian hukum pertanahan lokal bagi calon pembeli</span>
        </div>
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-purple-400 font-mono font-bold text-lg block">{includedFaqs.length} Butir</span>
          <span className="text-white font-semibold block mt-0.5">FAQ Aktif di Schema</span>
          <span className="text-slate-400 text-[10px] block mt-0.5">Dapat dipilih dan disesuaikan per wilayah target</span>
        </div>
      </div>

      {/* Main 2-Column Interface: Left = FAQ Manager & Customizer | Right = Live JSON-LD Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: FAQ Selector, Filter, & Customizer (Col 1-7) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Controls Bar: Category Filters & Add Custom Button */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2 text-xs">
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-bold text-white">Filter Topik Regulasi:</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px]">
                <button
                  onClick={() => handleSelectAll(true)}
                  className="text-amber-400 hover:underline cursor-pointer"
                >
                  Pilih Semua
                </button>
                <span className="text-slate-600">·</span>
                <button
                  onClick={() => handleSelectAll(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  Lepas Semua
                </button>
                <span className="text-slate-600">·</span>
                <button
                  onClick={handleResetToDefault}
                  className="text-slate-400 hover:text-white flex items-center space-x-1 cursor-pointer"
                  title="Reset ke Template Regulasi Bawaan"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              {['Semua', 'Legalitas Sertifikat', 'Pajak Transaksi', 'Aturan WNA', 'Perizinan Bangunan', 'Waris & Zonasi'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-xl transition cursor-pointer text-[11px] font-medium ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-slate-950 font-bold shadow'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                Menampilkan <strong className="text-white">{filteredFaqs.length}</strong> pertanyaan ({includedFaqs.length} aktif di Schema)
              </span>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Regulasi Lokal Baru</span>
              </button>
            </div>
          </div>

          {/* Modal / Inline Add Custom Regulation FAQ */}
          {showAddModal && (
            <form onSubmit={handleAddFaq} className="p-5 bg-slate-950 border border-amber-500/40 rounded-2xl space-y-3.5 animate-fadeIn text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h4 className="font-bold text-white text-sm flex items-center space-x-2">
                  <Plus className="w-4 h-4 text-amber-400" />
                  <span>Tambah Butir FAQ Regulasi Properti Baru</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-500 hover:text-white text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Pertanyaan (Target Query Pencarian):</label>
                <input
                  type="text"
                  required
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Contoh: Berapa NJOP minimum dan batas Koefisien Dasar Bangunan (KDB) di Cluster BSD?"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Jawaban Lengkap &amp; Langsung (Direct Answer):</label>
                <textarea
                  rows={3}
                  required
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  placeholder="Tuliskan jawaban langsung terarah tanpa basa-basi narasi marketing untuk memenangkan AEO..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 resize-none text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Kategori Regulasi:</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-xs"
                  >
                    <option value="Legalitas Sertifikat">Legalitas Sertifikat</option>
                    <option value="Pajak Transaksi">Pajak Transaksi</option>
                    <option value="Aturan WNA">Aturan WNA</option>
                    <option value="Perizinan Bangunan">Perizinan Bangunan</option>
                    <option value="Waris &amp; Zonasi">Waris &amp; Zonasi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Referensi Hukum / Perda:</label>
                  <input
                    type="text"
                    value={newRef}
                    onChange={(e) => setNewRef(e.target.value)}
                    placeholder="Contoh: Perda Tangsel No. 6/2015"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer transition shadow"
                >
                  Simpan &amp; Masukkan ke Schema
                </button>
              </div>
            </form>
          )}

          {/* FAQ Items List with Live Checkbox Toggle */}
          <div className="space-y-3">
            {filteredFaqs.map((faq) => (
              <div
                key={faq.id}
                className={`p-4 rounded-2xl border transition ${
                  faq.isIncluded
                    ? 'bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-md'
                    : 'bg-slate-950/40 border-slate-900 opacity-60'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Toggle Checkbox */}
                  <input
                    type="checkbox"
                    checked={faq.isIncluded}
                    onChange={() => handleToggleInclude(faq.id)}
                    className="mt-1 w-4 h-4 rounded text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-900 cursor-pointer accent-amber-500"
                    id={`check-${faq.id}`}
                  />

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-400 font-mono font-semibold">
                        {faq.category}
                      </span>
                      <span className="text-slate-500 font-mono truncate max-w-[260px]">
                        Ref: {faq.legalReference}
                      </span>
                    </div>

                    <label
                      htmlFor={`check-${faq.id}`}
                      className="text-xs font-bold text-white block cursor-pointer leading-snug hover:text-amber-300 transition"
                    >
                      {faq.question}
                    </label>

                    <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-3">
                      {faq.answer}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                      <span className={faq.isIncluded ? 'text-emerald-400 font-medium' : 'text-slate-500'}>
                        {faq.isIncluded ? '✓ Termasuk dalam JSON-LD' : '✕ Tidak di-generate'}
                      </span>
                      {faq.id.startsWith('custom-') && (
                        <button
                          onClick={() => handleDeleteFaq(faq.id)}
                          className="text-rose-400 hover:text-rose-300 flex items-center space-x-1 cursor-pointer font-mono"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Live Schema.org JSON-LD Code & Snippets (Col 8-12) */}
        <div className="lg:col-span-5 space-y-4 sticky top-20">
          {/* Metadata Parameters Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3 text-xs">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center space-x-2">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span>Parameter Konfigurasi Halaman</span>
            </h4>

            <div>
              <label className="block text-slate-400 text-[11px] mb-1">Canonical URL Halaman FAQ:</label>
              <input
                type="url"
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 text-[10px] mb-1">Nama Agen / Publisher:</label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-[11px] focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] mb-1">Kawasan Spesialisasi:</label>
                <input
                  type="text"
                  value={regionTarget}
                  onChange={(e) => setRegionTarget(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-[11px] focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* JSON-LD Code Block with Copy Actions */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
              <div className="flex items-center space-x-2">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white font-mono">
                  Schema.org/FAQPage JSON-LD
                </span>
              </div>
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={handleCopyJson}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] font-medium transition cursor-pointer border border-slate-800"
                  title="Salin JSON Murni"
                >
                  {copiedJson ? 'Tersalin!' : 'Raw JSON'}
                </button>
                <button
                  onClick={handleCopyScript}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold transition cursor-pointer shadow flex items-center space-x-1"
                  title="Salin lengkap dengan tag <script>"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedScript ? 'Tersalin!' : 'Salin <script>'}</span>
                </button>
              </div>
            </div>

            {/* Code container */}
            <div className="overflow-x-auto max-h-[440px] text-xs font-mono text-emerald-400 bg-slate-950/90 rounded-xl p-3 scrollbar-thin">
              <pre className="whitespace-pre leading-relaxed text-[11px]">
                <code>{schemaScriptTag}</code>
              </pre>
            </div>

            {/* Implementation Tips */}
            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5 text-[11px] text-slate-300">
              <div className="flex items-center space-x-1.5 text-amber-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Cara Pasang di WordPress / Elementor:</span>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-slate-400 text-[10px]">
                <li>Buka halaman FAQ di Elementor &gt; Tarik widget <strong>HTML</strong> ke posisi paling bawah.</li>
                <li>Tempelkan script JSON-LD di atas ke dalam kolom kode HTML widget.</li>
                <li>Atau gunakan plugin <em>Header and Footer Scripts</em> / hook <code>wp_head</code> di <code>functions.php</code>.</li>
                <li>Tes URL di <strong>Google Rich Results Test</strong> untuk konfirmasi centang hijau.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
