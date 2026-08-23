import React, { useEffect } from 'react';
import { useDrishtiStore } from './store/useDrishtiStore';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { JudgeDemoBar } from './components/JudgeDemoBar';
import { HitAndRunModal } from './components/HitAndRunModal';

import { CommandCenter } from './pages/CommandCenter';
import { LiveFleet } from './pages/LiveFleet';
import { EdgeAIVision } from './pages/EdgeAIVision';
import { MultiBusFusion } from './pages/MultiBusFusion';
import { RoadIntelligence } from './pages/RoadIntelligence';
import { TrafficIntelligence } from './pages/TrafficIntelligence';
import { PedestrianSafety } from './pages/PedestrianSafety';
import { InfraIntelligence } from './pages/InfraIntelligence';
import { RouteIntelligence } from './pages/RouteIntelligence';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { EvidenceCenter } from './pages/EvidenceCenter';
import { ReportsPage } from './pages/ReportsPage';
import { AlertCenter } from './pages/AlertCenter';
import { SystemHealth } from './pages/SystemHealth';
import { DemoControlCenter } from './pages/DemoControlCenter';
import { LandingLogin } from './pages/LandingLogin';

import { initSimulationEngine, stopSimulationEngine } from './services/simulationService';
import { initJudgeDemoRunner, stopJudgeDemoRunner } from './services/judgeDemoRunner';

export const App: React.FC = () => {
  const { activeTab, isLoggedIn, isJudgeDemoActive } = useDrishtiStore();

  useEffect(() => {
    initSimulationEngine();
    return () => stopSimulationEngine();
  }, []);

  useEffect(() => {
    if (isJudgeDemoActive) {
      initJudgeDemoRunner();
    } else {
      stopJudgeDemoRunner();
    }
  }, [isJudgeDemoActive]);

  if (!isLoggedIn) {
    return <LandingLogin />;
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'command-center':
        return <CommandCenter />;
      case 'live-fleet':
        return <LiveFleet />;
      case 'edge-ai':
        return <EdgeAIVision />;
      case 'fusion-center':
        return <MultiBusFusion />;
      case 'road-intel':
        return <RoadIntelligence />;
      case 'traffic-intel':
        return <TrafficIntelligence />;
      case 'safety-incidents':
        return <PedestrianSafety />;
      case 'infra-intel':
        return <InfraIntelligence />;
      case 'route-intel':
        return <RouteIntelligence />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'evidence-center':
        return <EvidenceCenter />;
      case 'reports':
        return <ReportsPage />;
      case 'alerts':
        return <AlertCenter />;
      case 'system-health':
        return <SystemHealth />;
      case 'demo-controls':
        return <DemoControlCenter />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Header */}
      <Header />

      {/* Automated Judge Demo Timeline Controller Bar */}
      <JudgeDemoBar />

      {/* Main Layout Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#090D16]">
          {renderActiveTab()}
        </main>
      </div>

      {/* Hit and Run Pursuit Evidence Modal Overlay */}
      <HitAndRunModal />
    </div>
  );
};

export default App;
