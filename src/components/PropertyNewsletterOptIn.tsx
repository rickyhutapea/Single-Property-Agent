import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Bell, 
  TrendingUp, 
  MapPin, 
  Lock,
  ArrowRight,
  Inbox
} from 'lucide-react';

export const PropertyNewsletterOptIn: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [preferredArea, setPreferredArea] = useState('BSD City & Serpong');
  const [interestRole, setInterestRole] = useState<'buyer' | 'investor' | 'seller'>('buyer');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setLoading(true);

    // Simulate webhook / subscription save
    setTimeout(() => {
      try {
        const stored = localStorage.getItem('property_subscribers') || '[]';
        const parsed = JSON.parse(stored);
        parsed.push({
          email,
          name: name || 'Anonim',
          area: preferredArea,
          role: interestRole,
          date: new Date().toISOString()
        });
        localStorage.setItem('property_subscribers', JSON.stringify(parsed));
      } catch (err) {
        console.error('LocalStorage write error', err);
      }

      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setEmail('');
    setName('');
    setSubmitted(false);
  };

  return (
    <div 
      id="property-newsletter-optin"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-10 shadow-xl"
    >
      {/* Subtle Background Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Compelling Value Proposition */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold">
            <Inbox className="w-3.5 h-3.5" />
            <span>Newsletter Riset Pasar Properti Eksklusif</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
            Dapatkan Update Tren Pasar &amp; Listing Terbaik Langsung ke Inbox Anda
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Bergabunglah dengan lebih dari <strong>2.800+ pembeli &amp; investor cerdas</strong> yang menerima ringkasan mingguan setiap Kamis pagi: data transaksi riil notaris, tren harga per m², peluang KPR promo, dan bocoran unit baru sebelum tayang di portal properti umum.
          </p>

          {/* 3 Key Value Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl space-y-1">
              <div className="flex items-center space-x-1.5 text-amber-400 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Early Access</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Akses 48 jam lebih awal untuk listing di bawah harga pasar.
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl space-y-1">
              <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Data Pasar Riil</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Laporan harga riil akta notaris, bukan sekadar harga spekulasi.
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl space-y-1">
              <div className="flex items-center space-x-1.5 text-blue-400 font-semibold">
                <Lock className="w-3.5 h-3.5" />
                <span>100% Anti Spam</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Berhenti berlangganan kapan saja dengan 1 klik tanpa syarat.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Form Card or Success State */}
        <div className="lg:col-span-5">
          {submitted ? (
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-950 border border-emerald-500/40 text-center space-y-4 animate-fadeIn">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white">
                  Selamat Bergabung!
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Kami telah mengirimkan tautan konfirmasi &amp; edisi perdana <strong className="text-amber-400">Laporan Tren Pasar Q3 2026</strong> ke <span className="font-mono text-white underline">{email}</span>.
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer border border-slate-800"
                >
                  Daftarkan Email Lainnya
                </button>
              </div>
            </div>
          ) : (
            <form 
              onSubmit={handleSubmit}
              className="p-6 sm:p-7 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 shadow-lg"
            >
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>Daftar Buletin Mingguan</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Gratis, dikirimkan rutin setiap Kamis pukul 08:00 WIB.
                </p>
              </div>

              {/* Form Inputs */}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">
                    Alamat Email Aktif <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      Nama Panggilan (Opsional)
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Bpk/Ibu..."
                      className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      Fokus Wilayah
                    </label>
                    <select
                      value={preferredArea}
                      onChange={(e) => setPreferredArea(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-amber-400 transition"
                    >
                      <option value="Semua Kawasan">Semua Kawasan</option>
                      <option value="BSD City & Serpong">BSD City &amp; Serpong</option>
                      <option value="Gading Serpong">Gading Serpong</option>
                      <option value="Alam Sutera">Alam Sutera</option>
                      <option value="Bintaro Jaya">Bintaro Jaya</option>
                    </select>
                  </div>
                </div>

                {/* Role/Interest Segment */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1.5">
                    Saya tertarik untuk:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setInterestRole('buyer')}
                      className={`py-1.5 px-2 rounded-lg text-center text-[11px] font-medium transition cursor-pointer border ${
                        interestRole === 'buyer'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      Beli Hunian
                    </button>
                    <button
                      type="button"
                      onClick={() => setInterestRole('investor')}
                      className={`py-1.5 px-2 rounded-lg text-center text-[11px] font-medium transition cursor-pointer border ${
                        interestRole === 'investor'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      Investasi
                    </button>
                    <button
                      type="button"
                      onClick={() => setInterestRole('seller')}
                      className={`py-1.5 px-2 rounded-lg text-center text-[11px] font-medium transition cursor-pointer border ${
                        interestRole === 'seller'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      Titip Jual
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Mendaftarkan Email...</span>
                ) : (
                  <>
                    <span>Dapatkan Akses Buletin Gratis</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/80" />
                <span>Data Anda dilindungi etika profesi AREBI. Tanpa telemarketing.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
