import { SitemapNode, ElementorContainerNode, AcfField } from '../types';

export const SITEMAP_PAGES: SitemapNode[] = [
  {
    id: 'p-home',
    title: 'Beranda (Home Page)',
    slug: '/',
    depth: 0,
    semanticRole: 'Landing Page & Brand Authority Hub',
    leadPotential: 'High',
    indexingPriority: 1.0,
    changeFreq: 'daily',
    description: 'High-converting entry point with agent value proposition, curated primary listings, interactive search, testimonials, and direct WhatsApp trigger.',
    schemaType: 'RealEstateAgent, WebSite'
  },
  {
    id: 'p-catalog',
    title: 'Katalog Properti (Property Archive)',
    slug: '/properti/',
    depth: 1,
    semanticRole: 'Faceted Property Search & Hub Archive',
    leadPotential: 'High',
    indexingPriority: 0.9,
    changeFreq: 'daily',
    description: 'Filterable listing directory based on CPT taxonomy (Lokasi, Tipe, Harga, Status: Dijual/Disewa). Optimized for fast browsing and indexing.',
    schemaType: 'CollectionPage'
  },
  {
    id: 'p-single',
    title: 'Halaman Detail Properti (Single Listing)',
    slug: '/properti/%postname%/',
    depth: 2,
    semanticRole: 'Primary Lead Conversion Page',
    leadPotential: 'High',
    indexingPriority: 0.8,
    changeFreq: 'weekly',
    description: 'Deep dive property page containing full ACF specs, photo gallery, legal status checklist (SHM/HGB), KPR simulation, Google Maps, and dynamic WhatsApp CTA.',
    schemaType: 'SingleFamilyResidence / RealEstateListing'
  },
  {
    id: 'p-area',
    title: 'Area Spesialisasi (Neighborhood Taxonomy)',
    slug: '/lokasi/%area-slug%/',
    depth: 2,
    semanticRole: 'Local SEO Geo-Targeted Hub',
    leadPotential: 'Medium',
    indexingPriority: 0.8,
    changeFreq: 'weekly',
    description: 'Geo-targeted clusters (e.g. BSD City, Bintaro, Jaksel, Surabaya Barat) capturing "Rumah Dijual di [Area]" high-intent search queries.',
    schemaType: 'Place, RealEstateAgent'
  },
  {
    id: 'p-about',
    title: 'Tentang Agen (About Sole Agent)',
    slug: '/tentang-agen/',
    depth: 1,
    semanticRole: 'E-E-A-T Credibility & Legal Licensing',
    leadPotential: 'Medium',
    indexingPriority: 0.7,
    changeFreq: 'monthly',
    description: 'Personal brand authority highlighting SIU-P4 license, AREBI membership, transaction track records, client guarantees, and exclusive listing representation benefits.',
    schemaType: 'AboutPage, Person, RealEstateAgent'
  },
  {
    id: 'p-insights',
    title: 'Edukasi & Market Insights (Blog)',
    slug: '/edukasi-properti/',
    depth: 1,
    semanticRole: 'Top-of-Funnel Organic & GEO/AEO Content',
    leadPotential: 'Medium',
    indexingPriority: 0.7,
    changeFreq: 'weekly',
    description: 'Long-tail guides addressing real-estate legalities (SHM vs HGB, AJB, BPHTB), KPR approval tactics, and market price trend reports.',
    schemaType: 'Blog, ItemList'
  },
  {
    id: 'p-contact',
    title: 'Hubungi & Konsultasi (Contact)',
    slug: '/kontak/',
    depth: 1,
    semanticRole: 'Direct Contact & Office Map',
    leadPotential: 'High',
    indexingPriority: 0.6,
    changeFreq: 'monthly',
    description: 'Private survey scheduling, office coordinate map, official phone numbers, and consultation inquiry form.',
    schemaType: 'ContactPage'
  },
  {
    id: 'p-valuation',
    title: 'Titip Jual Properti (Vendor Lead Gen)',
    slug: '/titip-jual-properti/',
    depth: 1,
    semanticRole: 'Seller Acquisition Funnel',
    leadPotential: 'High',
    indexingPriority: 0.7,
    changeFreq: 'monthly',
    description: 'Landing page dedicated to property owners wanting sole agent exclusivity: Free comparative market analysis (CMA) and legal advisory.',
    schemaType: 'Service'
  }
];

