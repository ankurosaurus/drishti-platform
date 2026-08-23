import React from 'react';
import { Activity, Cpu, Wifi, Database, Server, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { SYSTEM_HEALTH_MOCK } from '../data/mockData';

export const SystemHealth: React.FC = () => {
  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="border-b border-command-border pb-4">
        <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
          SYSTEM HEALTH & EDGE VS CLOUD ARCHITECTURE
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Hardware telemetry, edge AI latency, server connectivity, and network bandwidth optimization metrics.
        </p>
      </div>

      {/* Health Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>EDGE AI ENGINE</span>
            <Cpu className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-sg font-bold text-emerald-400">ONLINE</div>
          <div className="text-[10px] font-mono text-slate-400">YOLOv8-Nano 18 FPS Local</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>CAMERA NETWORK</span>
            <Wifi className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-sg font-bold text-blue-400">98.7%</div>
          <div className="text-[10px] font-mono text-slate-400">49 / 50 Cameras Operational</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>EDGE LATENCY</span>
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-sg font-bold text-cyan-400">42 ms</div>
          <div className="text-[10px] font-mono text-slate-400">Onboard Frame Processing</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>BANDWIDTH SAVED</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-sg font-bold text-emerald-400">82.4%</div>
          <div className="text-[10px] font-mono text-emerald-400">Metadata-only Transmission</div>
        </div>
      </div>

      {/* Edge vs Cloud Architecture Diagram Card */}
      <div className="bg-command-card border border-command-border rounded-xl p-6 space-y-6">
        <h3 className="font-sg font-bold text-sm text-white uppercase border-b border-command-border pb-3">
          Onboard Edge vs Cloud Pipeline Architecture
        </h3>

        {/* Pipeline Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 text-center font-mono text-xs">
          
          <div className="p-3 bg-command-surface rounded-lg border border-command-border space-y-1">
            <div className="text-blue-400 font-bold">BUS CAMERAS</div>
            <p className="text-[10px] text-slate-400">1080p Front Stream</p>
          </div>

          <div className="flex items-center justify-center text-slate-500">
            <ArrowRight className="w-5 h-5 hidden md:block" />
          </div>

          <div className="p-3 bg-blue-950/40 rounded-lg border border-blue-600/40 space-y-1">
            <div className="text-emerald-400 font-bold">EDGE AI ENGINE</div>
            <p className="text-[10px] text-slate-400">YOLOv8 + OCR @ 18 FPS</p>
          </div>

          <div className="flex items-center justify-center text-slate-500">
            <ArrowRight className="w-5 h-5 hidden md:block" />
          </div>

          <div className="p-3 bg-amber-950/40 rounded-lg border border-amber-500/40 space-y-1">
            <div className="text-amber-300 font-bold">EVENT FILTER</div>
            <p className="text-[10px] text-slate-400">Zero Raw Video Stream</p>
          </div>

          <div className="p-3 bg-emerald-950/40 rounded-lg border border-emerald-600/40 space-y-1">
            <div className="text-white font-bold">CLOUD PLATFORM</div>
            <p className="text-[10px] text-slate-400">GIS Command Dashboard</p>
          </div>
        </div>
      </div>
    </div>
  );
};
