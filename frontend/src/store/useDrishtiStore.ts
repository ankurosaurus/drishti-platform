import { create } from 'zustand';
import { Bus, Detection, Incident, RoadDefect, TrafficHotspot, PedestrianRiskZone, SystemAlert, SeverityLevel } from '../types';
import { INITIAL_BUSES, INITIAL_INCIDENTS, INITIAL_ROAD_DEFECTS, INITIAL_TRAFFIC_HOTSPOTS, INITIAL_PEDESTRIAN_ZONES, INITIAL_ALERTS } from '../data/mockData';

interface DrishtiState {
  // Navigation & User
  activeTab: string; // 'command-center' | 'live-fleet' | 'edge-ai' | 'road-intel' | 'traffic-intel' | 'pedestrian-safety' | 'analytics' | 'reports' | 'alerts' | 'system-health';
  userRole: 'ADMIN' | 'TRAFFIC_AUTHORITY' | 'FLEET_OPERATOR' | 'INSPECTOR';
  isLoggedIn: boolean;

  // Telemetry & State
  buses: Bus[];
  selectedBus: Bus | null;
  detections: Detection[];
  incidents: Incident[];
  selectedIncident: Incident | null;
  roadDefects: RoadDefect[];
  trafficHotspots: TrafficHotspot[];
  pedestrianZones: PedestrianRiskZone[];
  alerts: SystemAlert[];

  // Simulation Controls
  isSimulating: boolean;
  simulationSpeed: 1 | 2 | 5;
  totalEventsToday: number;
  bandwidthSavedPercent: number;
  totalDataProcessedGB: number;

  // Demo Modes
  isHitAndRunActive: boolean;
  isJudgeDemoActive: boolean;
  judgeDemoStepIndex: number;
  judgeDemoProgressPercent: number;

  // Search & Filter
  searchQuery: string;
  filterSeverity: SeverityLevel | 'ALL';
  filterType: string;

  // Actions
  setActiveTab: (tab: string) => void;
  login: () => void;
  logout: () => void;
  selectBus: (bus: Bus | null) => void;
  selectIncident: (incident: Incident | null) => void;
  setSearchQuery: (query: string) => void;
  setFilterSeverity: (severity: SeverityLevel | 'ALL') => void;
  setFilterType: (type: string) => void;
  
  // Simulation Actions
  startSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
  setSimulationSpeed: (speed: 1 | 2 | 5) => void;
  updateBusPositions: () => void;

  // Special Demo Triggers
  triggerHitAndRunDemo: () => void;
  startJudgeDemo: () => void;
  stopJudgeDemo: () => void;
  setJudgeDemoStep: (stepIndex: number) => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveIncident: (incidentId: string) => void;
}

