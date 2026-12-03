import React, { useState } from 'react';
import { ELEMENTOR_HOME_CONTAINERS, ELEMENTOR_SINGLE_CONTAINERS } from '../data/blueprintData';
import { ElementorContainerNode } from '../types';
import { ElementorSetupChecklist } from './ElementorSetupChecklist';
import { 
  LayoutTemplate, 
  Layers, 
  Code2, 
  ChevronRight, 
  ChevronDown, 
  Box, 
  Sparkles, 
  Eye, 
  Tag, 
  Check,
  CheckSquare,
  Zap
} from 'lucide-react';

export const Pillar2Elementor: React.FC = () => {
  const [activeTemplate, setActiveTemplate] = useState<'single' | 'home' | 'checklist'>('single');
  const [selectedNode, setSelectedNode] = useState<ElementorContainerNode>(
    ELEMENTOR_SINGLE_CONTAINERS.children![3] // Default to Main Content & Sticky Sidebar Container
  );

  const currentRoot = activeTemplate === 'home' ? ELEMENTOR_HOME_CONTAINERS : ELEMENTOR_SINGLE_CONTAINERS;

  // Recursive Tree Node renderer
  const renderTreeNode = (node: ElementorContainerNode, depth: number = 0) => {
    const isSelected = selectedNode.id === node.id;
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="space-y-1">
        <div
          onClick={() => setSelectedNode(node)}
          style={{ paddingLeft: `${depth * 16 + 10}px` }}
          className={`flex items-center justify-between py-2 px-3 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            isSelected
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold'
              : 'text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent'
          }`}
        >
          <div className="flex items-center space-x-2 truncate">
            <Box className={`w-3.5 h-3.5 flex-shrink-0 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
            <span className="truncate">{node.title}</span>
          </div>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 flex-shrink-0 ml-2">
            {node.tag.replace(/<|>/g, '').split(' ')[0]}
          </span>
        </div>

        {hasChildren && (
          <div className="space-y-1">
            {node.children!.map((child) => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <LayoutTemplate className="w-3.5 h-3.5" />
            <span>Pillar 02 · Elementor UI/UX & Container Hierarchy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Elementor Flexbox & Grid Container Architecture
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Dibuat menggunakan <strong>Elementor Container murni (Flexbox & CSS Grid)</strong> tanpa pembungkus usang (Inner Section legacy) guna memangkas kedalaman DOM pohon HTML hingga 45%, serta menetapkan <strong>Semantic HTML Tags</strong> spesifik untuk aksesibilitas dan SEO struktural.
          </p>
        </div>
      </div>

      {/* Template Selector Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex space-x-2">
          <button
            onClick={() => {
              setActiveTemplate('single');
              setSelectedNode(ELEMENTOR_SINGLE_CONTAINERS.children![3]);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTemplate === 'single'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Single Property Listing Template (Utama / Konversi)
          </button>
          <button
            onClick={() => {
              setActiveTemplate('home');
              setSelectedNode(ELEMENTOR_HOME_CONTAINERS.children![1]);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTemplate === 'home'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Home Page Layout Hierarchy
          </button>
          <button
            onClick={() => setActiveTemplate('checklist')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTemplate === 'checklist'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                : 'bg-slate-900 text-amber-400 hover:text-white border border-amber-500/30'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Elementor Setup Checklist</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-400 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Elementor v3.24+ Flexbox Container</span>
        </div>
      </div>

      {activeTemplate === 'checklist' ? (
        <ElementorSetupChecklist />
      ) : (
        /* Main Grid: Container Hierarchy Tree (Left) & Inspector + Wireframe (Right) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Interactive DOM Container Tree */}
          <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Struktur Pohon Container Elementor</span>
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">Klik untuk inspect</span>
            </div>

            <div className="space-y-1 max-h-[580px] overflow-y-auto pr-1">
              {renderTreeNode(currentRoot)}
            </div>
          </div>

          {/* Right Column: Container Inspector & Elementor Settings */}
          <div className="lg:col-span-7 space-y-6">
            {/* Node Inspector Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex items-start justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
                    Container Inspector
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1">
                    {selectedNode.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    ID Blok: <code className="text-slate-300 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">{selectedNode.id}</code>
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-slate-400 uppercase font-mono mb-1">Layout Mode</span>
                  <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono text-xs font-bold uppercase">
                    {selectedNode.type}
                  </span>
                </div>
              </div>

              {/* Semantic HTML Tag Badge & Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-1 font-medium">Tag HTML Semantik (Wajib):</span>
                  <code className="text-emerald-400 font-mono font-bold text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800 block truncate">
                    {selectedNode.tag}
                  </code>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    Pilih di: Elementor &gt; Layout &gt; Additional Options &gt; HTML Tag
                  </span>
                </div>

                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-1 font-medium">Container Spacing / Gap:</span>
                  <div className="text-white font-mono font-semibold text-sm">
                    {selectedNode.gap || 'Gaps: 16px - 24px (Standard)'}
                  </div>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    Direction: {selectedNode.type === 'grid' ? 'CSS Grid 1fr 1fr' : selectedNode.type}
                  </span>
                </div>
              </div>

              {/* Technical Instruction & Heading Role */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400">
                  <Code2 className="w-4 h-4" />
                  <span>Rasional Desain & Konfigurasi Teknis:</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedNode.notes}
                </p>
              </div>

              {/* Visual Semantic Hierarchy Guide */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/20 to-slate-950 border border-amber-500/20 text-xs">
                <h5 className="font-semibold text-white mb-2 flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  <span>Panduan Heading Semantik untuk SEO & Aksesibilitas</span>
                </h5>
                <ul className="space-y-1.5 text-slate-300 text-[11px]">
                  <li className="flex items-start space-x-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>Tepat Satu H1 per Halaman:</strong> Pada Single Listing, gunakan judul listing properti yang dinamis (`%post_title%`). Di Beranda, gunakan judul USP spesialis area agen.</span>
                  </li>
                  <li className="flex items-start space-x-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>H2 untuk Sub-bagian Mandiri:</strong> Spesifikasi Teknis, Deskripsi Unit, Status Dokumen &amp; Legalitas, Aksesibilitas Lokasi, dan Simulasi KPR.</span>
                  </li>
                  <li className="flex items-start space-x-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>Sidebar Semantik &lt;aside&gt;:</strong> Bungkus form lead capture dan kontak agen dalam tag <code>&lt;aside&gt;</code> dengan CSS <code>position: sticky; top: 96px;</code>.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
