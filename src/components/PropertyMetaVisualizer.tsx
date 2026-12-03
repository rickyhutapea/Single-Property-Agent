import React, { useState } from 'react';
import { 
  Database, 
  Code2, 
  Copy, 
  Check, 
  Layers, 
  FileCode, 
  Sparkles, 
  Eye, 
  Home, 
  Bed, 
  Bath, 
  Maximize2, 
  FileText, 
  ShieldCheck, 
  Compass, 
  Zap,
  Sliders,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export interface CptStandardField {
  key: string;
  name: string;
  label: string;
  type: 'number' | 'text' | 'select' | 'textarea' | 'url' | 'true_false';
  category: 'core' | 'pricing' | 'specs' | 'media';
  instructions: string;
  elementorBinding: string;
  sampleValue: string | number;
  iconName: string;
  required: boolean;
}

const STANDARD_CPT_FIELDS: CptStandardField[] = [
  {
    key: 'field_prop_price',
    name: 'property_price',
    label: 'Harga Properti (IDR Bersih)',
    type: 'number',
    category: 'pricing',
    instructions: 'Simpan angka integer tanpa titik/koma (misal: 2500000000) untuk mendukung query filter min/max & sorting.',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_price (Filter Format: Rupiah)',
    sampleValue: 2500000000,
    iconName: 'DollarSign',
    required: true
  },
  {
    key: 'field_prop_location',
    name: 'property_location',
    label: 'Area / Kawasan Cluster',
    type: 'text',
    category: 'core',
    instructions: 'Nama cluster atau sub-distrik utama (misal: De Park, BSD City).',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_location',
    sampleValue: 'Foresta, BSD City',
    iconName: 'Compass',
    required: true
  },
  {
    key: 'field_prop_bedrooms',
    name: 'property_bedrooms',
    label: 'Jumlah Kamar Tidur (KT)',
    type: 'number',
    category: 'specs',
    instructions: 'Kamar tidur utama (angka positif). Digunakan untuk filter pencarian katalog.',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_bedrooms (Suffix: " KT")',
    sampleValue: 4,
    iconName: 'Bed',
    required: true
  },
  {
    key: 'field_prop_bathrooms',
    name: 'property_bathrooms',
    label: 'Jumlah Kamar Mandi (KM)',
    type: 'number',
    category: 'specs',
    instructions: 'Jumlah kamar mandi bersih dan kotor.',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_bathrooms (Suffix: " KM")',
    sampleValue: 3,
    iconName: 'Bath',
    required: true
  },
  {
    key: 'field_prop_land_area',
    name: 'property_land_area',
    label: 'Luas Tanah (LT) m²',
    type: 'number',
    category: 'specs',
    instructions: 'Luas kavling total dalam satuan meter persegi (angka murni).',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_land_area (Suffix: " m²")',
    sampleValue: 180,
    iconName: 'Maximize2',
    required: true
  },
  {
    key: 'field_prop_building_area',
    name: 'property_building_area',
    label: 'Luas Bangunan (LB) m²',
    type: 'number',
    category: 'specs',
    instructions: 'Luas lantai terbangun total.',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_building_area (Suffix: " m²")',
    sampleValue: 220,
    iconName: 'Home',
    required: true
  },
  {
    key: 'field_prop_certificate',
    name: 'property_certificate',
    label: 'Status Legalitas & Sertifikat',
    type: 'select',
    category: 'pricing',
    instructions: 'Pilihan legalitas: SHM (Sertifikat Hak Milik), HGB, atau AJB.',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_certificate',
    sampleValue: 'SHM (Hak Milik)',
    iconName: 'ShieldCheck',
    required: true
  },
  {
    key: 'field_prop_virtual_tour',
    name: 'property_virtual_tour',
    label: 'URL 360° Virtual Tour / Matterport',
    type: 'url',
    category: 'media',
    instructions: 'Tautan iframe atau embed Matterport / YouTube 360.',
    elementorBinding: 'Dynamic Tag > Post Custom Field > property_virtual_tour (Video / HTML widget)',
    sampleValue: 'https://my.matterport.com/show/?m=sample360',
    iconName: 'Eye',
    required: false
  }
];

export const PropertyMetaVisualizer: React.FC = () => {
  const [selectedFieldKey, setSelectedFieldKey] = useState<string>(STANDARD_CPT_FIELDS[0].key);
  const [exportFormat, setExportFormat] = useState<'php' | 'json'>('php');
  const [copiedCode, setCopiedCode] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'pricing' | 'specs' | 'core' | 'media'>('all');

  const selectedField = STANDARD_CPT_FIELDS.find(f => f.key === selectedFieldKey) || STANDARD_CPT_FIELDS[0];

  const filteredFields = STANDARD_CPT_FIELDS.filter(f => 
    categoryFilter === 'all' ? true : f.category === categoryFilter
  );

  // Generate ACF PHP Export Code
  const generateAcfPhpCode = () => {
    return `<?php
/**
 * ACF Export Snippet: Property CPT Custom Fields
 * Target CPT: 'property'
 * Paste in child theme functions.php or load via custom plugin
 */
add_action('acf/init', 'register_sole_agent_property_cpt_fields');

function register_sole_agent_property_cpt_fields() {
    if (function_exists('acf_add_local_field_group')) {
        acf_add_local_field_group(array(
            'key' => 'group_sole_agent_property_meta',
            'title' => 'Property Metadata & Specifications',
            'fields' => array(
${STANDARD_CPT_FIELDS.map(field => `                array(
                    'key' => '${field.key}',
                    'label' => '${field.label}',
                    'name' => '${field.name}',
                    'type' => '${field.type}',
                    'instructions' => '${field.instructions.replace(/'/g, "\\'")}',
                    'required' => ${field.required ? 1 : 0},
                    'conditional_logic' => 0,
                    'wrapper' => array(
                        'width' => '${field.category === 'specs' ? '50' : '100'}',
                    ),
                ),`).join('\n')}
            ),
            'location' => array(
                array(
                    array(
                        'param' => 'post_type',
                        'operator' => '==',
                        'value' => 'property',
                    ),
                ),
            ),
            'menu_order' => 0,
            'position' => 'normal',
            'style' => 'default',
            'label_placement' => 'top',
            'instruction_placement' => 'label',
            'active' => true,
            'description' => 'Standard ACF meta fields optimized for Elementor Pro dynamic tags and numeric search queries.',
        ));
    }
}`;
  };

  // Generate ACF JSON Export Code
  const generateAcfJsonCode = () => {
    const jsonObject = {
      key: "group_sole_agent_property_meta",
      title: "Property Metadata & Specifications",
      fields: STANDARD_CPT_FIELDS.map((f, idx) => ({
        key: f.key,
        label: f.label,
        name: f.name,
        type: f.type,
        instructions: f.instructions,
        required: f.required ? 1 : 0,
        conditional_logic: 0,
        wrapper: {
          width: f.category === 'specs' ? "50" : "100"
        }
      })),
      location: [
        [
          {
            param: "post_type",
            operator: "==",
            value: "property"
          }
        ]
      ],
      menu_order: 0,
      position: "normal",
      style: "default",
      label_placement: "top",
      instruction_placement: "label",
      active: true,
      modified: 1726645800
    };
    return JSON.stringify(jsonObject, null, 2);
  };

  const activeCodeSnippet = exportFormat === 'php' ? generateAcfPhpCode() : generateAcfJsonCode();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>Developer Meta Schema &amp; Export Tool</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Property Meta Visualizer &amp; ACF Export Generator
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Eksplorasi field standar Custom Post Type properti (harga, lokasi, kamar tidur, kamar mandi, legalitas) dan salin kode ekspor ACF Field Group siap pakai dalam format PHP maupun JSON.
          </p>
        </div>

        {/* Action Toggle */}
        <div className="flex items-center space-x-2 self-start lg:self-auto">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex space-x-1">
            <button
              onClick={() => setExportFormat('php')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                exportFormat === 'php'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              PHP Snippet
            </button>
            <button
              onClick={() => setExportFormat('json')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                exportFormat === 'json'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ACF JSON
            </button>
          </div>

          <button
            onClick={handleCopyCode}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center space-x-1.5 cursor-pointer shadow-md shadow-amber-500/20"
          >
            {copiedCode ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Kode Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Export {exportFormat.toUpperCase()}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live Card Meta Binding Simulation */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center space-x-1.5">
            <Eye className="w-4 h-4" />
            <span>Simulasi Rendering Frontend Elementor Dynamic Tags:</span>
          </span>
          <span className="text-[10px] text-slate-400 font-mono">CPT 'property' Preview</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Harga Terformat:</span>
            <span className="text-emerald-400 font-bold font-mono text-sm block mt-0.5">
              Rp 2.500.000.000
            </span>
            <code className="text-[10px] text-slate-500 font-mono">property_price</code>
          </div>

          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Kamar Tidur &amp; Mandi:</span>
            <span className="text-white font-bold font-mono text-sm block mt-0.5 flex items-center space-x-2">
              <span>4 KT</span>
              <span className="text-slate-600">|</span>
              <span>3 KM</span>
            </span>
            <code className="text-[10px] text-slate-500 font-mono">bedrooms &amp; bathrooms</code>
          </div>

          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Dimensi Tanah / Bangunan:</span>
            <span className="text-white font-bold font-mono text-sm block mt-0.5">
              LT 180 m² · LB 220 m²
            </span>
            <code className="text-[10px] text-slate-500 font-mono">land_area &amp; bldg_area</code>
          </div>

          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Sertifikat &amp; Legalitas:</span>
            <span className="text-amber-300 font-bold font-mono text-sm block mt-0.5">
              SHM (Hak Milik)
            </span>
            <code className="text-[10px] text-slate-500 font-mono">property_certificate</code>
          </div>
        </div>
      </div>

      {/* Main Grid: Standard Fields List (Left) & Inspector + Code (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Field List */}
        <div className="lg:col-span-5 bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Standard CPT Meta Fields
            </span>
            <div className="flex space-x-1">
              {(['all', 'pricing', 'specs', 'core'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize transition cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white bg-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 max-h-[460px] overflow-y-auto scrollbar-thin">
            {filteredFields.map(field => {
              const isSelected = selectedField.key === field.key;
              return (
                <div
                  key={field.key}
                  onClick={() => setSelectedFieldKey(field.key)}
                  className={`p-3 rounded-xl border text-xs transition cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-amber-500/60 shadow-sm'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white">{field.label}</span>
                      {field.required && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-500/10 text-rose-400 font-mono">
                          Wajib
                        </span>
                      )}
                    </div>
                    <code className="text-[11px] text-amber-400 font-mono mt-0.5 block">
                      {field.name}
                    </code>
                  </div>

                  <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-400 uppercase">
                    {field.type}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Field Inspector & Live Export Code */}
        <div className="lg:col-span-7 space-y-4">
          {/* Field Details Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider font-semibold">
                  Field Inspector
                </span>
                <h4 className="text-base font-bold text-white mt-0.5">{selectedField.label}</h4>
                <code className="text-xs text-slate-400 font-mono">{selectedField.name}</code>
              </div>
              <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-mono font-bold uppercase">
                {selectedField.type}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <span className="text-slate-400 block mb-1">Panduan Pengisian:</span>
                <p className="text-slate-200 text-[11px] leading-relaxed">
                  {selectedField.instructions}
                </p>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <span className="text-slate-400 block mb-1">Binding Elementor Pro:</span>
                <code className="text-emerald-400 font-mono text-[11px] block leading-relaxed">
                  {selectedField.elementorBinding}
                </code>
              </div>
            </div>
          </div>

          {/* Export Code Viewer */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white font-mono">
                  {exportFormat === 'php' ? 'functions.php (ACF Local Field Group)' : 'acf-export.json'}
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {STANDARD_CPT_FIELDS.length} fields configured
              </span>
            </div>

            <div className="overflow-x-auto max-h-[260px] bg-slate-900/90 rounded-xl p-3 border border-slate-800 font-mono text-[11px] text-slate-300 leading-relaxed scrollbar-thin">
              <pre>
                <code>{activeCodeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
