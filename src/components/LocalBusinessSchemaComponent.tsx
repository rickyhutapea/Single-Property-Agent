import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Globe, 
  Copy, 
  Check, 
  Sparkles, 
  ExternalLink, 
  ShieldCheck, 
  Tag, 
  Compass, 
  Layers,
  RotateCcw,
  CheckCircle2,
  Share2
} from 'lucide-react';

export const LocalBusinessSchemaComponent: React.FC = () => {
  // Configurable state
  const [agencyName, setAgencyName] = useState('Budi Real Estate Advisory (Sole Agent Specialist)');
  const [agentName, setAgentName] = useState('Budi Santoso, S.T.');
  const [licenseNumber, setLicenseNumber] = useState('AREBI-BPN/2024/0912-ID');
  const [telephone, setTelephone] = useState('+6281234567890');
  const [email, setEmail] = useState('kontak@bsd-properti.id');
  const [websiteUrl, setWebsiteUrl] = useState('https://bsd-properti.id');
  const [priceRange, setPriceRange] = useState('Rp 1.500.000.000 - Rp 18.000.000.000');
  
  // Address & Geo
  const [streetAddress, setStreetAddress] = useState('GOP 9 Wing A, Jl. BSD Grand Boulevard');
  const [city, setCity] = useState('Tangerang Selatan');
  const [region, setRegion] = useState('Banten');
  const [postalCode, setPostalCode] = useState('15345');
  const [countryCode, setCountryCode] = useState('ID');
  const [latitude, setLatitude] = useState('-6.3015');
  const [longitude, setLongitude] = useState('106.6534');
  
  // Opening Hours
  const [weekdayOpen, setWeekdayOpen] = useState('08:30');
  const [weekdayClose, setWeekdayClose] = useState('18:00');
  const [satOpen, setSatOpen] = useState('09:00');
  const [satClose, setSatClose] = useState('17:00');
  const [sunOpen, setSunOpen] = useState('10:00');
  const [sunClose, setSunClose] = useState('15:00');
  const [includeSunday, setIncludeSunday] = useState(true);

  // Service Areas
  const [serviceAreas, setServiceAreas] = useState<string[]>([
    'BSD City',
    'Gading Serpong',
    'Alam Sutera',
    'Bintaro Jaya'
  ]);
  const [newAreaInput, setNewAreaInput] = useState('');

  // Socials
  const [instagram, setInstagram] = useState('https://instagram.com/budi.property.agent');
  const [youtube, setYoutube] = useState('https://youtube.com/@budipropertyshowcase');

  // Copy states
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedRawJson, setCopiedRawJson] = useState(false);

  const handleAddArea = () => {
    if (newAreaInput.trim() && !serviceAreas.includes(newAreaInput.trim())) {
      setServiceAreas([...serviceAreas, newAreaInput.trim()]);
      setNewAreaInput('');
    }
  };

  const handleRemoveArea = (area: string) => {
    setServiceAreas(serviceAreas.filter(a => a !== area));
  };

  // Construct valid Schema.org RealEstateAgent (subtype of LocalBusiness)
  const schemaObject = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${websiteUrl}/#realestateagent`,
    "name": agencyName,
    "image": `${websiteUrl}/wp-content/uploads/agency-hero-office.jpg`,
    "url": websiteUrl,
    "telephone": telephone,
    "email": email,
    "priceRange": priceRange,
    "license": licenseNumber,
    "founder": {
      "@type": "Person",
      "name": agentName,
      "jobTitle": "Principal Sole Property Agent",
      "sameAs": [instagram, youtube].filter(Boolean)
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": streetAddress,
      "addressLocality": city,
      "addressRegion": region,
      "postalCode": postalCode,
      "addressCountry": countryCode
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": parseFloat(latitude) || -6.3015,
      "longitude": parseFloat(longitude) || 106.6534
    },
    "areaServed": serviceAreas.map(area => ({
      "@type": "AdministrativeArea",
      "name": area
    })),
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": weekdayOpen,
        "closes": weekdayClose
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": satOpen,
        "closes": satClose
      },
      ...(includeSunday ? [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": sunOpen,
        "closes": sunClose
      }] : [])
    ],
    "currenciesAccepted": "IDR",
    "paymentAccepted": "KPR Bank, Cash Keras, Cash Bertahap",
    "sameAs": [instagram, youtube].filter(Boolean)
  };

  const jsonString = JSON.stringify(schemaObject, null, 2);
  const scriptTagString = `<script type="application/ld+json">\n${jsonString}\n</script>`;

  const handleCopyScript = () => {
    navigator.clipboard.writeText(scriptTagString);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonString);
    setCopiedRawJson(true);
    setTimeout(() => setCopiedRawJson(false), 2500);
  };

  const handleResetDefaults = () => {
    setAgencyName('Budi Real Estate Advisory (Sole Agent Specialist)');
    setAgentName('Budi Santoso, S.T.');
    setLicenseNumber('AREBI-BPN/2024/0912-ID');
    setTelephone('+6281234567890');
    setEmail('kontak@bsd-properti.id');
    setStreetAddress('GOP 9 Wing A, Jl. BSD Grand Boulevard');
    setCity('Tangerang Selatan');
    setRegion('Banten');
    setPostalCode('15345');
    setLatitude('-6.3015');
    setLongitude('106.6534');
    setServiceAreas(['BSD City', 'Gading Serpong', 'Alam Sutera', 'Bintaro Jaya']);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-6 shadow-xl">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Local SEO &amp; Google Maps Entity Optimizer</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            LocalBusiness / RealEstateAgent Schema Generator
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Hasilkan Schema JSON-LD berstandar <strong>Schema.org/RealEstateAgent</strong> yang mencakup jam operasional, koordinat presisi (Lat/Long), serta cakupan area layanan (Service Area) untuk mendominasi Google Maps Local Pack &amp; Google Knowledge Graph.
          </p>
        </div>

        <div className="flex items-center space-x-2 self-start lg:self-auto">
          <button
            onClick={handleResetDefaults}
            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-800 transition cursor-pointer flex items-center space-x-1"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span>Reset Default</span>
          </button>

          <a
            href="https://search.google.com/test/rich-results"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-950 hover:bg-slate-900 text-amber-400 border border-amber-500/30 transition flex items-center space-x-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Uji di Google Rich Results</span>
          </a>
        </div>
      </div>

      {/* Two Column Layout: Editor Controls (Left) & Live JSON-LD Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Customizer */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <Building2 className="w-4 h-4 text-amber-400" />
                <span>1. Profil Agen &amp; Legalitas Usaha</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Verified Entity
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Nama Brand / Bisnis Agen:</label>
                <input
                  type="text"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Nama Agen Principal:</label>
                  <input
                    type="text"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Nomor Lisensi AREBI / SIU-P4:</label>
                  <input
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Nomor Telepon / WA:</label>
                  <input
                    type="text"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Email Resmi:</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Address & Geo Coordinates */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>2. Alamat Fisik &amp; Geo-Coordinates (Lat/Long)</span>
              </span>
              <span className="text-[10px] font-mono text-amber-400">Google Maps Match</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Alamat Kantor / Kantor Pemasaran:</label>
                <input
                  type="text"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Kota / Kab:</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Provinsi:</label>
                  <input
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Kode Pos:</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div>
                  <label className="block text-slate-300 mb-1 font-mono text-[11px]">Latitude (Garis Lintang):</label>
                  <input
                    type="text"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="-6.3015"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-amber-400 font-mono text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-mono text-[11px]">Longitude (Garis Bujur):</label>
                  <input
                    type="text"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="106.6534"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-amber-400 font-mono text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Opening Hours & Service Area */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>3. Jam Operasional &amp; Service Area</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">OpeningHoursSpecification</span>
            </div>

            <div className="space-y-3 text-xs">
              {/* Weekday Hours */}
              <div className="grid grid-cols-3 gap-2 items-center">
                <span className="text-slate-300 font-medium">Senin - Jumat:</span>
                <input
                  type="time"
                  value={weekdayOpen}
                  onChange={(e) => setWeekdayOpen(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-center font-mono"
                />
                <input
                  type="time"
                  value={weekdayClose}
                  onChange={(e) => setWeekdayClose(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-center font-mono"
                />
              </div>

              {/* Saturday Hours */}
              <div className="grid grid-cols-3 gap-2 items-center">
                <span className="text-slate-300 font-medium">Sabtu:</span>
                <input
                  type="time"
                  value={satOpen}
                  onChange={(e) => setSatOpen(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-center font-mono"
                />
                <input
                  type="time"
                  value={satClose}
                  onChange={(e) => setSatClose(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-center font-mono"
                />
              </div>

              {/* Sunday Hours */}
              <div className="grid grid-cols-3 gap-2 items-center">
                <div className="flex items-center space-x-1.5">
                  <input
                    type="checkbox"
                    id="sun-toggle"
                    checked={includeSunday}
                    onChange={(e) => setIncludeSunday(e.target.checked)}
                    className="accent-amber-500 rounded"
                  />
                  <label htmlFor="sun-toggle" className="text-slate-300 font-medium cursor-pointer">
                    Minggu:
                  </label>
                </div>
                {includeSunday ? (
                  <>
                    <input
                      type="time"
                      value={sunOpen}
                      onChange={(e) => setSunOpen(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-center font-mono"
                    />
                    <input
                      type="time"
                      value={sunClose}
                      onChange={(e) => setSunClose(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 text-center font-mono"
                    />
                  </>
                ) : (
                  <span className="col-span-2 text-slate-500 italic text-[11px]">Tutup / Hanya Janji Temu</span>
                )}
              </div>

              {/* Service Areas */}
              <div className="pt-2 border-t border-slate-800/80">
                <label className="block text-slate-400 mb-1.5 font-medium">Wilayah Layanan Properti (Service Area):</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 border border-slate-800 flex items-center space-x-1.5 text-[11px]"
                    >
                      <span>{area}</span>
                      <button
                        onClick={() => handleRemoveArea(area)}
                        className="text-slate-500 hover:text-rose-400 font-bold ml-1 cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newAreaInput}
                    onChange={(e) => setNewAreaInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddArea()}
                    placeholder="Tambah area (misal: Karawaci, PIK 2)..."
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={handleAddArea}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs cursor-pointer"
                  >
                    + Tambah
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Generated Code & Implementation Instructions */}
        <div className="lg:col-span-6 space-y-4 flex flex-col">
          {/* JSON-LD Preview Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-white">JSON-LD Output: Schema.org/RealEstateAgent</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopyJson}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition cursor-pointer"
                  >
                    {copiedRawJson ? 'JSON Tersalin!' : 'Copy Raw JSON'}
                  </button>
                  <button
                    onClick={handleCopyScript}
                    className="px-3.5 py-1 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center space-x-1 cursor-pointer shadow-md shadow-amber-500/20"
                  >
                    {copiedScript ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Script Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Tag &lt;script&gt;</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code display */}
              <div className="mt-3 overflow-x-auto max-h-[500px] overflow-y-auto bg-slate-950 rounded-xl p-3 border border-slate-900 font-mono text-[11px] text-slate-300 leading-relaxed scrollbar-thin">
                <pre>
                  <code>{scriptTagString}</code>
                </pre>
              </div>
            </div>

            {/* Implementation Guide */}
            <div className="pt-3 border-t border-slate-900 text-xs text-slate-400 space-y-2">
              <div className="flex items-center space-x-1.5 text-amber-400 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Rekomendasi Penempatan di WordPress:</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                1. Letakkan kode ini di header halaman beranda (Homepage) via plugin Header Footer Code Manager (HFCM) atau filter <code>wp_head</code>.<br/>
                2. Di Google Business Profile (GBP), pastikan nama bisnis, nomor telepon, dan jam buka <strong>100% konsisten</strong> dengan data schema ini untuk validasi NAP (Name, Address, Phone) citation yang solid.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
