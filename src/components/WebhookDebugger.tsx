import React, { useState } from 'react';
import { 
  Terminal, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  RotateCcw, 
  Play, 
  Filter, 
  Search, 
  Copy, 
  Check, 
  ExternalLink,
  ChevronRight,
  Code2,
  Trash2,
  Sparkles,
  Zap,
  ArrowDownRight,
  ShieldAlert
} from 'lucide-react';

export type WebhookStatus = 'Success' | 'Pending' | 'Failed';

export interface WebhookLogEntry {
  id: string;
  timestamp: string;
  leadName: string;
  phone: string;
  propertyId: string;
  propertyTitle: string;
  status: WebhookStatus;
  httpStatus: number;
  latencyMs: number;
  payload: Record<string, any>;
  response: Record<string, any>;
  errorMessage?: string;
}

const INITIAL_LOGS: WebhookLogEntry[] = [
  {
    id: 'REQ-9402',
    timestamp: 'Baru Saja (07:54:12)',
    leadName: 'Dian Permata',
    phone: '6281299887766',
    propertyId: 'PRP-0102',
    propertyTitle: 'Rumah 2 Lantai BSD City Siap Huni',
    status: 'Success',
    httpStatus: 200,
    latencyMs: 164,
    payload: {
      action: 'lead_capture_submission',
      timestamp: '2026-09-18T07:54:12.102Z',
      lead_name: 'Dian Permata',
      whatsapp: '6281299887766',
      email: 'dian.permata@gmail.com',
      property_id: 'PRP-0102',
      property_title: 'Rumah 2 Lantai BSD City Siap Huni',
      financing_method: 'KPR',
      survey_date: '2026-09-22',
      utm_source: 'google_cpc',
      utm_medium: 'search',
      utm_campaign: 'bsd_cluster_rumah'
    },
    response: {
      status: 'SUCCESS',
      message: 'Lead record appended to Google Sheets row 42',
      lead_id: 'LD-9402',
      sheet_name: 'Leads_2026',
      whatsapp_dispatch: 'QUEUED',
      execution_time_ms: 164
    }
  },
  {
    id: 'REQ-9401',
    timestamp: '4 Menit Lalu (07:50:03)',
    leadName: 'Rendra Wijaya',
    phone: '6281122334455',
    propertyId: 'PRP-0103',
    propertyTitle: 'Kavling Hoek Komersial Foresta',
    status: 'Success',
    httpStatus: 200,
    latencyMs: 218,
    payload: {
      action: 'lead_capture_submission',
      timestamp: '2026-09-18T07:50:03.042Z',
      lead_name: 'Rendra Wijaya',
      whatsapp: '6281122334455',
      email: 'rendra.w@korporasi.co.id',
      property_id: 'PRP-0103',
      property_title: 'Kavling Hoek Komersial Foresta',
      financing_method: 'Cash Keras',
      survey_date: '2026-09-20',
      utm_source: 'facebook_ads',
      utm_medium: 'carousel',
      utm_campaign: 'foresta_commercial_retargeting'
    },
    response: {
      status: 'SUCCESS',
      message: 'Lead record appended to Google Sheets row 41',
      lead_id: 'LD-9401',
      sheet_name: 'Leads_2026',
      whatsapp_dispatch: 'SENT',
      execution_time_ms: 218
    }
  },
  {
    id: 'REQ-9400',
    timestamp: '12 Menit Lalu (07:42:55)',
    leadName: 'Calon Prospek (Spam IP)',
    phone: '628999999999',
    propertyId: 'PRP-UNKNOWN',
    propertyTitle: 'Unknown Property Entry',
    status: 'Failed',
    httpStatus: 429,
    latencyMs: 48,
    errorMessage: 'Rate Limit Exceeded: Lebih dari 5 request per 60 detik dari IP yang sama. Webhook menolak eksekusi untuk proteksi Google Quota.',
    payload: {
      action: 'lead_capture_submission',
      timestamp: '2026-09-18T07:42:55.312Z',
      lead_name: 'Calon Prospek (Spam IP)',
      whatsapp: '628999999999',
      email: 'bot@spam-test.xyz',
      property_id: 'PRP-UNKNOWN',
      financing_method: 'Cash Keras',
      utm_source: 'direct',
      utm_medium: 'none'
    },
    response: {
      status: 'ERROR',
      error_code: 'RATE_LIMIT_EXCEEDED',
      retry_after_seconds: 60,
      ip_address_hash: '8f2a...c01e'
    }
  },
  {
    id: 'REQ-9399',
    timestamp: '25 Menit Lalu (07:30:19)',
    leadName: 'Siti Rahmawati',
    phone: '6285712345678',
    propertyId: 'PRP-0104',
    propertyTitle: 'Townhouse Minimalis Dekat Stasiun Cisauk',
    status: 'Success',
    httpStatus: 200,
    latencyMs: 182,
    payload: {
      action: 'lead_capture_submission',
      timestamp: '2026-09-18T07:30:19.821Z',
      lead_name: 'Siti Rahmawati',
      whatsapp: '6285712345678',
      email: 'siti.rahma@gmail.com',
      property_id: 'PRP-0104',
      property_title: 'Townhouse Minimalis Dekat Stasiun Cisauk',
      financing_method: 'KPR',
      survey_date: '2026-09-24',
      utm_source: 'organic_search',
      utm_medium: 'seo',
      utm_campaign: 'cisauk_stasiun_rumah'
    },
    response: {
      status: 'SUCCESS',
      message: 'Lead record appended to Google Sheets row 40',
      lead_id: 'LD-9399',
      sheet_name: 'Leads_2026',
      whatsapp_dispatch: 'SENT',
      execution_time_ms: 182
    }
  }
];

