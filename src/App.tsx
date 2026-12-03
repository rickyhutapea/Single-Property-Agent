import React, { useState } from 'react';
import { PillarId } from './types';
import { Navbar } from './components/Navbar';
import { PrototypeWebsite } from './components/PrototypeWebsite';
import { Pillar1Sitemap } from './components/Pillar1Sitemap';
import { Pillar2Elementor } from './components/Pillar2Elementor';
import { Pillar3Database } from './components/Pillar3Database';
import { Pillar4Styling } from './components/Pillar4Styling';
import { Pillar5CRM } from './components/Pillar5CRM';
import { Pillar6SEO } from './components/Pillar6SEO';
import { FullExportModal } from './components/FullExportModal';
import { 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  LayoutTemplate, 
  Database, 
  Palette, 
  Webhook, 
  Search,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  Download,
  Globe
} from 'lucide-react';

export default function App() {
  const [activePillar, setActivePillar] = useState<PillarId>('prototype');
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Sticky Top Navbar with Pillar Selector */}
      <Navbar
        activePillar={activePillar}
        setActivePillar={setActivePillar}
        onOpenExportModal={() => setIsExportModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pillar Summary Quick Stats Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">
              Spesifikasi Siap Produksi: <strong className="text-amber-400">Sole Property Agent (WordPress + Elementor)</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              WordPress 6.x
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Elementor Containers
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              ACF Pro
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Apps Script + AppSheet
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-amber-500/30">
              Schema.org JSON-LD
            </span>
          </div>
        </div>

        {/* Dynamic View */}
        <div className="transition-all duration-200">
          {activePillar === 'prototype' && <PrototypeWebsite />}
          {activePillar === 'pillar-1' && <Pillar1Sitemap />}
          {activePillar === 'pillar-2' && <Pillar2Elementor />}
          {activePillar === 'pillar-3' && <Pillar3Database />}
          {activePillar === 'pillar-4' && <Pillar4Styling />}
          {activePillar === 'pillar-5' && <Pillar5CRM />}
          {activePillar === 'pillar-6' && <Pillar6SEO />}
        </div>

        {/* Pillar Quick Navigator Footer */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Navigasi Cepat:
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActivePillar('prototype')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer flex items-center space-x-1.5 ${
                activePillar === 'prototype' ? 'border-amber-500 text-amber-300 bg-amber-500/10 font-bold' : 'border-slate-800 hover:bg-slate-900 text-slate-300'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>Prototipe Website (Live)</span>
            </button>
            <button
              onClick={() => setActivePillar('pillar-1')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activePillar === 'pillar-1' ? 'border-amber-500 text-amber-300 bg-amber-500/10' : 'border-slate-800 hover:bg-slate-900'
              }`}
            >
              1. Arsitektur &amp; Sitemap
            </button>
            <button
              onClick={() => setActivePillar('pillar-2')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activePillar === 'pillar-2' ? 'border-amber-500 text-amber-300 bg-amber-500/10' : 'border-slate-800 hover:bg-slate-900'
              }`}
            >
              2. Elementor Containers
            </button>
            <button
              onClick={() => setActivePillar('pillar-3')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activePillar === 'pillar-3' ? 'border-amber-500 text-amber-300 bg-amber-500/10' : 'border-slate-800 hover:bg-slate-900'
              }`}
            >
              3. Database CPT &amp; ACF
            </button>
            <button
              onClick={() => setActivePillar('pillar-4')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activePillar === 'pillar-4' ? 'border-amber-500 text-amber-300 bg-amber-500/10' : 'border-slate-800 hover:bg-slate-900'
              }`}
            >
              4. CSS &amp; Tailwind Card
            </button>
            <button
              onClick={() => setActivePillar('pillar-5')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activePillar === 'pillar-5' ? 'border-amber-500 text-amber-300 bg-amber-500/10' : 'border-slate-800 hover:bg-slate-900'
              }`}
            >
              5. CRM &amp; Leads
            </button>
            <button
              onClick={() => setActivePillar('pillar-6')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activePillar === 'pillar-6' ? 'border-amber-500 text-amber-300 bg-amber-500/10' : 'border-slate-800 hover:bg-slate-900'
              }`}
            >
              6. SEO, GEO &amp; AEO
            </button>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span className="text-slate-300 font-semibold">Sole Property Agent Architectural Blueprint &amp; Interactive Prototype</span>
            <span className="text-slate-600">·</span>
            <span>Version 2.5 Production-Grade</span>
          </div>
          <div className="text-slate-400">
            Optimized for cPanel Hosting, LiteSpeed Cache, and Zero-Click Search Engines.
          </div>
        </div>
      </footer>

      {/* Full Markdown Export Modal */}
      <FullExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
