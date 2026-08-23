import React, { useState } from 'react';
import { ShieldCheck, Cpu, ArrowRight, Eye, BarChart3 } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const LandingLogin: React.FC = () => {
  const { login, setActiveTab } = useDrishtiStore();

  const handleEnterDemo = () => {
    login();
    setActiveTab('command-center');
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex flex-col justify-between p-6 md:p-12 relative overflow-hidden font-sans selection:bg-[#C81B1C]">
      
      {/* Header Bar */}
      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#C81B1C] rounded flex items-center justify-center font-bold text-white shadow-sm">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-semibold text-lg tracking-wider text-white">DRISHTI</span>
            <span className="text-[11px] block text-slate-400 font-mono">Bharat Electronics Limited (BEL)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono bg-blue-950 text-blue-300 px-3 py-1 rounded border border-blue-800/40">
            SIH 2026 PS ID 26124
          </span>
        </div>
      </header>

      {/* Hero Body */}
      <main className="relative z-10 max-w-5xl my-auto py-12 space-y-8">
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-red-950/80 border border-red-800/60 text-red-300 text-xs font-mono">
            <ShieldCheck className="w-4 h-4 text-red-500" />
            <span>AI-POWERED MOBILE URBAN INTELLIGENCE PLATFORM</span>
          </div>

          <h1 className="font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            Every Bus. Every Road.<br />
            <span className="text-slate-300">
              One Intelligent City.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Transforming public transport bus fleets into AI-powered mobile urban sensing units for real-time road defect detection, traffic density monitoring, pedestrian safety, and hit-and-run pursuit tracking.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm">
              <Eye className="w-4 h-4" />
              <span>SEE</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Onboard Edge AI computer vision scanning road conditions & traffic at 18 FPS.
            </p>
          </div>

          <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <BarChart3 className="w-4 h-4" />
              <span>UNDERSTAND</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Centralized GIS map analytics, congestion heatmaps, & priority maintenance matrices.
            </p>
          </div>

          <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>ACT</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Automated hit-and-run license plate OCR extraction & emergency intercept dispatch.
            </p>
          </div>
        </div>

        {/* One-Click Demo Access Button */}
        <div className="pt-4 flex flex-wrap items-center gap-4">
          <button
            onClick={handleEnterDemo}
            className="bg-[#C81B1C] hover:bg-red-700 text-white font-semibold px-8 py-3.5 rounded-lg text-sm sm:text-base tracking-wide transition shadow-md flex items-center gap-3 group"
          >
            <span>ENTER DEMO COMMAND CENTER</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>

          <span className="text-xs font-mono text-slate-400">
            No API keys required • 100% Demo Safe
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#1E293B] pt-4 flex flex-wrap items-center justify-between text-xs text-slate-500 font-mono">
        <div>Bharat Electronics Limited (BEL) • Urban Intelligence Platform</div>
        <div>Smart India Hackathon 2026 (PS ID 26124)</div>
      </footer>
    </div>
  );
};
