import React, { useState } from 'react';
import { PropertyItem } from '../types';
import { 
  MapPin, 
  Bed, 
  Bath, 
  ShieldCheck, 
  ChevronRight, 
  MessageCircle, 
  Code2, 
  Sparkles, 
  Car, 
  Compass, 
  Zap, 
  ExternalLink,
  Eye
} from 'lucide-react';

interface PropertyCardPreviewProps {
  property: PropertyItem;
  onOpen?: (property: PropertyItem) => void;
  variant?: 'standard' | 'featured' | 'compact';
  showElementorInspectToggle?: boolean;
  className?: string;
}

export const PropertyCardPreview: React.FC<PropertyCardPreviewProps> = ({
  property,
  onOpen,
  variant = 'standard',
  showElementorInspectToggle = true,
  className = ''
}) => {
  const [isElementorInspectOpen, setIsElementorInspectOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const directWhatsAppLink = `https://wa.me/6281234567890?text=${encodeURIComponent(
    `Halo Budi Hartono, saya berminat dengan unit "${property.title}" (Kode: ${property.code}) seharga ${property.priceDisplay}. Bisakah jadwalkan survey lokasi?`
  )}`;

  // ================= VARIANT 1: FEATURED (WIDE HORIZONTAL CARD) =================
  if (variant === 'featured') {
    return (
      <div className={`relative group bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 ${className}`}>
        {/* Elementor Inspect Pill Overlay */}
        {showElementorInspectToggle && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsElementorInspectOpen(!isElementorInspectOpen);
            }}
            className="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center space-x-1.5 transition-all cursor-pointer backdrop-blur-md bg-slate-950/80 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-slate-950"
            title="Inspect Elementor Flexbox & ACF Tags"
          >
            <Code2 className="w-3 h-3" />
            <span>{isElementorInspectOpen ? 'Tutup Tag Elementor' : 'Inspect Card Elementor'}</span>
          </button>
        )}

        {/* Elementor Dynamic Tags Inspector Modal / Drawer */}
        {isElementorInspectOpen && (
          <div className="absolute inset-0 z-20 bg-slate-950/95 backdrop-blur-md p-6 overflow-y-auto text-xs space-y-3 font-mono animate-fadeIn border border-amber-500/40">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-amber-400 font-bold">
              <span className="flex items-center gap-1.5 text-sm">
                <Sparkles className="w-4 h-4" />
                Elementor Loop Item Template Binding
              </span>
              <button 
                onClick={() => setIsElementorInspectOpen(false)}
                className="text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-900 border border-slate-800 cursor-pointer"
              >
                ✕ Tutup
              </button>
            </div>
            <div className="space-y-1.5 text-slate-300">
              <p><strong className="text-amber-300">Container Type:</strong> Flexbox Row (Desktop) / Col (Mobile) · <code>e-con e-con--loop-item</code></p>
              <p><strong className="text-amber-300">Featured Media:</strong> <code>{'{post:featured_image}'}</code> (Aspect 16:9, WebP auto-compressed)</p>
              <p><strong className="text-amber-300">Title Widget:</strong> <code>{'{post:post_title}'}</code> (HTML Tag: <code>&lt;h3&gt;</code>)</p>
              <p><strong className="text-amber-300">ACF Custom Fields:</strong></p>
              <ul className="list-disc pl-5 space-y-1 text-slate-400">
                <li>Harga: <code>ACF: {'{field:harga_properti}'}</code> &rarr; {property.priceDisplay}</li>
                <li>Sertifikat: <code>ACF: {'{field:jenis_sertifikat}'}</code> &rarr; {property.certificate}</li>
                <li>Luas Tanah: <code>ACF: {'{field:luas_tanah}'}</code> &rarr; {property.landArea} m²</li>
                <li>Luas Bangunan: <code>ACF: {'{field:luas_bangunan}'}</code> &rarr; {property.buildingArea} m²</li>
                <li>Kamar: <code>ACF: {'{field:kamar_tidur}'}</code> KT / <code>ACF: {'{field:kamar_mandi}'}</code> KM</li>
              </ul>
              <p><strong className="text-emerald-400">Schema.org:</strong> Injected as <code>SingleFamilyResidence</code> with Google SERP rich snippet.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Media Column (5/12) */}
          <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-slate-950">
            <img
              src={property.images[activeImageIndex] || property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Badges Overlay */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between pointer-events-none">
              <span className="rounded-full bg-slate-950/85 px-3 py-1 text-xs font-bold text-amber-400 backdrop-blur-md border border-amber-500/30">
                ⭐ Listing Unggulan Eksklusif
              </span>
              <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-sm flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{property.certificate} On-Hand</span>
              </span>
            </div>

            {/* Thumbnail switcher if multiple images */}
            {property.images.length > 1 && (
              <div className="absolute bottom-3 inset-x-3 flex space-x-1.5 z-10">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex(idx);
                    }}
                    className={`h-9 w-12 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      activeImageIndex === idx ? 'border-amber-400 scale-105 shadow' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column (7/12) */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>{property.location}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  ID: {property.code}
                </span>
              </div>

              <h3 
                onClick={() => onOpen && onOpen(property)}
                className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors cursor-pointer leading-tight"
              >
                {property.title}
              </h3>

              <div className="flex items-baseline space-x-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                  {property.priceDisplay}
                </span>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
                  {property.priceNote || 'Siap Huni'}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Comprehensive Specs Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Luas Tanah</span>
                <span className="font-bold text-white font-mono">{property.landArea} m²</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Luas Bangunan</span>
                <span className="font-bold text-white font-mono">{property.buildingArea} m²</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Kamar Tidur</span>
                <span className="font-bold text-white font-mono">{property.bedrooms} KT</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Kamar Mandi</span>
                <span className="font-bold text-white font-mono">{property.bathrooms} KM</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Carport</span>
                <span className="font-bold text-white font-mono">{property.carport} Mobil</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Listrik</span>
                <span className="font-bold text-white font-mono">{property.electricity}</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80">
              <div className="flex items-center space-x-2 text-xs text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Bebas Sengketa &amp; Bebas Banjir</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <a
                  href={directWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center space-x-1.5 shadow"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => onOpen && onOpen(property)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center space-x-1.5 shadow cursor-pointer"
                >
                  <span>Detail &amp; Simulasi KPR</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= VARIANT 2 & DEFAULT: STANDARD 3-COL GRID CARD =================
  return (
    <article
      onClick={() => onOpen && onOpen(property)}
      className={`relative group flex flex-col overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10 cursor-pointer ${className}`}
    >
      {/* Elementor Inspect Pill Overlay */}
      {showElementorInspectToggle && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsElementorInspectOpen(!isElementorInspectOpen);
          }}
          className="absolute top-3 right-3 z-30 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold flex items-center space-x-1 transition-all cursor-pointer backdrop-blur-md bg-slate-950/80 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-slate-950"
          title="Inspect Elementor Flexbox & ACF Tags"
        >
          <Code2 className="w-2.5 h-2.5" />
          <span>{isElementorInspectOpen ? 'Tutup Tag' : 'Tag Elementor'}</span>
        </button>
      )}

      {/* Elementor Dynamic Tags Inspector Modal / Drawer */}
      {isElementorInspectOpen && (
        <div 
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-0 z-20 bg-slate-950/95 backdrop-blur-md p-4 overflow-y-auto text-[11px] space-y-2 font-mono animate-fadeIn border border-amber-500/40"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 text-amber-400 font-bold">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Elementor Loop Item
            </span>
            <button 
              onClick={() => setIsElementorInspectOpen(false)}
              className="text-slate-400 hover:text-white px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] cursor-pointer"
            >
              ✕
            </button>
          </div>
          <div className="space-y-1 text-slate-300">
            <p><span className="text-amber-400">Class:</span> <code>e-con e-con--boxed</code></p>
            <p><span className="text-amber-400">Gambar:</span> <code>{'{post:featured_image}'}</code></p>
            <p><span className="text-amber-400">Judul:</span> <code>{'{post:post_title}'} (H3)</code></p>
            <p><span className="text-amber-400">Harga:</span> <code>ACF: {'{field:harga_properti}'}</code></p>
            <p><span className="text-amber-400">Sertifikat:</span> <code>ACF: {'{field:sertifikat}'}</code></p>
            <p><span className="text-amber-400">Luas:</span> <code>{property.landArea}m² / {property.buildingArea}m²</code></p>
            <p><span className="text-emerald-400">AEO/GEO:</span> Schema <code>SingleFamilyResidence</code></p>
          </div>
        </div>
      )}

      {/* Image Container with 4:3 Aspect Ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Floating Badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between pointer-events-none">
          <span className="rounded-full bg-slate-950/85 px-2.5 py-1 text-[11px] font-bold text-amber-400 backdrop-blur-md border border-amber-500/30 shadow">
            Eksklusif Agen
          </span>
          <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm flex items-center space-x-1">
            <ShieldCheck className="w-3 h-3" />
            <span>{property.certificate} On-Hand</span>
          </span>
        </div>

        {/* Status / Area Badge at bottom left of image */}
        <div className="absolute bottom-2.5 left-2.5 pointer-events-none">
          <span className="rounded-lg bg-slate-950/90 px-2 py-0.5 text-[10px] font-mono text-slate-300 backdrop-blur-sm border border-slate-800">
            {property.area} · {property.code}
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center space-x-1.5 text-xs text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>

        <h3 className="mt-2 text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
          {property.title}
        </h3>

        <div className="mt-3 flex items-baseline justify-between border-b border-slate-800 pb-3">
          <div className="text-xl font-extrabold text-amber-400 font-mono">
            {property.priceDisplay}
          </div>
          <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-medium">
            {property.priceNote || 'Siap Huni'}
          </span>
        </div>

        {/* Specs Grid (LT, LB, KT, KM) */}
        <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs text-slate-300">
          <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block">LT</span>
            <span className="font-bold text-white font-mono">{property.landArea}m²</span>
          </div>
          <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block">LB</span>
            <span className="font-bold text-white font-mono">{property.buildingArea}m²</span>
          </div>
          <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block">KT</span>
            <span className="font-bold text-white font-mono">{property.bedrooms}</span>
          </div>
          <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block">KM</span>
            <span className="font-bold text-white font-mono">{property.bathrooms}</span>
          </div>
        </div>

        {/* Secondary Specs: Carport & Facing */}
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
          <span className="flex items-center space-x-1">
            <Car className="w-3 h-3 text-slate-500" />
            <span>{property.carport} Carport</span>
          </span>
          <span className="flex items-center space-x-1">
            <Compass className="w-3 h-3 text-slate-500" />
            <span>Hadap {property.facing}</span>
          </span>
        </div>

        {/* Action Link Row */}
        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
          <a
            href={directWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center space-x-1 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat WA</span>
          </a>

          <div className="flex items-center space-x-1 text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
            <span>Buka Detail &amp; KPR</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </article>
  );
};
