import React from 'react';
import { GitMerge, ShieldCheck, CheckCircle2, Clock, MapPin, Eye, ArrowRight, Activity, Calendar } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const MultiBusFusion: React.FC = () => {
  const { fusedEvents, selectedFusedEvent, selectFusedEvent, triggerMultiBusConfirmationSimulation } = useDrishtiStore();

  const activeEvent = selectedFusedEvent || fusedEvents[0];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              MULTI-BUS EVENT FUSION & DIGITAL MEMORY
            </h1>
            <span className="text-xs font-mono bg-[#C81B1C] text-white px-2 py-0.5 rounded font-bold">
              KEY PS 26124 FEATURE
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Intelligent aggregation merging observations across multiple public transport buses into persistent urban intelligence.
          </p>
        </div>

        <button
          onClick={triggerMultiBusConfirmationSimulation}
          className="flex items-center gap-2 bg-[#C81B1C] hover:bg-red-700 text-white px-4 py-2 rounded-md text-xs font-semibold shadow-sm transition"
        >
          <GitMerge className="w-4 h-4" />
          <span>SIMULATE 6TH BUS CONFIRMATION</span>
        </button>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-1">
          <div className="text-xs font-mono text-slate-400">TOTAL OBSERVATIONS</div>
          <div className="text-2xl font-bold text-white">{activeEvent?.observationsCount} Observations</div>
          <div className="text-[11px] text-emerald-400">Across {activeEvent?.uniqueBusesCount} Unique Fleet Units</div>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-1">
          <div className="text-xs font-mono text-slate-400">FUSION CONFIDENCE</div>
          <div className="text-2xl font-bold text-emerald-400">{activeEvent?.confidence}%</div>
          <div className="text-[11px] text-slate-400">Statistical AI Verification</div>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-1">
          <div className="text-xs font-mono text-slate-400">FIRST DETECTED</div>
          <div className="text-2xl font-bold text-blue-400">{activeEvent?.firstDetected}</div>
          <div className="text-[11px] text-slate-400">Initial Scan by DRS-104</div>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-1">
          <div className="text-xs font-mono text-slate-400">CURRENT STATUS</div>
          <div className="text-2xl font-bold text-amber-400">{activeEvent?.status}</div>
          <div className="text-[11px] text-amber-400 font-bold">Verified Urban Event</div>
        </div>
      </div>

      {/* Grid: Fused Events List + Digital Memory Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Fused Urban Events List */}
        <div className="space-y-4">
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-4 space-y-3">
            <h3 className="font-semibold text-xs uppercase text-slate-200 border-b border-[#1E293B] pb-2">
              Fused Urban Events Registry
            </h3>

            <div className="space-y-2.5">
              {fusedEvents.map((fe) => (
                <div
                  key={fe.id}
                  onClick={() => selectFusedEvent(fe)}
                  className={`p-3 rounded-lg border text-xs cursor-pointer transition space-y-1.5 ${
                    selectedFusedEvent?.id === fe.id 
                      ? 'bg-blue-950/40 border-blue-500 text-white shadow' 
                      : 'bg-[#182238] border-[#1E293B] hover:bg-[#1E2A47]'
                  }`}
                >
                  <div className="flex justify-between font-mono">
                    <span className="font-bold text-blue-400">{fe.id}</span>
                    <span className="bg-red-950 text-red-300 px-2 py-0.5 rounded text-[10px] font-bold border border-red-800/40">
                      {fe.status}
                    </span>
                  </div>

                  <div className="font-semibold text-slate-100">{fe.title}</div>
                  <div className="text-[11px] text-slate-400">{fe.locationName}</div>

                  <div className="flex justify-between text-[11px] font-mono text-emerald-400 pt-1 border-t border-[#1E293B]">
                    <span>{fe.observationsCount} Obs ({fe.uniqueBusesCount} Buses)</span>
                    <span className="font-bold">{fe.confidence}% Confidence</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Urban Digital Memory Historical Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <div>
                <h3 className="font-semibold text-base text-white">
                  URBAN DIGITAL MEMORY & LIFECYCLE TIMELINE
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Historical progression for {activeEvent?.id} — {activeEvent?.locationName}
                </p>
              </div>

              <div className="text-right text-xs font-mono">
                <span className="bg-emerald-950 text-emerald-400 px-2.5 py-1 rounded border border-emerald-800/40 font-bold">
                  99.1% FUSION CONFIDENCE
                </span>
              </div>
            </div>

            {/* Reporting Buses Chips */}
            <div className="space-y-2">
              <span className="text-xs text-slate-400 font-mono">Reporting Buses ({activeEvent?.uniqueBusesCount} Units):</span>
              <div className="flex flex-wrap gap-2">
                {activeEvent?.reportingBusIds.map((busId) => (
                  <span key={busId} className="bg-blue-950 text-blue-300 font-mono text-xs px-2.5 py-1 rounded border border-blue-800/40 flex items-center gap-1 font-bold">
                    <span>🚌</span> {busId}
                  </span>
                ))}
              </div>
            </div>

            {/* Digital Memory Timeline Stepper */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Defect Progression & Resolution History:
              </h4>

              <div className="space-y-3 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#1E293B]">
                {activeEvent?.historicalTimeline.map((item, idx) => (
                  <div key={idx} className="relative pl-10 space-y-1">
                    <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-blue-500 border-2 border-white ring-4 ring-slate-900"></div>

                    <div className="bg-[#182238] p-3 rounded-lg border border-[#1E293B] text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-amber-400 bg-black/60 px-2 py-0.5 rounded">
                            {item.dayLabel}
                          </span>
                          <span className="text-slate-400 font-mono">({item.dateStr})</span>
                        </div>

                        <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded font-bold border border-blue-800/40">
                          {item.statusTag}
                        </span>
                      </div>

                      <div className="font-semibold text-white">{item.label}</div>
                      <p className="text-slate-300 text-xs">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
