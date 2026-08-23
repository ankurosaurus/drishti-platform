import React from 'react';
import { ShieldAlert, AlertTriangle, Eye } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const EventTicker: React.FC = () => {
  const { detections, selectIncident, incidents, setActiveTab } = useDrishtiStore();

  return (
    <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-blue-400" />
          <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-200">
            Real-Time Edge Detections Stream
          </h3>
        </div>
        <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40">
          {detections.length} Detections Today
        </span>
      </div>

      <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
        {detections.slice(0, 10).map((det) => {
          const isCritical = det.severity === 'CRITICAL';
          const isHigh = det.severity === 'HIGH';

          return (
            <div
              key={det.id}
              onClick={() => {
                if (det.type === 'HIT_AND_RUN') {
                  const inc = incidents.find(i => i.type === 'HIT_AND_RUN');
                  if (inc) selectIncident(inc);
                } else if (det.type === 'POTHOLE' || det.type === 'ROAD_DAMAGE') {
                  setActiveTab('road-intel');
                }
              }}
              className={`p-2.5 rounded-lg border text-xs transition cursor-pointer flex items-center justify-between gap-3 ${
                isCritical 
                  ? 'bg-red-950/40 border-red-800/60 hover:bg-red-900/40' 
                  : isHigh 
                  ? 'bg-amber-950/30 border-amber-800/40 hover:bg-amber-900/30'
                  : 'bg-[#182238] border-[#1E293B] hover:bg-[#1E2A47]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded ${isCritical ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
                  {isCritical ? <ShieldAlert className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
                </div>

                <div>
                  <div className="font-semibold text-slate-100 flex items-center gap-2">
                    <span>{det.label}</span>
                    <span className="text-[10px] font-mono text-emerald-400">
                      {det.confidence}% Conf.
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2 font-mono">
                    <span>Detected by {det.busId}</span>
                    <span>•</span>
                    <span>Route {det.routeId}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-mono text-slate-400">{det.timestamp}</span>
                {det.metadata?.licensePlate && (
                  <div className="text-[10px] font-mono font-bold text-amber-300 bg-black/60 px-1.5 py-0.5 rounded border border-amber-500/40 mt-0.5">
                    {det.metadata.licensePlate}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
