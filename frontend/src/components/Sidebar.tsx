import React from 'react';
import { 
  LayoutDashboard, 
  Bus, 
  Eye, 
  AlertTriangle, 
  BarChart3, 
  Users, 
  TrendingUp, 
  FileText, 
  Bell, 
  Activity,
  ShieldCheck,
  GitMerge,
  Building2,
  Navigation,
  FolderArchive,
  Sliders
} from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, alerts, incidents, fusedEvents } = useDrishtiStore();

  const unackAlertsCount = alerts.filter(a => !a.acknowledged).length;
  const activeIncidentsCount = incidents.filter(i => i.status === 'ACTIVE_TRACKING').length;

  const NAV_ITEMS = [
    { id: 'command-center', label: 'Command Center', icon: LayoutDashboard, badge: activeIncidentsCount > 0 ? `${activeIncidentsCount} LIVE` : undefined, badgeColor: 'bg-red-600' },
    { id: 'live-fleet', label: 'Live Fleet Monitoring', icon: Bus, badge: '247 ONLINE' },
    { id: 'edge-ai', label: 'Bus Intelligence / Edge AI', icon: Eye, badge: '18 FPS' },
    { id: 'fusion-center', label: 'Multi-Bus Event Fusion', icon: GitMerge, badge: `${fusedEvents.length} FUSED`, badgeColor: 'bg-[#C81B1C]' },
    { id: 'road-intel', label: 'Road Defect Intelligence', icon: AlertTriangle },
    { id: 'traffic-intel', label: 'Traffic Intelligence', icon: BarChart3 },
    { id: 'safety-incidents', label: 'Safety & Incident Center', icon: Users },
    { id: 'infra-intel', label: 'Infrastructure Intelligence', icon: Building2 },
    { id: 'route-intel', label: 'Route Intelligence & Delays', icon: Navigation },
    { id: 'analytics', label: 'Analytics & Insights', icon: TrendingUp },
    { id: 'evidence-center', label: 'Event / Evidence Repository', icon: FolderArchive },
    { id: 'reports', label: 'Municipal Reports (PDF/CSV)', icon: FileText },
    { id: 'alerts', label: 'Alert Triage Center', icon: Bell, badge: unackAlertsCount > 0 ? unackAlertsCount.toString() : undefined, badgeColor: 'bg-amber-600' },
    { id: 'system-health', label: 'System Health & Edge AI', icon: Activity, badge: '95%', badgeColor: 'bg-emerald-600' },
    { id: 'demo-controls', label: 'Demo / Simulation Controls', icon: Sliders, badge: 'PS 26124', badgeColor: 'bg-amber-500 text-slate-950 font-bold' }
  ];

  return (
    <aside className="w-64 bg-[#090D16] border-r border-[#1E293B] min-h-[calc(100vh-57px)] p-3 flex flex-col justify-between shrink-0">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-mono tracking-widest text-slate-400 uppercase font-semibold">
          Platform Operations
        </div>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#0F172A]'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded text-white shrink-0 ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Organization Badge Footer */}
      <div className="pt-4 border-t border-[#1E293B]">
        <div className="bg-[#0F172A] p-3 rounded-lg border border-[#1E293B]">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Bharat Electronics Ltd</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Mobile Urban Sensing Unit • SIH 2026 PS ID 26124
          </p>
        </div>
      </div>
    </aside>
  );
};