export const ELEMENTOR_HOME_CONTAINERS: ElementorContainerNode = {
  id: 'home-root',
  title: 'Page Wrapper',
  tag: '<main id="content">',
  type: 'flex-col',
  notes: 'Main content landmark wrapping all sections',
  children: [
    {
      id: 'h-hero',
      title: 'Hero Container (Flexbox Row/Col Wrap)',
      tag: '<section class="hero-section">',
      type: 'flex-col',
      justification: 'center',
      alignment: 'center',
      gap: '24px',
      notes: 'Contains primary H1, value proposition badge, fast search filter bar, and social proof numbers.',
      children: [
        {
          id: 'h-hero-heading',
          title: 'Hero Copy & Badges Container',
          tag: '<div class="hero-header-block">',
          type: 'flex-col',
          notes: 'Semantic H1: "Spesialis Properti Eksklusif [Nama Kota/Area] – Solusi Jual Beli Aman Bersama Agen Tunggal Berlisensi"'
        },
        {
          id: 'h-hero-search',
          title: 'Faceted Quick Search Filter Container',
          tag: '<form class="quick-search-box">',
          type: 'flex-row',
          gap: '12px',
          notes: 'Dropdown filters for Tipe Properti, Range Harga, and Lokasi with instant search button to /properti/'
        }
      ]
    },
    {
      id: 'h-featured',
      title: 'Featured Exclusive Listings (Loop Grid Container)',
      tag: '<section class="featured-listings">',
      type: 'grid',
      gap: '24px',
      notes: 'Contains semantic H2 ("Listing Unggulan & Eksklusif"), category filter tabs, and Elementor Loop Grid referencing CPT properti with meta query (is_featured = 1).',
      children: [
        {
          id: 'h-featured-header',
          title: 'Section Heading & Subtitle',
          tag: '<header class="section-title">',
          type: 'flex-col',
          notes: 'H2: "Properti Pilihan Paling Diminati" with direct view all link'
        },
        {
          id: 'h-featured-grid',
          title: 'Loop Grid Container (3 Columns Desktop, 1 Col Mobile)',
          tag: '<div class="loop-grid-container">',
          type: 'grid',
          notes: 'Dynamic Elementor Loop Item Template rendering the Custom CSS/Tailwind listing card'
        }
      ]
    },
    {
      id: 'h-agent-trust',
      title: 'Sole Agent Authority & Credibility Section',
      tag: '<section class="agent-authority">',
      type: 'flex-row',
      gap: '36px',
      notes: 'Contains semantic H2 ("Mengapa Percaya pada Agen Tunggal?"), portrait photo with license badge (AREBI, SIU-P4), track record counter, and personalized commitment.',
      children: [
        {
          id: 'h-agent-img',
          title: 'Agent Photo & Certifications',
          tag: '<div class="agent-media-card">',
          type: 'flex-col',
          notes: 'Optimized WebP image with floating badge: "100% Legalitas Terverifikasi"'
        },
        {
          id: 'h-agent-bio',
          title: 'Agent Credentials & Track Record Details',
          tag: '<div class="agent-copy-block">',
          type: 'flex-col',
          notes: 'H3 bullet points: Pendampingan Notaris, Analisis Harga Pasar (CMA), Negosiasi Transparan Tanpa Mark-up'
        }
      ]
    },
    {
      id: 'h-location-matrix',
      title: 'Area Coverage Grid',
      tag: '<section class="service-areas">',
      type: 'grid',
      gap: '16px',
      notes: 'H2: "Jelajahi Berdasarkan Kawasan Favorit". 4-card grid linking directly to taxonomy archives (e.g. BSD City, Serpong, Jaksel).'
    },
    {
      id: 'h-cta-valuation',
      title: 'Lead Magnet CTA Banner (Titip Jual / Konsultasi)',
      tag: '<section class="lead-magnet-cta">',
      type: 'flex-row',
      justification: 'space-between',
      alignment: 'center',
      notes: 'H2: "Punya Properti Ingin Cepat Terjual dengan Harga Terbaik?" + Instant WhatsApp Consultation CTA button'
    },
    {
      id: 'h-faq-accordion',
      title: 'AEO Property FAQ & Knowledge Base (Elementor Nested Accordion)',
      tag: '<section id="faq-section" class="property-faq-container">',
      type: 'flex-col',
      gap: '16px',
      notes: 'Elementor Nested Accordion widget containing buyer/seller questions with semantic <h3> titles, expand/collapse chevron animation, and synchronized Schema.org/FAQPage JSON-LD markup.',
      children: [
        {
          id: 'h-faq-header',
          title: 'FAQ Header & AEO Direct Answer Lead',
          tag: '<header class="faq-header-block">',
          type: 'flex-col',
          notes: 'H2: "Pertanyaan Umum & Panduan Transaksi Properti" with entity citation description'
        },
        {
          id: 'h-faq-items',
          title: 'Nested Accordion Item Containers (Flexbox)',
          tag: '<div class="elementor-accordion" role="region">',
          type: 'flex-col',
          gap: '12px',
          notes: 'Configured with Active Icon (chevron-up) and Inactive Icon (chevron-down), smooth height transition, and automated FAQPage structured data injection.'
        }
      ]
    }
  ]
};

