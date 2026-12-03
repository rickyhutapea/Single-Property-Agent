import React from 'react';
import { PillarId } from '../types';
import { 
  Compass, 
  LayoutTemplate, 
  Database, 
  Palette, 
  Webhook, 
  Search, 
  Download, 
  Sparkles,
  Building2,
  Globe
} from 'lucide-react';

interface NavbarProps {
  activePillar: PillarId;
  setActivePillar: (id: PillarId) => void;
  onOpenExportModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePillar,
  setActivePillar,
  onOpenExportModal
}) => {
  const tabs: { id: PillarId; label: string; badge?: string; icon: React.ComponentType<{ className?: string }>; highlight?: boolean }[] = [
    { id: 'prototype', label: 'Prototipe Website', badge: 'LIVE', icon: Globe, highlight: true },
    { id: 'pillar-1', label: 'Arsitektur & Sitemap', badge: '01', icon: Compass },
    { id: 'pillar-2', label: 'Elementor Containers', badge: '02', icon: LayoutTemplate },
    { id: 'pillar-3', label: 'Database CPT & ACF', badge: '03', icon: Database },
    { id: 'pillar-4', label: 'CSS & Tailwind Card', badge: '04', icon: Palette },
    { id: 'pillar-5', label: 'CRM & Lead Automation', badge: '05', icon: Webhook },
    { id: 'pillar-6', label: 'SEO, GEO & AEO', badge: '06', icon: Search },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-bold">
              <Building2 className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold tracking-tight text-white text-base sm:text-lg">
                  AGEN TUNGGAL
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  TECHNICAL BLUEPRINT &amp; PROTOTYPE
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                WordPress · Elementor · ACF · Google Apps Script CRM · GEO/AEO
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenExportModal}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-amber-400 border border-amber-500/30 hover:bg-slate-800 hover:border-amber-400 transition-all cursor-pointer shadow-sm"
              title="Download/Copy Complete Technical Blueprint Markdown"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export Blueprint</span>
            </button>
          </div>
        </div>

        {/* Navigation Bar with Prototype and 6 Pillars */}
        <nav className="flex space-x-1.5 overflow-x-auto py-2.5 scrollbar-none border-t border-slate-800/80">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activePillar === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActivePillar(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : tab.highlight
                    ? 'text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isActive 
                    ? 'bg-slate-950 text-amber-400' 
                    : tab.highlight
                    ? 'bg-amber-400/20 text-amber-300 font-bold'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.badge}
                </span>
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
