import React from 'react';
import { Building2, CheckCircle2, ArrowRight, ShieldCheck, Clock, MapPin, AlertCircle, RefreshCw } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const InfraIntelligence: React.FC = () => {
  const { infraDeficiencies, advanceInfraLifecycle } = useDrishtiStore();

  const STAGES = ['AI Detection', 'Verification', 'Authority Review', 'Maintenance Assigned', 'Resolved', 'Verified'];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              INFRASTRUCTURE INTELLIGENCE & LIFECYCLE WORKFLOW
            </h1>
            <span className="text-xs font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40">
              5-STAGE MUNICIPAL INTEGRATION
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated detection and tracking of damaged dividers, missing zebra crossings, and compromised road infrastructure.
          </p>
        </div>
      </div>

      {/* 5-Stage Lifecycle Visual Pipeline */}
      <div className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-3">
        <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
          Municipal Infrastructure Resolution Workflow:
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {STAGES.map((stage, idx) => (
            <div key={stage} className="bg-[#182238] p-3 rounded-lg border border-[#1E293B] text-center space-y-1">
              <div className="text-[10px] font-mono text-slate-400">STAGE 0{idx + 1}</div>
              <div className="text-xs font-bold text-white">{stage}</div>
              <div className="text-[10px] font-mono text-emerald-400 font-bold">AUTOMATED</div>
            </div>
          ))}
        </div>
      </div>

      {/* Infrastructure Deficiencies Table & Actions */}
      <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-[#1E293B] flex justify-between items-center">
          <h3 className="font-semibold text-xs text-white uppercase">
            Active Infrastructure Deficiencies Registry
          </h3>
          <span className="text-xs text-slate-400 font-mono">{infraDeficiencies.length} Tracked Deficiencies</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#090D16] border-b border-[#1E293B] text-slate-400 uppercase text-[10px] font-mono">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Category</th>
                <th className="p-3">Deficiency Title</th>
                <th className="p-3">Location</th>
                <th className="p-3">Detected By</th>
                <th className="p-3">Assigned Authority</th>
                <th className="p-3">Lifecycle Stage</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]">
              {infraDeficiencies.map((inf) => (
                <tr key={inf.id} className="hover:bg-[#1E2A47] transition">
                  <td className="p-3 font-bold font-mono text-blue-400">{inf.id}</td>
                  <td className="p-3">
                    <span className="bg-purple-950 text-purple-300 border border-purple-800/40 px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                      {inf.category}
                    </span>
                  </td>
                  <td className="p-3 font-semibold text-slate-200">{inf.title}</td>
                  <td className="p-3 text-slate-300 font-mono">{inf.locationName}</td>
                  <td className="p-3 text-blue-400 font-mono">{inf.detectedBy}</td>
                  <td className="p-3 text-slate-300 font-mono">{inf.assignedAuthority}</td>
                  <td className="p-3">
                    <span className="bg-amber-950 text-amber-300 border border-amber-700/50 px-2.5 py-1 rounded font-mono font-bold text-[10px]">
                      {inf.lifecycleStage}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => advanceInfraLifecycle(inf.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded text-[11px] font-semibold transition"
                    >
                      Advance Stage ➔
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