export const ELEMENTOR_SINGLE_CONTAINERS: ElementorContainerNode = {
  id: 'single-root',
  title: 'Single Property Post Wrapper',
  tag: '<article id="property-[ID]" class="single-property-layout">',
  type: 'flex-col',
  notes: 'Root container for single listing template with Schema.org SingleFamilyResidence context',
  children: [
    {
      id: 's-breadcrumb',
      title: 'Breadcrumb Navigation Bar',
      tag: '<nav aria-label="Breadcrumb" class="breadcrumbs-container">',
      type: 'flex-row',
      gap: '8px',
      notes: 'Home > Properti > [Kategori/Area] > [Judul Properti]. Boosts internal crawl hierarchy.'
    },
    {
      id: 's-header',
      title: 'Listing Title & Quick Meta Container',
      tag: '<header class="listing-header">',
      type: 'flex-row',
      justification: 'space-between',
      alignment: 'flex-start',
      notes: 'Contains H1 (Dynamic Post Title), Property ID badge (e.g. ID: PRP-089), Status tag (Dijual / Ready), and Certificate badge (SHM).',
      children: [
        {
          id: 's-header-left',
          title: 'Title & Location Subtext',
          tag: '<div class="title-meta">',
          type: 'flex-col',
          notes: 'H1 element mapped to Post Title + ACF Location string'
        },
        {
          id: 's-header-price',
          title: 'Price Display & Period Badge',
          tag: '<div class="price-badge-container">',
          type: 'flex-col',
          alignment: 'flex-end',
          notes: 'ACF property_price mapped to large display typography (e.g., Rp 3,85 Miliar)'
        }
      ]
    },
    {
      id: 's-gallery',
      title: 'Media Hero Gallery Container (Grid/Flex)',
      tag: '<section class="gallery-container">',
      type: 'grid',
      gap: '12px',
      notes: 'Modern asymmetrical photo grid (1 large featured photo on left, 4 smaller thumbnails on right) + Virtual 360 Tour trigger button.'
    },
    {
      id: 's-body-split',
      title: 'Main Content & Sticky Sidebar Container',
      tag: '<div class="two-column-split">',
      type: 'flex-row',
      gap: '32px',
      notes: 'Desktop 70% Left Content Column : 30% Sticky Lead Conversion Sidebar',
      children: [
        {
          id: 's-col-left',
          title: 'Left Column (Specs, Description, Legal, KPR)',
          tag: '<div class="main-details-column">',
          type: 'flex-col',
          gap: '24px',
          notes: 'Structured data rich content',
          children: [
            {
              id: 's-specs-bar',
              title: 'Key Specifications Strip',
              tag: '<section class="specs-grid">',
              type: 'grid',
              notes: 'Grid of 6 items: Luas Tanah (m²), Luas Bangunan (m²), Kamar Tidur, Kamar Mandi, Carport, Daya Listrik.'
            },
            {
              id: 's-description',
              title: 'Detailed Copy & Features',
              tag: '<section class="property-content">',
              type: 'flex-col',
              notes: 'H2: "Deskripsi Lengkap Unit", Post Content widget, bulleted interior & exterior features.'
            },
            {
              id: 's-legality',
              title: 'Legalitas & Dokumen Verification Box',
              tag: '<section class="legal-badge-card">',
              type: 'flex-col',
              notes: 'H3: "Status Legalitas & Kelengkapan Dokumen" (Checklist: SHM On Hand, IMB/PBG Terbit, PBB Lunas, Siap AJB).'
            },
            {
              id: 's-location-map',
              title: 'Map Coordinates & Neighborhood Access',
              tag: '<section class="location-details">',
              type: 'flex-col',
              notes: 'H3: "Aksesibilitas & Fasilitas Sekitar" (Estimasi Waktu: 5 mnt ke Pintu Tol, 8 mnt ke Stasiun, Jaminan Bebas Banjir).'
            },
            {
              id: 's-kpr-calc',
              title: 'KPR Financing Simulation Widget',
              tag: '<section class="kpr-simulation">',
              type: 'flex-col',
              notes: 'Interactive slider for DP 10-20% and Tenor 10-20 tahun with monthly installment estimate.'
            }
          ]
        },
        {
          id: 's-col-right',
          title: 'Sticky Sidebar (Agent Card & Lead Capture Form)',
          tag: '<aside class="sticky-lead-sidebar">',
          type: 'flex-col',
          gap: '16px',
          notes: 'Position: sticky, top: 100px. High-converting interaction point.',
          children: [
            {
              id: 's-agent-badge',
              title: 'Agent Identity Card',
              tag: '<div class="sole-agent-card">',
              type: 'flex-row',
              gap: '12px',
              notes: 'Agent avatar, Verified Sole Agent badge, direct contact buttons'
            },
            {
              id: 's-cta-wa',
              title: 'Dynamic Direct WhatsApp CTA Button',
              tag: '<a class="whatsapp-direct-btn">',
              type: 'flex-row',
              notes: 'Dynamic URL pre-populating Property Title, ID, and requesting survey schedule'
            },
            {
              id: 's-survey-form',
              title: 'Elementor Lead Capture Form Widget',
              tag: '<div class="elementor-form-wrapper">',
              type: 'flex-col',
              notes: 'Fields: Nama Lengkap, No. WhatsApp, Metode Pembayaran (KPR/Cash), Rencana Jadwal Survey, Hidden Property_ID & Title. Webhook action configured.'
            }
          ]
        }
      ]
    }
  ]
};

