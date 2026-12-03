import React, { useState } from 'react';
import { PropertyFilterCriteria } from '../types';
import { 
  Filter, 
  RotateCcw, 
  Search, 
  MapPin, 
  Building2, 
  Coins, 
  Bed, 
  ShieldCheck, 
  Code2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  SlidersHorizontal,
  X
} from 'lucide-react';

interface PropertyFilterSidebarProps {
  filters: PropertyFilterCriteria;
  onFilterChange: (filters: PropertyFilterCriteria) => void;
  onReset: () => void;
  totalResults: number;
  availableAreas?: string[];
  availableTypes?: string[];
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
  className?: string;
}

export const PropertyFilterSidebar: React.FC<PropertyFilterSidebarProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalResults,
  availableAreas = ['BSD City', 'Gading Serpong', 'Bintaro Jaya', 'Jakarta Selatan'],
  availableTypes = ['Rumah', 'Ruko', 'Apartemen'],
  isMobileDrawer = false,
  onCloseMobileDrawer,
  className = ''
}) => {
  const [showElementorSpecs, setShowElementorSpecs] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<{ [key: string]: boolean }>({
    type: false,
    location: false,
    price: false,
    bedrooms: false,
    certificate: false
  });

  const toggleSection = (section: string) => {
    setCollapsedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handlePricePreset = (min: number, max: number) => {
    onFilterChange({
      ...filters,
      minPrice: min,
      maxPrice: max
    });
  };

  const formatRupiah = (val: number) => {
    if (val === 0) return 'Rp 0';
    if (val >= 1000000000) return `Rp ${(val / 1000000000).toFixed(1)} M`;
    if (val >= 1000000) return `Rp ${(val / 1000000).toFixed(0)} Jt`;
    return `Rp ${val.toLocaleString('id-ID')}`;
  };

  return (
    <aside 
      className={`bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-6 backdrop-blur-md flex flex-col space-y-6 ${className}`}
      aria-label="Filter Katalog Properti"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white leading-tight">Filter Pencarian</h3>
            <span className="text-[11px] text-slate-400 font-mono">
              {totalResults} unit ditemukan
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onReset}
            className="text-[11px] text-slate-400 hover:text-amber-400 flex items-center space-x-1 px-2.5 py-1 rounded-lg hover:bg-slate-800/80 transition cursor-pointer font-medium"
            title="Reset semua filter ke kondisi awal"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          
          {isMobileDrawer && onCloseMobileDrawer && (
            <button
              onClick={onCloseMobileDrawer}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Elementor Dev Spec Inspector Banner */}
      <div className="rounded-2xl bg-amber-500/5 border border-amber-500/20 p-3 text-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center space-x-1.5 font-bold text-amber-400 font-mono text-[11px]">
            <Code2 className="w-3.5 h-3.5" />
            <span>Elementor Filter Stack</span>
          </span>
          <button
            onClick={() => setShowElementorSpecs(!showElementorSpecs)}
            className="text-[10px] text-amber-400/90 underline font-mono cursor-pointer hover:text-amber-300"
          >
            {showElementorSpecs ? 'Tutup Spek' : 'Lihat Spek Elementor'}
          </button>
        </div>

        {showElementorSpecs && (
          <div className="mt-2 pt-2 border-t border-amber-500/20 text-[11px] font-mono text-slate-300 space-y-1.5">
            <p><strong className="text-amber-300">Widget:</strong> JetSmartFilters (Checkbox, Radio, Range) atau Search &amp; Filter Pro</p>
            <p><strong className="text-amber-300">Target Grid:</strong> Elementor Loop Grid (CSS ID: <code>#property-loop-grid</code>)</p>
            <p><strong className="text-amber-300">Mode:</strong> AJAX Live Filter (Tanpa reload halaman, query SQL optimized via transients)</p>
            <p><strong className="text-amber-300">Taxonomy:</strong> <code>kategori_properti</code>, <code>kawasan_area</code></p>
            <p><strong className="text-amber-300">Meta Query ACF:</strong> <code>harga_properti</code> (NUMERIC), <code>kamar_tidur</code>, <code>jenis_sertifikat</code></p>
          </div>
        )}
      </div>

      {/* 1. Keyword / Kata Kunci Search */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
          <Search className="w-3.5 h-3.5 text-amber-400" />
          <span>Kata Kunci / Nama Cluster</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={filters.keyword}
            onChange={(e) => onFilterChange({ ...filters, keyword: e.target.value })}
            placeholder="Cth: Greenwich, Ruko, Bintaro..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400 transition"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
          {filters.keyword && (
            <button
              onClick={() => onFilterChange({ ...filters, keyword: '' })}
              className="absolute right-2.5 top-2.5 text-slate-500 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 2. Tipe Properti */}
      <div className="space-y-2.5 border-t border-slate-800/80 pt-4">
        <div 
          onClick={() => toggleSection('type')}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Tipe Properti</span>
          </span>
          {collapsedSections.type ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>

        {!collapsedSections.type && (
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, type: 'Semua' })}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer text-left ${
                filters.type === 'Semua'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              Semua Tipe
            </button>
            {availableTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => onFilterChange({ ...filters, type })}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer text-left ${
                  filters.type === type
                    ? 'bg-amber-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Lokasi / Area Kawasan */}
      <div className="space-y-2.5 border-t border-slate-800/80 pt-4">
        <div 
          onClick={() => toggleSection('location')}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>Kawasan / Area</span>
          </span>
          {collapsedSections.location ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>

        {!collapsedSections.location && (
          <div className="space-y-1.5 pt-1">
            <label className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:bg-slate-800/60 transition cursor-pointer text-xs">
              <input
                type="radio"
                name="area"
                checked={filters.area === 'Semua'}
                onChange={() => onFilterChange({ ...filters, area: 'Semua' })}
                className="text-amber-500 focus:ring-amber-400 h-3.5 w-3.5 bg-slate-900 border-slate-700"
              />
              <span className={filters.area === 'Semua' ? 'text-amber-400 font-bold' : 'text-slate-300'}>
                Semua Kawasan
              </span>
            </label>
            {availableAreas.map((area) => (
              <label 
                key={area}
                className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:bg-slate-800/60 transition cursor-pointer text-xs"
              >
                <input
                  type="radio"
                  name="area"
                  checked={filters.area === area}
                  onChange={() => onFilterChange({ ...filters, area })}
                  className="text-amber-500 focus:ring-amber-400 h-3.5 w-3.5 bg-slate-900 border-slate-700"
                />
                <span className={filters.area === area ? 'text-amber-400 font-bold' : 'text-slate-300'}>
                  {area}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 4. Rentang Harga */}
      <div className="space-y-2.5 border-t border-slate-800/80 pt-4">
        <div 
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span>Rentang Harga</span>
          </span>
          {collapsedSections.price ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>

        {!collapsedSections.price && (
          <div className="space-y-3 pt-1">
            {/* Quick Price Tier Buttons */}
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => handlePricePreset(0, 3000000000)}
                className={`p-2 rounded-xl border transition cursor-pointer text-center font-mono ${
                  filters.minPrice === 0 && filters.maxPrice === 3000000000
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                &lt; Rp 3 Miliar
              </button>
              <button
                type="button"
                onClick={() => handlePricePreset(3000000000, 5000000000)}
                className={`p-2 rounded-xl border transition cursor-pointer text-center font-mono ${
                  filters.minPrice === 3000000000 && filters.maxPrice === 5000000000
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                Rp 3 - 5 Miliar
              </button>
              <button
                type="button"
                onClick={() => handlePricePreset(5000000000, 10000000000)}
                className={`p-2 rounded-xl border transition cursor-pointer text-center font-mono ${
                  filters.minPrice === 5000000000 && filters.maxPrice === 10000000000
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                &gt; Rp 5 Miliar
              </button>
              <button
                type="button"
                onClick={() => handlePricePreset(0, 10000000000)}
                className={`p-2 rounded-xl border transition cursor-pointer text-center font-mono ${
                  filters.minPrice === 0 && filters.maxPrice === 10000000000
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                Semua Harga
              </button>
            </div>

            {/* Slider Indicator */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Max: {formatRupiah(filters.maxPrice)}</span>
                <span>Limit 10M</span>
              </div>
              <input
                type="range"
                min={1000000000}
                max={10000000000}
                step={250000000}
                value={filters.maxPrice}
                onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
                className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* 5. Kamar Tidur & Sertifikat */}
      <div className="space-y-2.5 border-t border-slate-800/80 pt-4">
        <div 
          onClick={() => toggleSection('bedrooms')}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <Bed className="w-3.5 h-3.5 text-amber-400" />
            <span>Kamar Tidur Minimum</span>
          </span>
          {collapsedSections.bedrooms ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>

        {!collapsedSections.bedrooms && (
          <div className="grid grid-cols-4 gap-1.5 pt-1 text-center font-mono">
            {(['all', 2, 3, 4] as (number | 'all')[]).map((val) => (
              <button
                key={String(val)}
                type="button"
                onClick={() => onFilterChange({ ...filters, bedrooms: val })}
                className={`py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  filters.bedrooms === val
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {val === 'all' ? 'Semua' : `${val}+`}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 6. Legalitas Sertifikat */}
      <div className="space-y-2.5 border-t border-slate-800/80 pt-4">
        <div 
          onClick={() => toggleSection('certificate')}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Legalitas Sertifikat</span>
          </span>
          {collapsedSections.certificate ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>

        {!collapsedSections.certificate && (
          <div className="flex space-x-1.5 pt-1">
            {['Semua', 'SHM', 'HGB'].map((cert) => (
              <button
                key={cert}
                type="button"
                onClick={() => onFilterChange({ ...filters, certificate: cert })}
                className={`flex-1 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer border ${
                  filters.certificate === cert
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {cert}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
