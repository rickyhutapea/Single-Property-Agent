import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Copy, 
  Check, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Gauge, 
  RotateCcw, 
  SlidersHorizontal,
  Info,
  ExternalLink,
  ChevronRight,
  Layers
} from 'lucide-react';

export interface ElementorSettingItem {
  id: string;
  name: string;
  category: 'performance' | 'dom' | 'security';
  elementorPath: string;
  description: string;
  impactScore: number; // 1-10
  cwvBenefit: string; // Core Web Vitals metric
  recommended: boolean;
  enabled: boolean;
}

const INITIAL_SETTINGS: ElementorSettingItem[] = [
  {
    id: 'disable-google-fonts',
    name: 'Disable Google Fonts (Lokal Fonts)',
    category: 'performance',
    elementorPath: 'Elementor > Settings > Advanced > Google Fonts: Disable',
    description: 'Mencegah pemanggilan eksternal fonts.googleapis.com & fonts.gstatic.com yang memblokir rendering. Gunakan font sistem lokal (misal: system-ui / Inter lokal) untuk menghemat 2 round-trip DNS.',
    impactScore: 9,
    cwvBenefit: 'Memangkas FCP (-280ms) & LCP',
    recommended: true,
    enabled: true
  },
  {
    id: 'enable-flexbox-containers',
    name: 'Enable Flexbox Containers',
    category: 'dom',
    elementorPath: 'Elementor > Features > Flexbox Container: Active',
    description: 'Menggantikan wrapper Sections & Columns usang dengan CSS Flexbox modern. Menghilangkan elemen pembungkus .elementor-row dan .elementor-column-wrap.',
    impactScore: 10,
    cwvBenefit: 'Menghilangkan 3 level DOM depth, memangkas CLS',
    recommended: true,
    enabled: true
  },
  {
    id: 'optimize-dom',
    name: 'Optimize DOM Output',
    category: 'dom',
    elementorPath: 'Elementor > Settings > Advanced > Optimized DOM Output: Enable',
    description: 'Menghapus tag HTML pembungkus (div wrappers) yang tidak diperlukan di widget heading, text editor, dan button.',
    impactScore: 9,
    cwvBenefit: 'Memangkas total DOM node di bawah 800 elemen',
    recommended: true,
    enabled: true
  },
  {
    id: 'improved-asset-loading',
    name: 'Improved Asset Loading',
    category: 'performance',
    elementorPath: 'Elementor > Settings > Performance > Improved Asset Loading: Active',
    description: 'Memuat file CSS & JavaScript komponen hanya saat widget tersebut benar-benar dipakai di halaman (modular conditional assets).',
    impactScore: 9,
    cwvBenefit: 'Memotong bobot CSS/JS bawaan hingga 110KB',
    recommended: true,
    enabled: true
  },
  {
    id: 'improved-css-loading',
    name: 'Improved CSS Loading (Inline Critical)',
    category: 'performance',
    elementorPath: 'Elementor > Settings > Performance > Improved CSS Loading: Active',
    description: 'Menyuntikkan CSS kritis di bagian <head> secara inline dan menunda (defer) pemuatan stylesheet sekunder non-blokir.',
    impactScore: 8,
    cwvBenefit: 'Meningkatkan Skor Speed Index di PageSpeed',
    recommended: true,
    enabled: true
  },
  {
    id: 'inline-font-icons',
    name: 'Inline Font Icons (SVG Icon Renderer)',
    category: 'performance',
    elementorPath: 'Elementor > Features > Inline Font Icons: Active',
    description: 'Mengubah rendering ikon eicons dan FontAwesome menjadi SVG inline daripada mengunduh file webfont .woff2 seberat 140KB.',
    impactScore: 8,
    cwvBenefit: 'Mencegah FOIT (Flash of Invisible Text) & FCP',
    recommended: true,
    enabled: true
  },
  {
    id: 'lazy-load-background-images',
    name: 'Lazy Load Background Images',
    category: 'performance',
    elementorPath: 'Elementor > Features > Lazy Load Background Images: Active',
    description: 'Menerapkan lazy loading bawaan CSS pada gambar latar belakang container yang berada di bawah viewport (below the fold).',
    impactScore: 8,
    cwvBenefit: 'Menghemat bandwidth seluler 4G & LCP',
    recommended: true,
    enabled: true
  },
  {
    id: 'remove-generator-tag',
    name: 'Remove Elementor Generator Tag & Version Info',
    category: 'security',
    elementorPath: 'functions.php: add_filter(\'elementor/frontend/print_google_fonts\', \'__return_false\');',
    description: 'Menyembunyikan informasi versi Elementor dan header metadata yang tidak diperlukan dari source code untuk hardening keamanan.',
    impactScore: 7,
    cwvBenefit: 'Keamanan server & kebersihan header HTTP',
    recommended: true,
    enabled: true
  }
];

