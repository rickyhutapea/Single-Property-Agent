import React, { useState } from 'react';
import { 
  Palette, 
  Smartphone, 
  Tablet, 
  Monitor, 
  Copy, 
  Check, 
  Bed, 
  Bath, 
  Maximize, 
  MapPin, 
  ShieldCheck, 
  MessageCircle, 
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';

export const Pillar4Styling: React.FC = () => {
  const [deviceView, setDeviceView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [codeMode, setCodeMode] = useState<'tailwind' | 'custom-css'>('tailwind');
  const [isCopied, setIsCopied] = useState(false);

  // Sample listing data for interactive card preview
  const [listing, setListing] = useState({
    title: 'Rumah Modern Minimalis 2 Lantai BSD City',
    location: 'Cluster Greenwich Park, BSD City, Tangerang Selatan',
    price: 'Rp 2,85 Miliar',
    priceNote: 'Nego Langsung Pemilik',
    landArea: 120,
    buildingArea: 150,
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    certificate: 'SHM',
    status: 'Tersedia',
    isExclusive: true,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  });

  const tailwindSnippet = `<!-- Elementor Custom HTML or Tailwind Component for Property Card -->
<article class="group relative flex flex-col overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10">
  <!-- Media Container with Image Zoom -->
  <div class="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
    <img 
      src="{{ post.thumbnail_url }}" 
      alt="{{ post.title }}"
      loading="lazy"
      class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
    <!-- Badges Overlay -->
    <div class="absolute inset-x-3 top-3 flex items-center justify-between pointer-events-none">
      <span class="inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold tracking-wide text-amber-400 backdrop-blur-md border border-amber-500/30">
        <svg class="w-3 h-3 text-amber-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        Eksklusif Agen
      </span>
      <span class="rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-sm">
        SHM On-Hand
      </span>
    </div>
    <!-- Subtle Bottom Gradient -->
    <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
  </div>

  <!-- Card Body -->
  <div class="flex flex-1 flex-col p-5">
    <!-- Location Line -->
    <div class="flex items-center gap-1.5 text-xs text-slate-400">
      <svg class="w-3.5 h-3.5 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
      <span class="truncate">{{ post.custom_field.lokasi }}</span>
    </div>

    <!-- Title -->
    <h3 class="mt-2 text-base font-bold text-white transition-colors group-hover:text-amber-400 line-clamp-2 leading-snug">
      <a href="{{ post.url }}">{{ post.title }}</a>
    </h3>

    <!-- Price Section -->
    <div class="mt-3 flex items-baseline justify-between border-b border-slate-800 pb-3">
      <div>
        <span class="text-xs text-slate-400">Harga Penawaran</span>
        <div class="text-xl font-extrabold tracking-tight text-amber-400">
          {{ post.custom_field.property_price_display }}
        </div>
      </div>
      <span class="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
        Siap KPR
      </span>
    </div>

    <!-- Specifications Bar -->
    <div class="mt-3.5 grid grid-cols-4 gap-2 text-center text-xs text-slate-300">
      <div class="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
        <span class="text-[10px] text-slate-500 uppercase">LT</span>
        <span class="font-bold text-white">{{ post.custom_field.land_area }}m²</span>
      </div>
      <div class="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
        <span class="text-[10px] text-slate-500 uppercase">LB</span>
        <span class="font-bold text-white">{{ post.custom_field.building_area }}m²</span>
      </div>
      <div class="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
        <span class="text-[10px] text-slate-500 uppercase">KT</span>
        <span class="font-bold text-white">{{ post.custom_field.bedrooms }}</span>
      </div>
      <div class="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
        <span class="text-[10px] text-slate-500 uppercase">KM</span>
        <span class="font-bold text-white">{{ post.custom_field.bathrooms }}</span>
      </div>
    </div>

    <!-- Action CTAs: Dual WhatsApp & Detail -->
    <div class="mt-4 flex items-center gap-2 pt-1">
      <a 
        href="https://wa.me/6281234567890?text={{ whatsapp_encoded_url }}"
        target="_blank"
        rel="noopener noreferrer"
        class="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-500 active:scale-95 shadow-lg shadow-emerald-900/20"
      >
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771z"/></svg>
        <span>Tanya Agen</span>
      </a>
      <a 
        href="{{ post.url }}"
        class="inline-flex items-center justify-center rounded-xl bg-slate-800 p-2.5 text-xs font-semibold text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white transition-all"
        title="Lihat Detail Properti"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      </a>
    </div>
  </div>
</article>`;

  const customCssSnippet = `/**
 * Pure Scoped CSS for Elementor Custom CSS Box or Child Theme style.css
 * Mobile-First Breakpoints Architecture
 */

/* 1. Base Mobile (< 640px) */
.property-listing-card {
  display: flex;
  flex-direction: column;
  background-color: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  width: 100%;
}

.property-listing-card:hover {
  transform: translateY(-6px);
  border-color: rgba(245, 158, 11, 0.5);
  box-shadow: 0 20px 25px -5px rgba(245, 158, 11, 0.08), 0 8px 10px -6px rgba(245, 158, 11, 0.05);
}

.card-media-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: #020617;
}

.card-media-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.property-listing-card:hover .card-media-wrapper img {
  transform: scale(1.06);
}

.card-badge-container {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}

.card-badge-exclusive {
  background: rgba(2, 6, 23, 0.85);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.3);
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  backdrop-filter: blur(8px);
}

.card-price-value {
  font-size: 1.25rem;
  font-weight: 800;
  color: #fbbf24;
  letter-spacing: -0.02em;
}

.card-specs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 14px;
}

.spec-item {
  background: rgba(2, 6, 23, 0.6);
  border: 1px solid rgba(30, 41, 59, 0.8);
  border-radius: 8px;
  padding: 6px;
  text-align: center;
}

/* 2. Tablet Breakpoint (640px - 1023px) */
@media (min-width: 640px) {
  .loop-grid-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

/* 3. Desktop Breakpoint (1024px+) */
@media (min-width: 1024px) {
  .loop-grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  .card-price-value {
    font-size: 1.35rem;
  }
}
`;

  const handleCopyCode = () => {
    const textToCopy = codeMode === 'tailwind' ? tailwindSnippet : customCssSnippet;
    navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <Palette className="w-3.5 h-3.5" />
            <span>Pillar 04 · Custom CSS &amp; Tailwind Integration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            High-Performance Property Listing Card Sandbox
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Komponen kartu listing properti responsif dengan visual mewah, efek hover zoom gambar halus, tipografi harga berkontras tinggi, strip spesifikasi m², dan Call-to-Action ganda ke WhatsApp.
          </p>
        </div>
      </div>

      {/* Breakpoint Simulator Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-medium">Viewport Simulation:</span>
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setDeviceView('desktop')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                deviceView === 'desktop'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop (1200px)</span>
            </button>
            <button
              onClick={() => setDeviceView('tablet')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                deviceView === 'tablet'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Tablet (768px)</span>
            </button>
            <button
              onClick={() => setDeviceView('mobile')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                deviceView === 'mobile'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile (375px)</span>
            </button>
          </div>
        </div>

        {/* Code Mode Switcher */}
        <div className="flex items-center space-x-2">
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setCodeMode('tailwind')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                codeMode === 'tailwind'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Tailwind Utility Classes
            </button>
            <button
              onClick={() => setCodeMode('custom-css')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                codeMode === 'custom-css'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Elementor Custom CSS (Pure)
            </button>
          </div>

          <button
            onClick={handleCopyCode}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer font-bold shadow-md shadow-amber-500/20"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Kode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Card Sandbox & Live Simulation Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Live Interactive Card Canvas */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-950/90 border border-slate-800 rounded-2xl relative">
          <div className="w-full flex items-center justify-between mb-4 text-xs text-slate-500">
            <span>Simulasi Tampilan Interaktif (Arahkan Kursor):</span>
            <span className="font-mono text-amber-400 uppercase">{deviceView} Viewport</span>
          </div>

          <div
            style={{
              width: deviceView === 'mobile' ? '320px' : deviceView === 'tablet' ? '360px' : '380px',
              transition: 'all 0.3s ease'
            }}
          >
            {/* The Actual Rendered Card */}
            <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10">
              {/* Media Container with Image Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <img 
                  src={listing.imageUrl} 
                  alt={listing.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Badges Overlay */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between pointer-events-none">
                  {listing.isExclusive && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/85 px-2.5 py-1 text-[11px] font-bold tracking-wide text-amber-400 backdrop-blur-md border border-amber-500/30 shadow-md">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      Eksklusif Agen
                    </span>
                  )}
                  <span className="rounded-full bg-emerald-600/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-sm">
                    {listing.certificate} On-Hand
                  </span>
                </div>

                {/* Gradient bottom overlay */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                {/* Location Line */}
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span className="truncate">{listing.location}</span>
                </div>

                {/* Title */}
                <h3 className="mt-2 text-base font-bold text-white transition-colors group-hover:text-amber-400 line-clamp-2 leading-snug">
                  {listing.title}
                </h3>

                {/* Price Section */}
                <div className="mt-3 flex items-baseline justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[11px] text-slate-400 block">Harga Penawaran</span>
                    <div className="text-xl font-extrabold tracking-tight text-amber-400">
                      {listing.price}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {listing.priceNote}
                  </span>
                </div>

                {/* Specifications Bar */}
                <div className="mt-3.5 grid grid-cols-4 gap-2 text-center text-xs text-slate-300">
                  <div className="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 uppercase">LT</span>
                    <span className="font-bold text-white">{listing.landArea}m²</span>
                  </div>
                  <div className="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 uppercase">LB</span>
                    <span className="font-bold text-white">{listing.buildingArea}m²</span>
                  </div>
                  <div className="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 uppercase">KT</span>
                    <span className="font-bold text-white">{listing.bedrooms}</span>
                  </div>
                  <div className="flex flex-col items-center rounded-lg bg-slate-950/60 p-2 border border-slate-800/80">
                    <span className="text-[10px] text-slate-500 uppercase">KM</span>
                    <span className="font-bold text-white">{listing.bathrooms}</span>
                  </div>
                </div>

                {/* Action CTAs: Dual WhatsApp & Detail */}
                <div className="mt-4 flex items-center gap-2 pt-1">
                  <a 
                    href={`https://wa.me/6281234567890?text=Halo%20Budi,%20saya%20tertarik%20dengan%20properti%20${encodeURIComponent(listing.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-500 active:scale-95 shadow-lg shadow-emerald-950/40"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Tanya Agen</span>
                  </a>
                  <button 
                    className="inline-flex items-center justify-center rounded-xl bg-slate-800 p-2.5 text-xs font-semibold text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white transition-all cursor-pointer"
                    title="Buka Halaman Detail"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Right Col: Code Snippet Viewer & CSS Architecture Rules */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400">
              {codeMode === 'tailwind' ? 'Tailwind HTML Loop Item Template' : 'Elementor Custom CSS Rules (Scoped)'}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              Breakpoint: Mobile &lt;640px · Tablet 640px-1023px · Desktop &ge;1024px
            </span>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto max-h-[500px]">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed">
              <code>{codeMode === 'tailwind' ? tailwindSnippet : customCssSnippet}</code>
            </pre>
          </div>

          {/* Breakpoint Hierarchy Checklist */}
          <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-xs space-y-2">
            <h4 className="font-bold text-white flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Prinsip CSS Mobile-First untuk Situs Properti Agen</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-slate-400 text-[11px]">
              <div>
                <strong className="text-slate-200 block mb-0.5">Mobile (&lt; 640px):</strong>
                1 kolom penuh (100% width), tinggi tombol CTA minimal 44px (touch target standar Google), spesifikasi berjejer horizontal 4 kolom proporsional.
              </div>
              <div>
                <strong className="text-slate-200 block mb-0.5">Tablet (640px - 1023px):</strong>
                2 kolom CSS Grid (gap 20px), gambar mempertahankan rasio 4:3 untuk konsistensi visual di perangkat iPad/Android tablet.
              </div>
              <div>
                <strong className="text-slate-200 block mb-0.5">Desktop (&ge; 1024px):</strong>
                3 kolom CSS Grid (gap 28px), efek hover transform -translate-y-1.5 dan zoom gambar scale-105 dengan hardware acceleration.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
