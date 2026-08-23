import React from 'react';
import { Navigation, Clock, AlertTriangle, TrendingUp, Compass, ArrowRight, ShieldCheck } from 'lucide-react';
import { MOCK_ROUTES } from '../data/mockData';

export const RouteIntelligence: React.FC = () => {
  const ROUTE_PERFORMANCE = [
    {
      id: 'Route 14',
      name: 'Jaipur Central ➔ MI Road ➔ Tonk Road ➔ Sanganer',
      scheduledMin: 48,
      actualMin: 61,
      delayMin: 13,
      reliabilityPercent: 73,
      busesActive: 48,
      congestionExposure: 'HIGH',
      defectExposure: 'CRITICAL',
      recommendation: 'Divert alternate fleet units via Subhash Marg during 17:00–19:00 to reduce city-wide delay by 8–11 mins.'
    },
    {
      id: 'Route 08',
      name: 'Amber Fort ➔ Jal Mahal ➔ Johri Bazaar ➔ Ajmer Gate',
      scheduledMin: 55,
      actualMin: 64,
      delayMin: 9,
      reliabilityPercent: 81,
      busesActive: 52,
      congestionExposure: 'SEVERE',
      defectExposure: 'MEDIUM',
      recommendation: 'Deploy dynamic traffic signal override at Ajmer Gate Circle during peak tourist inflow hours.'
    },
    {
      id: 'Route 22',
      name: 'Malviya Nagar ➔ JLN Marg ➔ SMS Hospital ➔ C-Scheme',
      scheduledMin: 38,
      actualMin: 42,
      delayMin: 4,
      reliabilityPercent: 91,
      busesActive: 62,
      congestionExposure: 'MODERATE',
      defectExposure: 'LOW',
      recommendation: 'Optimal corridor performance. Maintain current 6-minute frequency interval.'
    }
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              ROUTE INTELLIGENCE & DELAY PREDICTION ENGINE
            </h1>
            <span className="text-xs font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40">
              REAL-TIME FLEET DELAYS
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Analyzing corridor delays, road defect exposure, and AI-simulated alternate route diversion strategies.
          </p>
        </div>
      </div>

      {/* Route Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ROUTE_PERFORMANCE.map((rt) => (
          <div key={rt.id} className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-blue-400" />
                <span className="font-bold text-base text-white">{rt.id}</span>
              </div>
              <span className="text-xs font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded font-bold">
                {rt.busesActive} Active Buses
              </span>
            </div>

            <div className="text-xs text-slate-300 font-semibold">{rt.name}</div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="bg-[#182238] p-2 rounded border border-[#1E293B]">
                <div className="text-[10px] text-slate-400">SCHEDULED</div>
                <div className="text-sm font-bold text-slate-200">{rt.scheduledMin} min</div>
              </div>
              <div className="bg-[#182238] p-2 rounded border border-[#1E293B]">
                <div className="text-[10px] text-slate-400">ACTUAL</div>
                <div className="text-sm font-bold text-white">{rt.actualMin} min</div>
              </div>
              <div className="bg-red-950/40 p-2 rounded border border-red-800/40">
                <div className="text-[10px] text-red-300 font-bold">DELAY</div>
                <div className="text-sm font-bold text-red-400">+{rt.delayMin} min</div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Reliability Score:</span>
                <span className="text-emerald-400 font-bold">{rt.reliabilityPercent}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Congestion Exposure:</span>
                <span className="text-amber-400 font-bold">{rt.congestionExposure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Road Defect Exposure:</span>
                <span className="text-red-400 font-bold">{rt.defectExposure}</span>
              </div>
            </div>

            <div className="bg-blue-950/30 p-3 rounded-lg border border-blue-800/30 space-y-1">
              <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">AI ROUTE RECOMMENDATION</div>
              <p className="text-xs text-slate-200 leading-relaxed font-sans">
                "{rt.recommendation}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