export const WebhookDebugger: React.FC = () => {
  const [logs, setLogs] = useState<WebhookLogEntry[]>(INITIAL_LOGS);
  const [selectedLog, setSelectedLog] = useState<WebhookLogEntry>(INITIAL_LOGS[0]);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Success' | 'Pending' | 'Failed'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Filter logs
  const filteredLogs = logs.filter(log => {
    const matchesStatus = statusFilter === 'All' || log.status === statusFilter;
    const matchesSearch = searchQuery === '' || 
      log.leadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.phone.includes(searchQuery) ||
      log.propertyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate metrics
  const totalRequests = logs.length;
  const successCount = logs.filter(l => l.status === 'Success').length;
  const failedCount = logs.filter(l => l.status === 'Failed').length;
  const pendingCount = logs.filter(l => l.status === 'Pending').length;
  const successRate = totalRequests > 0 ? Math.round((successCount / totalRequests) * 100) : 100;
  const avgLatency = totalRequests > 0 
    ? Math.round(logs.reduce((acc, curr) => acc + curr.latencyMs, 0) / totalRequests)
    : 0;

  // Simulate new incoming lead submission
  const handleSimulateIncoming = () => {
    setIsSimulating(true);
    const mockNames = [
      'Agus Pratama', 
      'Maya Anggraini', 
      'Kevin Chandra', 
      'Indah Wulandari', 
      'Hendro Gunawan'
    ];
    const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
    const randomPhone = `6281${Math.floor(10000000 + Math.random() * 90000000)}`;
    const randomId = `REQ-${Math.floor(9500 + Math.random() * 500)}`;
    const propId = 'PRP-0102';
    const propTitle = 'Rumah 2 Lantai BSD City Siap Huni';

    const newPendingEntry: WebhookLogEntry = {
      id: randomId,
      timestamp: 'Baru Saja (Proses...)',
      leadName: randomName,
      phone: randomPhone,
      propertyId: propId,
      propertyTitle: propTitle,
      status: 'Pending',
      httpStatus: 102, // Processing
      latencyMs: 35,
      payload: {
        action: 'lead_capture_submission',
        timestamp: new Date().toISOString(),
        lead_name: randomName,
        whatsapp: randomPhone,
        email: `${randomName.toLowerCase().replace(' ', '.')}@gmail.com`,
        property_id: propId,
        property_title: propTitle,
        financing_method: Math.random() > 0.4 ? 'KPR' : 'Cash Bertahap',
        survey_date: '2026-09-25',
        utm_source: 'instagram_reels',
        utm_medium: 'bio_link',
        utm_campaign: 'bsd_house_tour_2026'
      },
      response: {
        status: 'PROCESSING',
        message: 'Request diterima, mengunci spreadsheet via LockService...'
      }
    };

    setLogs(prev => [newPendingEntry, ...prev]);
    setSelectedLog(newPendingEntry);

    // After 600ms, mark as Success
    setTimeout(() => {
      const finalLatency = Math.floor(140 + Math.random() * 90);
      const updatedSuccessEntry: WebhookLogEntry = {
        ...newPendingEntry,
        timestamp: 'Baru Saja',
        status: 'Success',
        httpStatus: 200,
        latencyMs: finalLatency,
        response: {
          status: 'SUCCESS',
          message: `Lead tersimpan di baris baru Google Sheets. Notifikasi WA terkirim ke +${randomPhone}`,
          lead_id: `LD-${Math.floor(9500 + Math.random() * 400)}`,
          sheet_name: 'Leads_2026',
          whatsapp_dispatch: 'SENT',
          execution_time_ms: finalLatency
        }
      };

      setLogs(prev => prev.map(l => l.id === randomId ? updatedSuccessEntry : l));
      setSelectedLog(updatedSuccessEntry);
      setIsSimulating(false);
    }, 700);
  };

  // Retry a failed webhook
  const handleRetry = (logId: string) => {
    setLogs(prev => prev.map(l => {
      if (l.id === logId) {
        return {
          ...l,
          status: 'Success',
          httpStatus: 200,
          latencyMs: 175,
          errorMessage: undefined,
          response: {
            status: 'SUCCESS',
            message: 'Retry berhasil! Lead dialokasikan ulang ke Google Sheets.',
            retry_timestamp: new Date().toISOString(),
            execution_time_ms: 175
          }
        };
      }
      return l;
    }));

    if (selectedLog.id === logId) {
      setSelectedLog({
        ...selectedLog,
        status: 'Success',
        httpStatus: 200,
        latencyMs: 175,
        errorMessage: undefined,
        response: {
          status: 'SUCCESS',
          message: 'Retry berhasil! Lead dialokasikan ulang ke Google Sheets.',
          retry_timestamp: new Date().toISOString(),
          execution_time_ms: 175
        }
      });
    }
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(JSON.stringify(selectedLog.payload, null, 2));
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-6 shadow-xl">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Developer Webhook Inspector</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Webhook Debugger &amp; Live Submission Log
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Monitor dan inspeksi setiap paket data lead yang dikirimkan oleh form Elementor Pro ke endpoint Google Apps Script. Dilengkapi status HTTP, payload inspeksi, dan auto-retry simulasi.
          </p>
        </div>

        {/* Live Controls */}
        <div className="flex items-center space-x-2 self-start lg:self-auto">
          <button
            onClick={handleSimulateIncoming}
            disabled={isSimulating}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center space-x-1.5 cursor-pointer shadow-md shadow-amber-500/20 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Memproses Webhook...' : 'Simulasi Lead Masuk'}</span>
          </button>

          <button
            onClick={handleClearLogs}
            className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-rose-400 border border-slate-800 transition cursor-pointer"
            title="Bersihkan Log"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Telemetry Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
          <span className="text-[11px] text-slate-400 font-medium">Total Webhook Requests</span>
          <div className="text-xl font-bold font-mono text-white mt-0.5">{totalRequests}</div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Log tersimpan di buffer</span>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
          <span className="text-[11px] text-slate-400 font-medium">Success Rate (200 OK)</span>
          <div className="text-xl font-bold font-mono text-emerald-400 mt-0.5">{successRate}%</div>
          <span className="text-[10px] text-emerald-500/80 mt-0.5 block">{successCount} sukses terproses</span>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
          <span className="text-[11px] text-slate-400 font-medium">Rata-rata Latensi Server</span>
          <div className="text-xl font-bold font-mono text-amber-400 mt-0.5">{avgLatency} ms</div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Google Apps Script exec</span>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
          <span className="text-[11px] text-slate-400 font-medium">Failed / Rate Limited</span>
          <div className={`text-xl font-bold font-mono mt-0.5 ${failedCount > 0 ? 'text-rose-400' : 'text-slate-400'}`}>
            {failedCount}
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">{pendingCount} in-flight execution</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Filters */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          {(['All', 'Success', 'Pending', 'Failed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
                statusFilter === status
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {status === 'Success' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
              {status === 'Pending' && <Clock className="w-3 h-3 text-amber-400" />}
              {status === 'Failed' && <AlertCircle className="w-3 h-3 text-rose-400" />}
              <span>{status}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama, WhatsApp, ID..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Main Split View: Log Stream (Left) & Inspector Drawer (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Log Entries List */}
        <div className="lg:col-span-6 bg-slate-950/70 border border-slate-800 rounded-2xl p-3 space-y-2 max-h-[580px] overflow-y-auto scrollbar-thin">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              Tidak ada data webhook yang cocok dengan filter.
            </div>
          ) : (
            filteredLogs.map(log => {
              const isSelected = selectedLog?.id === log.id;
              return (
                <div
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-slate-900 border-amber-500/50 shadow-md'
                      : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold flex items-center space-x-1 ${
                        log.status === 'Success'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : log.status === 'Pending'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      }`}>
                        {log.status === 'Success' && <CheckCircle2 className="w-3 h-3" />}
                        {log.status === 'Pending' && <Clock className="w-3 h-3" />}
                        {log.status === 'Failed' && <AlertCircle className="w-3 h-3" />}
                        <span>{log.status}</span>
                      </span>

                      <span className="font-mono text-xs text-white font-semibold">
                        {log.id}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 font-mono text-[11px] text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                        {log.httpStatus}
                      </span>
                      <span>{log.latencyMs}ms</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white block">{log.leadName}</span>
                      <span className="text-[11px] text-slate-400 font-mono">+{log.phone}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-300 text-[11px] block">{log.propertyId}</span>
                      <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Inspector Drawer */}
        <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          {selectedLog ? (
            <div className="space-y-4">
              {/* Top Details */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-amber-400">{selectedLog.id}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                      selectedLog.status === 'Success'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : selectedLog.status === 'Pending'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                    }`}>
                      HTTP {selectedLog.httpStatus} ({selectedLog.status})
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-0.5 block font-mono">
                    Waktu: {selectedLog.timestamp} · Latency: {selectedLog.latencyMs}ms
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {selectedLog.status === 'Failed' && (
                    <button
                      onClick={() => handleRetry(selectedLog.id)}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retry</span>
                    </button>
                  )}
                  <button
                    onClick={handleCopyPayload}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition cursor-pointer flex items-center space-x-1"
                  >
                    {copiedPayload ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedPayload ? 'Copied' : 'Copy JSON'}</span>
                  </button>
                </div>
              </div>

              {/* Error Callout if Failed */}
              {selectedLog.errorMessage && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Webhook Error Triggered:</span>
                    <p className="text-[11px] mt-0.5 text-rose-300/90 leading-relaxed">
                      {selectedLog.errorMessage}
                    </p>
                  </div>
                </div>
              )}

              {/* Request Headers Inspection */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  HTTP Request Headers:
                </span>
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
                  <div><span className="text-amber-400">Content-Type:</span> application/json</div>
                  <div><span className="text-amber-400">User-Agent:</span> WordPress/6.6; ElementorPro/3.24; cPanel</div>
                  <div><span className="text-amber-400">X-Webhook-Event:</span> elementor_form_submit</div>
                  <div><span className="text-amber-400">X-Origin-Host:</span> bsd-properti.id</div>
                </div>
              </div>

              {/* Payload Body Inspection */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  POST Body Payload (JSON):
                </span>
                <div className="overflow-x-auto max-h-[170px] bg-slate-900/90 rounded-xl p-3 border border-slate-800 font-mono text-[11px] text-slate-300 scrollbar-thin">
                  <pre>
                    <code>{JSON.stringify(selectedLog.payload, null, 2)}</code>
                  </pre>
                </div>
              </div>

              {/* Server Response Body */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Google Apps Script Response:
                </span>
                <div className="overflow-x-auto max-h-[140px] bg-slate-900/90 rounded-xl p-3 border border-slate-800 font-mono text-[11px] text-emerald-400/90 scrollbar-thin">
                  <pre>
                    <code>{JSON.stringify(selectedLog.response, null, 2)}</code>
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-24 text-slate-500 text-xs">
              Pilih log di sebelah kiri untuk melihat detail inspeksi webhook.
            </div>
          )}

          <div className="pt-3 border-t border-slate-900 text-[11px] text-slate-500 font-mono flex items-center justify-between">
            <span>Endpoint: https://script.google.com/macros/s/.../exec</span>
            <span>Method: POST</span>
          </div>
        </div>
      </div>
    </div>
  );
};
