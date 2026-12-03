import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  TrendingUp, 
  Train, 
  Car, 
  GraduationCap, 
  HeartPulse, 
  ShoppingBag, 
  ChevronRight, 
  Layers, 
  Sparkles,
  Search
} from 'lucide-react';

export interface NeighborhoodInfo {
  id: string;
  name: string;
  subTitle: string;
  medianPriceM2: string;
  capitalGrowthYearly: string;
  listingCount: number;
  highlightClusters: string[];
  keyPOIs: {
    label: string;
    time: string;
    iconType: 'tol' | 'transit' | 'school' | 'hospital' | 'mall';
  }[];
  description: string;
  geoKeywords: string[];
}

const NEIGHBORHOOD_DATA: NeighborhoodInfo[] = [
  {
    id: 'bsd-city',
    name: 'BSD City (Central & West)',
    subTitle: 'Township Mandiri Terbesar & Pusat Pertumbuhan Ekonomi Baru',
    medianPriceM2: 'Rp 14.500.000 - Rp 23.000.000',
    capitalGrowthYearly: '+7.2% YoY',
    listingCount: 14,
    highlightClusters: ['Foresta', 'The Mozia', 'Greenwich Park', 'Nava Park', 'Vanya Park'],
    keyPOIs: [
      { label: 'Pintu Tol Serbaraja Seksi 1B', time: '3 Menit', iconType: 'tol' },
      { label: 'Stasiun KRL Cisauk & Intermoda', time: '5 Menit', iconType: 'transit' },
      { label: 'Eka Hospital BSD', time: '6 Menit', iconType: 'hospital' },
      { label: 'Sekolah IPEKA & Sinarmas World Academy', time: '4 Menit', iconType: 'school' },
      { label: 'AEON Mall & QBig BSD', time: '5 Menit', iconType: 'mall' }
    ],
    description: 'Kawasan primadona pencari rumah keluarga mapan dan profesional teknologi. Dilengkapi jalur pedestrian terpadu, Green Office Park (GOP), dan akses langsung tol lingkar luar.',
    geoKeywords: ['rumah bsd city dekat stasiun', 'cluster navapark bsd', 'rumah secondary foresta bsd', 'harga tanah bsd per meter']
  },
  {
    id: 'gading-serpong',
    name: 'Gading Serpong',
    subTitle: 'Epicentrum Kuliner, Bisnis Komersial, dan Hunian Dinamis',
    medianPriceM2: 'Rp 13.800.000 - Rp 21.500.000',
    capitalGrowthYearly: '+6.9% YoY',
    listingCount: 9,
    highlightClusters: ['Symphonia', 'Scientia Garden', 'Pasadena Residence', 'Illago'],
    keyPOIs: [
      { label: 'Pintu Tol Jakarta - Merak (KM 18)', time: '7 Menit', iconType: 'tol' },
      { label: 'Stasiun KRL Serpong', time: '12 Menit', iconType: 'transit' },
      { label: 'RS Bethsaida & RS St. Carolus', time: '4 Menit', iconType: 'hospital' },
      { label: 'Universitas Multimedia Nusantara (UMN)', time: '3 Menit', iconType: 'school' },
      { label: 'Summarecon Mall Serpong (SMS)', time: '5 Menit', iconType: 'mall' }
    ],
    description: 'Pusat gaya hidup terpadu dengan ribuan tenant F&B ternama dan kompleks ruko aktif. Sangat diminati oleh keluarga muda yang mengutamakan kelengkapan fasilitas modern.',
    geoKeywords: ['rumah gading serpong murah', 'ruko komersial serpong', 'cluster symphonia serpong', 'investasi sewa gading serpong']
  },
  {
    id: 'alam-sutera',
    name: 'Alam Sutera',
    subTitle: 'Kawasan Hijau Elit dengan Akses Tol Langsung Jakarta-Merak',
    medianPriceM2: 'Rp 16.000.000 - Rp 26.500.000',
    capitalGrowthYearly: '+6.1% YoY',
    listingCount: 7,
    highlightClusters: ['Sutera Narada', 'Sutera Palma', 'Sutera Tiara', 'Silkwood'],
    keyPOIs: [
      { label: 'Akses Langsung Tol Kunciran-Bandara', time: '2 Menit', iconType: 'tol' },
      { label: 'Bandara Internasional Soekarno-Hatta', time: '22 Menit', iconType: 'transit' },
      { label: 'RS EMC Alam Sutera', time: '4 Menit', iconType: 'hospital' },
      { label: 'Universitas Bina Nusantara (BINUS)', time: '3 Menit', iconType: 'school' },
      { label: 'Mall @ Alam Sutera & IKEA', time: '3 Menit', iconType: 'mall' }
    ],
    description: 'Terkenal dengan konsep *healthy living* dan rute *Downtown Walk*. Menjadi pilihan utama ekspatriat dan eksekutif yang membutuhkan akses cepat ke Bandara dan pusat bisnis Jakarta.',
    geoKeywords: ['rumah mewah alam sutera', 'beli rumah dekat ikea serpong', 'sutera narada shm', 'townhouse sutera alam sutera']
  },
  {
    id: 'bintaro-jaya',
    name: 'Bintaro Jaya (Sektor 7 & 9)',
    subTitle: 'Akses Tercepat Menuju Jakarta Selatan & Stasiun Jurang Mangu',
    medianPriceM2: 'Rp 15.000.000 - Rp 24.000.000',
    capitalGrowthYearly: '+6.4% YoY',
    listingCount: 6,
    highlightClusters: ['Discovery', 'Kebayoran Residences', 'Emerald', 'Puri Bintaro'],
    keyPOIs: [
      { label: 'Pintu Tol Pondok Aren - JORR', time: '4 Menit', iconType: 'tol' },
      { label: 'Stasiun KRL Jurang Mangu (Integrasi Bintaro Xchange)', time: '5 Menit', iconType: 'transit' },
      { label: 'RS Pondok Indah Bintaro', time: '5 Menit', iconType: 'hospital' },
      { label: 'British School Jakarta (BSJ)', time: '6 Menit', iconType: 'school' },
      { label: 'Bintaro Jaya Xchange Mall', time: '5 Menit', iconType: 'mall' }
    ],
    description: 'Township matang yang berbatasan langsung dengan Jakarta Selatan. Sistem transportasi komuter terintegrasi (KRL dan Royaltrans) menjadikannya favorit pekerja kawasan SCBD dan Sudirman.',
    geoKeywords: ['rumah bintaro sektor 9', 'cluster discovery bintaro', 'rumah dekat bintaro xchange', 'agen properti bintaro jaya']
  }
];

