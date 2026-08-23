import React from 'react';
import { Sliders, Play, Pause, RefreshCw, Zap, ShieldAlert, AlertTriangle, Car, Users, Bus, GitMerge, WifiOff, CheckCircle2 } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const DemoControlCenter: React.FC = () => {
  const { 
    isSimulating, 
    startSimulation, 
    pauseSimulation, 
    resetSimulation,
    simulationSpeed,
    setSimulationSpeed,
    triggerPotholeSimulation,
    triggerWaterloggingSimulation,
    triggerCongestionSimulation,
    triggerPedestrianRiskSimulation,
    triggerHitAndRunDemo,
    triggerRashDrivingSimulation,
    triggerBusOfflineSimulation,
    triggerMultiBusConfirmationSimulation,
    lastSimulatedEventMessage,
    startJudgeDemo
  } = useDrishtiStore();

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              DEMO & SIMULATION CONTROL CENTER (PS 26124)
            </h1>
            <span className="text-xs font-mono bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">
              JUDGE DEMO CONTROL PANEL
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Trigger simulated urban events that propagate synchronously across Command Center, GIS Map, Defect Registries, and Alert Center.
          </p>
        </div>

        <button
          onClick={startJudgeDemo}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 px-5 py-2.5 rounded-lg font-bold text-xs shadow-lg transition"
        >
          <Zap className="w-4 h-4 fill-slate-950" />
          <span>⚡ START 60–90s AUTOMATED JUDGE DEMO</span>
        </button>
      </div>

      {/* Global Status Banner */}
      {lastSimulatedEventMessage && (
        <div className="bg-blue-950/60 border border-blue-500 p-4 rounded-xl text-sm font-mono text-blue-200 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{lastSimulatedEventMessage}</span>
          </div>
          <span className="text-xs bg-blue-900 text-blue-300 px-2.5 py-1 rounded">PROPAGATED SYSTEM-WIDE</span>
        </div>
      )}

      {/* Ticker Controls */}
      <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-xl space-y-4">
        <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
          Simulation Engine Parameters:
        </h3>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {isSimulating ? (
              <button onClick={pauseSimulation} className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded text-xs font-bold flex items-center gap-2">
                <Pause className="w-4 h-4" /> Pause Fleet GPS Engine
              </button>
            ) : (
              <button onClick={startSimulation} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-xs font-bold flex items-center gap-2">
                <Play className="w-4 h-4" /> Resume Fleet Engine
              </button>
            )}

            <button onClick={resetSimulation} className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded text-xs font-bold flex items-center gap-2 border border-slate-700">
              <RefreshCw className="w-4 h-4" /> Reset Simulation Data
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">Simulation Speed:</span>
            {[1, 2, 5].map((speed) => (
              <button
                key={speed}
                onClick={() => setSimulationSpeed(speed as 1 | 2 | 5)}
                className={`px-3 py-1 rounded font-bold transition ${
                  simulationSpeed === speed ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Scenario Triggers Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
          Instant Interactive Demo Triggers:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <button
            onClick={triggerPotholeSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-amber-500/40 p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-amber-400 font-bold text-sm font-mono">
              <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Simulate Pothole</span>
              <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-800/40">TRIGGER</span>
            </div>
            <p className="text-xs text-slate-300">
              Emits a 14cm deep pothole event on MI Road from DRS-104. Updates Command Center KPI, GIS map marker, and alert log.
            </p>
          </button>

          <button
            onClick={triggerMultiBusConfirmationSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-red-500/40 p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-red-400 font-bold text-sm font-mono">
              <span className="flex items-center gap-2"><GitMerge className="w-4 h-4" /> Multi-Bus Event Fusion</span>
              <span className="text-[10px] bg-red-950 text-red-300 px-2 py-0.5 rounded border border-red-800/40 font-bold">KEY FEATURE</span>
            </div>
            <p className="text-xs text-slate-300">
              Simulates a 6th bus (DRS-204) verifying the same pothole. Increases fusion confidence to 99.8% with confirmed status.
            </p>
          </button>

          <button
            onClick={triggerHitAndRunDemo}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-red-600 p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-red-500 font-bold text-sm font-mono">
              <span className="flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Hit & Run Incident</span>
              <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold">CRITICAL</span>
            </div>
            <p className="text-xs text-slate-300">
              Triggers hit-and-run pursuit, extracts license plate RJ14 AB 7281 via OCR @ 91.8% confidence, and displays evidence modal.
            </p>
          </button>

          <button
            onClick={triggerWaterloggingSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-[#1E293B] p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-cyan-400 font-bold text-sm font-mono">
              <span>🌊 Waterlogging Hazard</span>
              <span className="text-[10px] bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded">TRIGGER</span>
            </div>
            <p className="text-xs text-slate-300">
              Simulates 15cm surface water accumulation on Ajmer Road Underpass. Updates municipal drainage triage.
            </p>
          </button>

          <button
            onClick={triggerCongestionSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-[#1E293B] p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-orange-400 font-bold text-sm font-mono">
              <span className="flex items-center gap-2"><Car className="w-4 h-4" /> Traffic Congestion</span>
              <span className="text-[10px] bg-orange-950 text-orange-300 px-2 py-0.5 rounded">TRIGGER</span>
            </div>
            <p className="text-xs text-slate-300">
              Simulates gridlock bottleneck at Sindhi Camp (avg speed 6 km/h). Updates traffic heatmap and delay analytics.
            </p>
          </button>

          <button
            onClick={triggerPedestrianRiskSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-[#1E293B] p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-purple-400 font-bold text-sm font-mono">
              <span className="flex items-center gap-2"><Users className="w-4 h-4" /> Pedestrian School Zone</span>
              <span className="text-[10px] bg-purple-950 text-purple-300 px-2 py-0.5 rounded">TRIGGER</span>
            </div>
            <p className="text-xs text-slate-300">
              Flags unassisted student group crossing near St. Xavier School. Generates traffic safety alert.
            </p>
          </button>

          <button
            onClick={triggerRashDrivingSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-[#1E293B] p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-amber-400 font-bold text-sm font-mono">
              <span>⚠️ Rash Driving Telemetry</span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">TRIGGER</span>
            </div>
            <p className="text-xs text-slate-300">
              Simulates hard braking (-4.2m/s²) and unsafe lane behavior. Recalculates driver safety score (72/100).
            </p>
          </button>

          <button
            onClick={triggerBusOfflineSimulation}
            className="bg-[#0F172A] hover:bg-[#1E2A47] border border-[#1E293B] p-4 rounded-xl text-left space-y-2 group transition shadow-md"
          >
            <div className="flex items-center justify-between text-slate-400 font-bold text-sm font-mono">
              <span className="flex items-center gap-2"><WifiOff className="w-4 h-4" /> Bus Disconnection</span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">TRIGGER</span>
            </div>
            <p className="text-xs text-slate-300">
              Sets DRS-104 to OFFLINE. Tests system health monitoring and connectivity status degradation.
            </p>
          </button>

        </div>
      </div>
    </div>
  );
};
