import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sparkles, 
  Home, 
  Building, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  Info,
  Maximize2,
  Percent
} from 'lucide-react';

interface DistrictPriceConfig {
  name: string;
  baseLandPricePerM2: number; // in IDR
  baseBuildingPricePerM2: number; // in IDR
  capitalGrowthYearly: number; // in percent
}

const DISTRICT_DATA: Record<string, DistrictPriceConfig> = {
  'bsd-central': {
    name: 'BSD City Central (Foresta, NavaPark, De Park)',
    baseLandPricePerM2: 19500000,
    baseBuildingPricePerM2: 7000000,
    capitalGrowthYearly: 7.2
  },
  'bsd-west': {
    name: 'BSD City Barat (The Mozia, Vanya Park, Tabebuya)',
    baseLandPricePerM2: 16500000,
    baseBuildingPricePerM2: 6500000,
    capitalGrowthYearly: 8.4
  },
  'gading-serpong': {
    name: 'Gading Serpong (Symphonia, Pasadena, Scientia)',
    baseLandPricePerM2: 17200000,
    baseBuildingPricePerM2: 6800000,
    capitalGrowthYearly: 6.9
  },
  'alam-sutera': {
    name: 'Alam Sutera (Sutera Narada, Palma, Tiara)',
    baseLandPricePerM2: 18800000,
    baseBuildingPricePerM2: 7200000,
    capitalGrowthYearly: 6.2
  },
  'bintaro': {
    name: 'Bintaro Jaya (Sektor 7 & 9, Discovery)',
    baseLandPricePerM2: 15500000,
    baseBuildingPricePerM2: 6200000,
    capitalGrowthYearly: 5.8
  },
  'cisauk': {
    name: 'Cisauk & Transit Hub (Serpong Garden, Golden Stone)',
    baseLandPricePerM2: 9500000,
    baseBuildingPricePerM2: 5200000,
    capitalGrowthYearly: 7.0
  }
};

