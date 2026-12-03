import React, { useState } from 'react';
import { PROTOTYPE_PROPERTIES } from '../data/propertiesData';
import { PropertyItem, PropertyFilterCriteria } from '../types';
import { PropertyFAQSection } from './PropertyFAQSection';
import { PropertyCardPreview } from './PropertyCardPreview';
import { PropertyHeroPreview } from './PropertyHeroPreview';
import { PropertyFilterSidebar } from './PropertyFilterSidebar';
import { TestimonialSlider } from './TestimonialSlider';
import { AuthorityTrustBar } from './AuthorityTrustBar';
import { TrustCredentials } from './TrustCredentials';
import { ServiceCoverageSection } from './ServiceCoverageSection';
import { NeighborhoodExplorer } from './NeighborhoodExplorer';
import { TransactionRoadmap } from './TransactionRoadmap';
import { QuickKprEstimator } from './QuickKprEstimator';
import { PropertyValuationCalculator } from './PropertyValuationCalculator';
import { MarketPulseSection } from './MarketPulseSection';
import { MarketInsightsTeaser } from './MarketInsightsTeaser';
import { LocalMapContactCard } from './LocalMapContactCard';
import { SocialProofTicker } from './SocialProofTicker';
import { PropertyBlogFeed } from './PropertyBlogFeed';
import { HomepageFAQ } from './HomepageFAQ';
import { PropertyNewsletterOptIn } from './PropertyNewsletterOptIn';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Bed, 
  Bath, 
  Maximize, 
  Calendar, 
  Calculator, 
  Search, 
  ChevronRight, 
  ExternalLink, 
  Smartphone, 
  Monitor, 
  ArrowLeft,
  Filter,
  Check,
  Star,
  Users,
  Clock,
  Sparkles,
  Car,
  Zap,
  Compass,
  HelpCircle,
  LayoutGrid
} from 'lucide-react';

