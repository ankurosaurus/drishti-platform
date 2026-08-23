import React, { useState } from 'react';
import { Bell, ShieldAlert, AlertTriangle, CheckCircle2, Trash2, Filter } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { SeverityLevel } from '../types';

export const AlertCenter: React.FC = () => {
  const { alerts, acknowledgeAlert, setActiveTab, selectIncident, incidents } = useDrishtiStore();
  const [filterSeverity, setFilterSeverity] = useState<SeverityLevel | 'ALL'>('ALL');

  const filteredAlerts = alerts.filter(a => filterSeverity === 'ALL' || a.severity === filterSeverity);

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-command-border pb-4">
        <div>
          <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
            REAL-TIME ALERT & INCIDENT TRIAGE CENTER
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Prioritized notification stream dispatched from onboard bus edge units across the urban network.
          </p>
        </div>

        {/* Severity Filters */}
        <div className="flex items-center gap-2">
          {(['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1.5 rounded text-xs font-mono transition ${
                filterSeverity === sev 
                  ? 'bg-blue-600 text-white font-bold' 
                  : 'bg-command-card text-slate-400 hover:text-white border border-command-border'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Alert Feed */}
      <div className="space-y-3">
        {filteredAlerts.map((alt) => {
          const isCritical = alt.severity === 'CRITICAL';
          const isHigh = alt.severity === 'HIGH';

          return (
            <div
              key={alt.id}
              className={`p-4 rounded-xl border transition flex items-center justify-between gap-4 ${
                isCritical 
                  ? 'bg-red-950/30 border-red-600/60' 
                  : isHigh 
                  ? 'bg-amber-950/20 border-amber-500/40' 
                  : 'bg-command-card border-command-border'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-lg ${isCritical ? 'bg-red-600 text-white animate-pulse' : 'bg-amber-500 text-black'}`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-sg font-bold text-sm text-white">{alt.title}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                      isCritical ? 'bg-red-900 text-red-200' : 'bg-amber-900 text-amber-200'
                    }`}>
                      {alt.severity}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{alt.timestamp}</span>
                  </div>
                  <p className="text-xs font-mono text-slate-300">{alt.message}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {alt.incidentId && (
                  <button
                    onClick={() => {
                      const inc = incidents.find(i => i.id === alt.incidentId);
                      if (inc) selectIncident(inc);
                      setActiveTab('command-center');
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono px-3 py-1.5 rounded transition"
                  >
                    View Pursuit Vector
                  </button>
                )}

                {!alt.acknowledged ? (
                  <button
                    onClick={() => acknowledgeAlert(alt.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono px-3 py-1.5 rounded transition"
                  >
                    Acknowledge
                  </button>
                ) : (
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Acknowledged
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
