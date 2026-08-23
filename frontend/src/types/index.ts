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
  id: string; // e.g. "DRS-104" or "BUS-042"
  routeNumber: string; // e.g. "Route 14"
  routeName: string; // e.g. "Jaipur Central ➔ Malviya Nagar"
  lat: number;
  lng: number;
  speed: number; // km/h
  heading: number; // degrees
  status: 'ONLINE' | 'ACTIVE' | 'IDLE' | 'DEGRADED' | 'OFFLINE' | 'ALERT' | 'PROCESSING' | 'MAINTENANCE';
  cameraStatus: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  camerasCount: { front: boolean; rear: boolean; left: boolean; right: boolean; cabin: boolean };
  aiStatus: 'ACTIVE' | 'STANDBY' | 'ERROR';
  networkStatus: 'ONLINE' | 'GOOD' | 'FAIR' | 'POOR' | 'OFFLINE';
  battery: number; // percentage
  lastSync: string;
  eventsCount: number;
  dataSavedMB: number;
  bandwidthSavedPercent: number;
  driverSafetyScore: number; // 0 - 100
  lastEventDescription: string;
}

export interface Detection {
  id: string;
  type: DetectionType;
  label: string;
  confidence: number; // e.g. 96.4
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
  evidenceFramesCount?: number;
  vehicleCrop?: string;
  plateCrop?: string;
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
  status: 'VERIFIED' | 'OPEN' | 'IN_REPAIR' | 'RESOLVED';
  priorityScore: number; // 0 - 100
  observationCount?: number;
  reportingBusesCount?: number;
}

// Multi-Bus Event Fusion Model (Key PS 26124 Feature)
export interface MultiBusFusedEvent {
  id: string;
  title: string;
  defectType: 'POTHOLE' | 'WATERLOGGING' | 'ROAD_DAMAGE' | 'MISSING_DIVIDER';
  locationName: string;
  lat: number;
  lng: number;
  observationsCount: number; // e.g. 7
  uniqueBusesCount: number; // e.g. 5
  reportingBusIds: string[]; // ['DRS-104', 'DRS-112', 'DRS-042', 'DRS-088', 'DRS-019']
  confidence: number; // e.g. 99.1%
  firstDetected: string;
  lastVerified: string;
  status: 'CONFIRMED' | 'VERIFYING' | 'IN_REPAIR' | 'RESOLVED';
  severity: SeverityLevel;
  historicalTimeline: DigitalMemoryTimelineItem[];
}

export interface DigitalMemoryTimelineItem {
  dayLabel: string; // e.g. "DAY 1", "DAY 3", "DAY 5", "DAY 7", "DAY 9", "DAY 10"
  dateStr: string;
  label: string;
  details: string;
  statusTag: 'DETECTED' | 'CONFIRMED' | 'ESCALATED' | 'ASSIGNED' | 'REPAIRED' | 'VERIFIED';
}

export interface RoadSegmentHealth {
  segmentId: string;
  roadName: string;
  healthScore: number; // 0 - 100 (e.g. 61)
  potholesCount: number;
  waterloggingFrequency: 'LOW' | 'MODERATE' | 'HIGH';
  trafficDensity: 'LOW' | 'MODERATE' | 'HIGH' | 'SEVERE';
  avgSpeedKmH: number;
  reportingBusesCount: number;
  maintenancePriority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'NORMAL';
  coordinates: [number, number][];
}

export interface DriverSafetyProfile {
  busId: string;
  driverName: string;
  safetyScore: number; // 0 - 100 (e.g. 72)
  hardBrakingEvents: number;
  speedingEvents: number;
  aggressiveTurnEvents: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface InfrastructureDeficiency {
  id: string;
  category: 'Road' | 'Traffic Sign' | 'Divider' | 'Zebra Crossing' | 'Waterlogging' | 'Street Infrastructure';
  title: string;
  locationName: string;
  lat: number;
  lng: number;
  detectedBy: string;
  timestamp: string;
  lifecycleStage: 'AI Detection' | 'Verification' | 'Authority Review' | 'Maintenance Assigned' | 'Resolved' | 'Verified';
  assignedAuthority: string;
  evidenceImage?: string;
  confidence: number;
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
  assignedAuthority?: string;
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
