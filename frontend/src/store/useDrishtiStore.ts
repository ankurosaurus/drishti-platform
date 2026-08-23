import { create } from 'zustand';
import { 
  Bus, 
  Detection, 
  Incident, 
  RoadDefect, 
  TrafficHotspot, 
  PedestrianRiskZone, 
  SystemAlert, 
  SeverityLevel,
  MultiBusFusedEvent,
  RoadSegmentHealth,
  InfrastructureDeficiency,
  DriverSafetyProfile
} from '../types';
import { 
  INITIAL_BUSES, 
  INITIAL_INCIDENTS, 
  INITIAL_ROAD_DEFECTS, 
  INITIAL_TRAFFIC_HOTSPOTS, 
  INITIAL_PEDESTRIAN_ZONES, 
  INITIAL_ALERTS,
  INITIAL_ROAD_SEGMENTS,
  INITIAL_MULTI_BUS_FUSED_EVENTS,
  INITIAL_INFRA_DEFICIENCIES,
  INITIAL_DRIVER_PROFILES
} from '../data/mockData';
import { carModelImg, busModelImg } from '../assets/images';

interface DrishtiState {
  // Navigation & User Role
  activeTab: string;
  userRole: 'ADMIN' | 'TRAFFIC_AUTHORITY' | 'FLEET_OPERATOR' | 'INSPECTOR';
  isLoggedIn: boolean;

  // Unified State & Collections
  buses: Bus[];
  selectedBus: Bus | null;
  detections: Detection[];
  incidents: Incident[];
  selectedIncident: Incident | null;
  roadDefects: RoadDefect[];
  trafficHotspots: TrafficHotspot[];
  pedestrianZones: PedestrianRiskZone[];
  alerts: SystemAlert[];
  roadSegments: RoadSegmentHealth[];
  fusedEvents: MultiBusFusedEvent[];
  selectedFusedEvent: MultiBusFusedEvent | null;
  infraDeficiencies: InfrastructureDeficiency[];
  driverProfiles: DriverSafetyProfile[];

  // GIS Map Layer Toggles
  layerTrafficDensity: boolean;
  layerCongestion: boolean;
  layerRoadDefects: boolean;
  layerWaterlogging: boolean;
  layerSafetyEvents: boolean;
  layerBusFleet: boolean;
  layerRoadHealth: boolean;

  // Simulation & Metrics
  isSimulating: boolean;
  simulationSpeed: 1 | 2 | 5;
  totalEventsToday: number;
  bandwidthSavedPercent: number;
  totalDataProcessedGB: number;

  // Demo & Judge Modes
  isHitAndRunActive: boolean;
  isJudgeDemoActive: boolean;
  judgeDemoStepIndex: number;
  judgeDemoProgressPercent: number;
  lastSimulatedEventMessage: string | null;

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
  selectFusedEvent: (event: MultiBusFusedEvent | null) => void;
  setSearchQuery: (query: string) => void;
  setFilterSeverity: (severity: SeverityLevel | 'ALL') => void;
  setFilterType: (type: string) => void;
  
  // Layer Toggles
  toggleLayer: (layerName: string) => void;

  // Simulation Controls
  startSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
  setSimulationSpeed: (speed: 1 | 2 | 5) => void;
  updateBusPositions: () => void;

  // Interactive Demo Event Triggers (Connected Event Pipeline)
  triggerPotholeSimulation: () => void;
  triggerWaterloggingSimulation: () => void;
  triggerCongestionSimulation: () => void;
  triggerPedestrianRiskSimulation: () => void;
  triggerHitAndRunDemo: () => void;
  triggerRashDrivingSimulation: () => void;
  triggerBusOfflineSimulation: () => void;
  triggerMultiBusConfirmationSimulation: () => void;

  // Demo Mode
  startJudgeDemo: () => void;
  stopJudgeDemo: () => void;
  setJudgeDemoStep: (stepIndex: number) => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveIncident: (incidentId: string) => void;
  advanceInfraLifecycle: (infraId: string) => void;
}

