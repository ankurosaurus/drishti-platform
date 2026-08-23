import React, { useEffect } from 'react';
import { useDrishtiStore } from './store/useDrishtiStore';
import { initSimulationEngine, stopSimulationEngine } from './services/simulationService';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { JudgeDemoBar } from './components/JudgeDemoBar';
import { LandingLogin } from './pages/LandingLogin';
import { CommandCenter } from './pages/CommandCenter';
import { LiveFleet } from './pages/LiveFleet';
import { EdgeAIVision } from './pages/EdgeAIVision';
import { RoadIntelligence } from './pages/RoadIntelligence';
import { TrafficIntelligence } from './pages/TrafficIntelligence';
import { PedestrianSafety } from './pages/PedestrianSafety';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ReportsPage } from './pages/ReportsPage';
import { AlertCenter } from './pages/AlertCenter';
import { SystemHealth } from './pages/SystemHealth';

export const App: React.FC = () => {
  const { isLoggedIn, activeTab } = useDrishtiStore();

  useEffect(() => {
    initSimulationEngine();
    return () => {
      stopSimulationEngine();
    };
  }, []);

  if (!isLoggedIn) {
    return <LandingLogin />;
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'command-center':
        return <CommandCenter />;
      case 'live-fleet':
        return <LiveFleet />;
      case 'edge-ai':
        return <EdgeAIVision />;
      case 'road-intel':
        return <RoadIntelligence />;
      case 'traffic-intel':
        return <TrafficIntelligence />;
      case 'pedestrian-safety':
        return <PedestrianSafety />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'alerts':
        return <AlertCenter />;
      case 'system-health':
        return <SystemHealth />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <div className="min-h-screen bg-[#060A12] text-slate-100 font-sans flex flex-col selection:bg-[#C81B1C] selection:text-white">
      {/* Top Defense Command Header */}
      <Header />

      {/* 60-90s Judge Demo Timeline Bar (if active) */}
      <JudgeDemoBar />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Navigation */}
        <Sidebar />

        {/* Right Active View Page */}
        <main className="flex-1 overflow-y-auto bg-[#060A12] min-h-[calc(100vh-57px)]">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
};

export default App;
