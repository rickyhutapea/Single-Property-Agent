import React, { useState } from 'react';
import { 
  MapPin, 
  Compass, 
  Navigation, 
  CheckCircle2, 
  Search, 
  Sparkles, 
  Layers, 
  ExternalLink, 
  Car, 
  Train, 
  Clock, 
  Building2, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';

export interface CoverageDistrict {
  id: string;
  name: string;
  clusterExamples: string[];
  tier: 'Tier 1 (Priority Core)' | 'Tier 2 (Active Extended)';
  responseTimeMinutes: number;
  distanceKm: string;
  activeListingsCount: number;
  postalCode: string;
  geoCoordinates: string;
  keyInfrastructure: string;
  propertyTypes: string[];
  gridCoordinates: { x: number; y: number }; // for stylized radar map position (in %)
  description: string;
}

const COVERAGE_DISTRICTS: CoverageDistrict[] = [
  {
    id: 'bsd-central',
    name: 'BSD City Central (Phase 1 & 2)',
    clusterExamples: ['Foresta', 'De Park', 'NavaPark', 'Green Cove', 'The Icon'],
    tier: 'Tier 1 (Priority Core)',
    responseTimeMinutes: 10,
    distanceKm: '0.5 - 3.0 km',
    activeListingsCount: 14,
    postalCode: '15345',
    geoCoordinates: '-6.3015, 106.6534',
    keyInfrastructure: 'Dekat Green Office Park (GOP), The Breeze, Digital Hub & AEON Mall',
    propertyTypes: ['Rumah Mewah', 'Townhouse Eksklusif', 'Ruko Komersial'],
    gridCoordinates: { x: 50, y: 48 },
    description: 'Jantung distrik bisnis dan hunian premium BSD City dengan akses trotoar pedestrian hijau dan nilai investasi tertinggi.'
  },
  {
    id: 'bsd-west',
    name: 'BSD City Barat (Phase 3)',
    clusterExamples: ['The Mozia', 'Vanya Park', 'Greenwich Park', 'Tabebuya', 'Enchante'],
    tier: 'Tier 1 (Priority Core)',
    responseTimeMinutes: 15,
    distanceKm: '3.0 - 5.5 km',
    activeListingsCount: 11,
    postalCode: '15345',
    geoCoordinates: '-6.3120, 106.6340',
    keyInfrastructure: 'Akses Pintu Tol Serbaraja Seksi 1B & Kawasan Lifestyle Baru',
    propertyTypes: ['Rumah Keluarga Muda', 'Resort Living', 'Kavling Hoek'],
    gridCoordinates: { x: 32, y: 55 },
    description: 'Koridor dengan pertumbuhan nilai tanah paling agresif pasca operasional gerbang tol baru Serpong-Balaraja.'
  },
  {
    id: 'gading-serpong',
    name: 'Gading Serpong',
    clusterExamples: ['Symphonia', 'Scientia Garden', 'Pasadena Residence', 'Illago', 'Bohemia'],
    tier: 'Tier 1 (Priority Core)',
    responseTimeMinutes: 15,
    distanceKm: '4.5 - 7.5 km',
    activeListingsCount: 9,
    postalCode: '15810',
    geoCoordinates: '-6.2410, 106.6280',
    keyInfrastructure: 'Summarecon Mall Serpong, RS Bethsaida & Universitas UMN',
    propertyTypes: ['Hunian Modern', 'Ruko Bisnis F&B', 'Rumah Siap Huni'],
    gridCoordinates: { x: 42, y: 25 },
    description: 'Pusat komersial aktif dengan ribuan gerai kuliner dan kawasan hunian berfasilitas danau buatan terpadu.'
  },
  {
    id: 'alam-sutera',
    name: 'Alam Sutera',
    clusterExamples: ['Sutera Narada', 'Sutera Palma', 'Sutera Tiara', 'Silkwood'],
    tier: 'Tier 2 (Active Extended)',
    responseTimeMinutes: 25,
    distanceKm: '7.0 - 10.0 km',
    activeListingsCount: 7,
    postalCode: '15143',
    geoCoordinates: '-6.2230, 106.6610',
    keyInfrastructure: 'Akses Tol Langsung Jakarta-Merak & Tol Kunciran-Bandara Soetta',
    propertyTypes: ['Rumah Hook Mewah', 'Apartemen Premium', 'Kavling Badan'],
    gridCoordinates: { x: 68, y: 22 },
    description: 'Kawasan asri favorit ekspatriat dan eksekutif yang membutuhkan konektivitas kilat menuju Bandara Internasional.'
  },
  {
    id: 'bintaro-jaya',
    name: 'Bintaro Jaya (Sektor 7 & 9)',
    clusterExamples: ['Discovery', 'Kebayoran Residences', 'Emerald Bintaro', 'Puri Bintaro'],
    tier: 'Tier 2 (Active Extended)',
    responseTimeMinutes: 30,
    distanceKm: '9.0 - 13.5 km',
    activeListingsCount: 6,
    postalCode: '15224',
    geoCoordinates: '-6.2840, 106.7210',
    keyInfrastructure: 'Stasiun KRL Jurang Mangu, Bintaro Xchange & Pintu Tol Pondok Aren',
    propertyTypes: ['Rumah Sekunder Siap Huni', 'Rumah Renovasi Total'],
    gridCoordinates: { x: 80, y: 45 },
    description: 'Township matang perbatasan Jakarta Selatan dengan sistem transportasi terpadu komuter harian.'
  },
  {
    id: 'cisauk-transit',
    name: 'Cisauk & Intermoda Hub',
    clusterExamples: ['Serpong Garden', 'Cisauk Point', 'Griya Lapan', 'Golden Stone'],
    tier: 'Tier 1 (Priority Core)',
    responseTimeMinutes: 12,
    distanceKm: '2.5 - 4.5 km',
    activeListingsCount: 5,
    postalCode: '15341',
    geoCoordinates: '-6.3260, 106.6430',
    keyInfrastructure: 'Stasiun KRL Cisauk, Pasar Modern Intermoda & Terminal Bus BSD',
    propertyTypes: ['Rumah Pertama Terjangkau', 'Transit Oriented Living'],
    gridCoordinates: { x: 45, y: 72 },
    description: 'Pusat mobilitas komuter KRL menuju Tanah Abang dan Sudirman dengan harga masuk yang sangat bersahabat.'
  }
];

interface ServiceCoverageSectionProps {
  onSelectDistrictFilter?: (districtName: string) => void;
}

export const ServiceCoverageSection: React.FC<ServiceCoverageSectionProps> = ({ 
  onSelectDistrictFilter 
}) => {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('bsd-central');

  const activeDistrict = COVERAGE_DISTRICTS.find(d => d.id === selectedDistrictId) || COVERAGE_DISTRICTS[0];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>GEO SEO &amp; Local Area Entity Grounding</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Wilayah Cakupan Layanan &amp; Radius Inspeksi Agen
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Fokus geografis yang terdefinisi menjamin kecepatan waktu survey lapangan (&lt; 15 menit), penguasaan histori silsilah tanah, dan keakuratan data harga pasar aktual di setiap distrik.
          </p>
        </div>

        {/* Action Button */}
        {onSelectDistrictFilter && (
          <button
            onClick={() => onSelectDistrictFilter(activeDistrict.name.split(' ')[0])}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center space-x-1.5 self-start lg:self-auto cursor-pointer shadow-md shadow-amber-500/20"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Buka Listing di {activeDistrict.name.split(' ')[0]} ({activeDistrict.activeListingsCount})</span>
          </button>
        )}
      </div>

      {/* Grid: Visual Radar Map on Left, District Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Stylized Coverage Radar Map */}
        <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[360px]">
          {/* Subtle Grid & Concentric Radar Rings */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-emerald-500/10 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-amber-500/10 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-slate-700/20 pointer-events-none" />

          {/* Map Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300 flex items-center space-x-1.5">
              <Navigation className="w-3 h-3 text-emerald-400" />
              <span>Titik Pusat: Marketing Office GOP 9 BSD City</span>
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
              Coverage Radius ~15 KM
            </span>
          </div>

          {/* Simulated Geographic Interactive Pins */}
          <div className="relative z-10 my-8 h-48 w-full">
            {/* Center Office Indicator */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-20"
              title="Pusat Kantor Marketing"
            >
              <div className="w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 animate-pulse" />
              <span className="text-[9px] font-mono font-bold text-emerald-300 mt-1 bg-slate-950/80 px-1.5 py-0.5 rounded border border-emerald-500/30">
                HQ GOP 9
              </span>
            </div>

            {/* District Pins */}
            {COVERAGE_DISTRICTS.map((dist) => {
              const isSelected = dist.id === selectedDistrictId;
              return (
                <button
                  key={dist.id}
                  onClick={() => setSelectedDistrictId(dist.id)}
                  style={{ left: `${dist.gridCoordinates.x}%`, top: `${dist.gridCoordinates.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group transition cursor-pointer z-10 ${
                    isSelected ? 'z-30 scale-110' : 'hover:scale-105'
                  }`}
                >
                  <div className={`p-1.5 rounded-xl border text-left flex items-center space-x-1.5 transition ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30 font-bold'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}>
                    <MapPin className={`w-3.5 h-3.5 flex-shrink-0 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-[10px] font-bold whitespace-nowrap">
                      {dist.name.split(' (')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Map Footer Note */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-3">
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1" />
              <span>Prioritas Respon Cepat: Waktu Tempuh &lt; 15 Menit</span>
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              6 Distrik Terakreditasi
            </span>
          </div>
        </div>

        {/* Right: Selected District Inspector & Coverage Details */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3 gap-3">
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider font-semibold">
                  Distrik Terpilih
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {activeDistrict.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  {activeDistrict.description}
                </p>
              </div>

              <span className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold whitespace-nowrap border ${
                activeDistrict.tier.includes('Tier 1')
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
              }`}>
                {activeDistrict.tier}
              </span>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="p-3 bg-slate-900/70 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Waktu Tiba Survey</span>
                <span className="text-amber-400 font-bold text-sm">~{activeDistrict.responseTimeMinutes} Menit</span>
              </div>

              <div className="p-3 bg-slate-900/70 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Jarak dari Kantor</span>
                <span className="text-slate-200 font-bold text-sm">{activeDistrict.distanceKm}</span>
              </div>

              <div className="p-3 bg-slate-900/70 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
                <span className="text-slate-500 text-[10px] block">Listing Aktif</span>
                <span className="text-emerald-400 font-bold text-sm">{activeDistrict.activeListingsCount} Unit Siap Huni</span>
              </div>
            </div>

            {/* Clusters in this District */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold block">
                Klaster &amp; Kompleks Perumahan yang Dicakup:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeDistrict.clusterExamples.map((cl) => (
                  <span key={cl} className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-200 border border-slate-800 text-xs">
                    {cl}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Infrastructure & GEO entities */}
            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-xs space-y-1">
              <span className="text-slate-400 block text-[11px] font-semibold">Infrastruktur &amp; Akses:</span>
              <p className="text-slate-300 text-xs leading-relaxed">
                {activeDistrict.keyInfrastructure}
              </p>
            </div>

            {/* GEO Meta Data Chips */}
            <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400">
              <div className="flex items-center space-x-2">
                <span>Kode Pos: <strong className="text-slate-200">{activeDistrict.postalCode}</strong></span>
                <span>·</span>
                <span>Koordinat: <strong className="text-slate-200">{activeDistrict.geoCoordinates}</strong></span>
              </div>

              <span className="text-amber-400 flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Schema areaServed Compatible</span>
              </span>
            </div>
          </div>

          {/* Quick Select District Row */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {COVERAGE_DISTRICTS.map((dist) => (
              <button
                key={dist.id}
                onClick={() => setSelectedDistrictId(dist.id)}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-mono font-bold transition text-center truncate cursor-pointer ${
                  dist.id === selectedDistrictId
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {dist.name.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