export const ACF_FIELDS: AcfField[] = [
  {
    name: 'property_id',
    key: 'field_property_id',
    type: 'text',
    label: 'ID Properti (Unique Code)',
    instructions: 'Kode unik listing untuk pencocokan CRM & WhatsApp (misal: PRP-0102)',
    required: true,
    elementorDynamicTag: 'ACF Field > property_id (Text)',
    exampleValue: 'PRP-0102'
  },
  {
    name: 'property_price',
    key: 'field_property_price',
    type: 'number',
    label: 'Harga Properti (Angka Nominal)',
    instructions: 'Simpan hanya nominal murni angka (misal: 2850000000) untuk keperluan sort & filter query',
    required: true,
    elementorDynamicTag: 'ACF Field > property_price (Formatted via custom filter or Display helper)',
    exampleValue: '2850000000'
  },
  {
    name: 'property_price_display',
    key: 'field_property_price_display',
    type: 'text',
    label: 'Label Harga Tampilan',
    instructions: 'Format teks ramah pengguna (misal: Rp 2,85 Miliar / Nego)',
    required: true,
    elementorDynamicTag: 'ACF Field > property_price_display',
    exampleValue: 'Rp 2,85 Miliar'
  },
  {
    name: 'land_area',
    key: 'field_land_area',
    type: 'number',
    label: 'Luas Tanah (m²)',
    instructions: 'Luas tanah murni angka. Dalam Elementor, tambahkan akhiran " m²"',
    required: true,
    elementorDynamicTag: 'ACF Field > land_area [Suffix: " m²"]',
    exampleValue: '120'
  },
  {
    name: 'building_area',
    key: 'field_building_area',
    type: 'number',
    label: 'Luas Bangunan (m²)',
    instructions: 'Luas bangunan murni angka. Dalam Elementor, tambahkan akhiran " m²"',
    required: true,
    elementorDynamicTag: 'ACF Field > building_area [Suffix: " m²"]',
    exampleValue: '150'
  },
  {
    name: 'bedrooms',
    key: 'field_bedrooms',
    type: 'number',
    label: 'Kamar Tidur (KT)',
    instructions: 'Jumlah kamar tidur utama dan anak',
    required: true,
    elementorDynamicTag: 'ACF Field > bedrooms',
    exampleValue: '3 + 1'
  },
  {
    name: 'bathrooms',
    key: 'field_bathrooms',
    type: 'number',
    label: 'Kamar Mandi (KM)',
    instructions: 'Jumlah kamar mandi',
    required: true,
    elementorDynamicTag: 'ACF Field > bathrooms',
    exampleValue: '2 + 1'
  },
  {
    name: 'carport',
    key: 'field_carport',
    type: 'number',
    label: 'Kapasitas Carport / Garasi',
    instructions: 'Jumlah mobil yang muat',
    required: false,
    elementorDynamicTag: 'ACF Field > carport [Suffix: " Mobil"]',
    exampleValue: '2'
  },
  {
    name: 'certificate_type',
    key: 'field_certificate_type',
    type: 'select',
    label: 'Jenis Sertifikat Kepemilikan',
    instructions: 'Status legalitas sertifikat tanah dan bangunan',
    required: true,
    options: ['SHM (Sertifikat Hak Milik)', 'HGB (Hak Guna Bangunan)', 'Strata Title (Apartemen)', 'Girik / Letter C', 'PPJB'],
    elementorDynamicTag: 'ACF Field > certificate_type',
    exampleValue: 'SHM (Sertifikat Hak Milik)'
  },
  {
    name: 'property_status',
    key: 'field_property_status',
    type: 'select',
    label: 'Status Ketersediaan Properti',
    instructions: 'Status penawaran listing saat ini',
    required: true,
    options: ['Tersedia (Ready to Sell)', 'Under Offer (DP Diterima)', 'Terjual (Sold Out)', 'Disewa (Rented)'],
    elementorDynamicTag: 'ACF Field > property_status',
    exampleValue: 'Tersedia (Ready to Sell)'
  },
  {
    name: 'electricity',
    key: 'field_electricity',
    type: 'select',
    label: 'Daya Listrik (VA)',
    instructions: 'Daya listrik PLN terpasang',
    required: false,
    options: ['1300 VA', '2200 VA', '3500 VA', '4400 VA', '5500 VA', '7700 VA+'],
    elementorDynamicTag: 'ACF Field > electricity',
    exampleValue: '3500 VA'
  },
  {
    name: 'facing_direction',
    key: 'field_facing_direction',
    type: 'select',
    label: 'Arah Hadap Bangunan',
    instructions: 'Orientasi mata angin rumah',
    required: false,
    options: ['Utara', 'Selatan', 'Timur', 'Barat', 'Timur Laut', 'Barat Laut'],
    elementorDynamicTag: 'ACF Field > facing_direction',
    exampleValue: 'Utara'
  },
  {
    name: 'google_maps_coordinates',
    key: 'field_google_maps_coordinates',
    type: 'text',
    label: 'Koordinat Google Maps (Lat, Long)',
    instructions: 'Contoh: -6.302482, 106.652194 untuk dynamic embed iframe map',
    required: false,
    elementorDynamicTag: 'ACF Field > google_maps_coordinates',
    exampleValue: '-6.302482, 106.652194'
  },
  {
    name: 'flood_risk_level',
    key: 'field_flood_risk_level',
    type: 'select',
    label: 'Jaminan Bebas Banjir',
    instructions: 'Keterangan kondisi banjir untuk AEO / GEO query trust',
    required: true,
    options: ['100% Bebas Banjir (Dataran Tinggi & Drainase Mandiri)', 'Aman Banjir 10 Tahun Terakhir', 'Jalan Depan Tergenang Ringan'],
    elementorDynamicTag: 'ACF Field > flood_risk_level',
    exampleValue: '100% Bebas Banjir (Dataran Tinggi & Drainase Mandiri)'
  },
  {
    name: 'virtual_tour_url',
    key: 'field_virtual_tour_url',
    type: 'url',
    label: 'Link Virtual Tour 360° (Matterport / Kuula)',
    instructions: 'URL 360 viewer jika ada',
    required: false,
    elementorDynamicTag: 'ACF Field > virtual_tour_url',
    exampleValue: 'https://my.matterport.com/show/?m=example360'
  },
  {
    name: 'brochure_pdf',
    key: 'field_brochure_pdf',
    type: 'file',
    label: 'File Brosur & Spek PDF',
    instructions: 'Upload file PDF brosur resmi untuk diunduh calon pembeli',
    required: false,
    elementorDynamicTag: 'ACF Field > brochure_pdf [File URL]',
    exampleValue: 'https://agenproperti.com/wp-content/uploads/brosur-bsd-01.pdf'
  }
];

