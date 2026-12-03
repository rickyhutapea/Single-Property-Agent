import React, { useState } from 'react';
import { 
  MapPin, 
  Copy, 
  Check, 
  Eye, 
  Layers, 
  Sliders, 
  Code2, 
  Sparkles, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

interface DistrictLocation {
  id: string;
  name: string;
  address: string;
  queryParam: string;
  latitude: number;
  longitude: number;
  description: string;
}

const LOCATIONS: DistrictLocation[] = [
  {
    id: 'gop9-bsd',
    name: 'Kantor Pemasaran GOP 9 Green Office Park (HQ)',
    address: 'GOP 9 Wing A, Ground Floor, Jl. BSD Grand Boulevard, Tangerang Selatan 15345',
    queryParam: 'BSD+Green+Office+Park+9',
    latitude: -6.3015,
    longitude: 106.6534,
    description: 'Titik pusat operasional agen, konsultasi legalitas sertifikat BPN, dan pertemuan tatap muka klien.'
  },
  {
    id: 'bsd-west-tol',
    name: 'BSD Barat / Gerbang Tol Serbaraja 1B Hub',
    address: 'Kawasan Vanya Park & The Mozia, Boulevard BSD Barat, Tangerang 15345',
    queryParam: 'Tol+Serpong+Balaraja+Seksi+1B',
    latitude: -6.3120,
    longitude: 106.6340,
    description: 'Pusat survei perumahan klaster baru dan akses konektivitas bebas hambatan Jakarta-Balaraja.'
  },
  {
    id: 'gading-serpong-center',
    name: 'Gading Serpong Commercial & Residential Center',
    address: 'Jl. Boulevard Gading Serpong, Kelapa Dua, Tangerang 15810',
    queryParam: 'Summarecon+Mall+Serpong',
    latitude: -6.2410,
    longitude: 106.6280,
    description: 'Pusat kawasan komersial ruko bisnis dan klaster modern Symphonia & Scientia Garden.'
  },
  {
    id: 'alam-sutera-downtown',
    name: 'Alam Sutera Downtown & Residential Hub',
    address: 'Jl. Jalur Sutera Barat, Panunggangan Timur, Pinang, Tangerang 15143',
    queryParam: 'Mall+Alam+Sutera',
    latitude: -6.2230,
    longitude: 106.6610,
    description: 'Kawasan hunian asri premium dekat akses Tol Jakarta-Merak dan Tol Kunciran-Bandara.'
  },
  {
    id: 'bintaro-sektor-9',
    name: 'Bintaro Jaya Sektor 7 & 9 Hub',
    address: 'Jl. Boulevard Bintaro Jaya, Pondok Aren, Tangerang Selatan 15224',
    queryParam: 'Bintaro+Jaya+Xchange+Mall',
    latitude: -6.2840,
    longitude: 106.7210,
    description: 'Akses township matang perbatasan Jakarta Selatan dan simpul transportasi Stasiun Jurang Mangu.'
  }
];

export const LocalMapsEmbedComponent: React.FC = () => {
  const [selectedLocationId, setSelectedLocationId] = useState<string>('gop9-bsd');
  const [zoomLevel, setZoomLevel] = useState<number>(15);
  const [enableDarkFilter, setEnableDarkFilter] = useState<boolean>(true);
  const [invertPercent, setInvertPercent] = useState<number>(90);
  const [hueRotateDeg, setHueRotateDeg] = useState<number>(180);
  const [contrastPercent, setContrastPercent] = useState<number>(115);
  const [mapHeightPx, setMapHeightPx] = useState<number>(380);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedLoc = LOCATIONS.find(l => l.id === selectedLocationId) || LOCATIONS[0];

  // Dynamic Google Maps Embed URL
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(selectedLoc.queryParam)}&t=&z=${zoomLevel}&ie=UTF8&iwloc=&output=embed`;

  // Dynamic CSS filter string
  const cssFilterStyle = enableDarkFilter 
    ? `invert(${invertPercent}%) hue-rotate(${hueRotateDeg}deg) contrast(${contrastPercent}%) grayscale(15%)` 
    : 'none';

  // Generated Raw Iframe HTML
  const generatedIframeHtml = `<!-- GOOGLE MAPS LOCAL SEO EMBED WITH CUSTOM BRANDING FILTER -->
<div class="custom-local-map-wrapper">
  <iframe 
    src="${embedUrl}" 
    width="100%" 
    height="${mapHeightPx}" 
    style="border:0; border-radius: 16px; ${enableDarkFilter ? `filter: ${cssFilterStyle};` : ''}" 
    allowfullscreen="" 
    loading="lazy" 
    referrerpolicy="no-referrer-when-downgrade"
    title="Peta Lokasi Kantor Pemasaran & Spesialis Area ${selectedLoc.name}">
  </iframe>
</div>`;

  // Custom CSS for Elementor
  const elementorCustomCss = `/* Paste into Elementor > Advanced > Custom CSS */
selector .custom-local-map-wrapper iframe {
  filter: ${cssFilterStyle};
  border-radius: 16px;
  border: 1px solid rgba(51, 65, 85, 0.6);
  transition: filter 0.3s ease;
}

/* Hover state: slight brightness boost on user interaction */
selector .custom-local-map-wrapper iframe:hover {
  filter: invert(85%) hue-rotate(180deg) contrast(120%) brightness(1.05);
}`;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span>Local Maps Embed Generator &amp; Dark Theme Filter</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Local 3-Pack SEO
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Buat kode semat Google Maps interaktif yang disesuaikan dengan palet warna website, meningkatkan relevansi sinyal lokal di Google Business Profile.
            </p>
          </div>
        </div>

        <span className="text-[11px] font-mono text-emerald-400 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto flex items-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>No API Key Required</span>
        </span>
      </div>

      {/* Control Configuration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Settings */}
        <div className="lg:col-span-5 space-y-4">
          {/* Location Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">
              Pilih Titik Lokasi / Distrik Layanan
            </label>
            <select
              value={selectedLocationId}
              onChange={(e) => setSelectedLocationId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400 transition"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
              {selectedLoc.description}
            </p>
          </div>

          {/* Zoom Level & Map Height */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span>Zoom Level</span>
                <span className="text-amber-400 font-mono">{zoomLevel}x</span>
              </div>
              <input
                type="range"
                min="12"
                max="18"
                step="1"
                value={zoomLevel}
                onChange={(e) => setZoomLevel(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span>Tinggi Map</span>
                <span className="text-amber-400 font-mono">{mapHeightPx}px</span>
              </div>
              <input
                type="range"
                min="250"
                max="550"
                step="10"
                value={mapHeightPx}
                onChange={(e) => setMapHeightPx(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Dark Filter Toggle & Custom CSS Controls */}
          <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                <Sliders className="w-3.5 h-3.5 text-amber-400" />
                <span>Custom Dark Theme CSS Filter</span>
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableDarkFilter}
                  onChange={(e) => setEnableDarkFilter(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
              </label>
            </div>

            {enableDarkFilter && (
              <div className="space-y-2.5 pt-2 border-t border-slate-800 text-[11px]">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Invert Filter: {invertPercent}%</span>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={invertPercent}
                    onChange={(e) => setInvertPercent(Number(e.target.value))}
                    className="w-24 accent-amber-500"
                  />
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Hue Rotate: {hueRotateDeg}deg</span>
                  <input
                    type="range"
                    min="140"
                    max="220"
                    value={hueRotateDeg}
                    onChange={(e) => setHueRotateDeg(Number(e.target.value))}
                    className="w-24 accent-amber-500"
                  />
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Contrast: {contrastPercent}%</span>
                  <input
                    type="range"
                    min="90"
                    max="140"
                    value={contrastPercent}
                    onChange={(e) => setContrastPercent(Number(e.target.value))}
                    className="w-24 accent-amber-500"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-400 space-y-1">
            <span className="font-semibold text-white block">Koordinat GPS Terverifikasi:</span>
            <code className="text-slate-300 font-mono bg-slate-900 px-2 py-1 rounded block text-[10px]">
              {selectedLoc.latitude}, {selectedLoc.longitude} ({selectedLoc.address})
            </code>
          </div>
        </div>

        {/* Right Column: Live Filtered Preview */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center space-x-1.5">
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span>Live Visual Preview (dengan CSS filter aktif)</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              Responsive Container
            </span>
          </div>

          <div 
            className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 relative shadow-inner"
            style={{ height: `${mapHeightPx}px` }}
          >
            <iframe 
              src={embedUrl} 
              width="100%" 
              height="100%" 
              style={{ 
                border: 0, 
                filter: cssFilterStyle,
                transition: 'filter 0.3s ease'
              }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title={selectedLoc.name}
            />
          </div>
        </div>
      </div>

      {/* Code Export Section */}
      <div className="border-t border-slate-800 pt-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-amber-400" />
              <span>Kode Siap Pakai untuk WordPress / Elementor</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Salin kode iframe HTML berikut dan paste ke widget <strong>HTML</strong> di Elementor.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => copyToClipboard(generatedIframeHtml, 'iframe')}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              {copiedKey === 'iframe' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'iframe' ? 'Tersalin!' : 'Salin Iframe HTML'}</span>
            </button>

            <button
              onClick={() => copyToClipboard(elementorCustomCss, 'css')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer"
            >
              {copiedKey === 'css' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'css' ? 'Tersalin!' : 'Salin Custom CSS'}</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-48 whitespace-pre-wrap">
            {generatedIframeHtml}
          </pre>
        </div>
      </div>
    </div>
  );
};