export const ElementorSetupChecklist: React.FC = () => {
  const [settings, setSettings] = useState<ElementorSettingItem[]>(INITIAL_SETTINGS);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'performance' | 'dom' | 'security'>('all');

  const handleToggle = (id: string) => {
    setSettings(prev =>
      prev.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item)
    );
  };

  const handlePresetRecommended = () => {
    setSettings(prev =>
      prev.map(item => ({ ...item, enabled: item.recommended }))
    );
  };

  const handleToggleAll = (status: boolean) => {
    setSettings(prev =>
      prev.map(item => ({ ...item, enabled: status }))
    );
  };

  // Calculations
  const totalItems = settings.length;
  const enabledCount = settings.filter(s => s.enabled).length;
  const percentage = Math.round((enabledCount / totalItems) * 100);

  const filteredSettings = activeCategory === 'all'
    ? settings
    : settings.filter(s => s.category === activeCategory);

  const handleCopySettings = () => {
    const summary = [
      `# ELEMENTOR PRO PRODUCTION OPTIMIZATION CHECKLIST`,
      `# Audit Date: ${new Date().toLocaleDateString('id-ID')}`,
      `# Score: ${percentage}% Optimal (${enabledCount}/${totalItems} Diaktifkan)\n`,
      `=== KONFIGURASI PENGATURAN ELEMENTOR ===\n`,
      ...settings.map(s => 
        `[${s.enabled ? 'X' : ' '}] ${s.name}\n` +
        `    Lokasi: ${s.elementorPath}\n` +
        `    Manfaat CWV: ${s.cwvBenefit}\n` +
        `    Status: ${s.enabled ? 'AKTIF (Optimal)' : 'NONAKTIF'}\n`
      ),
      `\n=== CATATAN SERVER cPanel ===`,
      `- Pastikan PHP Memory Limit minimal 256M (Disarankan 512M).`,
      `- Aktifkan OPcache dan Gzip/Brotli Compression di cPanel MultiPHP INI.`,
      `- Gunakan LiteSpeed Cache / WP Super Cache dengan pembersihan cache otomatis.`
    ].join('\n');

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-6 shadow-xl">
      {/* Header with Title and Score */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>Elementor Production Hardening</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Elementor Setup Checklist: Core Web Vitals & DOM Optimizer
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Daftar konfigurasi kritis Elementor v3.24+ yang wajib diaktifkan pada server cPanel beranggaran hemat untuk mencapai skor <strong>PageSpeed 90+</strong> pada perangkat seluler.
          </p>
        </div>

        {/* Live Score Badge */}
        <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-2xl border border-slate-800 self-start lg:self-auto">
          <div className="text-right">
            <div className="text-xs text-slate-400 font-medium">Optimization Score</div>
            <div className="text-2xl sm:text-3xl font-black text-white font-mono flex items-baseline justify-end space-x-1">
              <span className={percentage >= 80 ? 'text-emerald-400' : percentage >= 50 ? 'text-amber-400' : 'text-rose-400'}>
                {percentage}%
              </span>
              <span className="text-xs text-slate-500 font-normal">/ 100%</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              {enabledCount} dari {totalItems} opsi aktif
            </div>
          </div>
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={percentage >= 80 ? 'text-emerald-400' : percentage >= 50 ? 'text-amber-400' : 'text-rose-400'}
                strokeDasharray={`${percentage}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <Gauge className={`w-5 h-5 absolute ${percentage >= 80 ? 'text-emerald-400' : 'text-amber-400'}`} />
          </div>
        </div>
      </div>

      {/* Action Toolbar: Categories, Presets, and Copy Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Category Filters */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Semua ({settings.length})
          </button>
          <button
            onClick={() => setActiveCategory('performance')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center space-x-1 ${
              activeCategory === 'performance'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Zap className="w-3 h-3" />
            <span>Speed &amp; Fonts</span>
          </button>
          <button
            onClick={() => setActiveCategory('dom')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center space-x-1 ${
              activeCategory === 'dom'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Layers className="w-3 h-3" />
            <span>Flexbox &amp; DOM</span>
          </button>
          <button
            onClick={() => setActiveCategory('security')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center space-x-1 ${
              activeCategory === 'security'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Security</span>
          </button>
        </div>

        {/* Preset & Copy Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePresetRecommended}
            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-800 transition cursor-pointer flex items-center space-x-1"
            title="Terapkan semua rekomendasi optimal"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span>Reset Recommended</span>
          </button>

          <button
            onClick={handleCopySettings}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center space-x-1.5 cursor-pointer shadow-md shadow-amber-500/20"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Pengaturan Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Settings</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredSettings.map((item) => (
          <div
            key={item.id}
            onClick={() => handleToggle(item.id)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between ${
              item.enabled
                ? 'bg-slate-950/90 border-amber-500/40 shadow-sm'
                : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700 opacity-75'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex-shrink-0 text-amber-400">
                    {item.enabled ? (
                      <CheckSquare className="w-5 h-5 text-amber-400" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-600" />
                    )}
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${item.enabled ? 'text-white' : 'text-slate-400'}`}>
                      {item.name}
                    </h4>
                    <span className="text-[10px] font-mono text-amber-400/90 block mt-0.5">
                      {item.elementorPath}
                    </span>
                  </div>
                </div>

                <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold flex-shrink-0 ${
                  item.category === 'performance'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : item.category === 'dom'
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                }`}>
                  {item.category}
                </span>
              </div>

              <p className="text-xs text-slate-400 pl-8 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-900 pl-8 flex items-center justify-between text-[11px]">
              <span className="text-emerald-400 font-medium flex items-center space-x-1">
                <Zap className="w-3 h-3 text-emerald-400" />
                <span>{item.cwvBenefit}</span>
              </span>
              <span className="text-slate-500 font-mono text-[10px]">
                Impact: {item.impactScore}/10
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Info Callout Box */}
      <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800/80 flex items-start space-x-3 text-xs text-slate-300">
        <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-semibold text-white">Cara Menerapkan di WordPress Dashboard:</span>
          <p className="text-slate-400 leading-relaxed">
            Masuk ke <strong>WP Admin &gt; Elementor &gt; Settings</strong> dan tab <strong>Features (Experiments)</strong>. Aktifkan fitur di atas satu per satu, kemudian klik tombol <em>Regenerate CSS &amp; Data</em> pada tab <strong>Tools</strong> agar seluruh cache stylesheet dikompilasi ulang secara instan.
          </p>
        </div>
      </div>
    </div>
  );
};
