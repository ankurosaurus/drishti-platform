export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type DetectionType = 
  | 'POTHOLE' 
  | 'ROAD_DAMAGE' 
  | 'MISSING_DIVIDER' 
  | 'MISSING_ZEBRA_CROSSING' 
  | 'DAMAGED_SIGN' 
  | 'MISSING_SIGN' 
  | 'WATERLOGGING' 
  | 'TRAFFIC_JAM' 
  | 'PEDESTRIAN_RISK' 
  | 'SCHOOL_CHILDREN_CROSSING' 
  | 'RASH_DRIVING' 
  | 'HIT_AND_RUN' 
  | 'NUMBER_PLATE'
  | 'VEHICLE_CAR'
  | 'VEHICLE_BUS'
  | 'VEHICLE_TRUCK';

export interface Bus {
  id: string; // e.g. "BUS-042"
  routeNumber: string; // e.g. "Route 14A"
  routeName: string; // e.g. "Jaipur Junction -> Amber Fort"
  lat: number;
  lng: number;
  speed: number; // km/h
  heading: number; // degrees
  status: 'ACTIVE' | 'IDLE' | 'MAINTENANCE' | 'ALERT';
  cameraStatus: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  aiStatus: 'ACTIVE' | 'STANDBY' | 'ERROR';
  networkStatus: 'GOOD' | 'FAIR' | 'POOR';
  battery: number; // percentage
  lastSync: string;
  eventsCount: number;
  dataSavedMB: number;
  bandwidthSavedPercent: number;
}

export interface Detection {
  id: string;
  type: DetectionType;
  label: string;
  confidence: number; // e.g. 94.6
  timestamp: string;
  lat: number;
  lng: number;
  busId: string;
  routeId: string;
  severity: SeverityLevel;
  evidenceImage?: string;
  metadata?: {
    licensePlate?: string;
    ocrConfidence?: number;
    speedEstimate?: number;
    vehicleClass?: string;
    description?: string;
  };
}

export interface Incident {
  id: string;
  type: 'HIT_AND_RUN' | 'MAJOR_ACCIDENT' | 'RASH_DRIVING' | 'HAZARD_BLOCK' | 'INFRA_FAILURE';
  severity: SeverityLevel;
  title: string;
  locationName: string;
  lat: number;
  lng: number;
  busId: string;
  routeNumber: string;
  timestamp: string;
  status: 'ACTIVE_TRACKING' | 'DISPATCHED' | 'UNDER_INVESTIGATION' | 'RESOLVED';
  ocrPlate?: string;
  ocrConfidence?: number;
  offendingVehicleModel?: string;
  evidenceImage?: string;
  description: string;
}

export interface RoadDefect {
  id: string;
  type: 'POTHOLE' | 'ROAD_DAMAGE' | 'MISSING_DIVIDER' | 'MISSING_ZEBRA' | 'DAMAGED_SIGN' | 'WATERLOGGING';
  severity: SeverityLevel;
  roadName: string;
  wardName: string;
  lat: number;
  lng: number;
  detectedByBus: string;
  timestamp: string;
  status: 'OPEN' | 'IN_REPAIR' | 'RESOLVED';
  priorityScore: number; // 0 - 100
}

export interface TrafficHotspot {
  id: string;
  locationName: string;
  congestionLevel: 'CRITICAL' | 'HEAVY' | 'MODERATE' | 'NORMAL';
  densityCount: number;
  avgSpeed: number;
  lat: number;
  lng: number;
  timestamp: string;
}

export interface PedestrianRiskZone {
  id: string;
  zoneName: string;
  locationType: 'SCHOOL_ZONE' | 'CROSSWALK' | 'BUS_STOP' | 'MARKET_AREA';
  riskScore: number; // 0 - 100
  pedestrianCount: number;
  vehicleDensity: string;
  nearMissesToday: number;
  lat: number;
  lng: number;
}

export interface SystemAlert {
  id: string;
  title: string;
  message: string;
  severity: SeverityLevel;
  timestamp: string;
  acknowledged: boolean;
  busId?: string;
  incidentId?: string;
}

export interface SystemHealthMetrics {
  aiEngineStatus: 'ONLINE' | 'DEGRADED';
  cameraNetworkPercent: number;
  gpsPercent: number;
  fleetConnectivityPercent: number;
  centralServerStatus: 'ONLINE';
  databaseStatus: 'ONLINE';
  webSocketStatus: 'CONNECTED' | 'SIMULATED';
  avgEdgeLatencyMs: number;
  bandwidthSavedPercent: number;
}

export interface JudgeDemoStep {
  stepIndex: number;
  title: string;
  description: string;
  pageToNavigate: string;
  highlightTarget?: string;
}
