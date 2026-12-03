import React, { useState } from 'react';
import { PROTOTYPE_ARTICLES } from '../data/articlesData';
import { PropertyArticle } from '../types';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  X, 
  Share2, 
  Check, 
  MessageCircle,
  Tag,
  ShieldCheck,
  Award
} from 'lucide-react';

interface PropertyBlogFeedProps {
  onSelectArticle?: (article: PropertyArticle) => void;
}

export const PropertyBlogFeed: React.FC<PropertyBlogFeedProps> = () => {
  const [selectedArticle, setSelectedArticle] = useState<PropertyArticle | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleShare = (article: PropertyArticle) => {
    navigator.clipboard.writeText(`https://budihartono.realtor/blog/${article.slug}`);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Panduan Legalitas':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Tips KPR & Finansial':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div id="property-blog-feed" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pusat Edukasi &amp; Otoritas Pasar Lokal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Panduan &amp; Analisis Properti Terkini
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            Artikel riset mendalam, panduan hukum pertanahan, dan tips KPR yang dirancang langsung oleh agen tunggal berlisensi untuk melindungi investasi Anda.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Format Dioptimalkan untuk AEO / AI Overviews</span>
          </span>
        </div>
      </div>

      {/* 3 Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROTOTYPE_ARTICLES.slice(0, 3).map((article) => (
          <article
            key={article.id}
            id={`blog-card-${article.id}`}
            className="group flex flex-col justify-between bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl overflow-hidden transition-all duration-300 shadow-md hover:shadow-amber-500/5"
          >
            {/* Image Banner */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              
              {/* Category Pill on Image */}
              <div className="absolute top-3 left-3">
                <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-bold border backdrop-blur-md ${getCategoryBadgeClass(article.category)}`}>
                  {article.category}
                </span>
              </div>

              {/* Read Time on Image */}
              <div className="absolute bottom-3 left-3 flex items-center space-x-1 text-[11px] text-slate-300 font-medium bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-sm">
                <Clock className="w-3 h-3 text-amber-400" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Body Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    <span>{article.date}</span>
                  </span>
                  <span className="font-mono text-slate-500">Oleh Agen Resmi</span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              {/* Target Keywords / SEO tags */}
              <div className="space-y-3 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {article.targetKeywords.slice(0, 2).map((kw, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-slate-400 border border-slate-800"
                    >
                      <Tag className="w-2.5 h-2.5 text-amber-400/70" />
                      <span>#{kw.replace(/\s+/g, '-')}</span>
                    </span>
                  ))}
                </div>

                {/* Read Full Button */}
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-amber-500 text-slate-300 hover:text-slate-950 font-bold text-xs border border-slate-800 hover:border-amber-400 transition-all flex items-center justify-center space-x-2 cursor-pointer group/btn"
                >
                  <span>Baca Panduan Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Modal for Full Article Reading */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedArticle(null)}
        >
          <div 
            className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Category & Metadata */}
            <div className="space-y-3 pr-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-3 py-1 rounded-md text-xs font-bold border ${getCategoryBadgeClass(selectedArticle.category)}`}>
                  {selectedArticle.category}
                </span>
                <span className="flex items-center space-x-1 text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{selectedArticle.readTime}</span>
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-400">{selectedArticle.date}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {selectedArticle.title}
              </h2>
              <p className="text-xs text-amber-400/90 font-mono">
                SEO Headline: "{selectedArticle.seoHeadline}"
              </p>
            </div>

            {/* AEO Featured Snippet Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-950 to-slate-950 border border-emerald-500/30 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>Format Direct Answer (Target Google Featured Snippets &amp; AI Overviews):</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                "{selectedArticle.aeoQuickAnswer}"
              </p>
            </div>

            {/* Article Content Paragraphs */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-b border-slate-800 py-4">
              {selectedArticle.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Author Attribution & Next Step */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3 text-left">
                <img
                  src={selectedArticle.author.avatar}
                  alt={selectedArticle.author.name}
                  className="w-11 h-11 rounded-full object-cover border border-amber-500/40"
                />
                <div>
                  <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <span>{selectedArticle.author.name}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-[11px] text-slate-400">{selectedArticle.author.title}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  onClick={() => handleShare(selectedArticle)}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs flex items-center space-x-1.5 transition cursor-pointer"
                  title="Salin Tautan Artikel"
                >
                  {copiedUrl ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  <span>{copiedUrl ? 'Tersalin' : 'Bagikan'}</span>
                </button>

                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo Pak Budi, saya membaca artikel "${selectedArticle.title}" dan ingin konsultasi lebih lanjut terkait properti di Tangerang.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center justify-center space-x-1.5 shadow-md shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konsultasi via WA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
