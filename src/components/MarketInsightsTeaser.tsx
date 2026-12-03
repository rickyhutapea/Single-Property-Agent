import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  BarChart3, 
  Lock,
  Clock,
  BookOpen
} from 'lucide-react';

export const MarketInsightsTeaser: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [selectedClusterFocus, setSelectedClusterFocus] = useState('Semua Kawasan (BSD & Serpong)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMessage('Mohon masukkan alamat email yang valid.');
      return;
    }
    setErrorMessage(null);
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsDownloaded(true);
    }, 1000);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 relative overflow-hidden shadow-2xl">
      {/* Background radial gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SEO Authority Lead Magnet &amp; Free Market Research</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Unduh Laporan Tren Harga &amp; Prospek Properti BSD-Serpong (Q3/Q4 2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Data riil harga transaksi per meter persegi, proyeksi kenaikan dampak Tol Serbaraja 1B, serta perbandingan *rental yield* tahunan di 18 klaster utama.
          </p>
        </div>

        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 font-mono self-start md:self-auto">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>Edisi Terkini: September 2026</span>
        </div>
      </div>

      {/* Main Content Grid: Report PDF Mockup Left, Form Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left: PDF Report Visual Preview & Teaser Highlights */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/30 border border-amber-500/30 rounded-2xl p-6 relative overflow-hidden shadow-xl group">
            {/* Visual Cover Header */}
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <FileText className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500 text-slate-950">
                PDF 3.8 MB
              </span>
            </div>

            <div className="mt-4 space-y-1">
              <span className="text-[10px] font-mono text-amber-400 font-semibold uppercase tracking-wider">
                Dokumen Analisis Otoritatif
              </span>
              <h3 className="text-lg font-bold text-white leading-snug">
                BSD &amp; Serpong Residential Market Outlook 2026-2027
              </h3>
              <p className="text-xs text-slate-400">
                Kajian independen terverifikasi Notaris, BPN Tangerang &amp; Konsorsium Broker AREBI Banten.
              </p>
            </div>

            {/* Key Teaser Metrics inside the report */}
            <div className="mt-5 grid grid-cols-2 gap-2 pt-4 border-t border-slate-800/80 text-[11px] font-mono">
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Kenaikan Rata-rata</span>
                <span className="text-emerald-400 font-bold">+6.8% YoY</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Rental Yield</span>
                <span className="text-amber-400 font-bold">4.8% - 6.2%</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Rasio End-User</span>
                <span className="text-blue-400 font-bold">74% Dominan</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Klaster Terkaji</span>
                <span className="text-purple-400 font-bold">18 Kawasan</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-[11px] text-slate-400 px-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Disusun secara objektif tanpa bias promosi satu developer tertentu.</span>
          </div>
        </div>

        {/* Right: Email Capture Form & Lead Nurturing Block */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5">
          {!isDownloaded ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">
                  Kirimkan Salinan PDF ke Email Anda
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Dapatkan akses langsung ke ringkasan eksekutif 24 halaman dalam format PDF siap baca di ponsel atau komputer Anda.
                </p>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Hendra Kurniawan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                    <span>Email Penerima PDF</span>
                    <span className="text-rose-400 text-[10px]">*Wajib</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@perusahaan.com"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Fokus Kawasan yang Paling Anda Minati
                </label>
                <select
                  value={selectedClusterFocus}
                  onChange={(e) => setSelectedClusterFocus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400 transition"
                >
                  <option value="Semua Kawasan (BSD & Serpong)">Semua Kawasan (BSD City &amp; Gading Serpong)</option>
                  <option value="BSD Barat (Tol Serbaraja & Vanya Park)">BSD Barat (The Mozia, Vanya Park, Tabebuya)</option>
                  <option value="BSD Central (Foresta, De Park, NavaPark)">BSD Central (Foresta, NavaPark, De Park)</option>
                  <option value="Gading Serpong (Symphonia & Scientia)">Gading Serpong (Symphonia, Pasadena, Scientia)</option>
                  <option value="Alam Sutera & Bintaro">Alam Sutera &amp; Bintaro Jaya</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Menyiapkan Dokumen PDF...</span>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Unduh Laporan Riset Lengkap Sekarang (Gratis)</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span className="flex items-center space-x-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Privasi 100% terjaga. Tanpa spam atau broadcast liar.</span>
                </span>
                <span className="font-mono">Format: PDF (Siap Cetak)</span>
              </div>
            </form>
          ) : (
            <div className="py-6 space-y-4 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto sm:mx-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">
                  Laporan Berhasil Disiapkan untuk {name || 'Anda'}!
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Tautan unduh dokumen <strong className="text-amber-400">BSD &amp; Serpong Residential Market Outlook 2026</strong> telah dikirimkan ke <span className="underline font-mono text-white">{email}</span>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4 text-amber-400" />
                    <span>Download Langsung Versi Pratinjau Cepat:</span>
                  </span>
                  <span className="font-mono text-emerald-400 font-bold text-[11px]">Tersedia</span>
                </div>
                <button
                  onClick={() => alert(`Simulasi unduhan PDF 'BSD_Market_Report_Q3_2026.pdf' (3.8 MB) untuk ${email} berhasil!`)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition flex items-center justify-center space-x-2 border border-slate-700 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Buka / Simpan File PDF (3.8 MB)</span>
                </button>
              </div>

              <button
                onClick={() => setIsDownloaded(false)}
                className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
              >
                Kirim ke alamat email lain
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
