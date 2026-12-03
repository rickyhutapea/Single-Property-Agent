import React, { useState } from 'react';
import { X, Copy, Check, Download, FileText } from 'lucide-react';
import { PHP_CPT_CODE, GOOGLE_APPS_SCRIPT_CODE, SCHEMA_REAL_ESTATE_AGENT, SCHEMA_SINGLE_FAMILY_RESIDENCE } from '../data/blueprintData';

interface FullExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FullExportModal: React.FC<FullExportModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullMarkdownDoc = `# BLUEPRINT TEKNIS WEBSITE AGEN TUNGGAL PROPERTI (SOLE PROPERTY AGENT)
**Teknologi:** WordPress · Elementor Containers · CPT & ACF · Google Apps Script CRM · AppSheet · Advanced SEO/GEO

---

## 1. INFORMATION ARCHITECTURE & SITEMAP (FLAT STRUCTURE)
- **Hierarki Datar (Max 2-3 Klik Crawl Depth):**
  - Beranda (Home): \`/\` [Priority 1.0, Daily] - Personal branding, featured exclusives, direct WA CTA.
  - Katalog Properti: \`/properti/\` [Priority 0.9, Daily] - Filterable taxonomy (Tipe, Lokasi, Harga, Status).
  - Single Listing: \`/properti/%postname%/\` [Priority 0.8, Weekly] - Halaman konversi utama (KPR, SHM checklist, sticky lead form).
  - Area Spesialisasi: \`/lokasi/%area-slug%/\` [Priority 0.8, Weekly] - Local SEO cluster (e.g. BSD City, Gading Serpong).
  - Tentang Agen: \`/tentang-agen/\` [Priority 0.7, Monthly] - E-E-A-T authority (AREBI, SIU-P4, track record).
  - Edukasi & Market Insights: \`/edukasi-properti/\` [Priority 0.7, Weekly] - Top-of-funnel AEO/GEO guides.
  - Hubungi & Konsultasi: \`/kontak/\` [Priority 0.6, Monthly] - Survey booking & office map.
  - Titip Jual: \`/titip-jual-properti/\` [Priority 0.7, Monthly] - Vendor lead generation.

---

## 2. ELEMENTOR UI/UX & CONTAINER HIERARCHY
### Home Page:
- \`<header class="site-header">\` -> Sticky Flex Container, Navigation & WhatsApp Direct.
- \`<section class="hero-section">\` -> Semantic H1: "Spesialis Properti Eksklusif [Nama Kota/Area] – Agen Tunggal Berlisensi".
- \`<section class="featured-listings">\` -> H2: "Listing Pilihan Eksklusif", Loop Grid Container (3 Cols Desktop, 1 Col Mobile).
- \`<section class="agent-authority">\` -> H2: "Mengapa Memilih Agen Tunggal?", 3-column Flex container.
- \`<section class="service-areas">\` -> H2: "Jelajahi Berdasarkan Kawasan Favorit", Grid taxonomy.
- \`<section class="lead-magnet-cta">\` -> H2: "Titip Jual Properti Anda Bersama Kami".
- \`<footer class="site-footer">\` -> Legal credentials, SIU-P4, copyright.

### Single Property Listing:
- \`<article id="property-[ID]" class="single-property-layout">\`
  - \`<nav aria-label="Breadcrumb">\` -> Breadcrumb Bar
  - \`<header class="listing-header">\` -> H1: Title, Status Badge, Certificate (SHM), Price
  - \`<section class="gallery-container">\` -> Asymmetrical Photo Grid + 360 Virtual Tour
  - \`<div class="two-column-split">\`
    - Left Column (70%):
      - \`<section class="specs-grid">\` -> LT (m²), LB (m²), KT, KM, Carport, Listrik
      - \`<section class="property-content">\` -> H2: "Deskripsi Lengkap Unit"
      - \`<section class="legal-badge-card">\` -> H3: "Status Legalitas & Kelengkapan Dokumen" (SHM, PBG, PBB)
      - \`<section class="location-details">\` -> H3: "Aksesibilitas & Jaminan Bebas Banjir"
      - \`<section class="kpr-simulation">\` -> Interactive KPR Calculation Widget
    - Right Column (30% Sticky \`<aside class="sticky-lead-sidebar">\`):
      - Agent Identity Card
      - Dynamic Direct WhatsApp CTA Button
      - Elementor Lead Capture Form (Nama, WA, Opsi KPR/Cash, Tanggal Survey)

---

## 3. DYNAMIC LISTING DATABASE (CPT & ACF)
### CPT: \`properti\`
- Taxonomies: \`tipe_properti\`, \`lokasi_area\`, \`status_transaksi\`
- Supports: \`title\`, \`editor\`, \`thumbnail\`, \`excerpt\`, \`revisions\`
- Rewrite Slug: \`properti\`

### Essential ACF Fields:
- \`property_id\` (Text, e.g. PRP-0102)
- \`property_price\` (Number, e.g. 2850000000)
- \`property_price_display\` (Text, e.g. "Rp 2,85 Miliar")
- \`land_area\` (Number, m²)
- \`building_area\` (Number, m²)
- \`bedrooms\` (Number)
- \`bathrooms\` (Number)
- \`carport\` (Number)
- \`certificate_type\` (Select: SHM, HGB, Strata, Girik)
- \`property_status\` (Select: Tersedia, Under Offer, Terjual, Disewa)
- \`google_maps_coordinates\` (Text: Lat, Long)
- \`flood_risk_level\` (Select: 100% Bebas Banjir)
- \`virtual_tour_url\` (URL)

---

## 4. CUSTOM CSS & TAILWIND INTEGRATION
\`\`\`css
/* Mobile-First Breakpoints */
.property-listing-card {
  display: flex;
  flex-direction: column;
  background-color: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.property-listing-card:hover {
  transform: translateY(-6px);
  border-color: rgba(245, 158, 11, 0.5);
}
@media (min-width: 640px) {
  .loop-grid-container { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
}
@media (min-width: 1024px) {
  .loop-grid-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
}
\`\`\`

---

## 5. CRM INTEGRATION & LEAD MANAGEMENT
### Dynamic WhatsApp API URL:
\`https://wa.me/6281234567890?text=Halo%20Budi,%20saya%20tertarik%20dengan%20properti%20[Title]%20(ID:%20[ID]).%20Apakah%20unit%20masih%20tersedia%20dan%20bisa%20jadwalkan%20survey?\`

### Google Apps Script Webhook:
Menerima payload Elementor Forms via \`doPost(e)\`, otomatis mencatat baris baru di Google Sheets, menormalkan nomor WA ke format 62, serta mengirim notifikasi Telegram instan ke HP agen.

### AppSheet Optimization:
- Kolom WhatsApp tipe \`Phone\` -> One-Tap Call & Chat WA
- Kolom \`Lead_Status\` tipe \`Enum\` -> Visual pipeline
- Kolom \`Survey_Date\` -> Kalender janji temu mobile

---

## 6. ADVANCED SEO, GEO & AEO STRATEGY
### Schema.org:
- \`RealEstateAgent\` (LocalBusiness, GeoCoordinates, AreaServed, AREBI/SIU-P4 credential)
- \`SingleFamilyResidence\` (Address, LotSize, FloorSize, Bed/Bath, Offers Price IDR, Bebas Banjir Amenity)

### Direct Answer First Content Architecture:
1. Legalitas SHM & IMB/PBG On-hand
2. Simulasi KPR (DP 15%, Angsuran per bulan, Bank Rekanan)
3. Jaminan Bebas Banjir 10 Tahun & Elevasi
4. Waktu Tempuh Tol & KRL (Menit & KM)

### GSC & Sitemap Checklist:
- Include: \`properti\`, \`lokasi_area\`
- Exclude: Tags, Author, Date archives
- Monitor: Core Web Vitals LCP < 2.5s via LiteSpeed/Redis cPanel.
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullMarkdownDoc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([fullMarkdownDoc], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Sole-Property-Agent-Technical-Blueprint.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">
              Export Full Technical Blueprint (Markdown Format)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 flex-1 overflow-y-auto bg-slate-950/70">
          <pre className="font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
            {fullMarkdownDoc}
          </pre>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-4 border-t border-slate-800 bg-slate-900">
          <span className="text-xs text-slate-400">
            Termasuk seluruh 6 pilar, cuplikan kode PHP, Apps Script, dan Schema.org JSON-LD.
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 transition flex items-center space-x-1.5 cursor-pointer border border-slate-700"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Dokumen</span>
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer shadow-md shadow-amber-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Download File .MD</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
