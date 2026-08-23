import React from 'react';
import { ShieldAlert, CheckCircle, Camera, MapPin, Clock, Cpu, X } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { carModelImg } from '../assets/images';

export const HitAndRunModal: React.FC = () => {
  const { selectedIncident, selectIncident, resolveIncident, setActiveTab } = useDrishtiStore();

  if (!selectedIncident || selectedIncident.type !== 'HIT_AND_RUN') return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[2000] flex items-center justify-center p-4">
      <div className="bg-[#0F172A] border-2 border-red-600 rounded-xl max-w-3xl w-full p-6 shadow-2xl relative space-y-5">
        
        {/* Header Alert Ribbon */}
        <div className="flex items-center justify-between border-b border-red-800/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-600 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-lg text-red-500 tracking-wide">
                  CRITICAL INCIDENT: HIT-AND-RUN PURSUIT
                </h2>
                <span className="text-xs bg-red-950 text-red-200 font-mono px-2 py-0.5 rounded border border-red-700/50">
                  {selectedIncident.id}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Onboard Bus Camera Detection • Active Pursuit Vector
              </p>
            </div>
          </div>
          <button 
            onClick={() => selectIncident(null)}
            className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Captured Evidence Image */}
          <div className="space-y-3">
            <div className="relative rounded-lg overflow-hidden border border-red-500/40 bg-black">
              <img 
                src={selectedIncident.evidenceImage || carModelImg} 
                alt="Offending Vehicle Evidence" 
                className="w-full h-56 object-cover"
              />
              
              {/* Bounding box & OCR Overlay */}
              <div className="absolute inset-x-8 top-10 bottom-10 border-2 border-red-500 rounded flex flex-col justify-between p-2 bg-red-950/20">
                <div className="flex items-center justify-between text-[10px] font-mono bg-red-600 text-white px-2 py-0.5 rounded w-max font-bold">
                  TARGET LOCK: RED MUSCLE SEDAN
                </div>
                <div className="bg-black/90 border border-amber-400 p-2 rounded text-center self-center shadow-lg">
                  <div className="text-[10px] font-mono text-amber-400 font-bold uppercase">HIGH-CONFIDENCE OCR</div>
                  <div className="text-lg font-mono font-bold text-white tracking-widest bg-yellow-950 px-3 py-0.5 rounded border border-yellow-500/60 my-1">
                    {selectedIncident.ocrPlate || 'RJ14 AB 7281'}
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400">
                    Confidence: {selectedIncident.ocrConfidence || 94.6}%
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2 left-2 text-[10px] font-mono bg-black/80 text-slate-300 px-2 py-1 rounded">
                FRAME #4029 • BUS-042 CAMERA
              </div>
            </div>

            <div className="bg-[#182238] p-3 rounded-lg border border-[#1E293B] text-xs font-mono">
              <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">AI DETECTION METADATA</div>
              <p className="text-slate-200 leading-relaxed font-sans text-xs">
                "{selectedIncident.description}"
              </p>
            </div>
          </div>

          {/* Right: Key Telemetry & Action Panel */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#1E293B]">
                <span className="text-slate-400 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-red-400"/> Location:</span>
                <span className="text-white font-semibold">{selectedIncident.locationName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#1E293B]">
                <span className="text-slate-400 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-blue-400"/> Timestamp:</span>
                <span className="text-white font-mono">{selectedIncident.timestamp}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#1E293B]">
                <span className="text-slate-400 flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-purple-400"/> Detected By:</span>
                <span className="text-blue-400 font-bold">{selectedIncident.busId} ({selectedIncident.routeNumber})</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#1E293B]">
                <span className="text-slate-400">Status:</span>
                <span className="bg-red-950 text-red-300 px-2 py-0.5 rounded font-mono font-bold text-[10px] border border-red-700/50">
                  {selectedIncident.status}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => {
                  setActiveTab('edge-ai');
                  selectIncident(null);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-3 rounded text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Camera className="w-4 h-4" />
                <span>CAMERA FEED</span>
              </button>

              <button
                onClick={() => {
                  alert(`[ALERT DISPATCHED] Emergency intercept broadcast sent to Traffic Control & Police Sector 4.`);
                }}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 px-3 rounded text-xs flex items-center justify-center gap-1.5 transition"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>DISPATCH ALERT</span>
              </button>

              <button
                onClick={() => {
                  resolveIncident(selectedIncident.id);
                  selectIncident(null);
                }}
                className="col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-3 rounded text-xs flex items-center justify-center gap-1.5 transition"
              >
                <CheckCircle className="w-4 h-4" />
                <span>MARK INCIDENT RESOLVED</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
