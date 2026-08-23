import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ShieldAlert, 
  Award, 
  Search, 
  Activity, 
  Zap,
  Cpu
} from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { startAutomatedJudgeDemo, stopAutomatedJudgeDemo } from '../services/judgeDemoRunner';

export const Header: React.FC = () => {
  const { 
    isSimulating, 
    simulationSpeed, 
    startSimulation, 
    pauseSimulation, 
    resetSimulation, 
    setSimulationSpeed,
    triggerHitAndRunDemo,
    isJudgeDemoActive,
    searchQuery,
    setSearchQuery,
    setActiveTab,
    selectIncident,
    incidents
  } = useDrishtiStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const q = searchQuery.toLowerCase().trim();
    if (q.includes('hit') || q.includes('run') || q.includes('7281') || q.includes('rj14')) {
      const hitIncident = incidents.find(i => i.ocrPlate?.toLowerCase().includes('7281') || i.type === 'HIT_AND_RUN');
      if (hitIncident) {
        selectIncident(hitIncident);
        setActiveTab('command-center');
      }
    } else if (q.startsWith('bus-') || q.includes('bus')) {
      setActiveTab('live-fleet');
    } else if (q.includes('pothole') || q.includes('defect')) {
      setActiveTab('road-intel');
    } else {
      setActiveTab('command-center');
    }
  };

  return (
    <header className="w-full bg-[#090D16] border-b border-[#1E293B] px-5 py-3 flex flex-wrap items-center justify-between gap-4 text-white z-50 sticky top-0">
      {/* Brand Identity */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-[#C81B1C] rounded flex items-center justify-center font-bold text-white shadow-sm">
          <Cpu className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-base tracking-wide text-white">DRISHTI</span>
            <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-1.5 py-0.5 rounded border border-blue-800/40">
              BEL PS ID 26124
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Distributed Real-Time Urban Intelligence & Smart Traffic Hub
          </p>
        </div>
      </div>

      {/* Global Search Bar */}
      <form onSubmit={handleSearch} className="relative flex-1 max-w-md">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Bus ID, Plate (RJ14 AB 7281), Incident, Route..."
            className="w-full bg-[#0F172A] border border-[#1E293B] focus:border-blue-500 rounded-md pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none transition font-sans"
          />
        </div>
      </form>

      {/* Demo Controls & Special Triggers */}
      <div className="flex items-center gap-2.5">
        {/* JUDGE DEMO BUTTON */}
        <button
          onClick={isJudgeDemoActive ? stopAutomatedJudgeDemo : startAutomatedJudgeDemo}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-semibold transition ${
            isJudgeDemoActive 
              ? 'bg-amber-500 text-slate-950 font-bold' 
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>{isJudgeDemoActive ? 'PAUSE JUDGE TOUR' : '⚡ 60-90s JUDGE DEMO'}</span>
        </button>

        {/* HIT AND RUN TRIGGER */}
        <button
          onClick={triggerHitAndRunDemo}
          className="flex items-center gap-1.5 bg-[#C81B1C] hover:bg-red-700 text-white px-3.5 py-1.5 rounded text-xs font-semibold transition"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>SIMULATE HIT-AND-RUN</span>
        </button>

        {/* Simulation Speed & Controls */}
        <div className="flex items-center bg-[#0F172A] border border-[#1E293B] rounded p-0.5 text-xs">
          <button
            onClick={isSimulating ? pauseSimulation : startSimulation}
            className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded"
            title={isSimulating ? 'Pause Simulation' : 'Start Simulation'}
          >
            {isSimulating ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
          </button>
          
          <button
            onClick={resetSimulation}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
            title="Reset Simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-px bg-[#1E293B] mx-1"></div>

          {([1, 2, 5] as const).map((spd) => (
            <button
              key={spd}
              onClick={() => setSimulationSpeed(spd)}
              className={`px-1.5 py-0.5 text-[11px] font-mono rounded ${
                simulationSpeed === spd ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              x{spd}
            </button>
          ))}
        </div>

        {/* System Health Indicators */}
        <div className="hidden lg:flex items-center gap-3 pl-2 border-l border-[#1E293B] text-xs text-slate-400">
          <div className="flex items-center gap-1.5" title="Edge Latency: 42ms">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono">42ms</span>
          </div>
          <div className="flex items-center gap-1.5" title="Bandwidth Saved: 82.4%">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-cyan-300 font-semibold">82% Saved</span>
          </div>
        </div>
      </div>
    </header>
  );
};
