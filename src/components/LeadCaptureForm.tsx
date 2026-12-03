import React, { useState } from 'react';
import { 
  Send, 
  Copy, 
  Check, 
  Code2, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  Sparkles, 
  Terminal, 
  HelpCircle, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Building2, 
  User, 
  Phone, 
  Mail, 
  CreditCard, 
  Globe, 
  Hash, 
  Server,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { PROTOTYPE_PROPERTIES } from '../data/propertiesData';
import { LeadSubmission } from '../types';

interface LeadCaptureFormProps {
  onLeadCaptured?: (lead: LeadSubmission, webhookPayload: Record<string, any>) => void;
  defaultPropertyId?: string;
}

export const LeadCaptureForm: React.FC<LeadCaptureFormProps> = ({
  onLeadCaptured,
  defaultPropertyId = 'PRP-0102'
}) => {
  // Selected Property
  const [selectedPropId, setSelectedPropId] = useState(defaultPropertyId);
  const currentProperty = PROTOTYPE_PROPERTIES.find(p => p.code === selectedPropId) || PROTOTYPE_PROPERTIES[0];

  // Visible High-Conversion User Form Inputs
  const [fullName, setFullName] = useState('Bambang Pratama');
  const [whatsapp, setWhatsapp] = useState('081287654321');
  const [email, setEmail] = useState('bambang.pratama@gmail.com');
  const [financingMethod, setFinancingMethod] = useState<'KPR' | 'Cash Keras' | 'Cash Bertahap'>('KPR');
  const [surveyDate, setSurveyDate] = useState('2026-09-24');
  const [surveyTimeSlot, setSurveyTimeSlot] = useState<'Pagi (09:00 - 12:00)' | 'Siang (13:00 - 15:30)' | 'Sore (15:30 - 18:00)'>('Pagi (09:00 - 12:00)');
  const [customerNotes, setCustomerNotes] = useState('Mohon siapkan dokumen legalitas SHM dan simulasi KPR Bank BCA tenor 15 tahun.');

  // Hidden CRM & Tracking Fields
  const [leadSource, setLeadSource] = useState('elementor_single_listing_cta');
  const [utmSource, setUtmSource] = useState('google');
  const [utmMedium, setUtmMedium] = useState('cpc');
  const [utmCampaign, setUtmCampaign] = useState('bsd_luxury_cluster_q3');
  const [utmContent, setUtmContent] = useState('btn_jadwal_survey_vip');
  const [utmTerm, setUtmTerm] = useState('rumah+shm+bsd+city');
  const [deviceType, setDeviceType] = useState('Mobile Safari (iOS 19.4)');
  const [referrerUrl, setReferrerUrl] = useState('https://google.com/search?q=rumah+dijual+bsd+shm');
  const [webhookUrl, setWebhookUrl] = useState('https://script.google.com/macros/s/AKfycbxPROPERTY_AGENT_CRM_WEBHOOK/exec');

  // UI State
  const [showHiddenFields, setShowHiddenFields] = useState(false);
  const [activeViewTab, setActiveViewTab] = useState<'form' | 'payload' | 'curl' | 'elementor-guide'>('form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  // Generate complete Webhook JSON Payload
  const formattedPhone = whatsapp.startsWith('0') ? '62' + whatsapp.slice(1) : whatsapp.replace(/[^0-9]/g, '');
  
  const generatedPayload = {
    event: 'form_submission',
    timestamp: new Date().toISOString(),
    form_name: 'VIP Private Survey Booking Form',
    property_interest: {
      id: currentProperty.code,
      title: currentProperty.title,
      price: currentProperty.price,
      price_display: currentProperty.priceDisplay,
      location: currentProperty.location,
      area: currentProperty.area,
      certificate: currentProperty.certificate
    },
    customer_info: {
      full_name: fullName,
      whatsapp: formattedPhone,
      email: email,
      financing_method: financingMethod,
      preferred_survey_date: surveyDate,
      preferred_survey_slot: surveyTimeSlot,
      notes: customerNotes
    },
    hidden_crm_metadata: {
      lead_source: leadSource,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      utm_content: utmContent,
      utm_term: utmTerm,
      device_info: deviceType,
      referrer_url: referrerUrl,
      submission_channel: 'Elementor Pro Webhook Action',
      pipeline_stage: 'New Inquiry'
    }
  };

  const payloadString = JSON.stringify(generatedPayload, null, 2);

  const curlCommand = `curl -X POST "${webhookUrl}" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(generatedPayload)}'`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate Webhook POST network latency
    setTimeout(() => {
      const generatedId = `LEAD-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const newLead: LeadSubmission = {
        id: generatedId,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        propertyId: currentProperty.code,
        propertyTitle: currentProperty.title,
        leadName: fullName,
        whatsapp: formattedPhone,
        email: email,
        financingMethod: financingMethod,
        surveyDate: `${surveyDate} (${surveyTimeSlot.split(' ')[0]})`,
        status: 'New',
        notes: `[Source: ${utmSource}/${utmMedium} | Camp: ${utmCampaign}] ${customerNotes}`
      };

      if (onLeadCaptured) {
        onLeadCaptured(newLead, generatedPayload);
      }

      setIsSubmitting(false);
      setSubmittedLeadId(generatedId);
      setTimeout(() => setSubmittedLeadId(null), 6000);
    }, 600);
  };

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(payloadString);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2500);
  };

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2500);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl space-y-6">
      {/* Component Header & Tabs */}
      <div className="p-6 border-b border-slate-800 bg-slate-950/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
              <Server className="w-3.5 h-3.5" />
              <span>High-Conversion Lead Capture &amp; Webhook Engine</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              LeadCaptureForm Simulator &amp; CRM Webhook Mapper
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Simulasi formulir konversi tinggi Elementor Pro dengan integrasi parameter tersembunyi (Hidden Fields: UTM &amp; Property Interest) untuk dokumentasi webhook Google Apps Script.
            </p>
          </div>

          {/* Navigation View Switcher */}
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex flex-wrap items-center gap-1 text-xs self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveViewTab('form')}
              className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer flex items-center space-x-1.5 ${
                activeViewTab === 'form' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Formulir Frontend</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewTab('payload')}
              className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer flex items-center space-x-1.5 ${
                activeViewTab === 'payload' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>JSON Payload</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewTab('curl')}
              className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer flex items-center space-x-1.5 ${
                activeViewTab === 'curl' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>cURL Test</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewTab('elementor-guide')}
              className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer flex items-center space-x-1.5 ${
                activeViewTab === 'elementor-guide' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Elementor Doc</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW TAB 1: FORMULIR FRONTEND SIMULATOR */}
      {activeViewTab === 'form' && (
        <div className="p-6 pt-0 space-y-6">
          {/* Submission Feedback Toast */}
          {submittedLeadId && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between animate-fadeIn">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Lead Berhasil Dikirim via Webhook!</h5>
                  <p className="text-emerald-300 text-[11px] mt-0.5">
                    Lead ID: <strong className="font-mono text-amber-300">{submittedLeadId}</strong> telah masuk ke antrean Google Sheets &amp; trigger alert Telegram.
                  </p>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                HTTP 200 OK
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Lead Capture Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
              {/* Property Interest Header Card */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-medium text-slate-300">Unit Properti yang Diminati:</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-400 font-mono font-bold text-[10px]">
                    {currentProperty.code}
                  </span>
                </div>
                <select
                  value={selectedPropId}
                  onChange={(e) => setSelectedPropId(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-medium focus:outline-none focus:border-amber-500"
                >
                  {PROTOTYPE_PROPERTIES.map(p => (
                    <option key={p.code} value={p.code}>
                      [{p.code}] {p.title} – {p.priceDisplay} ({p.certificate})
                    </option>
                  ))}
                </select>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>Lokasi: <strong className="text-slate-300">{currentProperty.location}</strong></span>
                  <span className="text-emerald-400 font-semibold">100% Bebas Mark-up · Legalitas SHM On-hand</span>
                </div>
              </div>

              {/* High-Conversion Visible Form Fields */}
              <div className="space-y-3.5 text-xs">
                {/* Full Name */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>Nama Lengkap Calon Pembeli <span className="text-rose-400">*</span></span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Bambang Pratama"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition"
                  />
                </div>

                {/* WhatsApp & Email 2-col */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1 flex items-center space-x-1.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Nomor WhatsApp Aktif <span className="text-rose-400">*</span></span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500 font-mono transition"
                    />
                    <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">Format internasional otomatis: +62</span>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1 flex items-center space-x-1.5">
                      <Mail className="w-3.5 h-3.5 text-amber-400" />
                      <span>Alamat Email <span className="text-slate-500 text-[10px]">(Opsional brosur)</span></span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="bambang@gmail.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition"
                    />
                  </div>
                </div>

                {/* Financing Method & Survey Date 2-col */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1 flex items-center space-x-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-purple-400" />
                      <span>Rencana Skema Pembayaran:</span>
                    </label>
                    <select
                      value={financingMethod}
                      onChange={(e) => setFinancingMethod(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="KPR">KPR Bank (Didampingi Agen)</option>
                      <option value="Cash Keras">Cash Keras (Siap AJB)</option>
                      <option value="Cash Bertahap">Cash Bertahap</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1 flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>Rencana Tanggal Survey:</span>
                    </label>
                    <input
                      type="date"
                      value={surveyDate}
                      onChange={(e) => setSurveyDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Survey Time Slot */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Preferensi Jam Kunjungan Survey Lokasi:</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      'Pagi (09:00 - 12:00)',
                      'Siang (13:00 - 15:30)',
                      'Sore (15:30 - 18:00)'
                    ].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSurveyTimeSlot(slot as any)}
                        className={`py-2 px-2 rounded-xl text-[11px] font-medium transition cursor-pointer text-center border ${
                          surveyTimeSlot === slot
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {slot.split(' ')[0]}
                        <span className="block text-[9px] text-slate-500">{slot.slice(slot.indexOf('('))}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1">
                    Catatan / Pertanyaan Tambahan Calon Pembeli:
                  </label>
                  <textarea
                    rows={2}
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 resize-none text-xs"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-amber-500/25 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Mengirim Data ke Webhook Endpoint...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Kirim Jadwal Survey &amp; Trigger Webhook CRM</span>
                    </>
                  )}
                </button>
                <p className="text-center text-[10px] text-slate-500 mt-2 flex items-center justify-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Data terenkripsi SSL 256-bit dan dikirim langsung ke Google Sheets privat agen.</span>
                </p>
              </div>
            </form>

            {/* Right: Hidden CRM Fields Inspector Panel */}
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Hash className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Hidden CRM Fields Inspector
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHiddenFields(!showHiddenFields)}
                  className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center space-x-1 cursor-pointer font-medium"
                >
                  {showHiddenFields ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showHiddenFields ? 'Kunci Field' : 'Edit Field'}</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Field di bawah ini disisipkan sebagai <strong>tipe "Hidden"</strong> di Elementor Pro Form. Pengunjung web tidak melihatnya, namun data terinjeksi otomatis saat formulir di-submit untuk pelacakan ROI kampanye iklan &amp; properti:
              </p>

              <div className="space-y-2.5 text-xs font-mono">
                {/* Field: Property Code & Title */}
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="text-amber-400 font-bold">field_property_id</span>
                    <span className="text-slate-500">ACF Dynamic Tag</span>
                  </div>
                  <div className="text-slate-200 text-[11px] truncate">
                    {currentProperty.code} – {currentProperty.title}
                  </div>
                </div>

                {/* Field: Lead Source */}
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="text-amber-400 font-bold">field_lead_source</span>
                    <span className="text-slate-500">Static / Shortcode</span>
                  </div>
                  {showHiddenFields ? (
                    <input
                      type="text"
                      value={leadSource}
                      onChange={(e) => setLeadSource(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-100 text-[11px]"
                    />
                  ) : (
                    <div className="text-slate-300 text-[11px]">{leadSource}</div>
                  )}
                </div>

                {/* Field: UTM Source & Medium */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                    <div className="text-[10px] text-amber-400 font-bold">utm_source</div>
                    {showHiddenFields ? (
                      <input
                        type="text"
                        value={utmSource}
                        onChange={(e) => setUtmSource(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-100 text-[11px]"
                      />
                    ) : (
                      <div className="text-slate-300 text-[11px]">{utmSource}</div>
                    )}
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                    <div className="text-[10px] text-amber-400 font-bold">utm_medium</div>
                    {showHiddenFields ? (
                      <input
                        type="text"
                        value={utmMedium}
                        onChange={(e) => setUtmMedium(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-100 text-[11px]"
                      />
                    ) : (
                      <div className="text-slate-300 text-[11px]">{utmMedium}</div>
                    )}
                  </div>
                </div>

                {/* Field: UTM Campaign */}
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="text-amber-400 font-bold">utm_campaign</span>
                    <span className="text-slate-500">URL Parameter</span>
                  </div>
                  {showHiddenFields ? (
                    <input
                      type="text"
                      value={utmCampaign}
                      onChange={(e) => setUtmCampaign(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-100 text-[11px]"
                    />
                  ) : (
                    <div className="text-slate-300 text-[11px]">{utmCampaign}</div>
                  )}
                </div>

                {/* Field: Device & Referrer */}
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                  <div className="text-[10px] text-slate-400">device_info &amp; referrer_url</div>
                  <div className="text-slate-400 text-[10px] truncate">{deviceType}</div>
                  <div className="text-slate-500 text-[9px] truncate">{referrerUrl}</div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 space-y-1 font-sans">
                <strong className="block font-semibold">Keunggulan Hidden Fields:</strong>
                <span>Setiap kali lead masuk dari iklan Google Ads atau Instagram, agen langsung mengetahui iklan mana yang menghasilkan survey tanpa harus bertanya manual.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW TAB 2: JSON WEBHOOK PAYLOAD VIEWER */}
      {activeViewTab === 'payload' && (
        <div className="p-6 pt-0 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-white">
                Live Generated Webhook JSON Payload
              </h4>
              <p className="text-xs text-slate-400">
                Struktur data JSON yang dikirimkan oleh webhook Elementor ke backend Google Apps Script:
              </p>
            </div>
            <button
              onClick={handleCopyPayload}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer font-bold shadow-md shadow-amber-500/20"
            >
              {copiedPayload ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Payload Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin JSON Payload</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto max-h-[460px]">
            <pre className="font-mono text-xs text-amber-300 leading-relaxed">
              <code>{payloadString}</code>
            </pre>
          </div>
        </div>
      )}

      {/* VIEW TAB 3: cURL TEST COMMAND */}
      {activeViewTab === 'curl' && (
        <div className="p-6 pt-0 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-white">
                cURL CLI Testing Command
              </h4>
              <p className="text-xs text-slate-400">
                Jalankan perintah ini di Terminal / Postman untuk menguji apakah endpoint Google Apps Script Anda menerima data:
              </p>
            </div>
            <button
              onClick={handleCopyCurl}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition flex items-center space-x-1.5 cursor-pointer font-bold shadow-md shadow-amber-500/20"
            >
              {copiedCurl ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>cURL Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Perintah cURL</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-x-auto">
            <pre className="font-mono text-xs text-emerald-400 leading-relaxed whitespace-pre-wrap">
              <code>{curlCommand}</code>
            </pre>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2">
            <strong className="text-white block font-semibold">Respons yang Diharapkan dari Webhook:</strong>
            <pre className="bg-slate-900 p-2.5 rounded-lg font-mono text-[11px] text-slate-300">
{`{
  "status": "success",
  "lead_id": "LEAD-260918-7241",
  "message": "Lead recorded in Google Sheets row 184 and dispatched to Telegram alert"
}`}
            </pre>
          </div>
        </div>
      )}

      {/* VIEW TAB 4: ELEMENTOR PRO WEBHOOK CONFIGURATION GUIDE */}
      {activeViewTab === 'elementor-guide' && (
        <div className="p-6 pt-0 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Panduan Konfigurasi Webhook di Elementor Pro</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Langkah demi langkah menyambungkan Form Elementor Pro dengan parameter tersembunyi ke Webhook Google Apps Script:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Step 1 */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center text-xs">1</span>
                <h5 className="font-bold text-white">Tambahkan Aksi Webhook</h5>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Di panel Form Elementor, buka tab <strong>"Actions After Submit"</strong>. Hapus aksi <em>Email</em> bawaan jika tidak diperlukan, dan tambahkan <strong>"Webhook"</strong>.
              </p>
              <div className="p-2.5 bg-slate-900 rounded-lg text-[11px] text-slate-400 font-mono">
                Actions After Submit &gt; Webhook
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center text-xs">2</span>
                <h5 className="font-bold text-white">Masukkan Webhook URL</h5>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Di tab baru <strong>"Webhook"</strong> yang muncul, tempelkan URL Web App dari deployment Google Apps Script Anda:
              </p>
              <div className="p-2 bg-slate-900 rounded-lg text-[10px] text-amber-300 font-mono break-all">
                https://script.google.com/macros/s/AKfycbx.../exec
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center text-xs">3</span>
                <h5 className="font-bold text-white">Buat Hidden Field UTM</h5>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Tambahkan item Form Field baru, ubah Type menjadi <strong>"Hidden"</strong>. Pada tab Advanced &gt; Default Value, klik ikon Dynamic Tags &gt; pilih <strong>"Request Parameter"</strong> &gt; Parameter Name: <code>utm_source</code>.
              </p>
              <div className="p-2.5 bg-slate-900 rounded-lg text-[11px] text-slate-400 font-mono">
                Field Type: Hidden · Shortcode: [get_param param="utm_source"]
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center text-xs">4</span>
                <h5 className="font-bold text-white">Injeksi ID Properti via ACF</h5>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Untuk Single Listing Template, tambahkan Hidden Field dengan Default Value Dynamic Tags &gt; <strong>ACF Field &gt; "kode_properti"</strong>. Data unit yang sedang dibuka langsung terkirim tanpa user perlu mengetiknya.
              </p>
              <div className="p-2.5 bg-slate-900 rounded-lg text-[11px] text-slate-400 font-mono">
                Field ID: property_interest · Tag: acf:kode_properti
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
