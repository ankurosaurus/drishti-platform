import React from 'react';
import { 
  Bus, 
  Activity, 
  AlertTriangle, 
  Flame, 
  ShieldAlert, 
  Clock, 
  Sparkles,
  Layers
} from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { LiveMap } from '../components/LiveMap';
import { EventTicker } from '../components/EventTicker';
import { HitAndRunModal } from '../components/HitAndRunModal';

export const CommandCenter: React.FC = () => {
  const { 
    buses, 
    incidents, 
    roadDefects, 
    trafficHotspots, 
    totalEventsToday,
    bandwidthSavedPercent,
    triggerHitAndRunDemo,
    setActiveTab
  } = useDrishtiStore();

  const activeBusesCount = buses.filter(b => b.status === 'ACTIVE').length;
  const criticalIncidentsCount = incidents.filter(i => i.severity === 'CRITICAL' && i.status !== 'RESOLVED').length;

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Top Title Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              URBAN INTELLIGENCE COMMAND CENTER
            </h1>
            <span className="text-[11px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800/40 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              BEL EDGE NETWORK ACTIVE
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time public transport sensing network • Bharat Electronics Limited
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={triggerHitAndRunDemo}
          className="flex items-center gap-2 bg-[#C81B1C] hover:bg-red-700 text-white px-4 py-2 rounded-md text-xs font-semibold shadow-sm transition"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>TRIGGER HIT-AND-RUN PURSUIT</span>
        </button>
      </div>

      {/* 6 Clean Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        {/* ACTIVE BUSES */}
        <div 
          onClick={() => setActiveTab('live-fleet')}
          className="bg-[#0F172A] border border-[#1E293B] hover:border-blue-500/40 p-3.5 rounded-lg space-y-1 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ACTIVE BUSES</span>
            <Bus className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">
            {activeBusesCount} <span className="text-xs text-slate-400 font-normal">/ 50</span>
          </div>
          <div className="text-[11px] text-emerald-400">100% AI Active</div>
        </div>

        {/* TOTAL EVENTS TODAY */}
        <div className="bg-[#0F172A] border border-[#1E293B] p-3.5 rounded-lg space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>EVENTS TODAY</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">
            {totalEventsToday.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400">5 Jaipur Corridors</div>
        </div>

        {/* ROAD DEFECTS */}
        <div 
          onClick={() => setActiveTab('road-intel')}
          className="bg-[#0F172A] border border-[#1E293B] hover:border-amber-500/40 p-3.5 rounded-lg space-y-1 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ROAD DEFECTS</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400 tracking-tight">
            {roadDefects.length + 78}
          </div>
          <div className="text-[11px] text-amber-400/80">9 Flagged Priority</div>
        </div>

        {/* TRAFFIC HOTSPOTS */}
        <div 
          onClick={() => setActiveTab('traffic-intel')}
          className="bg-[#0F172A] border border-[#1E293B] hover:border-orange-500/40 p-3.5 rounded-lg space-y-1 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>TRAFFIC HOTSPOTS</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-bold text-orange-400 tracking-tight">
            {trafficHotspots.length + 13}
          </div>
          <div className="text-[11px] text-orange-400/80">Sindhi Camp Bottleneck</div>
        </div>

        {/* ACTIVE INCIDENTS */}
        <div 
          onClick={() => setActiveTab('alerts')}
          className="bg-[#0F172A] border border-red-800/40 p-3.5 rounded-lg space-y-1 cursor-pointer hover:border-red-600/60"
        >
          <div className="flex items-center justify-between text-red-400 text-xs font-mono">
            <span>ACTIVE INCIDENTS</span>
            <ShieldAlert className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-red-500 tracking-tight">
            0{criticalIncidentsCount + 5}
          </div>
          <div className="text-[11px] text-red-300 font-medium">1 Hit-and-Run Pursuit</div>
        </div>

        {/* AVERAGE DELAY */}
        <div 
          onClick={() => setActiveTab('traffic-intel')}
          className="bg-[#0F172A] border border-[#1E293B] p-3.5 rounded-lg space-y-1 cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>AVG ROUTE DELAY</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300 tracking-tight">
            +11.4 min
          </div>
          <div className="text-[11px] text-slate-400">78% Reliability</div>
        </div>
      </div>

      {/* Main Live GIS City Map */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>GIS City Command Map — Jaipur Sector</span>
          </div>
          <div className="text-xs text-slate-400">
            50 Buses, Active Incidents, Road Hazards & Traffic
          </div>
        </div>

        <LiveMap height="h-[520px]" />
      </div>

      {/* Bottom Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Real-Time Detection Ticker */}
        <div className="lg:col-span-2">
          <EventTicker />
        </div>

        {/* Right Widget Column: Edge Efficiency */}
        <div className="space-y-4">
          
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
              <span className="font-semibold text-xs uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Edge AI Bandwidth Savings
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {bandwidthSavedPercent}% Saved
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Raw Video Stream:</span>
                <span className="text-red-400 font-bold">10.0 Mbps / bus</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-full"></div>
              </div>

              <div className="flex justify-between text-slate-400 font-mono pt-1">
                <span>DRISHTI Telemetry:</span>
                <span className="text-emerald-400 font-bold">1.8 Mbps / bus</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 w-[18%]"></div>
              </div>
            </div>

            <p className="text-xs text-slate-400 bg-[#182238] p-2.5 rounded border border-[#1E293B] leading-relaxed">
              Continuous raw video streaming disabled. Only localized edge metadata, detection bounding boxes, and evidence frames transmitted to central platform.
            </p>
          </div>
        </div>
      </div>

      {/* Hit-and-Run Pursuit Modal */}
      <HitAndRunModal />
    </div>
  );
};
