import React, { useState } from 'react';
import { Camera, Cpu, Zap, WifiOff, ShieldCheck, Crosshair, ArrowRight, Eye, RefreshCw } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const EdgeAIVision: React.FC = () => {
  const { buses, selectedBus, selectBus, triggerHitAndRunDemo } = useDrishtiStore();
  const [activeBusId, setActiveBusId] = useState(selectedBus?.id || 'BUS-042');

  const activeBus = buses.find(b => b.id === activeBusId) || buses[0];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-command-border pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
              ONBOARD EDGE AI VISION ENGINE
            </h1>
            <span className="text-xs font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-600/40">
              18 FPS LOCAL INFERENCE
            </span>
          </div>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Real-time object detection, road defect classification, and license plate OCR running on bus edge hardware.
          </p>
        </div>

        {/* Bus Selector */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-mono text-slate-400">Select Bus Unit:</label>
          <select
            value={activeBusId}
            onChange={(e) => {
              setActiveBusId(e.target.value);
              const b = buses.find(x => x.id === e.target.value);
              if (b) selectBus(b);
            }}
            className="bg-command-card border border-command-border text-white text-xs font-mono px-3 py-1.5 rounded-lg outline-none focus:border-blue-500"
          >
            {buses.slice(0, 10).map((b) => (
              <option key={b.id} value={b.id}>
                {b.id} ({b.routeNumber} — {b.routeName.split('➔')[0]})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Layout: Video Feed + Detection Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Camera Feed with Bounding Box Overlays */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative bg-black rounded-xl overflow-hidden border-2 border-command-border shadow-2xl group">
            
            {/* Camera Frame Image */}
            <img 
              src={activeBusId === 'BUS-042' ? '/assets/models/car_model.jpg' : '/assets/models/bus_model.jpg'} 
              alt="Live Edge Camera Feed" 
              className="w-full h-[480px] object-cover"
            />

            {/* AI Bounding Boxes (Simulated Overlays) */}
            {activeBusId === 'BUS-042' ? (
              <>
                {/* Car Box */}
                <div className="absolute top-16 left-24 w-72 h-64 border-2 border-red-500 rounded p-1 bg-red-950/20">
                  <span className="bg-red-600 text-white text-[10px] font-mono px-1.5 py-0.5 rounded font-bold">
                    Vehicle: Muscle Sedan (96.4%)
                  </span>
                </div>

                {/* License Plate OCR Box */}
                <div className="absolute bottom-24 left-44 border-2 border-amber-400 bg-black/90 p-2 rounded text-center shadow-lg">
                  <div className="text-[10px] font-mono text-amber-400">OCR PLATE EXTRACTED</div>
                  <div className="text-xl font-mono font-bold text-white tracking-widest bg-yellow-950 px-2 py-0.5 rounded border border-yellow-500">
                    RJ14 AB 7281
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 mt-0.5">Confidence: 94.6%</div>
                </div>

                {/* Pedestrian Hazard Box */}
                <div className="absolute top-36 right-20 w-32 h-44 border-2 border-purple-500 rounded p-1 bg-purple-950/20">
                  <span className="bg-purple-600 text-white text-[10px] font-mono px-1.5 py-0.5 rounded">
                    Pedestrian (94.2%)
                  </span>
                </div>
              </>
            ) : (
              <>
                {/* Bus Object Box */}
                <div className="absolute top-20 left-16 w-80 h-64 border-2 border-blue-500 rounded p-1 bg-blue-950/20">
                  <span className="bg-blue-600 text-white text-[10px] font-mono px-1.5 py-0.5 rounded font-bold">
                    Vehicle: Public Transport Bus (98.2%)
                  </span>
                </div>

                {/* Pothole Defect Box */}
                <div className="absolute bottom-16 right-36 w-44 h-24 border-2 border-amber-500 rounded p-1 bg-amber-950/20">
                  <span className="bg-amber-600 text-white text-[10px] font-mono px-1.5 py-0.5 rounded font-bold">
                    Pothole Defect (94.1%)
                  </span>
                </div>
              </>
            )}

            {/* Video Header Overlay */}
            <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded border border-slate-700 flex items-center gap-3 text-xs font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-white font-bold">{activeBus?.id} FRONT AI CAMERA</span>
              <span className="text-slate-400">|</span>
              <span className="text-emerald-400">18.4 FPS</span>
            </div>

            {/* Video Footer Overlay */}
            <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md px-3 py-2 rounded border border-slate-700 flex justify-between items-center text-[11px] font-mono">
              <span className="text-slate-300">GPS: {activeBus?.lat.toFixed(4)} N, {activeBus?.lng.toFixed(4)} E</span>
              <span className="text-cyan-400">ONBOARD EDGE PROCESSING ACTIVE</span>
              <span className="text-slate-400">RAW STREAM: DISABLED</span>
            </div>
          </div>

          {/* Edge Telemetry Footer Cards */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-command-card p-3 rounded-lg border border-command-border text-center space-y-1">
              <div className="text-[10px] font-mono text-slate-400">INFERENCE SPEED</div>
              <div className="text-lg font-sg font-bold text-white">18.4 FPS</div>
            </div>
            <div className="bg-command-card p-3 rounded-lg border border-command-border text-center space-y-1">
              <div className="text-[10px] font-mono text-slate-400">PROCESSING LOCATION</div>
              <div className="text-xs font-sg font-bold text-emerald-400">ONBOARD EDGE</div>
            </div>
            <div className="bg-command-card p-3 rounded-lg border border-command-border text-center space-y-1">
              <div className="text-[10px] font-mono text-slate-400">RAW VIDEO UPLOAD</div>
              <div className="text-xs font-sg font-bold text-red-400">DISABLED</div>
            </div>
            <div className="bg-command-card p-3 rounded-lg border border-command-border text-center space-y-1">
              <div className="text-[10px] font-mono text-slate-400">BANDWIDTH SAVED</div>
              <div className="text-lg font-sg font-bold text-cyan-400">82.4%</div>
            </div>
          </div>
        </div>

        {/* Right Col: Live AI Detections List */}
        <div className="space-y-4">
          <div className="bg-command-card border border-command-border rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-command-border pb-2">
              <h3 className="font-sg font-bold text-xs uppercase tracking-wider text-slate-200">
                Live Frame Detections
              </h3>
              <span className="text-[10px] font-mono text-slate-400">Model: YOLOv8-Nano (Edge)</span>
            </div>

            <div className="space-y-2.5">
              <div className="p-2.5 rounded-lg bg-command-surface border border-command-border space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white font-bold">Vehicle: Public Bus</span>
                  <span className="text-emerald-400">98.2%</span>
                </div>
                <div className="text-[11px] font-mono text-slate-400">Class: Transport • Bounding: [16, 20, 80, 64]</div>
              </div>

              <div className="p-2.5 rounded-lg bg-command-surface border border-command-border space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white font-bold">Vehicle: Muscle Sedan</span>
                  <span className="text-emerald-400">96.4%</span>
                </div>
                <div className="text-[11px] font-mono text-slate-400">Class: Automobile • Bounding: [24, 16, 72, 64]</div>
              </div>

              <div className="p-2.5 rounded-lg bg-command-surface border border-command-border space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-amber-400 font-bold">Pothole Defect</span>
                  <span className="text-amber-400">94.1%</span>
                </div>
                <div className="text-[11px] font-mono text-slate-400">Class: Road Hazard • Bounding: [36, 16, 44, 24]</div>
              </div>

              <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/40 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-amber-300 font-bold">License Plate OCR</span>
                  <span className="text-amber-300">94.6%</span>
                </div>
                <div className="text-sm font-mono font-bold text-white bg-black px-2 py-1 rounded">
                  RJ14 AB 7281
                </div>
              </div>
            </div>

            <button
              onClick={triggerHitAndRunDemo}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-sg font-bold py-2 rounded text-xs transition"
            >
              TRIGGER HIT-AND-RUN ON THIS FEED
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
