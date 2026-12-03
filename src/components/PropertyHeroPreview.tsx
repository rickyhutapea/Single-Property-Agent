import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  Coins, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  MessageCircle, 
  Award, 
  CheckCircle2, 
  Code2,
  PhoneCall
} from 'lucide-react';
import { PropertyFilterCriteria } from '../types';

interface PropertyHeroPreviewProps {
  onSearchSubmit: (criteria: Partial<PropertyFilterCriteria>) => void;
  onBrowseListings: () => void;
  onOpenConsultation?: () => void;
  className?: string;
}

export const PropertyHeroPreview: React.FC<PropertyHeroPreviewProps> = ({
  onSearchSubmit,
  onBrowseListings,
  onOpenConsultation,
  className = ''
}) => {
  const [selectedArea, setSelectedArea] = useState<string>('Semua');
  const [selectedType, setSelectedType] = useState<string>('Semua');
  const [selectedBudget, setSelectedBudget] = useState<string>('all');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [showElementorSpecs, setShowElementorSpecs] = useState<boolean>(false);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    let minPrice = 0;
    let maxPrice = 10000000000;

    if (selectedBudget === 'under3b') {
      maxPrice = 3000000000;
    } else if (selectedBudget === '3to5b') {
      minPrice = 3000000000;
      maxPrice = 5000000000;
    } else if (selectedBudget === 'above5b') {
      minPrice = 5000000000;
      maxPrice = 10000000000;
    }

    onSearchSubmit({
      keyword: searchKeyword,
      area: selectedArea,
      type: selectedType,
      minPrice,
      maxPrice
    });
  };

  const directWhatsAppLink = `https://wa.me/6281234567890?text=${encodeURIComponent(
    'Halo Budi Hartono, saya ingin konsultasi kebutuhan properti (beli/titip jual) di kawasan Tangerang/Jakarta Selatan.'
  )}`;

  return (
    <section className={`relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 ${className}`}>
      {/* Background Image with Dark Atmospheric Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Architecture Hero Background"
          className="h-full w-full object-cover object-center brightness-50 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/60" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-950/60 to-slate-950" />
      </div>

      {/* Elementor Inspect Button Pill */}
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={() => setShowElementorSpecs(!showElementorSpecs)}
          className="px-3 py-1.5 rounded-full text-[11px] font-mono font-bold flex items-center space-x-1.5 transition-all cursor-pointer backdrop-blur-md bg-slate-950/80 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-slate-950 shadow-lg"
          title="Inspect Elementor Hero Section Architecture"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{showElementorSpecs ? 'Tutup Spek Elementor' : 'Spek Elementor Hero'}</span>
        </button>
      </div>

      {/* Elementor Dynamic Specs Overlay */}
      {showElementorSpecs && (
        <div className="absolute inset-x-4 top-16 z-30 max-w-2xl mx-auto bg-slate-950/95 border border-amber-500/50 backdrop-blur-xl rounded-2xl p-5 shadow-2xl text-xs font-mono space-y-2.5 animate-fadeIn text-slate-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-amber-400 font-bold">
            <span className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Elementor Hero Container Blueprint (Flexbox)</span>
            </span>
            <button 
              onClick={() => setShowElementorSpecs(false)} 
              className="text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-900 border border-slate-800"
            >
              ✕ Tutup
            </button>
          </div>
          <p><strong className="text-amber-300">Container Type:</strong> Flexbox Container (Column on Mobile, Row-Wrap on Desktop) · <code>e-con e-con--full</code></p>
          <p><strong className="text-amber-300">Background Overlay:</strong> Elementor Background Type Classic + Gradient (Angle: 90°, Color 1: #020617 [95%], Color 2: #0f172a [50%])</p>
          <p><strong className="text-amber-300">Search Form Widget:</strong> JetSearch / Search &amp; Filter Pro Shortcode dengan AJAX Live Suggestion</p>
          <p><strong className="text-amber-300">Heading Tag:</strong> Semantik <code>&lt;h1&gt;</code> untuk AEO/GEO entity authority.</p>
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 sm:py-16 md:py-20 flex flex-col items-center text-center space-y-8">
        
        {/* Trust & Authority Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 backdrop-blur-md text-xs shadow-inner">
          <span className="flex items-center space-x-1.5 text-amber-400 font-bold">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Agen Tunggal Berlisensi AREBI &amp; SIU-P4</span>
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="flex items-center space-x-1 text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% SHM On-Hand Terverifikasi</span>
          </span>
        </div>

        {/* Hero Title & Value Proposition */}
        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Spesialis Properti Eksklusif{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
              BSD City, Gading Serpong &amp; Bintaro
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Solusi jual, beli, dan investasi properti aman bersama <strong className="text-white">Budi Hartono</strong>. 
            Pendampingan legalitas notaris PPAT dari survey hingga serah terima kunci tanpa mark-up harga.
          </p>
        </div>

        {/* Search-Focused Filter Box Widget */}
        <div className="w-full max-w-4xl bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-5 backdrop-blur-xl shadow-2xl space-y-3">
          <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            
            {/* Input Keyword / Nama Cluster */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
                <Search className="w-3 h-3 text-amber-400" />
                <span>Kata Kunci / Cluster</span>
              </label>
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Greenwich, ruko, dll..."
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400 transition"
              />
            </div>

            {/* Dropdown Kawasan / Area */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-amber-400" />
                <span>Kawasan / Area</span>
              </label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-400 transition cursor-pointer"
              >
                <option value="Semua">Semua Kawasan</option>
                <option value="BSD City">BSD City</option>
                <option value="Gading Serpong">Gading Serpong</option>
                <option value="Bintaro Jaya">Bintaro Jaya</option>
                <option value="Jakarta Selatan">Jakarta Selatan</option>
              </select>
            </div>

            {/* Dropdown Tipe Properti */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
                <Building2 className="w-3 h-3 text-amber-400" />
                <span>Tipe Properti</span>
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-400 transition cursor-pointer"
              >
                <option value="Semua">Semua Tipe</option>
                <option value="Rumah">Rumah Tinggal</option>
                <option value="Ruko">Ruko Komersial</option>
                <option value="Apartemen">Apartemen</option>
              </select>
            </div>

            {/* Dropdown Rentang Budget */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
                <Coins className="w-3 h-3 text-amber-400" />
                <span>Rentang Budget</span>
              </label>
              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-400 transition cursor-pointer"
              >
                <option value="all">Semua Budget</option>
                <option value="under3b">&lt; Rp 3 Miliar</option>
                <option value="3to5b">Rp 3 - 5 Miliar</option>
                <option value="above5b">&gt; Rp 5 Miliar</option>
              </select>
            </div>

            {/* Submit Button spanning full width on mobile or inside form */}
            <div className="sm:col-span-2 lg:col-span-4 pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Menampilkan unit verified dengan appraisal harga pasar terkini</span>
              </div>

              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Cari Properti</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Action CTAs and Key Credibility Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onBrowseListings}
            className="px-6 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm border border-slate-700 flex items-center space-x-2 transition shadow cursor-pointer"
          >
            <span>Jelajahi Semua Listing</span>
            <ChevronRight className="w-4 h-4 text-amber-400" />
          </button>

          <a
            href={directWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center space-x-2 transition shadow cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Konsultasi Bebas Biaya via WhatsApp</span>
          </a>
        </div>

        {/* Social Proof Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl pt-4 border-t border-slate-800/80">
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-extrabold text-amber-400 font-mono">120+</div>
            <div className="text-[11px] text-slate-400">Unit Properti Terjual</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">12+ Thn</div>
            <div className="text-[11px] text-slate-400">Pengalaman Agen Tunggal</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-mono">100%</div>
            <div className="text-[11px] text-slate-400">Sertifikat Aman &amp; Lolos BPN</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-extrabold text-amber-400 font-mono">4.9 / 5.0</div>
            <div className="text-[11px] text-slate-400">Rating Kepuasan Klien</div>
          </div>
        </div>

      </div>
    </section>
  );
};