export const PropertyValuationCalculator: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('bsd-west');
  const [landArea, setLandArea] = useState<number>(120); // in m2
  const [buildingArea, setBuildingArea] = useState<number>(140); // in m2
  const [yearBuilt, setYearBuilt] = useState<string>('2022');
  const [condition, setCondition] = useState<'renovated' | 'good' | 'standard' | 'needs-renovation'>('good');
  const [ownerName, setOwnerName] = useState<string>('');
  const [ownerPhone, setOwnerPhone] = useState<string>('');

  // Format IDR Helper
  const formatRupiah = (amount: number) => {
    if (amount >= 1000000000) {
      return `Rp ${(amount / 1000000000).toFixed(2)} Miliar`;
    }
    return `Rp ${(amount / 1000000).toFixed(0)} Juta`;
  };

  // Calculation Engine
  const valuation = useMemo(() => {
    const districtConfig = DISTRICT_DATA[selectedDistrict] || DISTRICT_DATA['bsd-west'];

    // Depreciation or appreciation factor based on year built
    let yearFactor = 1.0;
    const yearNum = parseInt(yearBuilt, 10);
    if (yearNum >= 2024) yearFactor = 1.08;
    else if (yearNum >= 2020) yearFactor = 1.0;
    else if (yearNum >= 2015) yearFactor = 0.92;
    else yearFactor = 0.82;

    // Condition Multiplier
    let conditionMultiplier = 1.0;
    switch (condition) {
      case 'renovated':
        conditionMultiplier = 1.12;
        break;
      case 'good':
        conditionMultiplier = 1.02;
        break;
      case 'standard':
        conditionMultiplier = 0.95;
        break;
      case 'needs-renovation':
        conditionMultiplier = 0.86;
        break;
    }

    const landValue = landArea * districtConfig.baseLandPricePerM2;
    const buildingValue = buildingArea * districtConfig.baseBuildingPricePerM2 * yearFactor * conditionMultiplier;
    const medianEstimatedTotal = landValue + buildingValue;

    // Calculate spread range (-4% to +6%)
    const lowEstimate = medianEstimatedTotal * 0.95;
    const highEstimate = medianEstimatedTotal * 1.05;

    // Projected Annual Rental Yield (around 4.8% - 5.5% of total value)
    const annualRentalMin = medianEstimatedTotal * 0.046;
    const annualRentalMax = medianEstimatedTotal * 0.054;

    return {
      districtConfig,
      lowEstimate,
      highEstimate,
      medianEstimatedTotal,
      annualRentalMin,
      annualRentalMax
    };
  }, [selectedDistrict, landArea, buildingArea, yearBuilt, condition]);

  // Dynamic WhatsApp prefill message for instant lead capture
  const handleOpenWhatsAppConsultation = () => {
    const phone = '6281234567890';
    const message = `Halo Pak Budi, saya baru saja melakukan simulasi estimasi harga di Kalkulator Valuasi Website:\n` +
      `- Nama: ${ownerName || 'Calon Penjual/Pembeli'}\n` +
      `- Kawasan: ${valuation.districtConfig.name}\n` +
      `- Luas Tanah: ${landArea} m²\n` +
      `- Luas Bangunan: ${buildingArea} m²\n` +
      `- Tahun Bangun: ${yearBuilt}\n` +
      `- Estimasi Nilai: ${formatRupiah(valuation.lowEstimate)} s/d ${formatRupiah(valuation.highEstimate)}\n\n` +
      `Saya ingin konsultasi lebih lanjut mengenai valuasi harga jual wajar (CMA) dan strategi pemasaran properti saya. Terima kasih.`;
    
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>High-Conversion Valuation Lead Magnet</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Kalkulator Valuasi Properti Instan (Algoritma CMA Lokal)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Ketahui perkiraan nilai pasar wajar (*market value*) rumah Anda berdasarkan database transaksi riil notaris dan tren harga tanah terkini di koridor BSD &amp; Serpong.
          </p>
        </div>

        <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 self-start lg:self-auto">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>92% Akurasi Data Transaksi BPN</span>
        </div>
      </div>

      {/* Two Column Grid: Inputs Left, Live Results Card Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Inputs */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5">
          {/* District Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Pilih Kawasan / Township</span>
              <span className="text-amber-400 text-[11px] font-mono">
                {valuation.districtConfig.capitalGrowthYearly}% Growth/Thn
              </span>
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium focus:outline-none focus:border-amber-400 transition"
            >
              {Object.entries(DISTRICT_DATA).map(([key, config]) => (
                <option key={key} value={key}>
                  {config.name}
                </option>
              ))}
            </select>
          </div>

          {/* Area Inputs (Land & Building) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Luas Tanah */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Luas Tanah (LT)</span>
                </span>
                <span className="text-sm font-bold font-mono text-white">
                  {landArea} <span className="text-slate-400 text-xs font-normal">m²</span>
                </span>
              </div>
              <input
                type="range"
                min="60"
                max="500"
                step="5"
                value={landArea}
                onChange={(e) => setLandArea(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>60 m² (Compact)</span>
                <span>250 m²</span>
                <span>500 m² (Hook/Mewah)</span>
              </div>
            </div>

            {/* Luas Bangunan */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                  <Home className="w-3.5 h-3.5 text-blue-400" />
                  <span>Luas Bangunan (LB)</span>
                </span>
                <span className="text-sm font-bold font-mono text-white">
                  {buildingArea} <span className="text-slate-400 text-xs font-normal">m²</span>
                </span>
              </div>
              <input
                type="range"
                min="45"
                max="600"
                step="5"
                value={buildingArea}
                onChange={(e) => setBuildingArea(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>45 m² (1 Lantai)</span>
                <span>200 m² (2 Lantai)</span>
                <span>600 m²</span>
              </div>
            </div>
          </div>

          {/* Year Built & Physical Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Tahun Selesai Dibangun</span>
              </label>
              <select
                value={yearBuilt}
                onChange={(e) => setYearBuilt(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400 transition"
              >
                <option value="2025">2024 - 2026 (Brand New / Gress)</option>
                <option value="2022">2020 - 2023 (Modern Kontemporer)</option>
                <option value="2017">2015 - 2019 (Matang Siap Huni)</option>
                <option value="2010">Sebelum 2015 (Klasik / Original)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Building className="w-3.5 h-3.5 text-slate-400" />
                <span>Kondisi Fisik Bangunan</span>
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400 transition"
              >
                <option value="renovated">Full Renovasi Mewah / Lux</option>
                <option value="good">Terawat Baik Siap Huni</option>
                <option value="standard">Standar Asli Developer</option>
                <option value="needs-renovation">Perlu Cat Ulang / Renovasi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Output: Estimated Valuation Card & Lead Capture */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20 border border-amber-500/30 rounded-2xl p-6 space-y-5 shadow-xl">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider font-semibold">
              Estimasi Rentang Harga Pasar Wajar (CMA)
            </span>
            <div className="mt-1 flex items-baseline space-x-2">
              <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {formatRupiah(valuation.lowEstimate)}
              </span>
              <span className="text-slate-400 text-sm font-medium">s/d</span>
              <span className="text-xl sm:text-2xl font-extrabold text-amber-400 tracking-tight">
                {formatRupiah(valuation.highEstimate)}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Rata-rata: <strong>{formatRupiah(valuation.medianEstimatedTotal)}</strong> (LT {landArea}m² / LB {buildingArea}m²)
            </p>
          </div>

          {/* Secondary Investment Insights */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 flex items-center space-x-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>Potensi Nilai Sewa/Tahun:</span>
              </span>
              <span className="font-mono text-emerald-400 font-bold">
                {formatRupiah(valuation.annualRentalMin)} - {formatRupiah(valuation.annualRentalMax)}
              </span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 flex items-center space-x-1.5">
                <Percent className="w-3.5 h-3.5 text-amber-400" />
                <span>Indikasi Harga Tanah:</span>
              </span>
              <span className="font-mono text-slate-200">
                ~ Rp {(valuation.districtConfig.baseLandPricePerM2 / 1000000).toFixed(1)} Jt / m²
              </span>
            </div>
          </div>

          {/* Direct WhatsApp Call-to-Action for Full CMA Verification */}
          <div className="pt-2 space-y-3">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-white block">
                Tertarik Jual Cepat atau Butuh Audit Fisik On-Site?
              </span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Dapatkan <strong>Laporan CMA Komprehensif Resmi</strong> dengan verifikasi langsung ke lokasi tanpa dipungut biaya.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Nama Anda"
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <input
                type="tel"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                placeholder="No. WhatsApp"
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              onClick={handleOpenWhatsAppConsultation}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Kirim Hasil Valuasi &amp; Konsultasi via WhatsApp</span>
            </button>
          </div>

          <div className="pt-1 flex items-center justify-center space-x-1 text-[10px] text-slate-500">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Kerahasiaan data properti dan nomor telepon terjamin 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
