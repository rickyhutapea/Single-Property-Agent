import React, { useState } from 'react';
import { SITEMAP_PAGES } from '../data/blueprintData';
import { SitemapNode } from '../types';
import { 
  GitFork, 
  Layers, 
  Zap, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  FileText, 
  Filter, 
  HelpCircle,
  ExternalLink
} from 'lucide-react';

export const Pillar1Sitemap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<SitemapNode>(SITEMAP_PAGES[0]);
  const [filterLeadPotential, setFilterLeadPotential] = useState<string>('all');

  const filteredPages = SITEMAP_PAGES.filter(p => {
    if (filterLeadPotential === 'all') return true;
    return p.leadPotential === filterLeadPotential;
  });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Pillar 01 · Arsitektur Informasi & Sitemap</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Flat Architecture & High-Converting Lead Sitemap
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Struktur website agen tunggal dirancang dengan prinsip <strong className="text-amber-400">Flat Hierarchy (Kedalaman crawl maksimal 2-3 klik dari Beranda)</strong> untuk memaksimalkan budget crawling Googlebot, sekaligus mempercepat funnel konversi calon pembeli langsung ke chat WhatsApp agen.
          </p>
        </div>
      </div>

      {/* Visual Hierarchy Tree & Lead Journey Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Sitemap Map */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white flex items-center space-x-2">
              <GitFork className="w-4 h-4 text-amber-400" />
              <span>Peta Halaman Inti & Routing URL</span>
            </h3>
            
            {/* Filter */}
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-400">Filter Potensi Lead:</span>
              <select
                value={filterLeadPotential}
                onChange={(e) => setFilterLeadPotential(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs focus:outline-none focus:border-amber-500"
              >
                <option value="all">Semua Halaman</option>
                <option value="High">Tinggi (High Lead)</option>
                <option value="Medium">Sedang (Medium)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredPages.map((page) => {
              const isSelected = selectedNode.id === page.id;
              return (
                <div
                  key={page.id}
                  onClick={() => setSelectedNode(page)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-950/20 border-amber-500/80 ring-1 ring-amber-500/50 shadow-lg shadow-amber-500/10'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-sm text-white group-hover:text-amber-400">
                      {page.title}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono uppercase font-bold tracking-wider ${
                      page.leadPotential === 'High'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {page.leadPotential} Lead
                    </span>
                  </div>

                  <div className="mt-2 font-mono text-xs text-amber-300/80 bg-slate-950/60 px-2 py-1 rounded border border-slate-800/80 truncate">
                    {page.slug}
                  </div>

                  <p className="mt-2 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {page.description}
                  </p>

                  <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Depth: <strong className="text-slate-300">{page.depth} klik</strong></span>
                    <span>Priority: <strong className="text-amber-400 font-mono">{page.indexingPriority}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Deep Dive Details of Selected Page */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-white flex items-center space-x-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Spesifikasi Node Halaman</span>
          </h3>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-amber-400 font-mono font-semibold">
                Peran Arsitektur
              </span>
              <h4 className="text-lg font-bold text-white mt-1">
                {selectedNode.title}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {selectedNode.semanticRole}
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400">URL Slug Pattern:</span>
                <code className="text-amber-400 font-mono font-semibold">{selectedNode.slug}</code>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400">Crawl Depth:</span>
                <span className="text-slate-200 font-medium">{selectedNode.depth} langkah dari root (Ideal)</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400">Sitemap Frequency:</span>
                <span className="text-slate-200 font-mono uppercase">{selectedNode.changeFreq}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400">Schema.org Target:</span>
                <code className="text-emerald-400 font-mono text-[11px]">{selectedNode.schemaType || 'WebPage'}</code>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="text-[11px] text-slate-400 font-medium mb-1 flex items-center space-x-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Rekomendasi Konten & Konversi:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedNode.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lead Conversion Funnel Architecture */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-2 flex items-center space-x-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>Alur Corong Konversi (The Sole Agent Conversion Funnel)</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
          Setiap landing page dirancang tanpa distraksi untuk menggiring pengunjung dari pencarian Google/Sosial Media menjadi percakapan WhatsApp berintent tinggi.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {/* Step 1 */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-amber-400 font-mono text-xs flex items-center justify-center font-bold mb-3">
                1
              </div>
              <h4 className="text-sm font-semibold text-white">Discovery & Intent</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Pencarian organik Google ("Rumah BSD SHM"), AI Overviews, atau iklan Meta tertarget.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-amber-400/80 font-mono">
              Landing: /properti/%postname%/
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-amber-400 font-mono text-xs flex items-center justify-center font-bold mb-3">
                2
              </div>
              <h4 className="text-sm font-semibold text-white">Trust & Validation</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Checklist sertifikat SHM, video tour, jaminan bebas banjir, dan kredibilitas lisensi agen tunggal.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-amber-400/80 font-mono">
              Elemen: Badges + KPR Calc
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-amber-400 font-mono text-xs flex items-center justify-center font-bold mb-3">
                3
              </div>
              <h4 className="text-sm font-semibold text-white">High-Intent Trigger</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Klik tombol "Jadwalkan Survey via WA" atau isi formulir singkat (Nama + WA + Opsi KPR/Cash).
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-emerald-400/80 font-mono">
              Trigger: Dynamic WA / Form
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-amber-400 font-mono text-xs flex items-center justify-center font-bold mb-3">
                4
              </div>
              <h4 className="text-sm font-semibold text-white">Instant CRM & Follow-Up</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Data masuk Google Sheets & AppSheet secara otomatis via Apps Script webhook; agen follow-up dalam 5 menit.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-emerald-400 font-mono font-semibold">
              Conversion: Survey Booking
            </div>
          </div>
        </div>
      </div>

      {/* cPanel & WordPress Server Optimization Tips */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white mb-3 flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>cPanel Hosting Optimization: Menghilangkan Bloat & Memaksimalkan TTFB</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
            <strong className="text-white block mb-1">1. LiteSpeed Cache + Redis</strong>
            <p className="text-slate-400 leading-relaxed">
              Gunakan LiteSpeed Web Server di cPanel dengan Redis Object Caching aktif (port 6379) untuk menurunkan beban query WordPress ke database hingga 70%.
            </p>
          </div>
          <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
            <strong className="text-white block mb-1">2. No Heavy Plugin Overhead</strong>
            <p className="text-slate-400 leading-relaxed">
              Hindari plugin real-estate all-in-one yang berat (misal Houzez/WPRentals) yang memuat puluhan script. Gunakan CPT native + ACF + Elementor Container murni.
            </p>
          </div>
          <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
            <strong className="text-white block mb-1">3. WebP Image Conversion</strong>
            <p className="text-slate-400 leading-relaxed">
              Optimalkan foto properti resolusi tinggi dengan otomatisasi kompresi WebP & lazy-loading native browser untuk skor Core Web Vitals LCP &lt; 1.8 detik.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
