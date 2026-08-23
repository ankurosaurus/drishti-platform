import React from 'react';
import { 
  Bus, 
  AlertTriangle, 
  Car, 
  ShieldAlert, 
  Activity, 
  Zap, 
  TrendingUp, 
  Clock, 
  Eye, 
  ChevronRight,
  GitMerge,
  Building2,
  HardDrive
} from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { LiveMap } from '../components/LiveMap';
import { EventTicker } from '../components/EventTicker';

export const CommandCenter: React.FC = () => {
  const { 
    buses, 
    incidents, 
    roadDefects, 
    trafficHotspots, 
    alerts, 
    totalEventsToday, 
    setActiveTab, 
    startJudgeDemo,
    triggerHitAndRunDemo,
    triggerPotholeSimulation
  } = useDrishtiStore();

  const activeBusesCount = buses.filter(b => b.status !== 'OFFLINE').length;
  const criticalAlertsCount = alerts.filter(a => a.severity === 'CRITICAL').length;

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Top Banner: Judge Presentation Quick Trigger */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#182238] to-[#0F172A] border border-[#1E293B] p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 rounded-lg text-white">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-base text-white">
                DRISHTI URBAN INTELLIGENCE OPERATING SYSTEM
              </h2>
              <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/40">
                BEL • SIH 2026 PS ID 26124
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Transforming public transport buses into AI-powered mobile urban sensing units across Jaipur.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={triggerPotholeSimulation}
            className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 px-3 py-1.5 rounded text-xs font-semibold font-mono transition"
          >
            + Simulate Defect
          </button>
          
          <button
            onClick={triggerHitAndRunDemo}
            className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded text-xs font-bold font-mono transition shadow-md"
          >
            🚨 Trigger Hit & Run
          </button>

          <button
            onClick={startJudgeDemo}
            className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 px-4 py-1.5 rounded text-xs font-bold shadow-lg transition"
          >
            ⚡ 60-90s JUDGE DEMO
          </button>
        </div>
      </div>

      {/* Top 10 Operational KPI Cards (Requested in Section 4) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        {/* Card 1: Active Buses */}
        <div 
          onClick={() => setActiveTab('live-fleet')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-blue-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ACTIVE BUSES</span>
            <Bus className="w-4 h-4 text-blue-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">{activeBusesCount} / 260</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>95% fleet online</span>
          </div>
        </div>

        {/* Card 2: Connected Buses */}
        <div 
          onClick={() => setActiveTab('live-fleet')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-blue-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>CONNECTED UNITS</span>
            <Zap className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-cyan-400 font-mono">247 Buses</div>
          <div className="text-[11px] text-slate-400 font-mono">Edge AI Online</div>
        </div>

        {/* Card 3: Events Today */}
        <div 
          onClick={() => setActiveTab('evidence-center')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-blue-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>EVENTS TODAY</span>
            <Eye className="w-4 h-4 text-purple-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-purple-300 font-mono">{totalEventsToday.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-400 font-mono">↑ 18% vs yesterday</div>
        </div>

        {/* Card 4: Critical Alerts */}
        <div 
          onClick={() => setActiveTab('alerts')}
          className="bg-[#0F172A] border border-red-800/40 p-4 rounded-xl space-y-2 hover:border-red-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-red-400 text-xs font-mono font-bold">
            <span>CRITICAL ALERTS</span>
            <ShieldAlert className="w-4 h-4 text-red-500 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-red-500 font-mono">07</div>
          <div className="text-[11px] text-red-400 font-mono">↑ 2 from previous hour</div>
        </div>

        {/* Card 5: Road Defects */}
        <div 
          onClick={() => setActiveTab('road-intel')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-amber-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ROAD DEFECTS</span>
            <AlertTriangle className="w-4 h-4 text-amber-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-amber-400 font-mono">184</div>
          <div className="text-[11px] text-slate-400 font-mono">23 newly detected today</div>
        </div>

        {/* Card 6: Traffic Hotspots */}
        <div 
          onClick={() => setActiveTab('traffic-intel')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-orange-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>TRAFFIC HOTSPOTS</span>
            <Car className="w-4 h-4 text-orange-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-orange-400 font-mono">14</div>
          <div className="text-[11px] text-red-400 font-mono">5 critical bottlenecks</div>
        </div>

        {/* Card 7: Safety Incidents */}
        <div 
          onClick={() => setActiveTab('safety-incidents')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-blue-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>SAFETY INCIDENTS</span>
            <ShieldAlert className="w-4 h-4 text-blue-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">04</div>
          <div className="text-[11px] text-amber-400 font-mono">1 hit-and-run active</div>
        </div>

        {/* Card 8: Route Delay */}
        <div 
          onClick={() => setActiveTab('route-intel')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-blue-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ROUTE DELAY</span>
            <Clock className="w-4 h-4 text-slate-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-amber-400 font-mono">+11.4 min</div>
          <div className="text-[11px] text-slate-400 font-mono">city average</div>
        </div>

        {/* Card 9: AI Processing Status */}
        <div 
          onClick={() => setActiveTab('edge-ai')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-emerald-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>EDGE AI INFERENCE</span>
            <Activity className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 font-mono">ONLINE</div>
          <div className="text-[11px] text-emerald-400 font-mono">18.4 FPS on Edge</div>
        </div>

        {/* Card 10: System Health */}
        <div 
          onClick={() => setActiveTab('system-health')}
          className="bg-[#0F172A] border border-[#1E293B] p-4 rounded-xl space-y-2 hover:border-emerald-500 cursor-pointer transition shadow-lg group"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>SYSTEM HEALTH</span>
            <HardDrive className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 font-mono">98.7%</div>
          <div className="text-[11px] text-slate-400 font-mono">82.4% Bandwidth Saved</div>
        </div>

      </div>

      {/* Main Grid: GIS Map + Live Real-time Event Ticker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Interactive Leaflet GIS Map */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
            <h3 className="font-semibold text-xs text-white uppercase tracking-wider">
              Jaipur Urban Mobile Sensing GIS Dashboard
            </h3>
            <span className="text-xs text-slate-400 font-mono">CartoDB Dark Matter • Live Telemetry</span>
          </div>

          <LiveMap height="h-[520px]" />
        </div>

        {/* Right Col: Live Event Ticker Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
            <h3 className="font-semibold text-xs text-white uppercase tracking-wider">
              Live Edge Event Ticker
            </h3>
            <span className="text-xs text-emerald-400 font-mono font-bold">REAL-TIME</span>
          </div>

          <EventTicker />
        </div>

      </div>
    </div>
  );
};
