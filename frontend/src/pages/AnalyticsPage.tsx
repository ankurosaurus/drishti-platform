import React from 'react';
import { TrendingUp, BarChart2, PieChart, Activity, Zap, Cpu } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, LineChart, Line, BarChart, Bar } from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const EVENT_TREND_DATA = [
    { day: 'Mon', events: 980, defects: 14, trafficJams: 18 },
    { day: 'Tue', events: 1120, defects: 22, trafficJams: 25 },
    { day: 'Wed', events: 1040, defects: 18, trafficJams: 21 },
    { day: 'Thu', events: 1210, defects: 28, trafficJams: 30 },
    { day: 'Fri', events: 1450, defects: 35, trafficJams: 42 },
    { day: 'Sat', events: 1284, defects: 83, trafficJams: 17 }
  ];

  const CORRIDOR_ORIGIN_DEST = [
    { corridor: 'Jaipur Station ➔ Central Railway Station', trips: 2841, avgTime: '18 min' },
    { corridor: 'Rajasthan University ➔ City Center (MI Road)', trips: 2193, avgTime: '24 min' },
    { corridor: 'Airport ➔ Downtown C-Scheme', trips: 1874, avgTime: '32 min' },
    { corridor: 'Amber Fort ➔ Johri Bazaar Heritage Hub', trips: 1620, avgTime: '29 min' }
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="border-b border-command-border pb-4">
        <h1 className="font-sg font-bold text-2xl tracking-wider text-white">
          URBAN ANALYTICS & ORIGIN-DESTINATION CORRIDORS
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Historical trend telemetry, AI detection accuracy, route performance, and fleet efficiency analytics.
        </p>
      </div>

      {/* Top Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Events & Defects Trend */}
        <div className="bg-command-card border border-command-border rounded-xl p-5 space-y-4">
          <h3 className="font-sg font-bold text-sm text-white uppercase border-b border-command-border pb-3">
            Fleet Detections Over Time (7-Day Trend)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={EVENT_TREND_DATA}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1322', borderColor: '#1E2C4A', color: '#fff', fontSize: '12px' }} />
                <Area type="monotone" dataKey="events" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} name="Total Detections" />
                <Area type="monotone" dataKey="defects" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} name="Road Defects" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Jams Trend */}
        <div className="bg-command-card border border-command-border rounded-xl p-5 space-y-4">
          <h3 className="font-sg font-bold text-sm text-white uppercase border-b border-command-border pb-3">
            Congestion & Bottleneck Incidents Trend
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={EVENT_TREND_DATA}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1322', borderColor: '#1E2C4A', color: '#fff', fontSize: '12px' }} />
                <Line type="monotone" dataKey="trafficJams" stroke="#EF4444" strokeWidth={3} name="Traffic Hotspots" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Origin-Destination Corridors */}
      <div className="bg-command-card border border-command-border rounded-xl p-5 space-y-4">
        <h3 className="font-sg font-bold text-sm text-white uppercase border-b border-command-border pb-3">
          Major Traffic Corridors & Origin-Destination Flow Analysis
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CORRIDOR_ORIGIN_DEST.map((c, i) => (
            <div key={i} className="p-4 bg-command-surface rounded-xl border border-command-border space-y-2 font-mono text-xs">
              <div className="text-blue-400 font-bold">{c.corridor}</div>
              <div className="flex justify-between text-slate-300">
                <span>Daily Trips:</span>
                <span className="font-bold text-white">{c.trips.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Avg Travel Time:</span>
                <span className="text-emerald-400 font-bold">{c.avgTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
