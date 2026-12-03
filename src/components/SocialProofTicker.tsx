import React, { useState, useEffect, useRef } from 'react';
import { PROTOTYPE_TESTIMONIALS } from '../data/testimonialsData';
import { PROTOTYPE_RECENT_SALES } from '../data/articlesData';
import { 
  CheckCircle2, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  Pause, 
  Play,
  Building,
  UserCheck
} from 'lucide-react';

interface CombinedProofItem {
  id: string;
  type: 'review' | 'sale';
  badge: string;
  headline: string;
  subtext: string;
  meta: string;
  amountOrRating: string;
  avatarUrl?: string;
}

export const SocialProofTicker: React.FC = () => {
  // Synthesize proof items from reviews & recent sales
  const items: CombinedProofItem[] = [
    {
      id: 'sale-1',
      type: 'sale',
      badge: 'TERJUAL (AJB Notaris)',
      headline: 'Rumah Modern Minimalis 2 Lantai Greenwich BSD',
      subtext: 'Terjual dalam 24 hari setelah uji tuntas sertifikat SHM',
      meta: 'BSD City, Tangerang Selatan • 3 hari lalu',
      amountOrRating: 'Rp 3,25 Miliar'
    },
    {
      id: 'review-1',
      type: 'review',
      badge: 'REVIEW PEMBELI TERVERIFIKASI',
      headline: 'Dr. Hendra Gunawan & drg. Anita',
      subtext: '"KPR Approved 10 hari kerja & fisik sertifikat SHM 100% bersih tanpa mark-up"',
      meta: 'Pembeli Unit PRP-0102 BSD City',
      amountOrRating: '5.0 / 5.0 Bintang',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
    },
    {
      id: 'sale-2',
      type: 'sale',
      badge: 'EXCLUSIVE LISTING CLOSED',
      headline: 'Ruko Komersial 3 Lantai Gading Serpong Boulevard',
      subtext: 'Terjual di harga target via strategi pemasaran digital tertarget',
      meta: 'Gading Serpong, Tangerang • 1 minggu lalu',
      amountOrRating: 'Rp 4,45 Miliar'
    },
    {
      id: 'review-2',
      type: 'review',
      badge: 'REVIEW PEMILIK (OWNER)',
      headline: 'Ir. Susanto Wijaya (PT Tridaya Mandiri)',
      subtext: '"Sebelumnya 8 bulan macet di agen umum. Lewat Pak Budi, ruko deal dalam 42 hari"',
      meta: 'Owner Unit Komersial PRP-0089',
      amountOrRating: '5.0 / 5.0 Bintang',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'
    },
    {
      id: 'sale-3',
      type: 'sale',
      badge: 'KPR APPROVED & CLOSED',
      headline: 'Villa Tropis Modern Inner Courtyard Bintaro Sektor 9',
      subtext: 'Persetujuan kredit KPR Bank Mandiri mitra rekanan selesai tepat waktu',
      meta: 'Bintaro Sektor 9 • 2 minggu lalu',
      amountOrRating: 'Rp 2,89 Miliar'
    },
    {
      id: 'review-3',
      type: 'review',
      badge: 'REVIEW PEMBELI TERVERIFIKASI',
      headline: 'Maya Kusuma, S.E., M.B.A.',
      subtext: '"Pendampingan dari cek warkah di BPN Tangsel hingga serah terima kunci sangat transparan"',
      meta: 'Pembeli Unit Bintaro Jaya PRP-0115',
      amountOrRating: '5.0 / 5.0 Bintang',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, items.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const activeItem = items[currentIndex];

  return (
    <div 
      id="social-proof-ticker"
      className="w-full bg-slate-900/90 border-y border-amber-500/20 backdrop-blur-md transition-all py-3 px-4 sm:px-6"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* Left Live Indicator */}
        <div className="flex items-center space-x-2.5 flex-shrink-0">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[11px] font-bold text-amber-400 tracking-wider uppercase flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Aktivitas Transaksi Riil:</span>
          </span>
        </div>

        {/* Center Rotating Content */}
        <div className="flex-1 min-w-0 flex items-center justify-center sm:justify-start space-x-3 overflow-hidden text-center sm:text-left animate-fadeIn key={activeItem.id}">
          {/* Badge */}
          <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide flex-shrink-0 ${
            activeItem.type === 'sale'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
            {activeItem.type === 'sale' ? (
              <TrendingUp className="w-3 h-3 text-emerald-400" />
            ) : (
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            )}
            <span>{activeItem.badge}</span>
          </span>

          {/* Avatar (if review) */}
          {activeItem.avatarUrl && (
            <img
              src={activeItem.avatarUrl}
              alt={activeItem.headline}
              className="w-6 h-6 rounded-full object-cover border border-amber-400/40 hidden md:inline-block flex-shrink-0"
            />
          )}

          {/* Text summary */}
          <div className="truncate flex items-center space-x-2 text-slate-300">
            <strong className="text-white font-semibold truncate">
              {activeItem.headline}
            </strong>
            <span className="hidden lg:inline text-slate-400">•</span>
            <span className="hidden lg:inline text-slate-300 truncate">
              {activeItem.subtext}
            </span>
          </div>

          {/* Amount or Rating Tag */}
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-950 text-amber-400 font-mono font-bold text-[11px] border border-slate-800 flex-shrink-0">
            {activeItem.amountOrRating}
          </span>
        </div>

        {/* Right Controls & Indicators */}
        <div className="flex items-center space-x-2 flex-shrink-0">
          <div className="hidden md:flex space-x-1">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-5 bg-amber-400' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center space-x-1 text-slate-400">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              title={isPlaying ? 'Jeda Rotasi' : 'Putar Rotasi'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handlePrev}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              title="Sebelumnya"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              title="Berikutnya"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
