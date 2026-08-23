import React, { useState } from 'react';
import { AlertTriangle, Wrench, ShieldCheck, MapPin, Filter, Layers, CheckCircle } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const RoadIntelligence: React.FC = () => {
  const { roadDefects } = useDrishtiStore();
  const [filterType, setFilterType] = useState('ALL');

  const PRIORITY_ROADS = [
    { rank: 1, name: 'MG Road (near Sindhi Camp Metro)', defects: 23, priority: 'HIGH PRIORITY', score: 92 },
    { rank: 2, name: 'Station Road (Jaipur Junction Exit)', defects: 17, priority: 'HIGH PRIORITY', score: 86 },
    { rank: 3, name: 'Tonk Road (opposite SMS Medical College)', defects: 14, priority: 'MEDIUM PRIORITY', score: 79 },
    { rank: 4, name: 'Ajmer Road (Elevated Ramp Intersection)', defects: 11, priority: 'MEDIUM PRIORITY', score: 74 }
  ];

  const filteredDefects = roadDefects.filter(d => filterType === 'ALL' || d.type === filterType);

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-command-border pb-4">
        <div>
          <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
            ROAD CONDITION & DEFECT INTELLIGENCE
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Automated detection of potholes, waterlogging, damaged dividers, and missing signboards across Jaipur.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2">
          {['ALL', 'POTHOLE', 'ROAD_DAMAGE', 'WATERLOGGING', 'MISSING_DIVIDER'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded text-xs font-mono transition ${
                filterType === t 
                  ? 'bg-amber-500 text-black font-bold' 
                  : 'bg-command-card text-slate-400 hover:text-white border border-command-border'
              }`}
            >
              {t.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Top 4 Stat Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">TOTAL DEFECTS LOGGED</div>
          <div className="text-2xl font-sg font-bold text-amber-400">83</div>
          <div className="text-[10px] font-mono text-slate-400">Across 32 Municipal Wards</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">SEVERE POTHOLES</div>
          <div className="text-2xl font-sg font-bold text-red-500">34</div>
          <div className="text-[10px] font-mono text-red-400 font-bold">12 Urgent Repairs Needed</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">WATERLOGGING SPOTS</div>
          <div className="text-2xl font-sg font-bold text-cyan-400">14</div>
          <div className="text-[10px] font-mono text-slate-400">Monsoonal Drainage Risk</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">REPAIRED THIS MONTH</div>
          <div className="text-2xl font-sg font-bold text-emerald-400">42</div>
          <div className="text-[10px] font-mono text-emerald-400 font-bold">50.6% Resolution Rate</div>
        </div>
      </div>

      {/* Grid: Priority Maintenance + Defects List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Priority Maintenance Section */}
        <div className="bg-command-card border border-command-border rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-command-border pb-3">
            <Wrench className="w-5 h-5 text-amber-400" />
            <h3 className="font-sg font-bold text-sm text-white uppercase tracking-wider">
              Priority Maintenance Corridor Ranking
            </h3>
          </div>

          <div className="space-y-3">
            {PRIORITY_ROADS.map((road) => (
              <div key={road.rank} className="p-3 bg-command-surface rounded-lg border border-command-border space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-amber-400">#{road.rank} {road.name}</span>
                  <span className="bg-red-950 text-red-300 px-2 py-0.5 rounded font-bold text-[10px]">
                    {road.priority}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{road.defects} Detected Defects</span>
                  <span>Impact Score: {road.score}/100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: `${road.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Defects Table */}
        <div className="lg:col-span-2 bg-command-card border border-command-border rounded-xl p-5 space-y-4">
          <h3 className="font-sg font-bold text-sm text-white uppercase border-b border-command-border pb-3">
            Road Defect GIS Registry
          </h3>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {filteredDefects.map((def) => (
              <div key={def.id} className="p-3 bg-command-surface rounded-lg border border-command-border flex items-center justify-between text-xs font-mono">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{def.type}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      def.severity === 'CRITICAL' ? 'bg-red-950 text-red-300 border border-red-600/40' : 'bg-amber-950 text-amber-300'
                    }`}>
                      {def.severity}
                    </span>
                  </div>
                  <div className="text-slate-400">{def.roadName} • {def.wardName}</div>
                  <div className="text-slate-500 text-[10px]">Detected by {def.detectedByBus} at {def.timestamp}</div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-amber-400 font-bold">Priority: {def.priorityScore}/100</div>
                  <button 
                    onClick={() => alert(`[WORK ORDER GENERATED] Maintenance ticket dispatched for ${def.roadName}`)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded text-[10px] transition"
                  >
                    Dispatch Crew
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
