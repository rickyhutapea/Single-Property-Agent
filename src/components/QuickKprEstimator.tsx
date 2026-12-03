import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  Percent, 
  Calendar, 
  BadgePercent, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles,
  Info,
  Building2,
  TrendingDown
} from 'lucide-react';

export const QuickKprEstimator: React.FC = () => {
  // Input states
  const [propertyPrice, setPropertyPrice] = useState<number>(2500000000); // 2.5 Miliar
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20); // 20%
  const [tenorYears, setTenorYears] = useState<number>(20); // 20 tahun
  const [interestRate, setInterestRate] = useState<number>(3.75); // 3.75% fixed promo

  // Calculations
  const downPaymentAmount = (propertyPrice * downPaymentPercent) / 100;
  const loanPrincipal = propertyPrice - downPaymentAmount;

  // Monthly installment formula (Annuity)
  // M = P * [r(1+r)^n] / [(1+r)^n - 1]
  const monthlyInterestRate = interestRate / 100 / 12;
  const totalMonths = tenorYears * 12;
  
  const monthlyInstallment = 
    monthlyInterestRate > 0
      ? Math.round(
          (loanPrincipal *
            (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths))) /
            (Math.pow(1 + monthlyInterestRate, totalMonths) - 1)
        )
      : Math.round(loanPrincipal / totalMonths);

  // Recommended minimum joint gross income (assume max 35% Debt Service Ratio)
  const recommendedIncome = Math.round(monthlyInstallment / 0.35);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleWhatsappConsult = () => {
    const message = `Halo Budi, saya mencoba simulasi KPR di website untuk harga properti ${formatRupiah(propertyPrice)} dengan DP ${downPaymentPercent}% (${formatRupiah(downPaymentAmount)}), tenor ${tenorYears} tahun. Estimasi cicilan ${formatRupiah(monthlyInstallment)}/bln. Saya ingin konsultasi ketersediaan promo bank dan pra-approval KPR.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encoded}`, '_blank');
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator KPR Interaktif &amp; Finansial Lead Capture</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Simulasi Cepat Cicilan KPR &amp; Kemampuan Finansial
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Hitung perkiraan angsuran bulanan berdasarkan suku bunga promo bank rekanan terkini. Dapatkan rekomendasi batas minimal penghasilan keluarga agar pengajuan KPR disetujui tanpa kendala.
          </p>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-2 rounded-2xl flex items-center space-x-2 self-start lg:self-auto text-xs">
          <TrendingDown className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-300 font-mono font-medium">
            Suku Bunga Promo Spesial: <strong>3.75% Fixed 3 Thn</strong>
          </span>
        </div>
      </div>

      {/* Grid: Sliders on Left, Instant Results on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Controls */}
        <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          {/* Slider 1: Property Price */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-bold">Harga Properti Incaran:</span>
              <span className="text-amber-400 font-mono font-extrabold text-sm">
                {formatRupiah(propertyPrice)}
              </span>
            </div>
            <input
              type="range"
              min={800000000}
              max={10000000000}
              step={50000000}
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>Rp 800 Jt</span>
              <span>Rp 5 M</span>
              <span>Rp 10 M</span>
            </div>
          </div>

          {/* Slider 2: Down Payment */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-bold">Uang Muka / DP:</span>
              <div className="flex items-center space-x-2">
                <span className="text-emerald-400 font-mono font-bold text-xs">
                  {downPaymentPercent}%
                </span>
                <span className="text-slate-400 font-mono text-[11px]">
                  ({formatRupiah(downPaymentAmount)})
                </span>
              </div>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>10% (Min DP Bank)</span>
              <span>20% (Standard)</span>
              <span>50%</span>
            </div>
          </div>

          {/* Tenor & Interest Rate Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Tenor */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-bold">Tenor Pinjaman:</span>
                <span className="text-white font-mono font-bold">{tenorYears} Tahun</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[10, 15, 20, 25].map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setTenorYears(yr)}
                    className={`py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                      tenorYears === yr
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {yr} Thn
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-bold">Suku Bunga / Thn:</span>
                <span className="text-white font-mono font-bold">{interestRate}%</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[3.75, 5.5, 7.25].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setInterestRate(rate)}
                    className={`py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                      interestRate === rate
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {rate}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Calculated Summary Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Estimasi Angsuran Bulanan:
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-bold">
                Fixed Periode Awal
              </span>
            </div>

            {/* Big Installment Number */}
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400 tracking-tight">
                {formatRupiah(monthlyInstallment)}
                <span className="text-xs font-normal text-slate-400 font-sans ml-1">/ bulan</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Plafon KPR yang diajukan ke bank: <strong className="text-slate-200 font-mono">{formatRupiah(loanPrincipal)}</strong>
              </p>
            </div>

            {/* Income Recommendation */}
            <div className="p-3.5 bg-slate-950/90 rounded-xl border border-slate-800/90 space-y-1">
              <span className="text-[11px] text-slate-400 flex items-center space-x-1.5">
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>Rekomendasi Penghasilan Gabungan (Joint Income):</span>
              </span>
              <span className="text-sm font-bold font-mono text-amber-300 block">
                ≥ {formatRupiah(recommendedIncome)} / bulan
              </span>
              <span className="text-[10px] text-slate-500 block">
                *Berdasarkan batas aman rasio cicilan bank maksimal 35% dari gaji bersih.
              </span>
            </div>
          </div>

          {/* Conversion CTA */}
          <div className="space-y-2 pt-2">
            <button
              onClick={handleWhatsappConsult}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-emerald-600/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi Pra-Approval KPR via WA</span>
            </button>
            <span className="text-[10px] text-center block text-slate-500 font-mono">
              Gratis · Cek BI Checking / SLIK OJK Didampingi Agen
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
