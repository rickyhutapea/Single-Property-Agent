import React, { useState, useEffect } from 'react';
import { TestimonialItem } from '../types';
import { PROTOTYPE_TESTIMONIALS } from '../data/testimonialsData';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Quote, 
  CheckCircle2, 
  Code2, 
  Copy, 
  Check, 
  Sparkles, 
  Award,
  Play,
  Pause,
  Building,
  UserCheck
} from 'lucide-react';

interface TestimonialSliderProps {
  testimonials?: TestimonialItem[];
  className?: string;
}

export const TestimonialSlider: React.FC<TestimonialSliderProps> = ({
  testimonials = PROTOTYPE_TESTIMONIALS,
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState<'carousel' | 'schema' | 'elementor'>('carousel');
  const [copiedSchema, setCopiedSchema] = useState(false);

  // Auto-play effect
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Google-compliant LocalBusiness / RealEstateAgent Review Schema.org JSON-LD
  const localSeoReviewSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": "https://budihartonoproperti.com/#agent",
    "name": "Budi Hartono - Sole Property Agent Spesialis Tangerang & Jaksel",
    "url": "https://budihartonoproperti.com",
    "telephone": "+6281234567890",
    "priceRange": "Rp 1.000.000.000 - Rp 25.000.000.000",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Tangerang Selatan",
      "addressRegion": "Banten",
      "addressCountry": "ID"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.95",
      "reviewCount": "48",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": testimonials.map((t) => ({
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": t.rating.toString(),
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": t.clientName
      },
      "datePublished": "2024-08-01",
      "reviewBody": t.comment,
      "itemReviewed": {
        "@type": "RealEstateAgent",
        "name": "Budi Hartono Sole Property Agent"
      }
    }))
  };

  const schemaString = JSON.stringify(localSeoReviewSchema, null, 2);

  const handleCopySchema = () => {
    navigator.clipboard.writeText(schemaString);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2500);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className={`bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-6 ${className}`}>
      {/* Section Header with View Modes */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
              Kisah Sukses Klien (E-E-A-T Sinyal)
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
              Local SEO Rich Snippet
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">
            Testimoni Transaksi &amp; Kepuasan Klien
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Transparansi nyata dari para pembeli dan pemilik properti yang telah bertransaksi aman bersama agen tunggal.
          </p>
        </div>

        {/* Tab Controls: Carousel Preview, Local SEO Schema, Elementor Specs */}
        <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          <button
            onClick={() => setActiveTab('carousel')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
              activeTab === 'carousel'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Slider
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium flex items-center space-x-1 ${
              activeTab === 'schema'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Schema Review</span>
          </button>
          <button
            onClick={() => setActiveTab('elementor')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
              activeTab === 'elementor'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Spek Elementor
          </button>
        </div>
      </div>

      {/* VIEW 1: LIVE TESTIMONIAL CAROUSEL */}
      {activeTab === 'carousel' && (
        <div className="space-y-6">
          {/* Aggregate Rating Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-white font-bold text-sm">4.95 dari 5.0</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Berdasarkan 48+ Transaksi Notaris Terverifikasi</span>
            </div>

            <div className="flex items-center space-x-2 text-slate-400">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:text-white transition cursor-pointer text-[11px]"
                title={isPlaying ? 'Jeda Auto-slide' : 'Mulai Auto-slide'}
              >
                {isPlaying ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
                <span>{isPlaying ? 'Auto-slide: Aktif' : 'Auto-slide: Jeda'}</span>
              </button>
            </div>
          </div>

          {/* Active Card Display with Quote Spotlight */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 p-6 sm:p-8">
            <Quote className="absolute top-6 right-6 w-16 h-16 text-slate-800/40 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Column: Client Avatar & Credentials */}
              <div className="lg:col-span-4 flex flex-col items-center sm:items-start space-y-3 text-center sm:text-left border-b lg:border-b-0 lg:border-r border-slate-800 pb-6 lg:pb-0 lg:pr-6">
                <div className="relative">
                  <img
                    src={currentTestimonial.avatarUrl}
                    alt={currentTestimonial.clientName}
                    className="w-20 h-20 rounded-full object-cover border-2 border-amber-500/60 shadow-xl"
                  />
                  <span className="absolute bottom-0 right-0 p-1 rounded-full bg-emerald-600 text-white border-2 border-slate-900" title="Verifikasi Notaris">
                    <UserCheck className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">
                    {currentTestimonial.clientName}
                  </h4>
                  <span className="text-xs text-amber-400 font-medium block">
                    {currentTestimonial.role}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    {currentTestimonial.location}
                  </span>
                </div>

                <div className="pt-2">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{currentTestimonial.verifiedTransaction}</span>
                  </span>
                </div>
              </div>

              {/* Right Column: Quote & Highlight */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-slate-400 ml-2 font-mono">
                    {currentTestimonial.date}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs font-bold inline-block">
                  ⚡ Highlight: {currentTestimonial.keyHighlight}
                </div>

                <blockquote className="text-sm sm:text-base text-slate-200 leading-relaxed italic">
                  "{currentTestimonial.comment}"
                </blockquote>

                <div className="pt-2 flex items-center space-x-2 text-xs text-slate-400">
                  <Building className="w-3.5 h-3.5 text-amber-500" />
                  <span>Terkait Unit: <strong className="text-white font-medium">{currentTestimonial.propertyTitle}</strong> ({currentTestimonial.propertyCode})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation & Indicators */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-amber-500' : 'w-2.5 bg-slate-800 hover:bg-slate-700'
                  }`}
                  aria-label={`Pindah ke slide testimoni ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
                aria-label="Slide sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-400 px-1">
                {currentIndex + 1} / {testimonials.length}
              </span>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
                aria-label="Slide berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: LOCAL SEO SCHEMA.ORG REVIEW MARKUP */}
      {activeTab === 'schema' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 flex items-center space-x-1.5 text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Schema.org Review &amp; AggregateRating (JSON-LD)</span>
              </span>
              <button
                onClick={handleCopySchema}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono text-xs flex items-center space-x-1.5 transition cursor-pointer shadow"
              >
                {copiedSchema ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSchema ? 'Tersalin!' : 'Salin JSON-LD'}</span>
              </button>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Struktur data ini divalidasi dengan standar <strong>Google Search Central</strong> untuk memicu 
              <em> Rich Review Snippet (Bintang Kuning)</em> pada hasil pencarian nama agen properti di Google SERP 
              dan memperkuat otoritas profil di Google Maps / Local Knowledge Graph.
            </p>
          </div>

          <div className="relative rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-amber-300/90 overflow-x-auto max-h-80">
            <pre className="text-[11px] leading-relaxed">{schemaString}</pre>
          </div>
        </div>
      )}

      {/* VIEW 3: ELEMENTOR IMPLEMENTATION SPECS */}
      {activeTab === 'elementor' && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-4 text-slate-300">
          <div className="flex items-center space-x-2 text-amber-400 font-bold border-b border-slate-800 pb-2">
            <Code2 className="w-4 h-4" />
            <span>Spesifikasi Widget Carousel Elementor Pro</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold block">1. Rekomendasi Widget</span>
              <p className="text-slate-400">Gunakan <strong>Elementor Loop Carousel</strong> dengan Custom Post Type <code>testimoni</code> atau widget native <strong>Testimonial Carousel</strong>.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold block">2. Konfigurasi Responsif Swiper</span>
              <ul className="list-disc pl-4 text-slate-400 space-y-1">
                <li>Desktop: 1 slide spotlight (atau 3 slides grid)</li>
                <li>Tablet: 2 slides</li>
                <li>Mobile: 1 slide dengan touch-swipe gesture</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold block">3. Animasi &amp; UX</span>
              <p className="text-slate-400">Transisi slide: 500ms ease, Autoplay interval: 5000ms dengan <em>Pause on Hover</em> dan keyboard navigation accessibility.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold block">4. Injeksi Skema Otomatis</span>
              <p className="text-slate-400">Gunakan Elementor Custom Code atau plugin Yoast / Rank Math untuk menginjeksi tag <code>&lt;script type="application/ld+json"&gt;</code> ke dalam <code>&lt;head&gt;</code> tanpa memperlambat LCP/FCP.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
