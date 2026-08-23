import React from 'react';
import { BarChart3, Flame, Car, Truck, Bike, Bus as BusIcon, Activity, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const TrafficIntelligence: React.FC = () => {
  const { trafficHotspots } = useDrishtiStore();

  const VEHICLE_COUNTS = [
    { type: 'Cars', count: 4820, percent: '42%' },
    { type: 'Motorcycles', count: 3910, percent: '34%' },
    { type: 'Auto-Rickshaws', count: 1420, percent: '12%' },
    { type: 'Buses', count: 820, percent: '7%' },
    { type: 'Trucks / Heavies', count: 580, percent: '5%' }
  ];

  const HOURLY_TRAFFIC_DATA = [
    { hour: '08:00', density: 680, avgSpeed: 28 },
    { hour: '10:00', density: 1420, avgSpeed: 14 },
    { hour: '12:00', density: 980, avgSpeed: 22 },
    { hour: '14:00', density: 1280, avgSpeed: 18 },
    { hour: '16:00', density: 1650, avgSpeed: 11 },
    { hour: '18:00', density: 1890, avgSpeed: 9 },
    { hour: '20:00', density: 1140, avgSpeed: 21 }
  ];

  const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="border-b border-command-border pb-4">
        <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
          TRAFFIC INTELLIGENCE & CONGESTION ANALYTICS
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Real-time vehicle counting, automated classification, bottleneck detection, and speed analysis from public transport fleet cameras.
        </p>
      </div>

      {/* Top 4 Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">VEHICLES COUNTED TODAY</div>
          <div className="text-2xl font-sg font-bold text-white">11,550</div>
          <div className="text-[10px] font-mono text-emerald-400">AI Computer Vision Counting</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">CRITICAL BOTTLENECKS</div>
          <div className="text-2xl font-sg font-bold text-red-500">4 Zones</div>
          <div className="text-[10px] font-mono text-red-400">Sindhi Camp Avg 8 km/h</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">AVERAGE FLEET SPEED</div>
          <div className="text-2xl font-sg font-bold text-blue-400">22.4 km/h</div>
          <div className="text-[10px] font-mono text-slate-400">+2.1 km/h vs Peak Yesterday</div>
        </div>

        <div className="bg-command-card p-4 rounded-xl border border-command-border space-y-1">
          <div className="text-xs font-mono text-slate-400">AVERAGE ROUTE DELAY</div>
          <div className="text-2xl font-sg font-bold text-purple-400">+11.4 min</div>
          <div className="text-[10px] font-mono text-slate-400">78% Route Reliability</div>
        </div>
      </div>

      {/* Charts Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Hourly Density Chart */}
        <div className="lg:col-span-2 bg-command-card border border-command-border rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-command-border pb-3">
            <h3 className="font-sg font-bold text-sm text-white uppercase tracking-wider">
              Traffic Volume & Speed Trend (Jaipur Corridors)
            </h3>
            <span className="text-xs font-mono text-slate-400">Live Telemetry</span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HOURLY_TRAFFIC_DATA}>
                <XAxis dataKey="hour" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0D1322', borderColor: '#1E2C4A', color: '#fff', fontSize: '12px' }} 
                />
                <Bar dataKey="density" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Vehicles Counted" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vehicle Classification Breakdown */}
        <div className="bg-command-card border border-command-border rounded-xl p-5 space-y-4">
          <h3 className="font-sg font-bold text-sm text-white uppercase border-b border-command-border pb-3">
            Vehicle Type Distribution
          </h3>

          <div className="space-y-3">
            {VEHICLE_COUNTS.map((v, idx) => (
              <div key={v.type} className="p-2.5 bg-command-surface rounded-lg border border-command-border flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[idx] }}></span>
                  <span className="text-white font-bold">{v.type}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-200 font-bold">{v.count.toLocaleString()}</span>
                  <span className="text-slate-400 ml-2">({v.percent})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
