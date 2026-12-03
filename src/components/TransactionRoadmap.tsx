import React from 'react';
import { 
  FileSearch, 
  Eye, 
  ShieldCheck, 
  Handshake, 
  KeyRound, 
  CheckCircle2, 
  Clock, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const TransactionRoadmap: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Kurasi & Konsultasi Bujet',
      subtitle: 'Pra-kualifikasi 15 Menit',
      description: 'Diskusi mendalam mengenai preferensi lokasi, kriteria fisik unit, skema bayar (Hard Cash, KPR, atau Bertahap), serta estimasi biaya tambahan (BPHTB, AJB, PNBP).',
      deliverable: 'Shortlist 3-5 unit properti paling presisi sesuai kriteria',
      icon: FileSearch,
      timeframe: 'Hari ke-1'
    },
    {
      step: '02',
      title: 'Private Unit Tour & Audit Fisik',
      subtitle: 'Survey Terjadwal & Nyaman',
      description: 'Pendampingan langsung inspeksi fisik bangunan (cek struktur, sirkulasi udara, bebas banjir, fasilitas lingkungan cluster, dan orientasi arah hadap mata angin).',
      deliverable: 'Lembar audit kelayakan kondisi fisik & lingkungan unit',
      icon: Eye,
      timeframe: 'Hari ke-2 s/d 4'
    },
    {
      step: '03',
      title: 'Legal Due Diligence BPN & PPAT',
      subtitle: 'Verifikasi Keabsahan 100%',
      description: 'Pengecekan fisik sertifikat asli (SHM/HGB) ke kantor pertanahan BPN, verifikasi status bebas sengketa, validasi IMB/PBG, dan pelunasan PBB 5 tahun terakhir.',
      deliverable: 'Surat Keterangan Pendaftaran Tanah (SKPT) & validasi Notaris',
      icon: ShieldCheck,
      timeframe: 'Hari ke-5 s/d 7'
    },
    {
      step: '04',
      title: 'Negosiasi Wajar & Fasilitasi KPR',
      subtitle: 'Tanpa Mark-Up Harga',
      description: 'Fasilitasi penawaran harga wajar langsung ke pemilik. Bila menggunakan KPR, agen membantu kelengkapan berkas ke bank rekanan untuk mempercepat terbitnya SPK/SPPR.',
      deliverable: 'Surat Pesanan / Perjanjian Pengikatan Jual Beli (PPJB)',
      icon: Handshake,
      timeframe: 'Hari ke-8 s/d 14'
    },
    {
      step: '05',
      title: 'Akad AJB & Serah Terima Kunci',
      subtitle: 'Kepemilikan Sah Secara Hukum',
      description: 'Penandatanganan Akta Jual Beli (AJB) di hadapan Notaris/PPAT, pelunasan, proses balik nama sertifikat, dan penyerahan fisik kunci beserta Berita Acara Serah Terima (BAST).',
      deliverable: 'Sertifikat resmi atas nama pembeli + BAST fisik',
      icon: KeyRound,
      timeframe: 'Hari ke-15+'
    }
  ];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>AEO / Panduan Transaksi Aman &amp; Terstruktur</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Alur 5 Langkah Transaksi Properti Bersama Agen Tunggal
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Menghilangkan keraguan pembeli pertama dengan tahapan terverifikasi, transparan, dan terbebas dari sengketa hukum atau biaya terselubung.
          </p>
        </div>

        <div className="bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 text-xs font-mono self-start lg:self-auto flex items-center space-x-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-300">Rata-rata Waktu Transaksi: <strong>14-25 Hari</strong></span>
        </div>
      </div>

      {/* 5-Step Process Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {steps.map((item, index) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.step}
              className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/50 transition flex flex-col justify-between space-y-3 relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Langkah {item.step}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-900 text-slate-300 group-hover:text-amber-400 group-hover:bg-amber-500/10 transition">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div className="text-[10px] font-mono text-emerald-400 font-semibold mb-1">
                  {item.timeframe}
                </div>

                <h3 className="text-sm font-bold text-white leading-snug">
                  {item.title}
                </h3>
                
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80">
                <span className="text-[10px] uppercase font-mono text-slate-500 block">Output Nyata:</span>
                <span className="text-[11px] font-medium text-slate-300 block mt-0.5 leading-tight">
                  {item.deliverable}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Guarantee Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/30 via-slate-950 to-slate-950 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 text-slate-300">
          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>
            <strong>Jaminan Transaksi:</strong> Uang tanda jadi (UTJ) aman dan dipegang di rekening escrow notaris hingga proses legalitas dinyatakan 100% *clean &amp; clear*.
          </span>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 font-bold whitespace-nowrap">
          Proteksi Hukum Berlapis
        </span>
      </div>
    </div>
  );
};