export const PHP_CPT_CODE = `<?php
/**
 * Register Custom Post Type: Properti (Real Estate Listings)
 * Optimized for Sole Property Agent - Minimal Resource Overhead
 * Place this inside child-theme functions.php or a Must-Use (MU) Plugin.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

function register_cpt_properti() {
    $labels = array(
        'name'                  => _x( 'Properti', 'Post Type General Name', 'sole-agent' ),
        'singular_name'         => _x( 'Properti', 'Post Type Singular Name', 'sole-agent' ),
        'menu_name'             => __( 'Listing Properti', 'sole-agent' ),
        'name_admin_bar'        => __( 'Properti', 'sole-agent' ),
        'archives'              => __( 'Arsip Properti', 'sole-agent' ),
        'attributes'            => __( 'Atribut Properti', 'sole-agent' ),
        'parent_item_colon'     => __( 'Induk Properti:', 'sole-agent' ),
        'all_items'             => __( 'Semua Properti', 'sole-agent' ),
        'add_new_item'          => __( 'Tambah Properti Baru', 'sole-agent' ),
        'add_new'               => __( 'Tambah Baru', 'sole-agent' ),
        'new_item'              => __( 'Properti Baru', 'sole-agent' ),
        'edit_item'             => __( 'Edit Properti', 'sole-agent' ),
        'update_item'           => __( 'Perbarui Properti', 'sole-agent' ),
        'view_item'             => __( 'Lihat Properti', 'sole-agent' ),
        'view_items'            => __( 'Lihat Semua Properti', 'sole-agent' ),
        'search_items'          => __( 'Cari Properti', 'sole-agent' ),
        'not_found'             => __( 'Tidak ada properti ditemukan', 'sole-agent' ),
        'not_found_in_trash'    => __( 'Tidak ada properti di Kotak Sampah', 'sole-agent' ),
        'featured_image'        => __( 'Foto Utama Properti', 'sole-agent' ),
        'set_featured_image'    => __( 'Pasang Foto Utama', 'sole-agent' ),
        'remove_featured_image' => __( 'Hapus Foto Utama', 'sole-agent' ),
        'use_featured_image'    => __( 'Gunakan sebagai Foto Utama', 'sole-agent' ),
    );

    $args = array(
        'label'                 => __( 'Properti', 'sole-agent' ),
        'description'           => __( 'Database Listing Properti Eksklusif Agen Tunggal', 'sole-agent' ),
        'labels'                => $labels,
        'supports'              => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
        'taxonomies'            => array( 'tipe_properti', 'lokasi_area', 'status_transaksi' ),
        'hierarchical'          => false,
        'public'                => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_position'         => 5,
        'menu_icon'             => 'dashicons-building',
        'show_in_admin_bar'     => true,
        'show_in_nav_menus'     => true,
        'can_export'            => true,
        'has_archive'           => 'properti',
        'exclude_from_search'   => false,
        'publicly_queryable'    => true,
        'capability_type'       => 'post',
        'show_in_rest'          => true, // Enables Gutenberg and REST API indexing
        'rewrite'               => array(
            'slug'       => 'properti',
            'with_front' => false,
            'feeds'      => true,
            'pages'      => true,
        ),
    );
    register_post_type( 'properti', $args );

    // 1. Taxonomy: Tipe Properti (Rumah, Ruko, Tanah, Gudang, Apartemen)
    register_taxonomy( 'tipe_properti', array( 'properti' ), array(
        'labels'            => array( 'name' => 'Tipe Properti', 'singular_name' => 'Tipe' ),
        'hierarchical'      => true,
        'public'            => true,
        'show_ui'           => true,
        'show_in_rest'      => true,
        'rewrite'           => array( 'slug' => 'tipe', 'with_front' => false ),
    ));

    // 2. Taxonomy: Lokasi Area (BSD City, Gading Serpong, Jaksel, Bintaro)
    register_taxonomy( 'lokasi_area', array( 'properti' ), array(
        'labels'            => array( 'name' => 'Lokasi Area', 'singular_name' => 'Lokasi' ),
        'hierarchical'      => true,
        'public'            => true,
        'show_ui'           => true,
        'show_in_rest'      => true,
        'rewrite'           => array( 'slug' => 'lokasi', 'with_front' => false ),
    ));

    // 3. Taxonomy: Status Transaksi (Dijual, Disewa)
    register_taxonomy( 'status_transaksi', array( 'properti' ), array(
        'labels'            => array( 'name' => 'Status Transaksi', 'singular_name' => 'Status' ),
        'hierarchical'      => false,
        'public'            => true,
        'show_ui'           => true,
        'show_in_rest'      => true,
        'rewrite'           => array( 'slug' => 'status', 'with_front' => false ),
    ));
}
add_action( 'init', 'register_cpt_properti', 0 );
`;

