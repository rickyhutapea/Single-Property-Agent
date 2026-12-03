import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Award, 
  Users, 
  CheckCircle2, 
  Building2, 
  Clock, 
  BadgeCheck, 
  FileCheck, 
  HeartHandshake, 
  Home, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

export const TrustCredentials: React.FC = () => {
  const [activeBadgeModal, setActiveBadgeModal] = useState<string | null>(null);

  const licenses = [
    {
      id: 'siup4',
      title: 'SIU-P4 Kemendag RI',
      regNumber: 'Reg. 0481/SIUP4/Kemendag/V/2018',
      issuer: 'Kementerian Perdagangan Republik Indonesia',
      description: 'Izin legal resmi operasional Perantara Perdagangan Properti (Broker) berpayung hukum nasional, menjamin kepatuhan regulasi dan perlindungan konsumen.',
      badgeClass: 'from-amber-500/20 to-amber-950/30 border-amber-500/30 text-amber-400'
    },
    {
      id: 'arebi',
      title: 'AREBI Certified Member',
      regNumber: 'KTA No. 0912/AREBI-DPD-BANTEN/2020',
      issuer: 'Asosiasi Real Estate Broker Indonesia',
      description: 'Keanggotaan aktif organisasi profesi resmi broker properti Indonesia, terikat teguh pada Piagam Kode Etik Bisnis dan Standar Praktik Transaksi Adil.',
      badgeClass: 'from-blue-500/20 to-blue-950/30 border-blue-500/30 text-blue-400'
    },
    {
      id: 'bnsp',
      title: 'Sertifikasi Profesi BNSP',
      regNumber: 'No. Reg. 89201-1204-BNSP-LSPBPI',
      issuer: 'Badan Nasional Sertifikasi Profesi',
      description: 'Kompetensi teruji secara independen dalam valuasi harga tanah wajar, analisis berkas kepemilikan BPN, dan pendampingan akad notariat PPAT.',
      badgeClass: 'from-emerald-500/20 to-emerald-950/30 border-emerald-500/30 text-emerald-400'
    }
  ];

  const communityPillars = [
    {
      icon: Home,
      title: 'Residen Asli BSD City (12+ Tahun)',
      detail: 'Bukan sekadar perantara luar yang datang sesekali. Tinggal dan membesarkan keluarga di kawasan ini memberikan wawasan mendalam tentang riwayat tanah, arah resapan air, dan keamanan klaster.'
    },
    {
      icon: Users,
      title: 'Pengurus Paguyuban Klaster',
      detail: 'Terhubung aktif dengan jajaran pengurus RT/RW, badan pengelola lingkungan (IPL), dan forum warga lintas distrik di BSD Barat dan Gading Serpong.'
    },
    {
      icon: HeartHandshake,
      title: 'Komitmen Sosial & Lingkungan',
      detail: 'Mendukung inisiatif penghijauan kota mandiri, pemilahan sampah mandiri warga, serta perlindungan privasi ketat bagi setiap keluarga penghuni.'
    }
  ];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Kredibilitas Hukum &amp; Komitmen Etika Profesi</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Trust &amp; Credentials: Izin Resmi, Pengalaman, &amp; Warga Komunitas Lokal
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Membeli atau menjual rumah adalah keputusan finansial terbesar dalam hidup Anda. Pastikan Anda didampingi oleh agen berlisensi resmi pemerintah, terikat kode etik AREBI, dan berakar kuat di komunitas lokal.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-950 p-3 rounded-2xl border border-slate-800 self-start lg:self-auto">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-base font-mono">
            9+
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Tahun Pengalaman</span>
            <span className="text-[10px] text-slate-400 block font-mono">Fokus Pasar Properti BSD &amp; Serpong</span>
          </div>
        </div>
      </div>

      {/* 3 Core Blocks: Licensed Badges, Years of Experience, and Local Community */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* Block 1: Licensed Agency Badges */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <BadgeCheck className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Sertifikasi &amp; Izin Resmi Agen
              </h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Legalitas terdaftar lengkap di kementerian dan asosiasi profesi resmi Republik Indonesia:
            </p>

            <div className="space-y-2.5 pt-1">
              {licenses.map((lic) => (
                <div 
                  key={lic.id}
                  onClick={() => setActiveBadgeModal(activeBadgeModal === lic.id ? null : lic.id)}
                  className={`p-3 rounded-xl border bg-gradient-to-r transition cursor-pointer ${lic.badgeClass} hover:border-slate-600`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <span>{lic.title}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950/80 text-emerald-400 border border-emerald-500/30">
                      Aktif
                    </span>
                  </div>
                  <code className="text-[10px] text-slate-300 font-mono block mt-1">
                    {lic.regNumber}
                  </code>
                  {activeBadgeModal === lic.id && (
                    <p className="text-[11px] text-slate-300 mt-2 pt-2 border-t border-slate-700/60 leading-relaxed">
                      {lic.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[10px] text-slate-500 font-mono flex items-center space-x-1">
              <Info className="w-3 h-3 text-amber-400" />
              <span>Klik pada lencana di atas untuk melihat detail otoritas lisensi</span>
            </span>
          </div>
        </div>

        {/* Block 2: 9+ Years of Field Track Record */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                9+ Tahun Dedikasi Lapangan
              </h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Konsistensi mendampingi transaksi properti primer dan sekunder sejak pembukaan tahap awal BSD Phase 2:
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">180+ Transaksi Sukses</span>
                  <span className="text-[10px] text-emerald-400 font-mono">0 Sengketa</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Semua transaksi didampingi langsung hingga sertifikat balik nama atas nama pembeli selesai di BPN.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">98.4% KPR Approval Rate</span>
                  <span className="text-[10px] text-blue-400 font-mono">5 Bank Rekanan</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Pra-analisis BI Checking dan rasio angsuran yang cermat sebelum berkas resmi masuk ke analis bank.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">28 Hari Rata-rata Terjual</span>
                  <span className="text-[10px] text-amber-400 font-mono">CMA Akurat</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Strategi penetapan harga wajar dan promosi digital tertarget menarik pembeli yang berkualifikasi tinggi.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[10px] text-slate-500 font-mono">
              Terverifikasi riwayat akta jual beli di Notaris/PPAT rekanan
            </span>
          </div>
        </div>

        {/* Block 3: Local Community Member Certification */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Sertifikasi Warga &amp; Komunitas Lokal
              </h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Memiliki ikatan emosional dan sosial langsung sebagai warga tetap yang berdomisili di kawasan:
            </p>

            <div className="space-y-2.5 pt-1">
              {communityPillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div key={i} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 rounded-md bg-slate-950 text-purple-400">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-white">{pillar.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed pl-5">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/20 text-[10px] text-purple-300 font-mono flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
            <span>Kelebihan untuk Klien: Rekomendasi jujur tanpa bias komisi</span>
          </div>
        </div>
      </div>

      {/* Code of Ethics Seal Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/20 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 flex-shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">
              Piagam Integritas &amp; Garansi Transparansi Transaksi
            </h4>
            <p className="text-slate-400 text-xs mt-0.5">
              Setiap penawaran properti bebas mark-up harga, dokumen sertifikat diperiksa legalitasnya di BPN, dan transaksi difasilitasi langsung di hadapan Notaris resmi.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 font-semibold flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            <span>Kode Etik AREBI Verified</span>
          </span>
        </div>
      </div>
    </div>
  );
};
