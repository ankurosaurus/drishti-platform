import React, { useState } from 'react';
import { Bus as BusIcon, Search, X, BatteryCharging, ShieldCheck, Camera, Activity, AlertTriangle } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { Bus } from '../types';
import { busModelImg } from '../assets/images';

export const LiveFleet: React.FC = () => {
  const { buses, selectedBus, selectBus, setActiveTab } = useDrishtiStore();
  const [fleetSearch, setFleetSearch] = useState('');
  const [detailBus, setDetailBus] = useState<Bus | null>(selectedBus);

  const filteredBuses = buses.filter(b => 
    b.id.toLowerCase().includes(fleetSearch.toLowerCase()) ||
    b.routeNumber.toLowerCase().includes(fleetSearch.toLowerCase()) ||
    b.routeName.toLowerCase().includes(fleetSearch.toLowerCase())
  );

  const onlineCount = buses.filter(b => b.status !== 'OFFLINE').length;

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto text-slate-100">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-xl tracking-wide text-white">
              PUBLIC TRANSPORT FLEET MONITORING (260 UNITS)
            </h1>
            <span className="text-xs font-mono bg-emerald-950 text-emerald-400 px-2.5 py-0.5 rounded border border-emerald-800/40 font-bold">
              {onlineCount} / 260 ONLINE (95%)
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time status, 5-camera onboard AI vision telemetry, driver safety scoring, and connectivity across Jaipur bus routes.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={fleetSearch}
            onChange={(e) => setFleetSearch(e.target.value)}
            placeholder="Search Bus ID or Route..."
            className="w-full bg-[#0F172A] border border-[#1E293B] focus:border-blue-500 rounded-md pl-9 pr-4 py-1.5 text-xs text-slate-200 outline-none font-sans"
          />
        </div>
      </div>

      {/* Fleet Table */}
      <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#090D16] border-b border-[#1E293B] text-slate-400 uppercase text-[10px] font-mono">
              <tr>
                <th className="p-3">Bus ID</th>
                <th className="p-3">Route</th>
                <th className="p-3">Speed / Heading</th>
                <th className="p-3">Driver Safety</th>
                <th className="p-3">AI Engine</th>
                <th className="p-3">Camera Network</th>
                <th className="p-3">Network</th>
                <th className="p-3">Events Today</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]">
              {filteredBuses.slice(0, 40).map((bus) => (
                <tr 
                  key={bus.id} 
                  className="hover:bg-[#1E2A47] transition cursor-pointer"
                  onClick={() => {
                    selectBus(bus);
                    setDetailBus(bus);
                  }}
                >
                  <td className="p-3 font-bold text-blue-400 font-mono">{bus.id}</td>
                  <td className="p-3 text-slate-200">
                    <span className="font-bold bg-slate-800 px-1.5 py-0.5 rounded mr-2 font-mono">{bus.routeNumber}</span>
                    <span className="text-slate-300 truncate max-w-[180px] inline-block align-bottom">{bus.routeName}</span>
                  </td>
                  <td className="p-3 text-slate-300 font-mono">
                    {bus.speed} km/h • {bus.heading}° N
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                      bus.driverSafetyScore >= 80 ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40' :
                      bus.driverSafetyScore >= 70 ? 'bg-amber-950 text-amber-300 border border-amber-800/40' :
                      'bg-red-950 text-red-400 border border-red-800/40'
                    }`}>
                      {bus.driverSafetyScore} / 100
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded font-bold text-[10px] font-mono">
                      {bus.aiStatus}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] font-mono ${
                      bus.cameraStatus === 'ONLINE' ? 'bg-blue-950 text-blue-300' : 'bg-amber-950 text-amber-300'
                    }`}>
                      5 / 5 ONLINE
                    </span>
                  </td>
                  <td className="p-3 text-slate-400 font-mono">{bus.networkStatus}</td>
                  <td className="p-3 font-bold text-amber-400 font-mono">{bus.eventsCount} events</td>
                  <td className="p-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        selectBus(bus);
                        setActiveTab('edge-ai');
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] px-2.5 py-1 rounded transition font-semibold"
                    >
                      Edge AI Feed
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bus Intelligence Detail Modal */}
      {detailBus && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[2000] flex items-center justify-center p-4">
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl max-w-xl w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <div className="flex items-center gap-3">
                <BusIcon className="w-6 h-6 text-blue-400" />
                <div>
                  <h2 className="font-semibold text-base text-white">{detailBus.id} TELEMETRY DOSSIER</h2>
                  <p className="text-xs text-slate-400 font-mono">{detailBus.routeNumber} — {detailBus.routeName}</p>
                </div>
              </div>
              <button onClick={() => setDetailBus(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5"/></button>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-[#1E293B] bg-black">
              <img src={busModelImg} alt="Bus Camera" className="w-full h-48 object-cover" />
              <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded text-[10px] font-mono text-emerald-400">
                5 ONBOARD CAMERAS SCANNING • 18 FPS EDGE AI
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-[#182238] p-2.5 rounded border border-[#1E293B]">
                <span className="text-slate-400">Driver Safety Score:</span>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{detailBus.driverSafetyScore} / 100</div>
              </div>
              <div className="bg-[#182238] p-2.5 rounded border border-[#1E293B]">
                <span className="text-slate-400">Current Speed:</span>
                <div className="text-base font-bold text-white mt-0.5">{detailBus.speed} km/h</div>
              </div>
              <div className="bg-[#182238] p-2.5 rounded border border-[#1E293B]">
                <span className="text-slate-400">Bandwidth Saved:</span>
                <div className="text-base font-bold text-cyan-400 mt-0.5">{detailBus.bandwidthSavedPercent}%</div>
              </div>
              <div className="bg-[#182238] p-2.5 rounded border border-[#1E293B]">
                <span className="text-slate-400">Events Detected:</span>
                <div className="text-base font-bold text-amber-400 mt-0.5">{detailBus.eventsCount} events</div>
              </div>
            </div>

            <button 
              onClick={() => {
                selectBus(detailBus);
                setActiveTab('edge-ai');
                setDetailBus(null);
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded text-xs transition"
            >
              OPEN BUS EDGE VISION FEED
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