export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * Google Apps Script Webhook for Elementor Pro Form to Google Sheets & Instant Notification
 * Deploy as Web App -> Execute as: Me -> Who has access: Anyone
 */

const SHEET_NAME = "Leads_Properti";
const TELEGRAM_BOT_TOKEN = ""; // Optional: Add Telegram Bot Token for instant phone alerts
const TELEGRAM_CHAT_ID = "";   // Optional: Add Chat ID

function doPost(e) {
  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(30000); // Wait up to 30 seconds for concurrent writes

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Auto-create sheet and headers if not exists
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      const headers = [
        "Timestamp",
        "Lead_ID",
        "Property_ID",
        "Property_Title",
        "Buyer_Name",
        "WhatsApp_Number",
        "Buyer_Email",
        "Financing_Method",
        "Survey_Date",
        "Lead_Status",
        "Source_URL",
        "Agent_Notes"
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#F1F5F9");
      sheet.setFrozenRows(1);
    }

    // Parse payload from Elementor webhook (handles JSON and form-urlencoded)
    let data = {};
    if (e.postData && e.postData.type === "application/json") {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    }

    // If Elementor sends nested 'fields' object
    const fields = data.fields || data;

    const timestamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
    const leadId = "LEAD-" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyMMdd") + "-" + Math.floor(1000 + Math.random() * 9000);

    const propertyId = fields.property_id || fields.Property_ID || fields["Property ID"] || "-";
    const propertyTitle = fields.property_title || fields.Property_Title || fields["Property Title"] || "-";
    const buyerName = fields.name || fields.buyer_name || fields["Nama Lengkap"] || "Anonim";
    let rawWa = fields.whatsapp || fields.phone || fields["No WhatsApp"] || "";
    
    // Normalize WhatsApp number to Indonesian 62 format
    let cleanWa = rawWa.toString().replace(/[^0-9]/g, '');
    if (cleanWa.startsWith('0')) {
      cleanWa = '62' + cleanWa.substring(1);
    }

    const email = fields.email || fields.Buyer_Email || fields["Email"] || "-";
    const financing = fields.financing || fields.cara_bayar || fields["Metode Pembayaran"] || "KPR";
    const surveyDate = fields.survey_date || fields.jadwal_survey || fields["Rencana Survey"] || "-";
    const sourceUrl = fields.referrer || fields.url || fields["Page URL"] || "-";
    const initialStatus = "New Lead";
    const notes = fields.message || fields.pesan || fields["Catatan Tambahan"] || "";

    const rowData = [
      timestamp,
      leadId,
      propertyId,
      propertyTitle,
      buyerName,
      cleanWa,
      email,
      financing,
      surveyDate,
      initialStatus,
      sourceUrl,
      notes
    ];

    sheet.appendRow(rowData);

    // Optional Telegram Notification for Instant Agent Alert
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
      sendTelegramAlert(buyerName, cleanWa, propertyTitle, propertyId, financing, surveyDate);
    }

    lock.releaseLock();

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Lead recorded successfully",
      lead_id: leadId
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendTelegramAlert(name, wa, title, propId, financing, survey) {
  const text = \`🔥 *LEAD PROPERTI BARU MASUK!*\\n\\n\` +
               \`👤 *Nama:* \${name}\\n\` +
               \`📱 *WhatsApp:* \${wa}\\n\` +
               \`🏠 *Properti:* \${title} (\${propId})\\n\` +
               \`💳 *Metode:* \${financing}\\n\` +
               \`📅 *Survey:* \${survey}\\n\\n\` +
               \`_Segera hubungi dalam 5 menit pertama untuk konversi maksimal!_\`;
  
  const url = "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage";
  UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: text,
      parse_mode: "Markdown"
    })
  });
}
`;

export const SCHEMA_REAL_ESTATE_AGENT = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://agenproperti.com/#agent",
  "name": "Budi Hartono – Sole Property Agent",
  "image": "https://agenproperti.com/assets/agent-portrait.webp",
  "url": "https://agenproperti.com",
  "telephone": "+62-812-3456-7890",
  "email": "kontak@agenproperti.com",
  "priceRange": "Rp 1.000.000.000 - Rp 25.000.000.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. BSD Boulevard Raya No. 88",
    "addressLocality": "Tangerang Selatan",
    "addressRegion": "Banten",
    "postalCode": "15345",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -6.302482,
    "longitude": 106.652194
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "08:00",
      "closes": "20:00"
    }
  ],
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "BSD City" },
    { "@type": "AdministrativeArea", "name": "Gading Serpong" },
    { "@type": "AdministrativeArea", "name": "Bintaro Jaya" },
    { "@type": "AdministrativeArea", "name": "Jakarta Selatan" }
  ],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional Certification",
      "name": "Sertifikasi Broker Properti AREBI (Asosiasi Real Estate Broker Indonesia)",
      "recognizedBy": {
        "@type": "Organization",
        "name": "LSP Broker Properti Indonesia & BNSP"
      }
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Government License",
      "name": "SIU-P4 (Surat Izin Usaha Perusahaan Perantara Perdagangan Properti)"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/budiproperti_agent",
    "https://www.linkedin.com/in/budiproperti",
    "https://www.youtube.com/@budihartonoproperti"
  ]
};