export const useDrishtiStore = create<DrishtiState>((set, get) => ({
  activeTab: 'command-center',
  userRole: 'ADMIN',
  isLoggedIn: true,

  buses: INITIAL_BUSES,
  selectedBus: INITIAL_BUSES[41] || INITIAL_BUSES[0], // BUS-042 default
  detections: [
    {
      id: 'DET-9901',
      type: 'POTHOLE',
      label: 'Deep Pothole Detected',
      confidence: 94.2,
      timestamp: '14:31:05',
      lat: 26.9215,
      lng: 75.7954,
      busId: 'BUS-042',
      routeId: '14A',
      severity: 'CRITICAL',
      evidenceImage: '/assets/models/bus_model.jpg'
    },
    {
      id: 'DET-9902',
      type: 'NUMBER_PLATE',
      label: 'OCR License Plate Extraction',
      confidence: 94.6,
      timestamp: '14:32:17',
      lat: 26.9142,
      lng: 75.8120,
      busId: 'BUS-042',
      routeId: '14A',
      severity: 'CRITICAL',
      metadata: {
        licensePlate: 'RJ14 AB 7281',
        ocrConfidence: 94.6,
        vehicleClass: 'Muscle Sedan'
      }
    }
  ],
  incidents: INITIAL_INCIDENTS,
  selectedIncident: INITIAL_INCIDENTS[0],
  roadDefects: INITIAL_ROAD_DEFECTS,
  trafficHotspots: INITIAL_TRAFFIC_HOTSPOTS,
  pedestrianZones: INITIAL_PEDESTRIAN_ZONES,
  alerts: INITIAL_ALERTS,

  isSimulating: true,
  simulationSpeed: 1,
  totalEventsToday: 1284,
  bandwidthSavedPercent: 82.4,
  totalDataProcessedGB: 142.8,

  isHitAndRunActive: false,
  isJudgeDemoActive: false,
  judgeDemoStepIndex: 0,
  judgeDemoProgressPercent: 0,

  searchQuery: '',
  filterSeverity: 'ALL',
  filterType: 'ALL',

  setActiveTab: (tab) => set({ activeTab: tab }),
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
  selectBus: (bus) => set({ selectedBus: bus }),
  selectIncident: (incident) => set({ selectedIncident: incident }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterSeverity: (severity) => set({ filterSeverity: severity }),
  setFilterType: (type) => set({ filterType: type }),

  startSimulation: () => set({ isSimulating: true }),
  pauseSimulation: () => set({ isSimulating: false }),
  resetSimulation: () => set({ 
    buses: INITIAL_BUSES, 
    incidents: INITIAL_INCIDENTS,
    roadDefects: INITIAL_ROAD_DEFECTS,
    isHitAndRunActive: false,
    isJudgeDemoActive: false,
    judgeDemoStepIndex: 0
  }),
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),

  updateBusPositions: () => {
    const { buses, isSimulating, simulationSpeed } = get();
    if (!isSimulating) return;

    const delta = 0.0003 * simulationSpeed;
    const updatedBuses = buses.map((b, idx) => {
      // Simulate subtle realistic route movement
      const angle = (idx * 20 + Date.now() / 1000) % 360;
      const rad = (angle * Math.PI) / 180;
      const newLat = b.lat + Math.sin(rad) * delta;
      const newLng = b.lng + Math.cos(rad) * delta;
      
      return {
        ...b,
        lat: newLat,
        lng: newLng,
        heading: Math.floor(angle),
        speed: Math.min(60, Math.max(15, Math.floor(b.speed + (Math.random() * 4 - 2))))
      };
    });

    set({ buses: updatedBuses });
  },

  triggerHitAndRunDemo: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const newIncident: Incident = {
      id: `INC-HIT-${Math.floor(100 + Math.random() * 900)}`,
      type: 'HIT_AND_RUN',
      severity: 'CRITICAL',
      title: '🚨 CRITICAL HIT-AND-RUN DETECTED',
      locationName: 'MI Road near Panch Batti Circle (Jaipur)',
      lat: 26.9142,
      lng: 75.8120,
      busId: 'BUS-042',
      routeNumber: '14A',
      timestamp,
      status: 'ACTIVE_TRACKING',
      ocrPlate: 'RJ14 AB 7281',
      ocrConfidence: 94.6,
      offendingVehicleModel: 'Red Dodge Challenger / Muscle Coupe',
      evidenceImage: '/assets/models/car_model.jpg',
      description: 'Vehicle collided with pedestrian crossing barrier at high speed and fled northbound along MI Road toward Ajmer Gate.'
    };

    const newAlert: SystemAlert = {
      id: `ALT-HR-${Date.now()}`,
      title: '🚨 CRITICAL HIT-AND-RUN IN PROGRESS',
      message: 'Bus BUS-042 extracted target plate: RJ14 AB 7281 (94.6% OCR). Active vehicle pursuit initiated.',
      severity: 'CRITICAL',
      timestamp,
      acknowledged: false,
      busId: 'BUS-042',
      incidentId: newIncident.id
    };

    const newDetection: Detection = {
      id: `DET-${Date.now()}`,
      type: 'HIT_AND_RUN',
      label: 'Hit-and-Run Vehicle Collision',
      confidence: 96.4,
      timestamp,
      lat: 26.9142,
      lng: 75.8120,
      busId: 'BUS-042',
      routeId: '14A',
      severity: 'CRITICAL',
      evidenceImage: '/assets/models/car_model.jpg',
      metadata: {
        licensePlate: 'RJ14 AB 7281',
        ocrConfidence: 94.6,
        vehicleClass: 'Red Muscle Car'
      }
    };

    set((state) => ({
      incidents: [newIncident, ...state.incidents],
      alerts: [newAlert, ...state.alerts],
      detections: [newDetection, ...state.detections],
      selectedIncident: newIncident,
      isHitAndRunActive: true,
      activeTab: 'command-center',
      totalEventsToday: state.totalEventsToday + 1
    }));
  },

  startJudgeDemo: () => {
    set({
      isJudgeDemoActive: true,
      judgeDemoStepIndex: 0,
      judgeDemoProgressPercent: 0,
      activeTab: 'command-center'
    });
  },

  stopJudgeDemo: () => {
    set({ isJudgeDemoActive: false, judgeDemoStepIndex: 0 });
  },

  setJudgeDemoStep: (stepIndex) => {
    set({
      judgeDemoStepIndex: stepIndex,
      judgeDemoProgressPercent: Math.min(100, Math.floor((stepIndex / 12) * 100))
    });
  },

  acknowledgeAlert: (alertId) => {
    set((state) => ({
      alerts: state.alerts.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a))
    }));
  },

  resolveIncident: (incidentId) => {
    set((state) => ({
      incidents: state.incidents.map((inc) =>
        inc.id === incidentId ? { ...inc, status: 'RESOLVED' } : inc
      )
    }));
  }
}));
