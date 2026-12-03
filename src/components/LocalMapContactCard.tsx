import React from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  MessageCircle, 
  Navigation, 
  ShieldCheck, 
  Building2, 
  ExternalLink,
  Calendar
} from 'lucide-react';

export const LocalMapContactCard: React.FC = () => {
  const officeNAP = {
    name: 'Budi Real Estate Advisory (Kantor Pemasaran Agen Tunggal)',
    street: 'GOP 9 Wing A, Lantai Dasar, Kawasan Green Office Park',
    addressLocality: 'Jl. BSD Grand Boulevard, Sampora, Cisauk',
    addressRegion: 'Tangerang Selatan, Banten',
    postalCode: '15345',
    phone: '+62 812-3456-7890',
    email: 'halo@budiproperti.com',
    coordinates: {
      lat: -6.3015,
      lng: 106.6534
    },
    googleMapsUrl: 'https://maps.google.com/?q=-6.3015,106.6534'
  };

  const handleOpenMaps = () => {
    window.open(officeNAP.googleMapsUrl, '_blank');
  };

  const handleScheduleMeeting = () => {
    const text = encodeURIComponent('Halo Budi, saya ingin menjadwalkan janji temu konsultasi tatap muka di kantor marketing GOP 9 BSD City untuk membahas pembelian/penjualan properti.');
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Local 3-Pack SEO &amp; Verified Physical Office NAP</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Kunjungi Kantor Pemasaran &amp; Konsultasi Langsung
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Kehadiran kantor fisik di jantung distrik bisnis BSD City memastikan transparansi, keamanan berkas legalitas dokumen asli, dan kemudahan konsultasi tatap muka.
          </p>
        </div>

        <button
          onClick={handleScheduleMeeting}
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center space-x-2 self-start lg:self-auto cursor-pointer shadow-md shadow-amber-500/20"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Jadwalkan Janji Temu Tatap Muka</span>
        </button>
      </div>

      {/* Grid: Map Visualizer on Left, NAP & Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Stylized Map Card Simulation */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          {/* Subtle Map Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Map Landmarks Simulated Overlay */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center space-x-1.5">
                <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                <span>Radius 500m dari The Breeze &amp; Digital Hub</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                {officeNAP.coordinates.lat}, {officeNAP.coordinates.lng}
              </span>
            </div>

            {/* Central Office Pin */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30 max-w-sm backdrop-blur-sm shadow-xl">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">
                    {officeNAP.name}
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {officeNAP.street}, {officeNAP.addressLocality}
                  </p>
                  <div className="mt-2 flex items-center space-x-2">
                    <span className="inline-flex items-center text-[10px] text-emerald-400 font-mono font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse" />
                      Kantor Buka (Siap Menerima Tamu)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Actions inside map */}
          <div className="relative z-10 pt-4 flex items-center justify-between">
            <button
              onClick={handleOpenMaps}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-emerald-400 transition flex items-center space-x-1.5 cursor-pointer shadow"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka di Google Maps Langsung</span>
            </button>
            <span className="text-[11px] text-slate-500 font-mono">
              Tersedia Parkir Khusus Tamu
            </span>
          </div>
        </div>

        {/* Right: Verified NAP & Operational Hours */}
        <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1">
              Alamat Lengkap &amp; Kontak Resmi:
            </span>
            <div className="space-y-2 text-slate-300">
              <p className="leading-relaxed">
                <strong className="text-white">GOP 9 Wing A Lantai Dasar</strong><br />
                Jl. BSD Grand Boulevard, Sampora, Cisauk, Tangerang Selatan, Banten 15345
              </p>
              <div className="pt-1 flex flex-col space-y-1 font-mono text-[11px]">
                <a href={`tel:${officeNAP.phone}`} className="hover:text-amber-400 transition flex items-center space-x-2 text-slate-300">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>{officeNAP.phone}</span>
                </a>
                <a href={`mailto:${officeNAP.email}`} className="hover:text-amber-400 transition flex items-center space-x-2 text-slate-300">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>{officeNAP.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-2 flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Jam Buka &amp; Layanan Konsultasi:</span>
            </span>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-slate-300">
                <span>Senin - Jumat:</span>
                <span className="text-white font-bold">08:30 - 18:00 WIB</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Sabtu:</span>
                <span className="text-white font-bold">09:00 - 17:00 WIB</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Minggu &amp; Libur Nasional:</span>
                <span className="text-amber-400 font-semibold">Khusus Janji Temu Survey</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Dokumen sertifikat asli diperiksa hanya di ruang pertemuan resmi notaris/kantor.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