export const PrototypeWebsite: React.FC = () => {
  // Prototype internal routing
  const [currentPage, setCurrentPage] = useState<'home' | 'catalog' | 'single' | 'about' | 'titip-jual' | 'faq' | 'testimoni'>('home');
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem>(PROTOTYPE_PROPERTIES[0]);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [cardVariantMode, setCardVariantMode] = useState<'standard' | 'featured'>('standard');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Comprehensive filter criteria for PropertyFilterSidebar & PropertyHeroPreview
  const [filterCriteria, setFilterCriteria] = useState<PropertyFilterCriteria>({
    keyword: '',
    type: 'Semua',
    area: 'Semua',
    minPrice: 0,
    maxPrice: 10000000000,
    bedrooms: 'all',
    certificate: 'Semua'
  });

  const handleResetFilters = () => {
    setFilterCriteria({
      keyword: '',
      type: 'Semua',
      area: 'Semua',
      minPrice: 0,
      maxPrice: 10000000000,
      bedrooms: 'all',
      certificate: 'Semua'
    });
  };

  const handleHeroSearchSubmit = (criteria: Partial<PropertyFilterCriteria>) => {
    setFilterCriteria(prev => ({
      ...prev,
      ...criteria
    }));
    setCurrentPage('catalog');
  };

  // Interactive KPR Calculator state inside Single Listing
  const [kprDpPercent, setKprDpPercent] = useState<number>(15);
  const [kprTenorYears, setKprTenorYears] = useState<number>(20);
  const [kprInterestRate, setKprInterestRate] = useState<number>(3.75); // 3.75% promo fixed 3 thn

  // Survey Form Submission state inside Single Listing
  const [surveyName, setSurveyName] = useState('');
  const [surveyPhone, setSurveyPhone] = useState('');
  const [surveyDate, setSurveyDate] = useState('2026-09-22');
  const [surveyFinancing, setSurveyFinancing] = useState<'KPR' | 'Cash Keras' | 'Cash Bertahap'>('KPR');
  const [surveySuccess, setSurveySuccess] = useState(false);

  // Gallery main active image
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Comprehensive Filter properties logic
  const filteredProperties = PROTOTYPE_PROPERTIES.filter(p => {
    // Keyword search in title, location, area, code
    if (filterCriteria.keyword.trim()) {
      const kw = filterCriteria.keyword.toLowerCase();
      const match = p.title.toLowerCase().includes(kw) || 
                    p.location.toLowerCase().includes(kw) || 
                    p.code.toLowerCase().includes(kw) ||
                    p.area.toLowerCase().includes(kw);
      if (!match) return false;
    }
    // Type filter
    if (filterCriteria.type !== 'Semua' && p.type !== filterCriteria.type) {
      return false;
    }
    // Area filter
    if (filterCriteria.area !== 'Semua' && p.area !== filterCriteria.area) {
      return false;
    }
    // Price range filter
    if (p.price < filterCriteria.minPrice || p.price > filterCriteria.maxPrice) {
      return false;
    }
    // Bedrooms minimum filter
    if (filterCriteria.bedrooms !== 'all' && p.bedrooms < filterCriteria.bedrooms) {
      return false;
    }
    // Certificate type filter
    if (filterCriteria.certificate !== 'Semua' && p.certificate !== filterCriteria.certificate) {
      return false;
    }
    return true;
  });

  // Calculate KPR Installment
  const propertyPrice = selectedProperty.price;
  const dpAmount = (propertyPrice * kprDpPercent) / 100;
  const loanPrincipal = propertyPrice - dpAmount;
  const monthlyInterest = (kprInterestRate / 100) / 12;
  const totalMonths = kprTenorYears * 12;
  const monthlyInstallment = loanPrincipal * (monthlyInterest * Math.pow(1 + monthlyInterest, totalMonths)) / (Math.pow(1 + monthlyInterest, totalMonths) - 1);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const handleOpenProperty = (prop: PropertyItem) => {
    setSelectedProperty(prop);
    setActiveImageIndex(0);
    setCurrentPage('single');
    setSurveySuccess(false);
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSurveySuccess(true);
  };

  const dynamicWhatsAppLink = `https://wa.me/6281234567890?text=${encodeURIComponent(
    `Halo Budi, saya tertarik dengan listing "${selectedProperty.title}" (ID: ${selectedProperty.code}). Apakah unit ini masih tersedia dan bisa dijadwalkan survey lokasi?`
  )}`;

  return (
    <div className="space-y-6">
      {/* Simulation Control Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
          <div className="text-xs">
            <span className="text-white font-bold block">Prototipe Website Live (High-Fidelity)</span>
            <span className="text-slate-400 text-[11px]">
              Simulasi interaktif situs web WordPress &amp; Elementor Agen Tunggal Properti
            </span>
          </div>
        </div>

        {/* Viewport & Internal Navigation Switcher */}
        <div className="flex items-center space-x-3">
          {/* Quick Page Nav within prototype */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setCurrentPage('home')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
                currentPage === 'home' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => setCurrentPage('catalog')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
                currentPage === 'catalog' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Katalog Properti
            </button>
            <button
              onClick={() => setCurrentPage('single')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
                currentPage === 'single' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Single Listing
            </button>
            <button
              onClick={() => setCurrentPage('about')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
                currentPage === 'about' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Tentang Agen
            </button>
            <button
              onClick={() => setCurrentPage('titip-jual')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
                currentPage === 'titip-jual' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Titip Jual
            </button>
            <button
              onClick={() => setCurrentPage('testimoni')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium flex items-center space-x-1 ${
                currentPage === 'testimoni' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>Testimoni (Local SEO)</span>
            </button>
            <button
              onClick={() => setCurrentPage('faq')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium flex items-center space-x-1 ${
                currentPage === 'faq' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FAQ Properti (AEO)</span>
            </button>
          </div>

          {/* Viewport Switcher */}
          <div className="hidden sm:flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setViewportMode('desktop')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${
                viewportMode === 'desktop' ? 'bg-slate-800 text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
              }`}
              title="Tampilan Desktop"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              onClick={() => setViewportMode('mobile')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${
                viewportMode === 'mobile' ? 'bg-slate-800 text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
              }`}
              title="Tampilan Mobile"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Website Container Simulator (Responsive Frame) */}
      <div className={`mx-auto transition-all duration-300 ${viewportMode === 'mobile' ? 'max-w-md' : 'w-full'}`}>
        <div className="bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100 flex flex-col font-sans">
          
          {/* Top Announcement Bar (Legal Authority) */}
          <div className="bg-slate-900 border-b border-slate-800/80 px-4 py-1.5 text-[11px] text-slate-400 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1 text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SIU-P4 &amp; Anggota Resmi AREBI Terverifikasi</span>
              </span>
              <span className="hidden md:inline text-slate-600">•</span>
              <span className="hidden md:inline">Spesialis Properti Primer &amp; Sekunder BSD, Serpong &amp; Jaksel</span>
            </div>
            <div className="flex items-center space-x-4 font-mono">
              <a href="tel:+6281234567890" className="hover:text-amber-400 transition flex items-center space-x-1">
                <Phone className="w-3 h-3" />
                <span>+62 812-3456-7890</span>
              </a>
            </div>
          </div>

          {/* Website Header & Navigation */}
          <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3.5 flex items-center justify-between">
            <div 
              onClick={() => setCurrentPage('home')}
              className="flex items-center space-x-2.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-bold text-slate-950 shadow-md shadow-amber-500/20">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-white text-base tracking-tight block">
                  BUDI HARTONO
                </span>
                <span className="text-[10px] text-amber-400 font-mono tracking-wider block uppercase">
                  Sole Property Agent
                </span>
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="hidden md:flex items-center space-x-6 text-xs font-medium text-slate-300">
              <button
                onClick={() => setCurrentPage('home')}
                className={`hover:text-amber-400 transition cursor-pointer ${currentPage === 'home' ? 'text-amber-400 font-bold' : ''}`}
              >
                Beranda
              </button>
              <button
                onClick={() => setCurrentPage('catalog')}
                className={`hover:text-amber-400 transition cursor-pointer ${currentPage === 'catalog' ? 'text-amber-400 font-bold' : ''}`}
              >
                Listing Properti
              </button>
              <button
                onClick={() => setCurrentPage('about')}
                className={`hover:text-amber-400 transition cursor-pointer ${currentPage === 'about' ? 'text-amber-400 font-bold' : ''}`}
              >
                Tentang Agen
              </button>
              <button
                onClick={() => setCurrentPage('testimoni')}
                className={`hover:text-amber-400 transition cursor-pointer ${currentPage === 'testimoni' ? 'text-amber-400 font-bold' : ''}`}
              >
                Testimoni
              </button>
              <button
                onClick={() => setCurrentPage('faq')}
                className={`hover:text-amber-400 transition cursor-pointer ${currentPage === 'faq' ? 'text-amber-400 font-bold' : ''}`}
              >
                FAQ Properti
              </button>
              <button
                onClick={() => setCurrentPage('titip-jual')}
                className={`hover:text-amber-400 transition cursor-pointer ${currentPage === 'titip-jual' ? 'text-amber-400 font-bold' : ''}`}
              >
                Titip Jual
              </button>
            </nav>

            {/* Direct WhatsApp CTA Button */}
            <a
              href="https://wa.me/6281234567890?text=Halo%20Budi,%20saya%20ingin%20konsultasi%20properti"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition shadow-md shadow-emerald-950/40 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp Agen</span>
            </a>
          </header>

          {/* ==================== PAGE 1: BERANDA (HOME) ==================== */}
          {currentPage === 'home' && (
            <div className="space-y-12 pb-12">
              {/* Dynamic Social Proof Ticker: Rotating verified sales & 5-star reviews */}
              <SocialProofTicker />

              {/* Search-Focused Hero Section with Background Overlay & Clear CTA */}
              <div className="p-3 sm:p-6">
                <PropertyHeroPreview
                  onSearchSubmit={handleHeroSearchSubmit}
                  onBrowseListings={() => setCurrentPage('catalog')}
                  onOpenConsultation={() => setCurrentPage('titip-jual')}
                />
              </div>

              {/* Seksi 1: Track Record & Statistik Otoritas Agen (Authority & Trust Bar) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <AuthorityTrustBar />
              </section>

              {/* Seksi: Kredibilitas Hukum, Lisensi Resmi & Anggota Komunitas Lokal (Trust & Credentials) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <TrustCredentials />
              </section>

              {/* Seksi: Cakupan Wilayah Layanan & Visual Map Grid (Service Coverage for GEO SEO) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <ServiceCoverageSection
                  onSelectDistrictFilter={(districtPrefix) => {
                    setFilterCriteria(prev => ({ ...prev, area: districtPrefix }));
                    setCurrentPage('catalog');
                  }}
                />
              </section>

              {/* Seksi 2: Jelajah Kawasan & Spesialisasi Area (Neighborhood & Cluster Explorer for GEO/AEO) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <NeighborhoodExplorer
                  onSelectAreaFilter={(areaName) => {
                    setFilterCriteria(prev => ({ ...prev, area: areaName }));
                    setCurrentPage('catalog');
                  }}
                />
              </section>

              {/* Featured Listings Section */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
                        Listing Unggulan Terverifikasi
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-400 border border-slate-700 font-mono hidden sm:inline-block">
                        Elementor Loop Item
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white mt-1">
                      Properti Pilihan Paling Diminati
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    {/* Elementor Card Viewport Switcher */}
                    <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center space-x-1">
                      <button
                        onClick={() => setCardVariantMode('standard')}
                        className={`px-2.5 py-1 rounded-lg transition font-medium cursor-pointer ${
                          cardVariantMode === 'standard'
                            ? 'bg-amber-500 text-slate-950 font-bold shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                        title="Tampilan Grid 3-Kolom Elementor"
                      >
                        Grid Card
                      </button>
                      <button
                        onClick={() => setCardVariantMode('featured')}
                        className={`px-2.5 py-1 rounded-lg transition font-medium cursor-pointer ${
                          cardVariantMode === 'featured'
                            ? 'bg-amber-500 text-slate-950 font-bold shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                        title="Tampilan Horizontal Featured Card"
                      >
                        Featured Banner
                      </button>
                    </div>

                    {/* Filter Chips */}
                    <div className="flex items-center space-x-1.5">
                      {['Semua', 'Rumah', 'Ruko'].map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setFilterCriteria(prev => ({ ...prev, type: filter }))}
                          className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-medium ${
                            filterCriteria.type === filter
                              ? 'bg-amber-500 text-slate-950 font-bold'
                              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Listing Cards: Rendered via PropertyCardPreview */}
                <div className={cardVariantMode === 'featured' ? 'flex flex-col gap-6' : 'grid grid-cols-1 md:grid-cols-3 gap-6'}>
                  {filteredProperties.slice(0, 3).map((prop) => (
                    <PropertyCardPreview
                      key={prop.id}
                      property={prop}
                      variant={cardVariantMode}
                      onOpen={handleOpenProperty}
                    />
                  ))}
                </div>

                <div className="text-center pt-4">
                  <button
                    onClick={() => setCurrentPage('catalog')}
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/30 font-bold text-xs transition cursor-pointer shadow"
                  >
                    <span>Lihat Semua {PROTOTYPE_PROPERTIES.length} Listing Tersedia</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </section>

              {/* Seksi 3: Widget Interaktif Simulasi Cepat Cicilan KPR */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <QuickKprEstimator />
              </section>

              {/* Seksi: Kalkulator Valuasi Properti Instan (Algoritma CMA Lead Magnet) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <PropertyValuationCalculator />
              </section>

              {/* Seksi 4: Alur 5 Langkah Transaksi Aman & Transparan (Transaction Roadmap) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <TransactionRoadmap />
              </section>

              {/* Sole Agent Value Proposition */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-6">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
                      Keunggulan Agen Tunggal
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      Mengapa Membeli Lewat Agen Tunggal Resmi?
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-xs">
                    <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2.5">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                        <Award className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white">Bebas Mark-Up Harga</h3>
                      <p className="text-slate-400 leading-relaxed">
                        Harga penawaran adalah harga murni langsung dari pemilik. Pembeli mendapatkan transparansi penuh tanpa biaya tersembunyi.
                      </p>
                    </div>

                    <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white">Verifikasi Legalitas 100%</h3>
                      <p className="text-slate-400 leading-relaxed">
                        Fisik sertifikat SHM/HGB, IMB/PBG, dan riwayat PBB dicek keasliannya ke BPN &amp; Notaris rekanan sebelum transaksi dibuka.
                      </p>
                    </div>

                    <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2.5">
                      <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                        <Users className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white">Satu Pintu Komunikasi</h3>
                      <p className="text-slate-400 leading-relaxed">
                        Tidak ada kerumitan banyak broker liar. Jadwal survey teratur, data aman, dan transaksi didampingi hingga serah terima kunci.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Seksi 5: Market Pulse & Analisis Tren Properti Lokal (AI Overviews & GEO Citation Hook) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <MarketPulseSection />
              </section>

              {/* Seksi: Market Insights Teaser & Unduh Laporan Riset Tren PDF (Lead Nurturing) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <MarketInsightsTeaser />
              </section>

              {/* Testimonials Slider Section (Client Success Stories & Local SEO Review Schema) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <TestimonialSlider />
              </section>

              {/* Seksi: Pusat Edukasi & Blog Feed Properti Terbaru (SEO & Local Authority) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <PropertyBlogFeed />
              </section>

              {/* Lead Magnet CTA */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-white">
                      Punya Properti Ingin Dijual Cepat &amp; Aman?
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                      Dapatkan <strong>Analisis Harga Pasar (CMA) Gratis</strong> dan strategi pemasaran tertarget tanpa perlu repot melayani puluhan broker.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentPage('titip-jual')}
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-amber-500/20 cursor-pointer whitespace-nowrap"
                  >
                    Konsultasi Titip Jual Properti
                  </button>
                </div>
              </section>

              {/* Homepage FAQ Accordion (Top 5 Common Questions, AEO / Featured Snippets Optimization) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <HomepageFAQ />
              </section>

              {/* Seksi: Newsletter Opt-In Berlangganan Riset Pasar Mingguan (Lead Nurturing) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <PropertyNewsletterOptIn />
              </section>

              {/* Seksi 6: Peta Lokasi Kantor Pemasaran & Google Maps Entity Card (Local 3-Pack SEO) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6">
                <LocalMapContactCard />
              </section>
            </div>
          )}

          {/* ==================== PAGE 2: KATALOG PROPERTI ==================== */}
          {currentPage === 'catalog' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
              {/* Header & Breadcrumb */}
              <div>
                <div className="flex items-center space-x-2 text-xs text-slate-400 mb-2">
                  <button onClick={() => setCurrentPage('home')} className="hover:text-white cursor-pointer">Beranda</button>
                  <span>/</span>
                  <span className="text-amber-400 font-medium">Katalog Properti</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-white">Katalog Listing Properti Eksklusif</h1>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Menampilkan <span className="text-amber-400 font-bold font-mono">{filteredProperties.length}</span> listing terverifikasi di Tangerang &amp; Jakarta Selatan.
                    </p>
                  </div>

                  {/* Controls: Mobile Filter Toggle & Card Layout Switcher */}
                  <div className="flex items-center space-x-2.5">
                    {/* Mobile Filter Button */}
                    <button
                      onClick={() => setIsMobileFilterOpen(true)}
                      className="lg:hidden px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Filter className="w-3.5 h-3.5" />
                      <span>Filter ({filteredProperties.length})</span>
                    </button>

                    {/* Grid / Banner Switcher */}
                    <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center space-x-1 text-xs">
                      <button
                        onClick={() => setCardVariantMode('standard')}
                        className={`px-2.5 py-1 rounded-lg transition font-medium cursor-pointer ${
                          cardVariantMode === 'standard' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
                        }`}
                        title="Tampilan Grid Kolom"
                      >
                        Grid
                      </button>
                      <button
                        onClick={() => setCardVariantMode('featured')}
                        className={`px-2.5 py-1 rounded-lg transition font-medium cursor-pointer ${
                          cardVariantMode === 'featured' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
                        }`}
                        title="Tampilan Banner Memanjang"
                      >
                        Banner
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2-Column Catalog Layout: Filter Sidebar (Left) + Listings Grid (Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Desktop Sticky Filter Sidebar (Col 1-4) */}
                <div className="hidden lg:block lg:col-span-4 sticky top-20">
                  <PropertyFilterSidebar
                    filters={filterCriteria}
                    onFilterChange={setFilterCriteria}
                    onReset={handleResetFilters}
                    totalResults={filteredProperties.length}
                  />
                </div>

                {/* Mobile Drawer Filter Modal */}
                {isMobileFilterOpen && (
                  <div className="lg:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto flex flex-col justify-end sm:justify-center">
                    <PropertyFilterSidebar
                      filters={filterCriteria}
                      onFilterChange={setFilterCriteria}
                      onReset={handleResetFilters}
                      totalResults={filteredProperties.length}
                      isMobileDrawer={true}
                      onCloseMobileDrawer={() => setIsMobileFilterOpen(false)}
                      className="w-full max-w-lg mx-auto max-h-[85vh] overflow-y-auto shadow-2xl"
                    />
                  </div>
                )}

                {/* Right Column: Active Chips + Listings Grid (Col 5-12) */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Active Filter Chips Strip */}
                  {(filterCriteria.keyword || filterCriteria.type !== 'Semua' || filterCriteria.area !== 'Semua' || filterCriteria.minPrice > 0 || filterCriteria.maxPrice < 10000000000 || filterCriteria.bedrooms !== 'all' || filterCriteria.certificate !== 'Semua') && (
                    <div className="p-3.5 bg-slate-900/90 rounded-2xl border border-slate-800 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-400 font-mono text-[11px] mr-1">Filter Aktif:</span>
                      
                      {filterCriteria.keyword && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 flex items-center gap-1.5 font-mono text-[11px] border border-slate-700">
                          <span>"{filterCriteria.keyword}"</span>
                          <button onClick={() => setFilterCriteria(f => ({ ...f, keyword: '' }))} className="hover:text-white font-bold ml-1">✕</button>
                        </span>
                      )}

                      {filterCriteria.type !== 'Semua' && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 flex items-center gap-1.5 font-mono text-[11px] border border-slate-700">
                          <span>{filterCriteria.type}</span>
                          <button onClick={() => setFilterCriteria(f => ({ ...f, type: 'Semua' }))} className="hover:text-white font-bold ml-1">✕</button>
                        </span>
                      )}

                      {filterCriteria.area !== 'Semua' && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 flex items-center gap-1.5 font-mono text-[11px] border border-slate-700">
                          <span>{filterCriteria.area}</span>
                          <button onClick={() => setFilterCriteria(f => ({ ...f, area: 'Semua' }))} className="hover:text-white font-bold ml-1">✕</button>
                        </span>
                      )}

                      {filterCriteria.bedrooms !== 'all' && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 flex items-center gap-1.5 font-mono text-[11px] border border-slate-700">
                          <span>{filterCriteria.bedrooms}+ Kamar</span>
                          <button onClick={() => setFilterCriteria(f => ({ ...f, bedrooms: 'all' }))} className="hover:text-white font-bold ml-1">✕</button>
                        </span>
                      )}

                      {filterCriteria.certificate !== 'Semua' && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 flex items-center gap-1.5 font-mono text-[11px] border border-slate-700">
                          <span>{filterCriteria.certificate}</span>
                          <button onClick={() => setFilterCriteria(f => ({ ...f, certificate: 'Semua' }))} className="hover:text-white font-bold ml-1">✕</button>
                        </span>
                      )}

                      <button
                        onClick={handleResetFilters}
                        className="text-[11px] text-amber-400 hover:text-amber-300 hover:underline ml-auto font-mono cursor-pointer"
                      >
                        Reset Semua
                      </button>
                    </div>
                  )}

                  {/* Listings Grid / Empty state */}
                  {filteredProperties.length === 0 ? (
                    <div className="p-12 text-center bg-slate-900/60 border border-slate-800 rounded-3xl space-y-4">
                      <Building2 className="w-12 h-12 text-slate-600 mx-auto" />
                      <h3 className="text-lg font-bold text-white">Tidak Ada Properti yang Sesuai Filter</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        Coba kurangi batasan filter harga atau sesuaikan kriteria pencarian Anda untuk menemukan unit properti lainnya.
                      </p>
                      <button
                        onClick={handleResetFilters}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shadow-md transition"
                      >
                        Reset Filter Pencarian
                      </button>
                    </div>
                  ) : (
                    <div className={cardVariantMode === 'featured' ? 'flex flex-col gap-6' : 'grid grid-cols-1 md:grid-cols-2 gap-6'}>
                      {filteredProperties.map((prop) => (
                        <PropertyCardPreview
                          key={prop.id}
                          property={prop}
                          variant={cardVariantMode}
                          onOpen={handleOpenProperty}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================== PAGE 3: SINGLE LISTING DETAIL ==================== */}
          {currentPage === 'single' && (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-400">
                <button onClick={() => setCurrentPage('home')} className="hover:text-white">Beranda</button>
                <span>/</span>
                <button onClick={() => setCurrentPage('catalog')} className="hover:text-white">Properti</button>
                <span>/</span>
                <span className="text-slate-300">{selectedProperty.area}</span>
                <span>/</span>
                <span className="text-amber-400 font-medium truncate max-w-xs">{selectedProperty.title}</span>
              </nav>

              {/* Title & Quick Summary Bar */}
              <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      ID: {selectedProperty.code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {selectedProperty.status}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-200">
                      Sertifikat {selectedProperty.certificate}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {selectedProperty.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{selectedProperty.location}</span>
                  </p>
                </div>

                <div className="sm:text-right">
                  <span className="text-xs text-slate-400 block">Harga Penawaran</span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 tracking-tight">
                    {selectedProperty.priceDisplay}
                  </div>
                  <span className="text-[11px] text-emerald-400 font-medium">
                    {selectedProperty.priceNote}
                  </span>
                </div>
              </header>

              {/* Hero Photo Gallery Container */}
              <div className="space-y-3">
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl">
                  <img 
                    src={selectedProperty.images[activeImageIndex]} 
                    alt={selectedProperty.title}
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                  <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs text-slate-300 border border-slate-800 font-mono">
                    Foto {activeImageIndex + 1} dari {selectedProperty.images.length}
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="flex space-x-3 overflow-x-auto pb-1">
                  {selectedProperty.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition cursor-pointer ${
                        activeImageIndex === idx ? 'border-amber-500 scale-95' : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Content & Sticky Sidebar Split (70% : 30%) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column (70%) */}
                <div className="lg:col-span-8 space-y-8">
                  {/* Specifications Bar */}
                  <section className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider text-amber-400 font-mono">
                      Spesifikasi Utama Properti
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Maximize className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Luas Tanah</span>
                          <span className="font-bold text-white">{selectedProperty.landArea} m²</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Building2 className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Luas Bangunan</span>
                          <span className="font-bold text-white">{selectedProperty.buildingArea} m²</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Bed className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Kamar Tidur</span>
                          <span className="font-bold text-white">{selectedProperty.bedrooms} KT</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Bath className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Kamar Mandi</span>
                          <span className="font-bold text-white">{selectedProperty.bathrooms} KM</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Car className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Carport</span>
                          <span className="font-bold text-white">{selectedProperty.carport} Mobil</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Zap className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Listrik PLN</span>
                          <span className="font-bold text-white">{selectedProperty.electricity}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <Compass className="w-5 h-5 text-amber-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Arah Hadap</span>
                          <span className="font-bold text-white">{selectedProperty.facing}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center space-x-3">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <div>
                          <span className="text-[11px] text-slate-500 block">Legalitas</span>
                          <span className="font-bold text-emerald-400">{selectedProperty.certificate}</span>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Description & Features */}
                  <section className="space-y-4">
                    <h2 className="text-lg font-bold text-white">Deskripsi Lengkap Unit</h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {selectedProperty.description}
                    </p>

                    <div className="space-y-2 pt-2">
                      <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
                        Fitur &amp; Keunggulan Interior/Eksterior:
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                        {selectedProperty.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center space-x-2 p-2 rounded-lg bg-slate-900 border border-slate-800">
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Legalities Verification Box (AEO GEO Optimized) */}
                  <section className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                    <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                      <ShieldCheck className="w-5 h-5" />
                      <h2>Status Legalitas &amp; Dokumen Terverifikasi</h2>
                    </div>
                    <p className="text-xs text-slate-400">
                      Sebagai agen tunggal resmi, seluruh berkas telah melewati uji tuntas (Due Diligence):
                    </p>
                    <div className="space-y-2 text-xs">
                      {selectedProperty.legalChecks.map((chk, idx) => (
                        <div key={idx} className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span className="font-medium">{chk.label}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Accessibility & Infrastructure */}
                  <section className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                    <h2 className="text-sm font-bold text-white">Aksesibilitas &amp; Fasilitas Sekitar</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      {selectedProperty.accessPoints.map((acc, idx) => (
                        <div key={idx} className="flex justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                          <span className="text-slate-300">{acc.label}</span>
                          <span className="font-bold text-amber-400 font-mono">{acc.time}</span>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-emerald-950/20 rounded-xl border border-emerald-500/20 text-[11px] text-emerald-300 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                      <span>Jaminan 100% Bebas Banjir: Kawasan cluster berada di kontur dataran tinggi dengan drainase bawah tanah mandiri.</span>
                    </div>
                  </section>

                  {/* Interactive KPR Calculator */}
                  <section className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                        <Calculator className="w-5 h-5" />
                        <h2>Simulasi Pembiayaan KPR Bank Rekanan</h2>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">BCA · Mandiri · CIMB Niaga</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <label className="text-slate-400 block mb-1 font-medium">Uang Muka (DP): {kprDpPercent}%</label>
                        <input 
                          type="range" 
                          min="10" 
                          max="50" 
                          step="5"
                          value={kprDpPercent} 
                          onChange={(e) => setKprDpPercent(Number(e.target.value))}
                          className="w-full accent-amber-500"
                        />
                        <span className="text-slate-200 font-mono text-[11px] block mt-1">
                          Nominal DP: {formatRupiah(dpAmount)}
                        </span>
                      </div>

                      <div>
                        <label className="text-slate-400 block mb-1 font-medium">Jangka Waktu (Tenor): {kprTenorYears} Tahun</label>
                        <input 
                          type="range" 
                          min="5" 
                          max="25" 
                          step="5"
                          value={kprTenorYears} 
                          onChange={(e) => setKprTenorYears(Number(e.target.value))}
                          className="w-full accent-amber-500"
                        />
                        <span className="text-slate-200 font-mono text-[11px] block mt-1">
                          {kprTenorYears * 12} Kali Angsuran
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                        <span className="text-[10px] text-slate-400 block">Estimasi Angsuran / Bulan:</span>
                        <div className="text-lg font-extrabold text-amber-400 font-mono mt-0.5">
                          {formatRupiah(monthlyInstallment)}
                        </div>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Bunga promo fixed 3.75%</span>
                      </div>
                    </div>
                  </section>

                  {/* FAQ Accordion embedded in Single Listing Page */}
                  <div className="mt-8">
                    <PropertyFAQSection initialOpenId="faq-1" />
                  </div>
                </div>

                {/* Right Column: Sticky Sidebar (30%) */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                  {/* Agent Card */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold text-base shadow-md">
                        BH
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm">Budi Hartono</h3>
                        <span className="text-[11px] text-amber-400 font-medium block">Agen Tunggal Resmi</span>
                        <span className="text-[10px] text-slate-400 font-mono">AREBI Certified No. 4812</span>
                      </div>
                    </div>

                    {/* Direct WhatsApp CTA */}
                    <a
                      href={dynamicWhatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center justify-center space-x-2 shadow-lg shadow-emerald-950/40"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat WhatsApp Agen Sekarang</span>
                    </a>

                    {/* Survey Booking Elementor Form Simulation */}
                    <div className="border-t border-slate-800 pt-4 space-y-3">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
                        <Calendar className="w-4 h-4 text-amber-400" />
                        <span>Jadwalkan Survey Lokasi Unit</span>
                      </div>

                      {surveySuccess ? (
                        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs space-y-1">
                          <strong className="font-bold block flex items-center gap-1.5">
                            <Check className="w-4 h-4 text-emerald-400" />
                            Jadwal Survey Terkirim!
                          </strong>
                          <p className="text-[11px] text-slate-300">
                            Budi Hartono akan menghubungi Anda via WhatsApp dalam 5 menit untuk konfirmasi kunci unit.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handleSurveySubmit} className="space-y-2.5 text-xs">
                          <div>
                            <input
                              type="text"
                              required
                              placeholder="Nama Lengkap Anda"
                              value={surveyName}
                              onChange={(e) => setSurveyName(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                            />
                          </div>

                          <div>
                            <input
                              type="tel"
                              required
                              placeholder="Nomor WhatsApp (08xxx)"
                              value={surveyPhone}
                              onChange={(e) => setSurveyPhone(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] text-slate-400 block mb-0.5">Tanggal Survey:</label>
                              <input
                                type="date"
                                required
                                value={surveyDate}
                                onChange={(e) => setSurveyDate(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500 text-[11px]"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-slate-400 block mb-0.5">Metode Bayar:</label>
                              <select
                                value={surveyFinancing}
                                onChange={(e) => setSurveyFinancing(e.target.value as any)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500 text-[11px]"
                              >
                                <option value="KPR">KPR Bank</option>
                                <option value="Cash Keras">Cash Keras</option>
                                <option value="Cash Bertahap">Bertahap</option>
                              </select>
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer shadow-md shadow-amber-500/20"
                          >
                            Kirim Permintaan Survey
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== PAGE 4: TENTANG AGEN ==================== */}
          {currentPage === 'about' && (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
                  Profil &amp; Lisensi Resmi
                </span>
                <h1 className="text-3xl font-bold text-white">
                  Tentang Budi Hartono – Sole Property Agent
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
                  Berpengalaman lebih dari 12 tahun melayani transaksi properti primer dan sekunder di kawasan Serpong, BSD City, dan Jakarta Selatan.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-800">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-extrabold text-2xl shadow-xl flex-shrink-0">
                    BH
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Komitmen Transaksi Bersih &amp; Terbuka</h2>
                    <p className="mt-1 text-slate-400 text-xs leading-relaxed">
                      "Sebagai agen tunggal (*sole agent*), tanggung jawab saya adalah menjaga integritas transaksi kedua belah pihak. Penjual mendapatkan harga pasar yang akurat, pembeli mendapatkan kejelasan legalitas tanpa kekhawatiran sengketa."
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-white block">Sertifikasi &amp; Izin Resmi:</strong>
                    <span className="text-slate-400 block text-xs">LSP Broker Properti Indonesia / BNSP (No. REG: BPI-2016-092)</span>
                    <span className="text-slate-400 block text-xs">Izin Usaha SIU-P4 Perantara Properti Resmi</span>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-white block">Pendampingan Sampai AJB:</strong>
                    <span className="text-slate-400 block text-xs">Pengecekan sertifikat di kantor BPN</span>
                    <span className="text-slate-400 block text-xs">Validasi pajak BPHTB &amp; PPh Final di Bapenda</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== PAGE 5: TITIP JUAL ==================== */}
          {currentPage === 'titip-jual' && (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
                  Layanan Pemilik Properti
                </span>
                <h1 className="text-3xl font-bold text-white">
                  Titip Jual Properti Eksklusif Bersama Agen Tunggal
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
                  Dapatkan estimasi valuasi harga pasar yang realistis dan pemasaran eksklusif terarah langsung ke pembeli potensial.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Terima kasih! Permintaan valuasi telah diterima. Budi Hartono akan menghubungi Anda dalam waktu 1x24 jam.');
                  }} 
                  className="space-y-4 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Nama Pemilik Properti:</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Nama Lengkap" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Nomor WhatsApp Aktif:</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="0812xxxx" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Alamat / Lokasi Properti:</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Contoh: Cluster Greenwich Park, BSD City" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Tipe Properti:</label>
                      <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500">
                        <option>Rumah Tinggal</option>
                        <option>Ruko / Komersial</option>
                        <option>Tanah Kavling</option>
                        <option>Apartemen</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">Target Harga Jual (Rp):</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: 3 Miliar" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer shadow-lg shadow-amber-500/20"
                  >
                    Kirim Data Properti untuk Analisis Pasar Gratis
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ==================== PAGE 5: DEDICATED FAQ & AEO KNOWLEDGE BASE ==================== */}
          {currentPage === 'faq' && (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
              <div>
                <div className="flex items-center space-x-2 text-xs text-slate-400 mb-2">
                  <button onClick={() => setCurrentPage('home')} className="hover:text-white cursor-pointer">Beranda</button>
                  <span>/</span>
                  <span className="text-amber-400 font-medium">FAQ Properti &amp; AEO Schema</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-white">Knowledge Base &amp; FAQ Properti</h1>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Implementasi Elementor Nested Accordion dan Schema.org FAQPage untuk dominasi hasil pencarian AI (AEO/GEO).
                    </p>
                  </div>
                  <a
                    href="https://wa.me/6281234567890?text=Halo%20Budi,%20saya%20punya%20pertanyaan%20seputar%20transaksi%20properti"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center space-x-2 self-start sm:self-auto shadow-lg shadow-emerald-950/40 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Tanya Agen via WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Comprehensive Property FAQ Section Component */}
              <PropertyFAQSection initialOpenId="faq-1" />
            </div>
          )}

          {/* ==================== PAGE 6: DEDICATED TESTIMONI & LOCAL SEO ==================== */}
          {currentPage === 'testimoni' && (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
              <div>
                <div className="flex items-center space-x-2 text-xs text-slate-400 mb-2">
                  <button onClick={() => setCurrentPage('home')} className="hover:text-white cursor-pointer">Beranda</button>
                  <span>/</span>
                  <span className="text-amber-400 font-medium">Testimoni Klien &amp; Local SEO</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-white">Testimoni Klien &amp; Otoritas Transaksi</h1>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Ulasan nyata pembeli &amp; pemilik properti dengan integrasi Dynamic Carousel Elementor dan Google Schema Review.
                    </p>
                  </div>
                  <a
                    href="https://wa.me/6281234567890?text=Halo%20Budi,%20saya%20ingin%20konsultasi%20transaksi%20properti"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center space-x-2 self-start sm:self-auto shadow-lg shadow-emerald-950/40 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Konsultasi via WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Comprehensive Testimonial Slider Component */}
              <TestimonialSlider />
            </div>
          )}

          {/* Website Prototype Footer */}
          <footer className="border-t border-slate-800/80 bg-slate-950 px-6 py-8 text-xs text-slate-400">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <span className="font-bold text-white block">Budi Hartono – Sole Property Agent</span>
                <span className="text-[11px] text-slate-500">Jl. BSD Boulevard Raya No. 88, Tangerang Selatan · SIU-P4 Terdaftar</span>
              </div>
              <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                <button onClick={() => setCurrentPage('home')} className="hover:text-amber-400 cursor-pointer">Beranda</button>
                <span>·</span>
                <button onClick={() => setCurrentPage('catalog')} className="hover:text-amber-400 cursor-pointer">Listing</button>
                <span>·</span>
                <button onClick={() => setCurrentPage('testimoni')} className={`hover:text-amber-400 cursor-pointer ${currentPage === 'testimoni' ? 'text-amber-400 font-semibold' : ''}`}>Testimoni</button>
                <span>·</span>
                <button onClick={() => setCurrentPage('faq')} className={`hover:text-amber-400 cursor-pointer ${currentPage === 'faq' ? 'text-amber-400 font-semibold' : ''}`}>FAQ Properti (AEO)</button>
                <span>·</span>
                <button onClick={() => setCurrentPage('titip-jual')} className="hover:text-amber-400 cursor-pointer">Titip Jual</button>
              </div>
              <div className="text-[11px] text-slate-500">
                &copy; {new Date().getFullYear()} Budi Hartono. All rights reserved.
              </div>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
};
