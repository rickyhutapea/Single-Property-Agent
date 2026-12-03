import React, { useState } from 'react';
import { GOOGLE_APPS_SCRIPT_CODE } from '../data/blueprintData';
import { LeadSubmission } from '../types';
import { LeadCaptureForm } from './LeadCaptureForm';
import { WebhookDebugger } from './WebhookDebugger';
import { ChatbotConfigurationCard } from './ChatbotConfigurationCard';
import { 
  Webhook, 
  Smartphone, 
  FileSpreadsheet, 
  MessageSquare, 
  Send, 
  Copy, 
  Check, 
  ExternalLink, 
  ShieldAlert, 
  Clock, 
  UserCheck, 
  Sparkles,
  PhoneCall,
  Calendar,
  Terminal,
  Bot
} from 'lucide-react';

export const Pillar5CRM: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'wa-builder' | 'apps-script' | 'appsheet-schema' | 'form-simulator' | 'webhook-debugger' | 'chatbot-config'>('wa-builder');
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedWaUrl, setCopiedWaUrl] = useState(false);

  // WhatsApp Link Builder State
  const [agentPhone, setAgentPhone] = useState('6281234567890');
  const [agentName, setAgentName] = useState('Budi');
  const [propTitle, setPropTitle] = useState('Rumah 2 Lantai Siap Huni BSD City');
  const [propId, setPropId] = useState('PRP-0102');
  const [buyerName, setBuyerName] = useState('Pak Hendra');
  const [customIntent, setCustomIntent] = useState<'survey' | 'kpr' | 'nego'>('survey');

  // Interactive Form Simulator State
  const [simName, setSimName] = useState('Rudi Wijaya');
  const [simPhone, setSimPhone] = useState('081398765432');
  const [simEmail, setSimEmail] = useState('rudi.w@gmail.com');
  const [simFinancing, setSimFinancing] = useState<'KPR' | 'Cash Keras' | 'Cash Bertahap'>('KPR');
  const [simDate, setSimDate] = useState('2026-09-22');
  const [simSubmissions, setSimSubmissions] = useState<LeadSubmission[]>([
    {
      id: 'LEAD-260918-4821',
      timestamp: '2026-09-18 09:15:22',
      propertyId: 'PRP-0102',
      propertyTitle: 'Rumah 2 Lantai Siap Huni BSD City',
      leadName: 'Hendra Santoso',
      whatsapp: '6281298761234',
      email: 'hendra.s@gmail.com',
      financingMethod: 'KPR',
      surveyDate: '2026-09-20',
      status: 'Survey Scheduled',
      notes: 'Minat simulasi KPR Bank BCA tenor 15 tahun'
    },
    {
      id: 'LEAD-260917-1940',
      timestamp: '2026-09-17 14:40:10',
      propertyId: 'PRP-0089',
      propertyTitle: 'Ruko Komersial Gading Serpong Boulevard',
      leadName: 'Ibu Ratna Dewi',
      whatsapp: '62811882233',
      email: 'ratna.d@corporate.id',
      financingMethod: 'Cash Keras',
      surveyDate: '2026-09-19',
      status: 'Negotiation',
      notes: 'Mencari ruko untuk kantor konsultan pajak'
    }
  ]);

  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);

  // Construct Dynamic WhatsApp URL
  const intentMessage = 
    customIntent === 'survey'
      ? `Halo ${agentName}, saya ${buyerName}. Saya melihat listing "${propTitle}" (ID: ${propId}) di website Anda. Apakah unit ini masih tersedia dan bisa dijadwalkan survey lokasi akhir pekan ini?`
      : customIntent === 'kpr'
      ? `Halo ${agentName}, saya ${buyerName}. Tertarik dengan unit "${propTitle}" (ID: ${propId}). Apakah sertifikat SHM sudah on-hand dan bisa dibantu pengajuan KPR bank rekanan?`
      : `Halo ${agentName}, saya ${buyerName}. Ingin menanyakan harga net dan opsi pembayaran untuk "${propTitle}" (ID: ${propId}). Terima kasih.`;

  const dynamicWhatsAppUrl = `https://wa.me/${agentPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(intentMessage)}`;

  const handleSimulateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: LeadSubmission = {
      id: `LEAD-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      propertyId: propId,
      propertyTitle: propTitle,
      leadName: simName,
      whatsapp: simPhone.startsWith('0') ? '62' + simPhone.slice(1) : simPhone,
      email: simEmail,
      financingMethod: simFinancing,
      surveyDate: simDate,
      status: 'New',
      notes: 'Otomatis masuk dari Webhook Elementor Form'
    };

    setSimSubmissions([newLead, ...simSubmissions]);
    setFormSuccessMessage(`Lead #${newLead.id} berhasil dicatat dan diposting via Webhook!`);
    setTimeout(() => setFormSuccessMessage(null), 4000);
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const handleCopyWaUrl = () => {
    navigator.clipboard.writeText(dynamicWhatsAppUrl);
    setCopiedWaUrl(true);
    setTimeout(() => setCopiedWaUrl(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <Webhook className="w-3.5 h-3.5" />
            <span>Pillar 05 · CRM Integration &amp; Lead Management</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Lightweight Lead Automation: Webhooks, Google Sheets, AppSheet &amp; Dynamic WhatsApp
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Sistem penangkap prospek terpadu tanpa biaya lisensi bulanan CRM yang mahal. Mengalirkan data formulir Elementor secara real-time ke Google Sheets via Google Apps Script, tersinkronisasi langsung ke aplikasi mobile <strong>AppSheet</strong> agen tunggal.
          </p>
        </div>
      </div>

      {/* Sub tabs */}
      <div className="flex border-b border-slate-800 gap-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveSubTab('wa-builder')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'wa-builder'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Dynamic WhatsApp URL Generator</span>
        </button>

        <button
          onClick={() => setActiveSubTab('form-simulator')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'form-simulator'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>LeadCaptureForm &amp; Webhook Simulator</span>
        </button>

        <button
          onClick={() => setActiveSubTab('webhook-debugger')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'webhook-debugger'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Terminal className="w-4 h-4 text-amber-400" />
          <span>Live Webhook Debugger &amp; Logs</span>
        </button>

        <button
          onClick={() => setActiveSubTab('appsheet-schema')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'appsheet-schema'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Skema Database Google Sheets &amp; AppSheet</span>
        </button>

        <button
          onClick={() => setActiveSubTab('apps-script')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'apps-script'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Google Apps Script Code (doPost Webhook)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('chatbot-config')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
            activeSubTab === 'chatbot-config'
              ? 'bg-slate-900 text-amber-400 border-t-2 border-amber-400 border-x border-slate-800'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Bot className="w-4 h-4 text-amber-400" />
          <span>AI Concierge Chatbot Config</span>
        </button>
      </div>

      {/* SUBTAB 1: DYNAMIC WHATSAPP URL GENERATOR */}
      {activeSubTab === 'wa-builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Konfigurasi Parameter Pesan Dinamis</span>
            </h3>
            <p className="text-xs text-slate-400">
              Ubah nilai di bawah untuk melihat bagaimana link WhatsApp secara otomatis membawa konteks judul dan ID listing properti:
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nomor WhatsApp Agen (Format 62xxx):</label>
                <input
                  type="text"
                  value={agentPhone}
                  onChange={(e) => setAgentPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Nama Panggilan Agen:</label>
                  <input
                    type="text"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">ID Listing Properti (ACF):</label>
                  <input
                    type="text"
                    value={propId}
                    onChange={(e) => setPropId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-amber-400 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Judul Listing Properti (Dynamic Title):</label>
                <input
                  type="text"
                  value={propTitle}
                  onChange={(e) => setPropTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1.5">Intensi Calon Pembeli (Pre-selected Intent):</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomIntent('survey')}
                    className={`py-2 px-2 text-center rounded-lg font-medium border text-[11px] transition ${
                      customIntent === 'survey'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    📅 Jadwal Survey
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomIntent('kpr')}
                    className={`py-2 px-2 text-center rounded-lg font-medium border text-[11px] transition ${
                      customIntent === 'kpr'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    🏦 Info KPR &amp; Legalitas
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomIntent('nego')}
                    className={`py-2 px-2 text-center rounded-lg font-medium border text-[11px] transition ${
                      customIntent === 'nego'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    💰 Nego Harga
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Preview & Real Link */}
          <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Pratinjau Percakapan WhatsApp Pembeli
              </span>
              <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                wa.me API Ready
              </span>
            </div>

            {/* Chat Bubble simulation */}
            <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-2xl p-4 relative">
              <div className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Pesan Awal yang Otomatis Terisi di Aplikasi WhatsApp Calon Pembeli:</span>
              </div>
              <div className="bg-emerald-900/40 text-emerald-100 p-3.5 rounded-xl text-xs leading-relaxed border border-emerald-700/40 shadow-inner">
                "{intentMessage}"
              </div>
            </div>

            {/* Generated Raw URL */}
            <div className="space-y-1.5">
              <label className="text-[11px] text-slate-400 font-medium block">
                Hasil Enkripsi URL WhatsApp (Dynamic URL Tag di Elementor):
              </label>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 break-all text-[11px] font-mono text-amber-300 select-all">
                {dynamicWhatsAppUrl}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleCopyWaUrl}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 transition flex items-center justify-center space-x-1.5 cursor-pointer border border-slate-700"
              >
                {copiedWaUrl ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Link Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Dynamic URL</span>
                  </>
                )}
              </button>

              <a
                href={dynamicWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition flex items-center justify-center space-x-1.5 shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Uji Langsung Chat WA</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: LIVE LEAD CAPTURE FORM & WEBHOOK SIMULATOR */}
      {activeSubTab === 'form-simulator' && (
        <div className="space-y-6">
          {/* Integrated High-Conversion Lead Capture Form with Hidden CRM Fields */}
          <LeadCaptureForm
            onLeadCaptured={(newLead) => {
              setSimSubmissions([newLead, ...simSubmissions]);
            }}
            defaultPropertyId={propId}
          />

          {/* Real-time Lead Database Table (Google Sheets Live View) */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-2">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  <span>Tabel Data Masuk (Google Sheets Live Spreadsheet View)</span>
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {simSubmissions.length} data prospek tersimpan secara otomatis dari formulir &amp; webhook.
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Sync Google Sheets Real-time</span>
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] text-slate-400 font-mono bg-slate-950/60">
                    <th className="py-3 px-3.5">Lead ID &amp; Waktu</th>
                    <th className="py-3 px-3.5">Nama &amp; WhatsApp</th>
                    <th className="py-3 px-3.5">Properti Pilihan</th>
                    <th className="py-3 px-3.5">Metode Bayar</th>
                    <th className="py-3 px-3.5">Jadwal Survey</th>
                    <th className="py-3 px-3.5">Status Pipeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {simSubmissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-900/60 transition">
                      <td className="py-3 px-3.5 font-mono text-[11px]">
                        <span className="text-amber-400 block font-semibold">{sub.id}</span>
                        <span className="text-slate-500 text-[10px]">{sub.timestamp}</span>
                      </td>
                      <td className="py-3 px-3.5">
                        <span className="font-semibold text-white block">{sub.leadName}</span>
                        <a 
                          href={`https://wa.me/${sub.whatsapp}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-emerald-400 text-[11px] hover:underline flex items-center gap-1 mt-0.5"
                        >
                          +{sub.whatsapp}
                        </a>
                      </td>
                      <td className="py-3 px-3.5">
                        <span className="text-slate-200 block truncate max-w-[180px]">{sub.propertyTitle}</span>
                        <span className="text-slate-500 text-[10px] font-mono">ID: {sub.propertyId}</span>
                      </td>
                      <td className="py-3 px-3.5">
                        <span className="px-2.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-medium">
                          {sub.financingMethod}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-slate-300 text-[11px]">
                        {sub.surveyDate}
                      </td>
                      <td className="py-3 px-3.5">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-semibold ${
                          sub.status === 'New'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : sub.status === 'Negotiation'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {sub.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: APPSHEET OPTIMIZATION SCHEMA */}
      {activeSubTab === 'appsheet-schema' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Smartphone className="w-5 h-5 text-amber-400" />
              <span>Optimasi AppSheet: Manajemen Prospek Properti Mobile untuk Agen</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Dengan mengoneksikan Google Sheets ini ke <strong>AppSheet (gratis untuk penggunaan personal agen)</strong>, agen tunggal mendapatkan aplikasi CRM native di smartphone iOS/Android dengan fitur actionable:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <PhoneCall className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">One-Tap Call &amp; WhatsApp Action</h4>
              <p className="text-slate-400 leading-relaxed">
                Tetapkan kolom <code>WhatsApp_Number</code> bertipe <strong>Phone</strong> di AppSheet. Tombol panggil dan ikon chat WhatsApp otomatis muncul untuk respon cepat &lt; 5 menit.
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">Status Pipeline (Enum)</h4>
              <p className="text-slate-400 leading-relaxed">
                Ubah <code>Lead_Status</code> menjadi tipe <strong>Enum</strong> dengan opsi berwarna: <em>New, Contacted, Survey Scheduled, Survey Done, Negotiating, Closed Won, Closed Lost</em>.
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">Kalender Jadwal Survey Lapangan</h4>
              <p className="text-slate-400 leading-relaxed">
                Buat UX View tipe <strong>Calendar</strong> berdasarkan kolom <code>Survey_Date</code> sehingga jadwal janji temu survey rumah tersusun rapi di kalender handphone agen.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB: WEBHOOK DEBUGGER */}
      {activeSubTab === 'webhook-debugger' && (
        <WebhookDebugger />
      )}

      {/* SUBTAB 4: GOOGLE APPS SCRIPT CODE */}
      {activeSubTab === 'apps-script' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">
                Google Apps Script: doPost(e) Webhook Listener &amp; Instant Telegram Alert
              </h3>
              <p className="text-xs text-slate-400">
                Buka Google Sheets &gt; Extensions &gt; Apps Script &gt; Salin kode ini &gt; Deploy as Web App.
              </p>
            </div>
            <button
              onClick={handleCopyScript}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer font-bold shadow-md shadow-amber-500/20"
            >
              {copiedScript ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Kode Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Seluruh Script</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto max-h-[500px]">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed">
              <code>{GOOGLE_APPS_SCRIPT_CODE}</code>
            </pre>
          </div>
        </div>
      )}

      {/* SUBTAB 6: CHATBOT CONFIGURATION CARD */}
      {activeSubTab === 'chatbot-config' && (
        <ChatbotConfigurationCard />
      )}
    </div>
  );
};