interface NeighborhoodExplorerProps {
  onSelectAreaFilter?: (areaName: string) => void;
}

export const NeighborhoodExplorer: React.FC<NeighborhoodExplorerProps> = ({ onSelectAreaFilter }) => {
  const [selectedAreaId, setSelectedAreaId] = useState<string>('bsd-city');

  const activeArea = NEIGHBORHOOD_DATA.find(a => a.id === selectedAreaId) || NEIGHBORHOOD_DATA[0];

  const renderPoiIcon = (type: string) => {
    switch (type) {
      case 'tol': return <Car className="w-3.5 h-3.5 text-amber-400" />;
      case 'transit': return <Train className="w-3.5 h-3.5 text-blue-400" />;
      case 'hospital': return <HeartPulse className="w-3.5 h-3.5 text-rose-400" />;
      case 'school': return <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />;
      case 'mall': return <ShoppingBag className="w-3.5 h-3.5 text-purple-400" />;
      default: return <MapPin className="w-3.5 h-3.5 text-amber-400" />;
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>GEO &amp; Local Knowledge Graph Navigation</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Jelajah Kawasan &amp; Spesialisasi Area Agen
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Data primer geografis mencakup rentang harga tanah riil per meter, klaster hunian unggulan, serta waktu tempuh ke gerbang tol dan stasiun komuter.
          </p>
        </div>

        {/* Action: Open Catalog for Selected Area */}
        {onSelectAreaFilter && (
          <button
            onClick={() => onSelectAreaFilter(activeArea.name.split(' ')[0])}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center space-x-1.5 self-start lg:self-auto cursor-pointer shadow-md shadow-amber-500/20"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Lihat Listing di {activeArea.name.split(' ')[0]} ({activeArea.listingCount})</span>
          </button>
        )}
      </div>

      {/* Area Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {NEIGHBORHOOD_DATA.map((area) => {
          const isSelected = area.id === selectedAreaId;
          return (
            <button
              key={area.id}
              onClick={() => setSelectedAreaId(area.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md font-bold'
                  : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <span className={`text-[10px] uppercase font-mono block ${isSelected ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>
                  Wilayah Spesialis
                </span>
                <span className="text-xs sm:text-sm font-extrabold block mt-0.5 truncate">
                  {area.name.split(' (')[0]}
                </span>
              </div>
              <span className={`text-[11px] mt-2 font-mono ${isSelected ? 'text-slate-950' : 'text-amber-400'}`}>
                {area.listingCount} Listing Tersedia
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Area Detail Panel */}
      <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
              Karakteristik Kawasan
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              {activeArea.name}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">{activeArea.subTitle}</p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono">
            <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 text-[10px] block">Median Harga / m²</span>
              <span className="text-emerald-400 font-bold">{activeArea.medianPriceM2}</span>
            </div>
            <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-500 text-[10px] block">Kenaikan Capital</span>
              <span className="text-amber-400 font-bold">{activeArea.capitalGrowthYearly}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {activeArea.description}
        </p>

        {/* POI & Commute Times (AEO / GEO Entities) */}
        <div>
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold block mb-2.5">
            Aksesibilitas &amp; Waktu Tempuh ke Fasilitas Utama:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {activeArea.keyPOIs.map((poi, idx) => (
              <div 
                key={idx}
                className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div className="flex items-center space-x-2 truncate mr-2">
                  <div className="p-1.5 rounded-lg bg-slate-950 flex-shrink-0">
                    {renderPoiIcon(poi.iconType)}
                  </div>
                  <span className="text-slate-200 text-[11px] truncate">{poi.label}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-950 text-amber-400 font-mono text-[11px] font-bold border border-slate-800 whitespace-nowrap">
                  {poi.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cluster Highlights & AI Search Entities */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 text-[11px] mr-1">Klaster Populer:</span>
            {activeArea.highlightClusters.map(cl => (
              <span key={cl} className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 text-[11px]">
                {cl}
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-1.5 text-[10px] text-slate-500 font-mono">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>GEO Entities: {activeArea.geoKeywords.slice(0, 2).join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