export const SCHEMA_SINGLE_FAMILY_RESIDENCE = {
  "@context": "https://schema.org",
  "@type": "SingleFamilyResidence",
  "@id": "https://agenproperti.com/properti/rumah-modern-bsd-city-shm/#residence",
  "name": "Rumah Modern Minimalis 2 Lantai BSD City – 100% SHM Siap Huni Bebas Banjir",
  "description": "Rumah mewah 2 lantai siap huni di BSD City. Sertifikat Hak Milik (SHM) on-hand, Luas Tanah 120m², Luas Bangunan 150m², 3+1 Kamar Tidur, 2+1 Kamar Mandi, Carport 2 mobil, sistem smart home, akses 5 menit ke Tol Serpong & Stasiun KRL Rawa Buntu.",
  "url": "https://agenproperti.com/properti/rumah-modern-bsd-city-shm/",
  "image": [
    "https://agenproperti.com/wp-content/uploads/bsd-facade.webp",
    "https://agenproperti.com/wp-content/uploads/bsd-living-room.webp",
    "https://agenproperti.com/wp-content/uploads/bsd-kitchen.webp"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Cluster The Mozia, Greenwich Park, BSD City",
    "addressLocality": "Tangerang Selatan",
    "addressRegion": "Banten",
    "postalCode": "15331",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -6.302482,
    "longitude": 106.652194
  },
  "numberOfRooms": 5,
  "numberOfBedrooms": 3,
  "numberOfBathroomsTotal": 3,
  "floorSize": {
    "@type": "QuantitativeValue",
    "value": 150,
    "unitCode": "MTK"
  },
  "lotSize": {
    "@type": "QuantitativeValue",
    "value": 120,
    "unitCode": "MTK"
  },
  "yearBuilt": 2023,
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "Sertifikat Hak Milik (SHM)", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Jaminan 100% Bebas Banjir", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Security 24 Jam One Gate System", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Akses Tol 5 Menit", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Underground Electricity & Fiber Optic", "value": true }
  ],
  "offers": {
    "@type": "Offer",
    "price": "2850000000",
    "priceCurrency": "IDR",
    "availability": "https://schema.org/InStock",
    "priceValidUntil": "2026-12-31",
    "seller": {
      "@type": "RealEstateAgent",
      "name": "Budi Hartono – Sole Property Agent",
      "telephone": "+62-812-3456-7890"
    }
  }
};
