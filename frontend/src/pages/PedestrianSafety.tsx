import React from 'react';
import { Users, ShieldAlert, AlertTriangle, School, Footprints, HeartPulse, CheckCircle } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const PedestrianSafety: React.FC = () => {
  const { pedestrianZones } = useDrishtiStore();

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="border-b border-command-border pb-4">
        <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
          VULNERABLE PEDESTRIAN SAFETY MONITORING
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Computer vision tracking of school zones, crosswalks, near-miss vehicle proximity, and unassisted pedestrian crossings.
        </p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">PEDESTRIAN EVENTS TODAY</div>
          <div className="text-2xl font-sg font-bold text-purple-400">734</div>
          <div className="text-[10px] font-mono text-slate-400">Detected Across 18 School Zones</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">HIGH-RISK CROSSINGS</div>
          <div className="text-2xl font-sg font-bold text-red-500">3 Zones</div>
          <div className="text-[10px] font-mono text-red-400 font-bold">St. Xavier School Risk: 87/100</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">NEAR-MISS INCIDENTS TODAY</div>
          <div className="text-2xl font-sg font-bold text-amber-400">14 Near Misses</div>
          <div className="text-[10px] font-mono text-amber-400">Proximity &lt; 1.5m Flagged</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">ACTIVE WARNINGS</div>
          <div className="text-2xl font-sg font-bold text-emerald-400">0 Active</div>
          <div className="text-[10px] font-mono text-emerald-400">Speed Governors Engaged</div>
        </div>
      </div>

      {/* High Risk Zones List */}
      <div className="bg-command-card border border-command-border rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-command-border pb-3">
          <div className="flex items-center gap-2">
            <School className="w-5 h-5 text-purple-400" />
            <h3 className="font-sg font-bold text-sm text-white uppercase tracking-wider">
              Vulnerable Pedestrian & School Zone Risk Index
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Jaipur Municipal Safety Audit</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pedestrianZones.map((zone) => (
            <div key={zone.id} className="p-4 bg-command-surface rounded-xl border border-command-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono bg-purple-950 text-purple-300 px-2 py-0.5 rounded border border-purple-600/40">
                  {zone.locationType}
                </span>
                <span className="text-xs font-mono font-bold text-red-400">
                  Risk Score: {zone.riskScore}/100
                </span>
              </div>

              <h4 className="font-sg font-bold text-sm text-white">{zone.zoneName}</h4>

              <div className="space-y-1 text-xs font-mono text-slate-400">
                <div className="flex justify-between">
                  <span>Pedestrians Detected:</span>
                  <span className="text-white font-bold">{zone.pedestrianCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Vehicle Density:</span>
                  <span className="text-amber-400 font-bold">{zone.vehicleDensity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Near-Miss Events:</span>
                  <span className="text-red-400 font-bold">{zone.nearMissesToday}</span>
                </div>
              </div>

              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: `${zone.riskScore}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
