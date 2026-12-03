import React from 'react';
import { 
  Award, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Building2, 
  Landmark,
  BadgePercent
} from 'lucide-react';

export const AuthorityTrustBar: React.FC = () => {
  const stats = [
    {
      id: 'vol',
      metric: 'Rp 180+ M',
      label: 'Volume Transaksi Didampingi',
      detail: 'Akumulasi nilai transaksi properti primer & sekunder',
      icon: TrendingUp,
      color: 'text-amber-400'
    },
    {
      id: 'exp',
      metric: '9+ Tahun',
      label: 'Pengalaman Spesialisasi Kawasan',
      detail: 'Fokus koridor BSD City, Serpong, dan sekitarnya',
      icon: Clock,
      color: 'text-emerald-400'
    },
    {
      id: 'dom',
      metric: '28 Hari',
      label: 'Rata-rata Waktu Terjual (DOM)',
      detail: 'Efisiensi penutupan transaksi dari listing tayang',
      icon: Award,
      color: 'text-blue-400'
    },
    {
      id: 'kpr',
      metric: '98.4%',
      label: 'KPR Approval Rate',
      detail: 'Pendampingan pra-analisis BI Checking & berkas bank',
      icon: BadgePercent,
      color: 'text-purple-400'
    }
  ];

  const banks = [
    { name: 'Bank Central Asia (BCA)', code: 'BCA KPR' },
    { name: 'Bank Mandiri', code: 'MANDIRI KPR' },
    { name: 'CIMB Niaga', code: 'CIMB KPR' },
    { name: 'Bank Negara Indonesia (BNI)', code: 'BNI GRIYA' },
    { name: 'Bank Tabungan Negara (BTN)', code: 'BTN PRIORITAS' }
  ];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Top Tagline */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>E-E-A-T &amp; Kredibilitas Transaksi Properti</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Track Record Transaksi &amp; Otoritas Profesional
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Bukan sekadar perantara, kami memberikan kepastian hukum, valuasi harga pasar wajar (*Fair Market Value*), dan pendampingan legalitas menyeluruh dari survey hingga serah terima kunci.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950 px-3.5 py-2 rounded-2xl border border-slate-800 self-start sm:self-auto">
          <Building2 className="w-4 h-4 text-emerald-400" />
          <div className="text-left">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">Sertifikasi Resmi</span>
            <span className="text-xs font-bold text-slate-200">AREBI &amp; BPN Reg. No. 0912</span>
          </div>
        </div>
      </div>

      {/* 4 Core Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => {
          const IconComponent = item.icon;
          return (
            <div 
              key={item.id}
              className="p-5 bg-slate-950/70 border border-slate-800/90 rounded-2xl space-y-2 hover:border-slate-700 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight">
                  {item.metric}
                </span>
                <div className={`p-2 rounded-xl bg-slate-900 ${item.color}`}>
                  <IconComponent className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-200">
                {item.label}
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Banking & Legal Partners Bar */}
      <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center space-x-2">
          <Landmark className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span className="font-semibold text-slate-300">Bank Rekanan KPR Resmi:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {banks.map((b) => (
            <span 
              key={b.code} 
              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-white transition"
              title={b.name}
            >
              {b.code}
            </span>
          ))}
          <span className="px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 font-semibold">
            PPAT / Notaris Rekanan BPN
          </span>
        </div>
      </div>
    </div>
  );
};
