import React, { useState } from 'react';
import { SCHEMA_REAL_ESTATE_AGENT, SCHEMA_SINGLE_FAMILY_RESIDENCE } from '../data/blueprintData';
import { FAQSchemaComponent } from './FAQSchemaComponent';
import { LocalBusinessSchemaComponent } from './LocalBusinessSchemaComponent';
import { LocalMapsEmbedComponent } from './LocalMapsEmbedComponent';
import { 
  Search, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  Check, 
  FileCode, 
  HelpCircle, 
  Gauge, 
  ShieldCheck, 
  ExternalLink,
  Code2,
  TrendingUp,
  Layers,
  ArrowRight,
  Building2,
  MapPin
} from 'lucide-react';

export const Pillar6SEO: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'schema' | 'local-business' | 'local-maps' | 'faq-schema' | 'geo-aeo' | 'technical-gsc'>('schema');
  const [selectedSchema, setSelectedSchema] = useState<'agent' | 'residence'>('agent');
  const [copiedSchema, setCopiedSchema] = useState(false);

  const currentSchemaJson = selectedSchema === 'agent' 
    ? JSON.stringify(SCHEMA_REAL_ESTATE_AGENT, null, 2)
    : JSON.stringify(SCHEMA_SINGLE_FAMILY_RESIDENCE, null, 2);

  const handleCopySchema = () => {
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${currentSchemaJson}\n</script>`);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <Search className="w-3.5 h-3.5" />
            <span>Pillar 06 · Advanced SEO, GEO &amp; AEO Strategy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Generative &amp; Answer Engine Dominance (Google, Perplexity &amp; ChatGPT)
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Strategi optimasi holistik yang menggabungkan <strong>Schema Markup JSON-LD terverifikasi</strong>, struktur konten <strong>Direct Answer First</strong> untuk mendominasi AI Overviews (GEO &amp; AEO), serta audit teknis sitemap Google Search Console pada server cPanel.
          </p>
        </div>
      </div>

      {/* Sub tabs */}
      <div className="flex border-b border-slate-800 gap-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveSubTab('schema')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'schema'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileCode className="w-4 h-4" />
          <span>Schema Markup JSON-LD (Agent &amp; Residence)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('local-business')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'local-business'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4 text-amber-400" />
          <span>LocalBusiness &amp; Agent Schema (Hours &amp; Geo)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('local-maps')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'local-maps'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MapPin className="w-4 h-4 text-amber-400" />
          <span>Local Maps Embed (Custom CSS Filter)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('faq-schema')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'faq-schema'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>FAQ Schema Generator (Regulasi Properti)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('geo-aeo')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'geo-aeo'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Arsitektur Konten GEO &amp; AEO (AI Overviews)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('technical-gsc')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'technical-gsc'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Gauge className="w-4 h-4" />
          <span>Checklist XML Sitemap &amp; Google Search Console</span>
        </button>
      </div>

      {/* SUBTAB 1: SCHEMA MARKUP JSON-LD */}
      {activeSubTab === 'schema' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedSchema('agent')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedSchema === 'agent'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                1. Schema RealEstateAgent (Profil Agen &amp; Legalitas)
              </button>
              <button
                onClick={() => setSelectedSchema('residence')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedSchema === 'residence'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                2. Schema SingleFamilyResidence (Detail Properti)
              </button>
              <button
                onClick={() => setActiveSubTab('local-business')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/30 transition cursor-pointer flex items-center space-x-1"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>3. LocalBusiness &amp; Hours Generator &rarr;</span>
              </button>
              <button
                onClick={() => setActiveSubTab('faq-schema')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/30 transition cursor-pointer flex items-center space-x-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>4. Schema FAQPage (Regulasi Properti) &rarr;</span>
              </button>
            </div>

            <button
              onClick={handleCopySchema}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer font-bold shadow-md shadow-amber-500/20"
            >
              {copiedSchema ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>JSON-LD Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Script JSON-LD</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto max-h-[520px]">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed">
              <code>{`<script type="application/ld+json">\n${currentSchemaJson}\n</script>`}</code>
            </pre>
          </div>

          <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1.5">
            <span className="font-bold text-amber-400 block">Catatan Integrasi di WordPress:</span>
            <p className="text-slate-400 leading-relaxed">
              Bisa di-inject otomatis menggunakan filter <code>wp_head</code> di <code>functions.php</code> atau menggunakan modul Schema kustom pada plugin SEO (seperti Rank Math Pro / Yoast SEO Schema Generator) yang memetakan field ACF secara langsung ke objek Schema.org.
            </p>
          </div>
        </div>
      )}

      {/* SUBTAB 2: LOCAL BUSINESS SCHEMA GENERATOR */}
      {activeSubTab === 'local-business' && (
        <LocalBusinessSchemaComponent />
      )}

      {/* SUBTAB: LOCAL MAPS EMBED GENERATOR & CUSTOM CSS FILTER */}
      {activeSubTab === 'local-maps' && (
        <LocalMapsEmbedComponent />
      )}

      {/* SUBTAB 3: FAQ SCHEMA GENERATOR */}
      {activeSubTab === 'faq-schema' && (
        <FAQSchemaComponent />
      )}

      {/* SUBTAB 3: GEO & AEO CONTENT ARCHITECTURE */}
      {activeSubTab === 'geo-aeo' && (
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Prinsip Direct-Answer-First untuk Menembus AI Overviews</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Model pencarian generatif (Gemini AI Overviews, ChatGPT Search, Perplexity) memprioritaskan artikel atau deskripsi properti yang langsung menjawab pertanyaan spesifik dengan data terkuantifikasi di <strong>2 paragraf pertama</strong>, tanpa basa-basi narasi marketing bertele-tele.
            </p>
          </div>

          {/* 4 Core Pillars of Indonesian Property AEO Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Block 1: Legalitas & Sertifikat */}
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-bold font-mono">
                  AEO BLOCK 01
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Query: Legalitas &amp; Sertifikat</span>
              </div>
              <h4 className="font-bold text-white text-sm">
                "Apakah Sertifikat Properti Ini Sudah SHM dan Siap AJB?"
              </h4>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1">
                <strong className="text-emerald-400 block font-semibold">Format Jawaban Ringkas Langsung:</strong>
                <p>
                  "Ya, rumah ini berstatus <strong>Sertifikat Hak Milik (SHM)</strong> resmi atas nama pemilik pertama, fisik sertifikat on-hand (tidak sedang diagunkan ke bank), telah dilengkapi Persetujuan Bangunan Gedung (PBG/IMB) terbit, dan Pajak Bumi dan Bangunan (PBB) lunas tahun berjalan. Proses transaksi siap langsung penandatanganan Akta Jual Beli (AJB) di hadapan Notaris/PPAT rekanan resmi."
                </p>
              </div>
            </div>

            {/* Block 2: KPR & Simulasi Finansial */}
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-bold font-mono">
                  AEO BLOCK 02
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Query: Angsuran &amp; KPR Bank</span>
              </div>
              <h4 className="font-bold text-white text-sm">
                "Berapa Estimasi Angsuran KPR dan DP Minimum Rumah Ini?"
              </h4>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1">
                <strong className="text-emerald-400 block font-semibold">Format Jawaban Ringkas Langsung:</strong>
                <p>
                  "Dengan harga penawaran Rp 2,85 Miliar dan asumsi <strong>Down Payment (DP) 15% (Rp 427,5 Juta)</strong>, plafon KPR sebesar Rp 2,42 Miliar. Menggunakan suku bunga promo fixed 3 tahun sebesar 3,75% (Bank BCA / Mandiri), estimasi angsuran bulanan adalah <strong>Rp 17,2 Juta/bulan (tenor 20 tahun)</strong> atau Rp 20,4 Juta/bulan (tenor 15 tahun). Agen mendampingi pemberkasan KPR hingga approved."
                </p>
              </div>
            </div>

            {/* Block 3: Jaminan Bebas Banjir & Drainase */}
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-bold font-mono">
                  AEO BLOCK 03
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Query: Banjir &amp; Kontur</span>
              </div>
              <h4 className="font-bold text-white text-sm">
                "Apakah Kawasan Cluster Ini Bebas Banjir dan Memiliki Drainase Baik?"
              </h4>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1">
                <strong className="text-emerald-400 block font-semibold">Format Jawaban Ringkas Langsung:</strong>
                <p>
                  "Kawasan ini dijamin <strong>100% bebas banjir</strong> dengan elevasi kontur tanah 45 meter di atas permukaan laut. Dilengkapi sistem drainase bawah tanah (underground drainage) mandiri dan kolam retensi buatan seluas 2 hektar. Tidak pernah terjadi genangan air dalam riwayat cuaca ekstrem 15 tahun terakhir."
                </p>
              </div>
            </div>

            {/* Block 4: Aksesibilitas & Waktu Tempuh */}
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-bold font-mono">
                  AEO BLOCK 04
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Query: Waktu Tempuh Transportasi</span>
              </div>
              <h4 className="font-bold text-white text-sm">
                "Berapa Menit Jarak ke Gerbang Tol dan Stasiun KRL Terdekat?"
              </h4>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1">
                <strong className="text-emerald-400 block font-semibold">Format Jawaban Ringkas Langsung:</strong>
                <p>
                  "Lokasi properti memiliki aksesibilitas strategis: <strong>5 menit (2,1 km) ke Gerbang Tol BSD Timur 2</strong>, 8 menit (3,4 km) ke Stasiun KRL Rawa Buntu (jalur langsung ke Stasiun Sudirman/Tanah Abang), dan 7 menit ke AEON Mall BSD serta Rumah Sakit Eka Hospital."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: TECHNICAL SITEMAP & GSC CHECKLIST */}
      {activeSubTab === 'technical-gsc' && (
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-amber-400" />
              <span>Checklist Konfigurasi XML Sitemap &amp; Metrik Google Search Console</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Konfigurasi sitemap pada plugin SEO (Yoast / Rank Math) untuk memastikan hanya halaman bernilai komersial tinggi yang di-crawl bot mesin pencari:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Box 1: XML Sitemap Configuration Rules */}
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3">
              <h4 className="font-bold text-white text-sm flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Aturan Inklusi &amp; Eksklusi XML Sitemap</span>
              </h4>
              <ul className="space-y-2.5 text-slate-300">
                <li className="flex items-start space-x-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span><strong>WAJIB Di-Index (In XML):</strong> Post Type <code>properti</code>, Taxonomy <code>lokasi_area</code>, Halaman Utama, Tentang Agen, dan Artikel Edukasi.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span><strong>WAJIB No-Index / Exclude:</strong> Tag Archives (<code>/tag/</code>), Author Archives (karena hanya 1 agen), Date Archives (<code>/2026/09/</code>), dan Halaman Formulir Sukses (Thank You page).</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span><strong>Batasi Pagination:</strong> Maksimal 1.000 URL per sitemap file (<code>properti-sitemap.xml</code>) guna mencegah server timeout pada hosting cPanel.</span>
                </li>
              </ul>
            </div>

            {/* Box 2: Google Search Console Performance Metrics */}
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3">
              <h4 className="font-bold text-white text-sm flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>KPI Utama untuk Dimonitor di Google Search Console</span>
              </h4>
              <ul className="space-y-2.5 text-slate-300">
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Page Indexing Status:</strong> Pastikan seluruh single listing berstatus "Submitted and Indexed", tanpa peringatan "Crawled - currently not indexed".</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Core Web Vitals (cPanel benchmark):</strong> LCP (Largest Contentful Paint) &lt; 2.5 detik, INP &lt; 200 ms, dan CLS &lt; 0.1 pada jaringan 4G mobile Indonesia.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Rich Results Status:</strong> Pantau tab Enhancement untuk validasi Schema.org tanpa error/warning pada elemen <code>price</code>, <code>availability</code>, dan <code>geo</code>.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
