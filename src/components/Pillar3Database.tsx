import React, { useState } from 'react';
import { ACF_FIELDS, PHP_CPT_CODE } from '../data/blueprintData';
import { AcfField } from '../types';
import { PropertyMetaVisualizer } from './PropertyMetaVisualizer';
import { 
  Database, 
  Code2, 
  Copy, 
  Check, 
  ListOrdered, 
  Sliders, 
  Sparkles, 
  ExternalLink,
  Layers,
  FileCode,
  Eye
} from 'lucide-react';

export const Pillar3Database: React.FC = () => {
  const [copiedPhp, setCopiedPhp] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedField, setSelectedField] = useState<AcfField>(ACF_FIELDS[0]);
  const [activeSubTab, setActiveSubTab] = useState<'acf-dictionary' | 'meta-visualizer' | 'php-code' | 'elementor-mapping'>('acf-dictionary');

  const handleCopyPhp = () => {
    navigator.clipboard.writeText(PHP_CPT_CODE);
    setCopiedPhp(true);
    setTimeout(() => setCopiedPhp(false), 2500);
  };

  const handleCopyFieldKey = (fieldKey: string) => {
    navigator.clipboard.writeText(fieldKey);
    setCopiedField(fieldKey);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <Database className="w-3.5 h-3.5" />
            <span>Pillar 03 · Dynamic Listing Database (CPT & ACF)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Custom Post Type & Advanced Custom Fields Schema
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Arsitektur database properti yang terstruktur rapi memisahkan data numerik (untuk filtering, sorting harga, &amp; luas) dari data presentasi, terintegrasi mulus dengan <strong>Elementor Pro Dynamic Tags</strong> tanpa plugin bloat.
          </p>
        </div>
      </div>

      {/* Sub navigation tabs */}
      <div className="flex border-b border-slate-800 gap-2">
        <button
          onClick={() => setActiveSubTab('acf-dictionary')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 ${
            activeSubTab === 'acf-dictionary'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Kamus Field ACF ({ACF_FIELDS.length} Kolom Properti)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('meta-visualizer')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 ${
            activeSubTab === 'meta-visualizer'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Eye className="w-4 h-4 text-amber-400" />
          <span>Property Meta Visualizer &amp; ACF Export</span>
        </button>

        <button
          onClick={() => setActiveSubTab('php-code')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 ${
            activeSubTab === 'php-code'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileCode className="w-4 h-4" />
          <span>Kode Registrasi CPT (PHP functions.php)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('elementor-mapping')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 ${
            activeSubTab === 'elementor-mapping'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Panduan Pemetaan Elementor Dynamic Tags</span>
        </button>
      </div>

      {/* Subtab 1: ACF Fields Dictionary */}
      {activeSubTab === 'acf-dictionary' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* List of fields */}
          <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Field Name &amp; Key</span>
              <span className="text-xs text-slate-400">Tipe Input</span>
            </div>

            <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
              {ACF_FIELDS.map((field) => {
                const isSelected = selectedField.name === field.name;
                return (
                  <div
                    key={field.name}
                    onClick={() => setSelectedField(field)}
                    className={`p-3 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-950/30 border-amber-500/70 text-amber-200'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-white flex items-center space-x-2">
                        <span>{field.label}</span>
                        {field.required && (
                          <span className="text-[10px] text-red-400 font-bold">*Wajib</span>
                        )}
                      </div>
                      <code className="text-[11px] text-amber-400/80 font-mono mt-0.5 block">
                        {field.name}
                      </code>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-slate-800 text-slate-300">
                      {field.type}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed field Inspector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-start justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-mono text-amber-400 font-bold">
                    ACF Field Detail Inspector
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">
                    {selectedField.label}
                  </h3>
                </div>
                <button
                  onClick={() => handleCopyFieldKey(selectedField.name)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 transition flex items-center space-x-1.5 cursor-pointer"
                >
                  {copiedField === selectedField.name ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Key</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[11px] block">Field Name (PHP/ACF key):</span>
                  <code className="text-amber-400 font-mono text-sm font-bold block">{selectedField.name}</code>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[11px] block">Instruksi Pengisian ke Agen:</span>
                  <p className="text-slate-200 leading-relaxed">{selectedField.instructions}</p>
                </div>

                {selectedField.options && (
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-slate-400 text-[11px] block">Pilihan Dropdown (Choices):</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {selectedField.options.map((opt, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px]">
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[11px] block">Pemetaan Elementor Dynamic Tag:</span>
                  <code className="text-emerald-400 font-mono text-xs block">{selectedField.elementorDynamicTag}</code>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[11px] block">Contoh Nilai (Sample Value):</span>
                  <div className="text-amber-300 font-mono font-medium">{selectedField.exampleValue}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtab: Property Meta Visualizer */}
      {activeSubTab === 'meta-visualizer' && (
        <PropertyMetaVisualizer />
      )}

      {/* Subtab 2: PHP CPT Registration */}
      {activeSubTab === 'php-code' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">
                PHP Registration Code: Custom Post Type "properti" &amp; 3 Taxonomies
              </h3>
              <p className="text-xs text-slate-400">
                Letakkan di <code>functions.php</code> tema anak (Child Theme) atau folder <code>wp-content/mu-plugins/properti-cpt.php</code>.
              </p>
            </div>
            <button
              onClick={handleCopyPhp}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer font-bold shadow-md shadow-amber-500/20"
            >
              {copiedPhp ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Kode Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Seluruh Kode PHP</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed">
              <code>{PHP_CPT_CODE}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Subtab 3: Elementor Dynamic Tag Mapping Guide */}
      {activeSubTab === 'elementor-mapping' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Panduan Langkah Demi Langkah Pemetaan Dynamic Tags di Elementor Pro</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Cara menghubungkan kolom ACF ke widget Elementor Single Post Template secara efisien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="w-6 h-6 rounded bg-amber-500/10 text-amber-400 font-bold flex items-center justify-center font-mono">
                1
              </div>
              <h4 className="font-bold text-white text-sm">Menampilkan Harga (Price)</h4>
              <p className="text-slate-400 leading-relaxed">
                Tarik widget <strong>Heading</strong>. Pada tab <em>Title</em>, klik ikon silinder database <strong>(Dynamic Tags)</strong> &gt; pilih <strong>ACF Field</strong> &gt; pilih Key <code>property_price_display</code> (misal: "Rp 2,85 Miliar").
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="w-6 h-6 rounded bg-amber-500/10 text-amber-400 font-bold flex items-center justify-center font-mono">
                2
              </div>
              <h4 className="font-bold text-white text-sm">Spesifikasi Luas (LT / LB)</h4>
              <p className="text-slate-400 leading-relaxed">
                Gunakan widget <strong>Icon Box</strong>. Pada tab <em>Title</em> &gt; Dynamic Tags &gt; <strong>ACF Field</strong> &gt; Key <code>land_area</code>. Buka opsi Advanced pada Dynamic Tag &gt; isi <em>After</em> dengan teks: <code> m²</code>.
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="w-6 h-6 rounded bg-amber-500/10 text-amber-400 font-bold flex items-center justify-center font-mono">
                3
              </div>
              <h4 className="font-bold text-white text-sm">Status &amp; Legalitas Badge</h4>
              <p className="text-slate-400 leading-relaxed">
                Pilih widget <strong>Badge / Button</strong> &gt; Dynamic Tag &gt; Key <code>certificate_type</code>. Pasang <strong>Dynamic Conditions</strong> pada tab Advanced: jika status = "Terjual", ubah warna background otomatis menjadi abu-abu / sold out.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