export const useDrishtiStore = create<DrishtiState>((set, get) => ({
  activeTab: 'command-center',
  userRole: 'ADMIN',
  isLoggedIn: true,

  buses: INITIAL_BUSES,
  selectedBus: INITIAL_BUSES[3] || INITIAL_BUSES[0], // DRS-104 default
  detections: [
    {
      id: 'DET-9901',
      type: 'POTHOLE',
      label: 'Deep Asphalt Defect Detected (MI Road)',
      confidence: 96.4,
      timestamp: '14:32:08',
      lat: 26.9142,
      lng: 75.8120,
      busId: 'DRS-104',
      routeId: 'Route 14',
      severity: 'CRITICAL',
      evidenceImage: busModelImg
    },
    {
      id: 'DET-9902',
      type: 'NUMBER_PLATE',
      label: 'OCR License Plate Extraction (MI Road)',
      confidence: 91.8,
      timestamp: '14:32:08',
      lat: 26.9142,
      lng: 75.8120,
      busId: 'DRS-104',
      routeId: 'Route 14',
      severity: 'CRITICAL',
      metadata: {
        licensePlate: 'RJ14 AB 7281',
        ocrConfidence: 91.8,
        vehicleClass: 'Red Muscle Sedan'
      }
    }
  ],
  incidents: INITIAL_INCIDENTS,
  selectedIncident: INITIAL_INCIDENTS[0],
  roadDefects: INITIAL_ROAD_DEFECTS,
  trafficHotspots: INITIAL_TRAFFIC_HOTSPOTS,
  pedestrianZones: INITIAL_PEDESTRIAN_ZONES,
  alerts: INITIAL_ALERTS,
  roadSegments: INITIAL_ROAD_SEGMENTS,
  fusedEvents: INITIAL_MULTI_BUS_FUSED_EVENTS,
  selectedFusedEvent: INITIAL_MULTI_BUS_FUSED_EVENTS[0],
  infraDeficiencies: INITIAL_INFRA_DEFICIENCIES,
  driverProfiles: INITIAL_DRIVER_PROFILES,

  layerTrafficDensity: true,
  layerCongestion: true,
  layerRoadDefects: true,
  layerWaterlogging: true,
  layerSafetyEvents: true,
  layerBusFleet: true,
  layerRoadHealth: true,

  isSimulating: true,
  simulationSpeed: 1,
  totalEventsToday: 1284,
  bandwidthSavedPercent: 82.4,
  totalDataProcessedGB: 142.8,

  isHitAndRunActive: false,
  isJudgeDemoActive: false,
  judgeDemoStepIndex: 0,
  judgeDemoProgressPercent: 0,
  lastSimulatedEventMessage: null,

  searchQuery: '',
  filterSeverity: 'ALL',
  filterType: 'ALL',

  setActiveTab: (tab) => set({ activeTab: tab }),
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
  selectBus: (bus) => set({ selectedBus: bus }),
  selectIncident: (incident) => set({ selectedIncident: incident }),
  selectFusedEvent: (event) => set({ selectedFusedEvent: event }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterSeverity: (severity) => set({ filterSeverity: severity }),
  setFilterType: (type) => set({ filterType: type }),

  toggleLayer: (layerName) => set((state) => {
    switch(layerName) {
      case 'fleet': return { layerBusFleet: !state.layerBusFleet };
      case 'defects': return { layerRoadDefects: !state.layerRoadDefects };
      case 'congestion': return { layerCongestion: !state.layerCongestion };
      case 'waterlogging': return { layerWaterlogging: !state.layerWaterlogging };
      case 'safety': return { layerSafetyEvents: !state.layerSafetyEvents };
      case 'roadHealth': return { layerRoadHealth: !state.layerRoadHealth };
      default: return {};
    }
  }),

  startSimulation: () => set({ isSimulating: true }),
  pauseSimulation: () => set({ isSimulating: false }),
  resetSimulation: () => set({ 
    buses: INITIAL_BUSES, 
    incidents: INITIAL_INCIDENTS,
    roadDefects: INITIAL_ROAD_DEFECTS,
    fusedEvents: INITIAL_MULTI_BUS_FUSED_EVENTS,
    isHitAndRunActive: false,
    isJudgeDemoActive: false,
    judgeDemoStepIndex: 0,
    lastSimulatedEventMessage: null
  }),
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),

  updateBusPositions: () => {
    const { buses, isSimulating, simulationSpeed } = get();
    if (!isSimulating) return;

    const delta = 0.0003 * simulationSpeed;
    const updatedBuses = buses.map((b, idx) => {
      if (b.status === 'OFFLINE') return b;
      const angle = (idx * 17 + Date.now() / 1000) % 360;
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

  // Event Pipeline Triggers
  triggerPotholeSimulation: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const bus = get().buses.find(b => b.id === 'DRS-104') || get().buses[0];

    const newDefect: RoadDefect = {
      id: `DEF-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'POTHOLE',
      severity: 'CRITICAL',
      roadName: 'MI Road (Panch Batti Intersection)',
      wardName: 'Ward 34 - Civil Lines',
      lat: 26.9142,
      lng: 75.8120,
      detectedByBus: bus.id,
      timestamp,
      status: 'VERIFIED',
      priorityScore: 96,
      observationCount: 1,
      reportingBusesCount: 1
    };

    const newAlert: SystemAlert = {
      id: `ALT-POT-${Date.now()}`,
      title: 'CRITICAL: Severe Pothole Identified',
      message: `Bus ${bus.id} detected 14cm deep pothole on MI Road @ 96.4% confidence.`,
      severity: 'CRITICAL',
      timestamp,
      acknowledged: false,
      busId: bus.id,
      assignedAuthority: 'PWD Ward 34'
    };

    const newDetection: Detection = {
      id: `DET-${Date.now()}`,
      type: 'POTHOLE',
      label: 'Deep Pothole Defect (MI Road)',
      confidence: 96.4,
      timestamp,
      lat: 26.9142,
      lng: 75.8120,
      busId: bus.id,
      routeId: bus.routeNumber,
      severity: 'CRITICAL',
      evidenceImage: busModelImg
    };

    set((state) => ({
      roadDefects: [newDefect, ...state.roadDefects],
      alerts: [newAlert, ...state.alerts],
      detections: [newDetection, ...state.detections],
      totalEventsToday: state.totalEventsToday + 1,
      lastSimulatedEventMessage: `🚨 Simulated: Pothole detected on MI Road by ${bus.id}!`
    }));
  },

  triggerWaterloggingSimulation: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const bus = get().buses.find(b => b.id === 'DRS-108') || get().buses[1];

    const newAlert: SystemAlert = {
      id: `ALT-WAT-${Date.now()}`,
      title: 'HIGH: Waterlogging Accumulation Flagged',
      message: `Bus ${bus.id} detected 15cm surface water accumulation on Ajmer Road Underpass.`,
      severity: 'HIGH',
      timestamp,
      acknowledged: false,
      busId: bus.id,
      assignedAuthority: 'Jaipur Municipal Drainage Dept'
    };

    set((state) => ({
      alerts: [newAlert, ...state.alerts],
      totalEventsToday: state.totalEventsToday + 1,
      lastSimulatedEventMessage: `🌊 Simulated: Waterlogging detected on Ajmer Road Underpass by ${bus.id}!`
    }));
  },

  triggerCongestionSimulation: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const newHotspot: TrafficHotspot = {
      id: `HOT-${Date.now()}`,
      locationName: 'Sindhi Camp Central Flyover Intersection',
      congestionLevel: 'CRITICAL',
      densityCount: 168,
      avgSpeed: 6,
      lat: 26.9240,
      lng: 75.7970,
      timestamp
    };

    set((state) => ({
      trafficHotspots: [newHotspot, ...state.trafficHotspots],
      totalEventsToday: state.totalEventsToday + 1,
      lastSimulatedEventMessage: `🚗 Simulated: Critical Traffic Congestion bottleneck at Sindhi Camp (6 km/h)!`
    }));
  },

  triggerPedestrianRiskSimulation: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const bus = get().buses.find(b => b.id === 'DRS-104') || get().buses[0];

    const newAlert: SystemAlert = {
      id: `ALT-PED-${Date.now()}`,
      title: 'HIGH: School Zone Pedestrian Proximity Alert',
      message: `Bus ${bus.id} detected unassisted student group crossing near St. Xavier School (Ajmer Road).`,
      severity: 'HIGH',
      timestamp,
      acknowledged: false,
      busId: bus.id
    };

    set((state) => ({
      alerts: [newAlert, ...state.alerts],
      totalEventsToday: state.totalEventsToday + 1,
      lastSimulatedEventMessage: `🚸 Simulated: Vulnerable Pedestrian School Zone Risk on Ajmer Road!`
    }));
  },

  triggerHitAndRunDemo: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const newIncident: Incident = {
      id: 'INC-2026-0194',
      type: 'HIT_AND_RUN',
      severity: 'CRITICAL',
      title: '🚨 CRITICAL HIT & RUN INCIDENT',
      locationName: 'MI Road near Panch Batti Circle (Jaipur)',
      lat: 26.9142,
      lng: 75.8120,
      busId: 'DRS-104',
      routeNumber: 'Route 14',
      timestamp,
      status: 'ACTIVE_TRACKING',
      ocrPlate: 'RJ14 AB 7281',
      ocrConfidence: 91.8,
      offendingVehicleModel: 'Red Dodge Challenger / Muscle Coupe',
      evidenceImage: carModelImg,
      description: 'Vehicle collided with roadside barrier at high speed and fled northbound along MI Road toward Ajmer Gate.',
      evidenceFramesCount: 3,
      vehicleCrop: carModelImg,
      plateCrop: carModelImg
    };

    const newAlert: SystemAlert = {
      id: `ALT-HR-${Date.now()}`,
      title: '🚨 CRITICAL HIT-AND-RUN IN PROGRESS',
      message: 'Bus DRS-104 extracted target plate: RJ14 AB 7281 (91.8% OCR). Active vehicle pursuit initiated.',
      severity: 'CRITICAL',
      timestamp,
      acknowledged: false,
      busId: 'DRS-104',
      incidentId: newIncident.id,
      assignedAuthority: 'Traffic Police Sector 4 Intercept'
    };

    const newDetection: Detection = {
      id: `DET-${Date.now()}`,
      type: 'HIT_AND_RUN',
      label: 'Hit-and-Run Vehicle Collision',
      confidence: 96.4,
      timestamp,
      lat: 26.9142,
      lng: 75.8120,
      busId: 'DRS-104',
      routeId: 'Route 14',
      severity: 'CRITICAL',
      evidenceImage: carModelImg,
      metadata: {
        licensePlate: 'RJ14 AB 7281',
        ocrConfidence: 91.8,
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
      totalEventsToday: state.totalEventsToday + 1,
      lastSimulatedEventMessage: `🚨 Simulated: HIT-AND-RUN Incident Triggered! Target: RJ14 AB 7281`
    }));
  },

  triggerRashDrivingSimulation: () => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const bus = get().buses.find(b => b.id === 'DRS-104') || get().buses[0];

    const newAlert: SystemAlert = {
      id: `ALT-RASH-${Date.now()}`,
      title: 'HIGH: Hard Braking & Aggressive Turn Detected',
      message: `Telemetry on ${bus.id} flagged sudden deceleration (-4.2m/s²) and unsafe lane cut. Safety Score: 72/100.`,
      severity: 'HIGH',
      timestamp,
      acknowledged: false,
      busId: bus.id
    };

    set((state) => ({
      alerts: [newAlert, ...state.alerts],
      totalEventsToday: state.totalEventsToday + 1,
      lastSimulatedEventMessage: `⚠️ Simulated: Unsafe Rash Driving Telemetry flagged on ${bus.id}!`
    }));
  },

  triggerBusOfflineSimulation: () => {
    set((state) => {
      const updatedBuses = state.buses.map(b => b.id === 'DRS-104' ? { ...b, status: 'OFFLINE' as const, networkStatus: 'OFFLINE' as const } : b);
      return {
        buses: updatedBuses,
        lastSimulatedEventMessage: `📡 Simulated: Bus DRS-104 set to OFFLINE (Telemetry Connectivity Lost)`
      };
    });
  },

  triggerMultiBusConfirmationSimulation: () => {
    set((state) => {
      const updatedFused = state.fusedEvents.map(fe => {
        if (fe.id === 'RD-2026-01482') {
          return {
            ...fe,
            observationsCount: fe.observationsCount + 1,
            uniqueBusesCount: fe.uniqueBusesCount + 1,
            reportingBusIds: [...fe.reportingBusIds, 'DRS-204'],
            confidence: 99.8,
            lastVerified: 'Just now'
          };
        }
        return fe;
      });

      const newAlert: SystemAlert = {
        id: `ALT-FUSE-${Date.now()}`,
        title: 'VERIFIED: Multi-Bus Fusion Confirmation',
        message: '6th Bus (DRS-204) verified MI Road Pothole. Confidence increased to 99.8%.',
        severity: 'HIGH',
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        acknowledged: false
      };

      return {
        fusedEvents: updatedFused,
        selectedFusedEvent: updatedFused[0],
        alerts: [newAlert, ...state.alerts],
        lastSimulatedEventMessage: `🤝 Simulated: Multi-Bus Event Fusion! 6th Bus DRS-204 confirmed MI Road Pothole (99.8% confidence)`
      };
    });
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
  },

  advanceInfraLifecycle: (infraId) => {
    const STAGES: InfrastructureDeficiency['lifecycleStage'][] = [
      'AI Detection', 'Verification', 'Authority Review', 'Maintenance Assigned', 'Resolved', 'Verified'
    ];
    set((state) => ({
      infraDeficiencies: state.infraDeficiencies.map((inf) => {
        if (inf.id === infraId) {
          const currentIdx = STAGES.indexOf(inf.lifecycleStage);
          const nextStage = STAGES[Math.min(STAGES.length - 1, currentIdx + 1)];
          return { ...inf, lifecycleStage: nextStage };
        }
        return inf;
      })
    }));
  }
}));
