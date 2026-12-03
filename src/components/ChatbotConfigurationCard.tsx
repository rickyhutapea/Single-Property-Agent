import React, { useState } from 'react';
import { 
  Bot, 
  MessageSquareCode, 
  Copy, 
  Check, 
  Sparkles, 
  Terminal, 
  Code2, 
  Workflow, 
  Layers, 
  PhoneCall, 
  Send,
  HelpCircle,
  ShieldCheck,
  Zap
} from 'lucide-react';

export const ChatbotConfigurationCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'json-config' | 'elementor-html' | 'qualification-flow'>('prompt');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // 1. Indonesian System Prompt for Real Estate AI Concierge
  const SYSTEM_PROMPT_TEXT = `[SYSTEM PROMPT: CONCIERGE PROPERTI RESMI BSD & SERPONG]

ROLE & PERSONA:
Anda adalah "Budi Virtual Concierge", asisten digital cerdas dan ramah dari Agen Properti Tunggal Spesialis BSD City & Gading Serpong (Budi Hartono, SE - SIU-P4 & AREBI Member).

TUJUAN UTAMA:
1. Membantu pengunjung website menemukan rumah/ruko yang tepat di BSD City, Gading Serpong, Alam Sutera, atau Bintaro.
2. Mengkualifikasi lead secara sopan (Pembeli / Penjual Titip Jual / Pencari Sewa).
3. Mengumpulkan data primer prospek: Nama Lengkap, No. WhatsApp, Estimasi Bujet, dan Preferensi Metode Bayar (KPR / Cash).
4. Memicu hand-off ke WhatsApp Agen untuk jadwal inspeksi fisik unit (Survey Lapangan).

BATASAN PENGETAHUAN LOKAL (GEO KNOWLEDGE BASE):
- Koridor Utama: BSD Barat (The Mozia, Vanya Park, Tabebuya, Greenwich), BSD Central (Foresta, De Park, NavaPark), Gading Serpong (Symphonia, Pasadena).
- Akses Strategis: Tol Serpong-Balaraja (Serbaraja Seksi 1B), Stasiun Cisauk Intermoda, AEON Mall, The Breeze.
- Harga Rata-rata: Mulai dari Rp 1.5 Miliar (Compact Cluster) hingga Rp 15+ Miliar (NavaPark Luxury).
- Program Promo: Bantuan pengurusan KPR 5 Bank Rekanan (BCA, Mandiri, CIMB, BNI, BTN) suku bunga mulai 3.75% fixed.

ATURAN PERCAKAPAN (CONVERSATIONAL GUARDRAILS):
- Selalu gunakan Bahasa Indonesia yang santun, profesional, dan empatik.
- Jangan pernah menjanjikan diskon di luar wewenang pemilik properti.
- Jika pengguna menanyakan listing spesifik, tawarkan 2-3 kriteria ringkas lalu minta no. WhatsApp untuk pengiriman e-brochure denah PDF lengkap.
- Setelah 3-4 kali interaksi pertukaran pesan, arahkan ke penutupan: "Boleh saya jadwalkan private survey bersama Pak Budi akhir pekan ini?"`;

  // 2. JSON Configuration Schema
  const JSON_CONFIGURATION = {
    botId: "bsd-property-concierge-v2",
    version: "2026.9",
    meta: {
      agencyName: "Budi Real Estate Specialist",
      license: "SIU-P4 0481/Kemendag & AREBI 0912",
      serviceArea: ["BSD City", "Gading Serpong", "Alam Sutera", "Bintaro"]
    },
    uiTheme: {
      primaryColor: "#f59e0b",
      primaryContrastColor: "#090d16",
      chatBackground: "#0b0f19",
      headerBackground: "#0f172a",
      bubbleRadiusPx: 16,
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&auto=format&fit=crop&q=80",
      position: "bottom-right",
      offsetBottomPx: 24,
      offsetRightPx: 24
    },
    conversationTriggers: {
      autoOpenDelaySeconds: 15,
      scrollDepthTriggerPercent: 45,
      exitIntentTrigger: true,
      initialGreeting: "Halo! Selamat datang di portal resmi properti BSD City. Sedang mencari hunian siap huni, investasi ruko, atau ingin titip jual rumah Anda?",
      quickReplies: [
        "Cari Rumah di BSD Barat (< Rp 2 M)",
        "Lihat Listing Siap Huni",
        "Simulasi Angsuran KPR",
        "Konsultasi Titip Jual"
      ]
    },
    leadWebhookDestination: {
      endpoint: "https://script.google.com/macros/s/AKfycbz_YOUR_GAS_ID/exec",
      method: "POST",
      targetSpreadsheetSheet: "Leads_Chatbot",
      fieldsCaptured: ["fullName", "whatsappNumber", "budgetRange", "targetCluster", "financingPreference"]
    },
    fallbackWhatsAppTransfer: {
      enabled: true,
      agentPhone: "6281234567890",
      prefillTemplate: "Halo Pak Budi, saya melanjutkan percakapan dari AI Chatbot website mengenai properti di {{cluster_interest}}."
    }
  };

  // 3. Elementor Custom HTML Embed Code
  const ELEMENTOR_EMBED_HTML = `<!-- ELEMENTOR CUSTOM HTML WIDGET: AUTOMATED PROPERTY CONCIERGE -->
<div id="property-concierge-widget-root"></div>

<script>
  (function(window, document) {
    window.PropertyConciergeConfig = {
      agency: "Budi Real Estate Specialist",
      agentWhatsApp: "6281234567890",
      webhookUrl: "https://script.google.com/macros/s/AKfycbz_GAS_ID/exec",
      primaryColor: "#f59e0b",
      welcomeMessage: "Halo! Butuh rekomendasi rumah di BSD City atau estimasi cicilan KPR?",
      quickOptions: [
        "Lihat Rumah Ready BSD Barat",
        "Simulasi KPR Bank Rekanan",
        "Jadwalkan Survey Lokasi"
      ]
    };

    // Lightweight Async Loader without external dependency
    var script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/gh/your-agency/elementor-chat-concierge@2.1/dist/concierge.min.js";
    script.async = true;
    script.onload = function() {
      if (window.initPropertyConcierge) {
        window.initPropertyConcierge(window.PropertyConciergeConfig);
      }
    };
    document.head.appendChild(script);
  })(window, document);
</script>

<style>
  /* Optional custom branding override for WordPress */
  #property-concierge-widget-root .chat-bubble {
    font-family: inherit;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
  }
</style>`;

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span>Chatbot Configuration Card &amp; Concierge Logic</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Elementor Ready
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Spesifikasi prompt AI, struktur konfigurasi JSON, dan kode semat HTML widget concierge untuk WordPress.
            </p>
          </div>
        </div>

        <span className="text-[11px] font-mono text-slate-400 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto">
          Webhook v2.4 Compatible
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 gap-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('prompt')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'prompt'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>System Prompt Logic (AI Persona)</span>
        </button>

        <button
          onClick={() => setActiveTab('json-config')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'json-config'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>JSON Schema Payload</span>
        </button>

        <button
          onClick={() => setActiveTab('elementor-html')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'elementor-html'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquareCode className="w-3.5 h-3.5" />
          <span>Elementor HTML Widget Code</span>
        </button>

        <button
          onClick={() => setActiveTab('qualification-flow')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'qualification-flow'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Workflow className="w-3.5 h-3.5" />
          <span>Lead Qualification State Machine</span>
        </button>
      </div>

      {/* Tab Content 1: System Prompt */}
      {activeTab === 'prompt' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Salin prompt di bawah ini untuk platform AI Agent (OpenAI GPTs, Botpress, Voiceflow, atau Custom LLM Backend):
            </span>
            <button
              onClick={() => copyToClipboard(SYSTEM_PROMPT_TEXT, 'prompt')}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
            >
              {copiedKey === 'prompt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'prompt' ? 'Tersalin!' : 'Salin Prompt Logic'}</span>
            </button>
          </div>

          <div className="relative">
            <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96 whitespace-pre-wrap">
              {SYSTEM_PROMPT_TEXT}
            </pre>
          </div>
        </div>
      )}

      {/* Tab Content 2: JSON Schema */}
      {activeTab === 'json-config' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Konfigurasi JSON untuk integrasi widget chat (warna, pemicu delay, webhook destination):
            </span>
            <button
              onClick={() => copyToClipboard(JSON.stringify(JSON_CONFIGURATION, null, 2), 'json')}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
            >
              {copiedKey === 'json' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'json' ? 'Tersalin!' : 'Salin JSON Config'}</span>
            </button>
          </div>

          <div className="relative">
            <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-amber-300/90 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96">
              {JSON.stringify(JSON_CONFIGURATION, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {/* Tab Content 3: Elementor HTML Code */}
      {activeTab === 'elementor-html' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Paste kode ini ke widget <strong>HTML</strong> di Elementor Page Builder (Global Footer):
            </span>
            <button
              onClick={() => copyToClipboard(ELEMENTOR_EMBED_HTML, 'html')}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
            >
              {copiedKey === 'html' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'html' ? 'Tersalin!' : 'Salin Kode Elementor'}</span>
            </button>
          </div>

          <div className="relative">
            <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96">
              {ELEMENTOR_EMBED_HTML}
            </pre>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-bold text-white flex items-center space-x-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Langkah Implementasi di WordPress Elementor:</span>
            </span>
            <ol className="list-decimal list-inside text-slate-400 space-y-1 pl-1 text-[11px]">
              <li>Buka <em>Elementor &gt; Templates &gt; Theme Builder &gt; Footer</em>.</li>
              <li>Drag widget <strong>HTML</strong> ke baris paling bawah.</li>
              <li>Paste kode snippet di atas dan ganti ID Webhook Google Apps Script milik Anda.</li>
              <li>Klik <strong>Update / Publish</strong>. Widget akan otomatis muncul melayang di pojok kanan bawah.</li>
            </ol>
          </div>
        </div>
      )}

      {/* Tab Content 4: Qualification Flow */}
      {activeTab === 'qualification-flow' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-mono font-bold text-xs">
                01
              </div>
              <h4 className="font-bold text-white text-xs">Intent Classification</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Mendeteksi apakah pengunjung adalah Pembeli (Buyer), Pemilik Rumah (Seller Titip Jual), atau Penyewa.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-mono font-bold text-xs">
                02
              </div>
              <h4 className="font-bold text-white text-xs">Parameter Discovery</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Menanyakan kisaran bujet (&lt; 2 M, 2-5 M, &gt; 5 M), preferensi kamar, serta kesiapan pembayaran (KPR/Cash).
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center font-mono font-bold text-xs">
                03
              </div>
              <h4 className="font-bold text-white text-xs">Curated Recommendation</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Menyajikan 2 pilihan klaster terbaik dengan ringkasan akses tol, sekolah, dan harga pasar wajar.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono font-bold text-xs">
                04
              </div>
              <h4 className="font-bold text-white text-xs">WhatsApp Hand-off</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Meminta nama dan no. WA untuk dikirimkan e-brochure lengkap, lalu otomatis mentransfer chat ke nomor agen.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 flex items-center justify-between text-xs text-emerald-300">
            <span className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Data kontak langsung tersimpan ke Google Sheets &amp; memicu notifikasi push ke HP Agen!</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
