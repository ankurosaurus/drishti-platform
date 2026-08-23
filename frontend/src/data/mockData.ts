import { Bus, Detection, Incident, RoadDefect, TrafficHotspot, PedestrianRiskZone, SystemAlert, SystemHealthMetrics, MultiBusFusedEvent, RoadSegmentHealth, InfrastructureDeficiency, DriverSafetyProfile } from '../types';
import { carModelImg, busModelImg } from '../assets/images';

export const MOCK_ROUTES = [
  { id: 'R-14', number: 'Route 14', name: 'Jaipur Central ➔ MI Road ➔ Tonk Road ➔ Sanganer' },
  { id: 'R-08', number: 'Route 08', name: 'Amber Fort ➔ Jal Mahal ➔ Johri Bazaar ➔ Ajmer Gate' },
  { id: 'R-22', number: 'Route 22', name: 'Malviya Nagar ➔ JLN Marg ➔ SMS Hospital ➔ C-Scheme' },
  { id: 'R-11', number: 'Route 11', name: 'Mansarovar ➔ Ajmer Road ➔ Railway Station ➔ Bus Stand' },
  { id: 'R-05', number: 'Route 05', name: 'Vaishali Nagar ➔ Sirsi Road ➔ Sindhi Camp ➔ Central Market' }
];

// 260 Fleet Dataset (247 Active/Online = 95% Fleet Online)
export const INITIAL_BUSES: Bus[] = Array.from({ length: 260 }).map((_, i) => {
  const busNum = (101 + i).toString();
  const route = MOCK_ROUTES[i % MOCK_ROUTES.length];
  
  const latOffset = (Math.sin(i * 1.3) * 0.05) + ((i % 6) * 0.008);
  const lngOffset = (Math.cos(i * 1.3) * 0.05) + ((i % 5) * 0.008);
  
  const isOffline = i >= 247; // 13 offline = 247/260 online
  const isAlert = i === 3 || i === 41;

  return {
    id: `DRS-${busNum}`,
    routeNumber: route.number,
    routeName: route.name,
    lat: 26.9124 + latOffset,
    lng: 75.7873 + lngOffset,
    speed: isOffline ? 0 : Math.floor(18 + (i % 28)),
    heading: (i * 37) % 360,
    status: isOffline ? 'OFFLINE' : (isAlert ? 'ALERT' : (i % 14 === 0 ? 'IDLE' : 'ONLINE')),
    cameraStatus: isOffline ? 'OFFLINE' : (i % 20 === 0 ? 'DEGRADED' : 'ONLINE'),
    camerasCount: { front: true, rear: true, left: true, right: true, cabin: true },
    aiStatus: isOffline ? 'STANDBY' : 'ACTIVE',
    networkStatus: isOffline ? 'OFFLINE' : (i % 18 === 0 ? 'FAIR' : 'ONLINE'),
    battery: isOffline ? 0 : Math.floor(72 + (i * 7) % 28),
    lastSync: isOffline ? '24 mins ago' : 'Just now',
    eventsCount: isOffline ? 0 : Math.floor(22 + (i * 3) % 48),
    dataSavedMB: Math.floor(140 + (i * 14) % 410),
    bandwidthSavedPercent: 82.4,
    driverSafetyScore: Math.floor(68 + (i * 3) % 30),
    lastEventDescription: isAlert ? 'CRITICAL Collision Detected' : 'Pothole Defect Identified'
  };
});

// Road Segment Health Intelligence (MI Road 61/100, Ajmer Road 52/100, etc.)
export const INITIAL_ROAD_SEGMENTS: RoadSegmentHealth[] = [
  {
    segmentId: 'SEG-MI-ROAD',
    roadName: 'MI Road (Panch Batti ➔ Ajmer Gate)',
    healthScore: 61,
    potholesCount: 17,
    waterloggingFrequency: 'HIGH',
    trafficDensity: 'SEVERE',
    avgSpeedKmH: 19,
    reportingBusesCount: 14,
    maintenancePriority: 'CRITICAL',
    coordinates: [
      [26.9142, 75.8120],
      [26.9160, 75.8140],
      [26.9180, 75.8160],
      [26.9210, 75.8190]
    ]
  },
  {
    segmentId: 'SEG-AJMER-ROAD',
    roadName: 'Ajmer Road (Elevated Ramp ➔ Sodala)',
    healthScore: 52,
    potholesCount: 23,
    waterloggingFrequency: 'HIGH',
    trafficDensity: 'HIGH',
    avgSpeedKmH: 16,
    reportingBusesCount: 19,
    maintenancePriority: 'CRITICAL',
    coordinates: [
      [26.9012, 75.7689],
      [26.9040, 75.7720],
      [26.9080, 75.7780],
      [26.9110, 75.7920]
    ]
  },
  {
    segmentId: 'SEG-TONK-ROAD',
    roadName: 'Tonk Road (SMS Hospital ➔ Rambagh Circle)',
    healthScore: 74,
    potholesCount: 12,
    waterloggingFrequency: 'MODERATE',
    trafficDensity: 'HIGH',
    avgSpeedKmH: 24,
    reportingBusesCount: 18,
    maintenancePriority: 'HIGH',
    coordinates: [
      [26.8920, 75.8080],
      [26.8970, 75.8080],
      [26.8980, 75.8050]
    ]
  },
  {
    segmentId: 'SEG-JLN-MARG',
    roadName: 'JLN Marg (OTS Crossing ➔ University Gate)',
    healthScore: 88,
    potholesCount: 4,
    waterloggingFrequency: 'LOW',
    trafficDensity: 'MODERATE',
    avgSpeedKmH: 38,
    reportingBusesCount: 22,
    maintenancePriority: 'NORMAL',
    coordinates: [
      [26.8654, 75.8142],
      [26.8740, 75.8150],
      [26.8780, 75.8140]
    ]
  }
];

// Multi-Bus Event Fusion (Merged urban events confirmed by multiple buses)
export const INITIAL_MULTI_BUS_FUSED_EVENTS: MultiBusFusedEvent[] = [
  {
    id: 'RD-2026-01482',
    title: 'Severe Asphalt Pothole & Road Deterioration',
    defectType: 'POTHOLE',
    locationName: 'MI Road near Panch Batti Circle',
    lat: 26.9142,
    lng: 75.8120,
    observationsCount: 7,
    uniqueBusesCount: 5,
    reportingBusIds: ['DRS-104', 'DRS-112', 'DRS-042', 'DRS-088', 'DRS-019'],
    confidence: 99.1,
    firstDetected: '14:32:08',
    lastVerified: '2 mins ago',
    status: 'CONFIRMED',
    severity: 'CRITICAL',
    historicalTimeline: [
      { dayLabel: 'DAY 1', dateStr: '12 Aug 2026', label: 'Initial AI Detection', details: 'Detected by DRS-104 @ 94.2% confidence', statusTag: 'DETECTED' },
      { dayLabel: 'DAY 3', dateStr: '14 Aug 2026', label: 'Multi-Bus Fusion Confirmation', details: 'Confirmed independently by DRS-112, DRS-042, DRS-088 (4 observations)', statusTag: 'CONFIRMED' },
      { dayLabel: 'DAY 5', dateStr: '16 Aug 2026', label: 'Severity Escalated', details: 'Depth increased by 18%. Flagged to Critical', statusTag: 'ESCALATED' },
      { dayLabel: 'DAY 7', dateStr: '18 Aug 2026', label: 'Maintenance Work Order Assigned', details: 'Assigned to PWD Ward 34 Repair Division', statusTag: 'ASSIGNED' },
      { dayLabel: 'DAY 9', dateStr: '20 Aug 2026', label: 'Asphalt Patching Repaired', details: 'Repair team completed asphalt sealing', statusTag: 'REPAIRED' },
      { dayLabel: 'DAY 10', dateStr: '22 Aug 2026', label: 'Automated Fleet Verification', details: 'DRS-112 front camera scanned smooth surface. Verified Resolved', statusTag: 'VERIFIED' }
    ]
  },
  {
    id: 'RD-2026-01490',
    title: 'Substantial Waterlogging & Drainage Overflow',
    defectType: 'WATERLOGGING',
    locationName: 'Ajmer Road Underpass Flyover Ramp',
    lat: 26.9012,
    lng: 75.7689,
    observationsCount: 11,
    uniqueBusesCount: 8,
    reportingBusIds: ['DRS-108', 'DRS-115', 'DRS-122', 'DRS-140', 'DRS-156'],
    confidence: 98.6,
    firstDetected: '13:58:44',
    lastVerified: '5 mins ago',
    status: 'CONFIRMED',
    severity: 'HIGH',
    historicalTimeline: [
      { dayLabel: 'DAY 1', dateStr: '20 Aug 2026', label: 'Water Depth Alert', details: 'Detected 12cm surface water accumulation by DRS-108', statusTag: 'DETECTED' },
      { dayLabel: 'DAY 2', dateStr: '21 Aug 2026', label: '8 Buses Observation Fusion', details: 'Fused observations across 8 active fleet units', statusTag: 'CONFIRMED' }
    ]
  }
];

// Infrastructure Deficiencies
export const INITIAL_INFRA_DEFICIENCIES: InfrastructureDeficiency[] = [
  {
    id: 'INF-401',
    category: 'Divider',
    title: 'Damaged Concrete Median Lane Divider',
    locationName: 'JLN Marg near University Gate',
    lat: 26.8654,
    lng: 75.8142,
    detectedBy: 'DRS-119',
    timestamp: '13:30:12',
    lifecycleStage: 'Authority Review',
    assignedAuthority: 'Jaipur Development Authority (JDA)',
    confidence: 92.4
  },
  {
    id: 'INF-402',
    category: 'Traffic Sign',
    title: 'Missing Speed Limit & Hazard Signboard',
    locationName: 'Amber Road near Jal Mahal Promenade',
    lat: 26.9540,
    lng: 75.8420,
    detectedBy: 'DRS-133',
    timestamp: '12:45:00',
    lifecycleStage: 'Maintenance Assigned',
    assignedAuthority: 'Traffic Police Signage Dept',
    confidence: 94.8
  },
  {
    id: 'INF-403',
    category: 'Zebra Crossing',
    title: 'Faded Pedestrian Crosswalk Paint Lines',
    locationName: 'Jaipur Junction Railway Station Entrance',
    lat: 26.9180,
    lng: 75.7890,
    detectedBy: 'DRS-104',
    timestamp: '11:15:20',
    lifecycleStage: 'Verification',
    assignedAuthority: 'Municipal Transport Cell',
    confidence: 89.2
  }
];

// Driver Safety Profiles
export const INITIAL_DRIVER_PROFILES: DriverSafetyProfile[] = [
  {
    busId: 'DRS-104',
    driverName: 'Rajesh Kumar (Badge #4092)',
    safetyScore: 72,
    hardBrakingEvents: 4,
    speedingEvents: 3,
    aggressiveTurnEvents: 2,
    riskLevel: 'MEDIUM'
  },
  {
    busId: 'DRS-112',
    driverName: 'Vikram Singh (Badge #2104)',
    safetyScore: 94,
    hardBrakingEvents: 0,
    speedingEvents: 1,
    aggressiveTurnEvents: 0,
    riskLevel: 'LOW'
  },
  {
    busId: 'DRS-042',
    driverName: 'Suresh Sharma (Badge #8819)',
    safetyScore: 61,
    hardBrakingEvents: 8,
    speedingEvents: 6,
    aggressiveTurnEvents: 4,
    riskLevel: 'HIGH'
  }
];

// Seeded Road Defects
export const INITIAL_ROAD_DEFECTS: RoadDefect[] = [
  {
    id: 'DEF-101',
    type: 'POTHOLE',
    severity: 'CRITICAL',
    roadName: 'MG Road (near Sindhi Camp Metro)',
    wardName: 'Ward 34 - Civil Lines',
    lat: 26.9215,
    lng: 75.7954,
    detectedByBus: 'DRS-104',
    timestamp: '14:28:10',
    status: 'VERIFIED',
    priorityScore: 92,
    observationCount: 7,
    reportingBusesCount: 5
  },
  {
    id: 'DEF-102',
    type: 'ROAD_DAMAGE',
    severity: 'HIGH',
    roadName: 'Tonk Road (opposite SMS Medical College)',
    wardName: 'Ward 12 - C-Scheme',
    lat: 26.8920,
    lng: 75.8080,
    detectedByBus: 'DRS-114',
    timestamp: '14:15:32',
    status: 'IN_REPAIR',
    priorityScore: 84,
    observationCount: 4,
    reportingBusesCount: 3
  },
  {
    id: 'DEF-103',
    type: 'WATERLOGGING',
    severity: 'HIGH',
    roadName: 'Ajmer Road (Elevated Flyover Ramp)',
    wardName: 'Ward 45 - Sodala',
    lat: 26.9012,
    lng: 75.7689,
    detectedByBus: 'DRS-108',
    timestamp: '13:58:44',
    status: 'VERIFIED',
    priorityScore: 79,
    observationCount: 11,
    reportingBusesCount: 8
  }
];

// Traffic Hotspots
export const INITIAL_TRAFFIC_HOTSPOTS: TrafficHotspot[] = [
  {
    id: 'HOT-01',
    locationName: 'Sindhi Camp Central Bus Terminus Junction',
    congestionLevel: 'CRITICAL',
    densityCount: 142,
    avgSpeed: 8,
    lat: 26.9240,
    lng: 75.7970,
    timestamp: 'Live'
  },
  {
    id: 'HOT-02',
    locationName: 'Ajmer Gate Circle',
    congestionLevel: 'HEAVY',
    densityCount: 98,
    avgSpeed: 14,
    lat: 26.9156,
    lng: 75.8180,
    timestamp: 'Live'
  },
  {
    id: 'HOT-03',
    locationName: 'Rambagh Circle Crossing',
    congestionLevel: 'HEAVY',
    densityCount: 86,
    avgSpeed: 16,
    lat: 26.8970,
    lng: 75.8080,
    timestamp: 'Live'
  }
];

// Pedestrian Risk Zones
export const INITIAL_PEDESTRIAN_ZONES: PedestrianRiskZone[] = [
  {
    id: 'PED-01',
    zoneName: 'School Zone — St. Xavier School (Ajmer Road)',
    locationType: 'SCHOOL_ZONE',
    riskScore: 87,
    pedestrianCount: 184,
    vehicleDensity: 'HIGH',
    nearMissesToday: 4,
    lat: 26.9110,
    lng: 75.7920
  },
  {
    id: 'PED-02',
    zoneName: 'Johri Bazaar Pedestrian Crossing',
    locationType: 'MARKET_AREA',
    riskScore: 78,
    pedestrianCount: 310,
    vehicleDensity: 'CRITICAL',
    nearMissesToday: 7,
    lat: 26.9200,
    lng: 75.8260
  }
];

// Incidents
export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-0194',
    type: 'HIT_AND_RUN',
    severity: 'CRITICAL',
    title: '🚨 CRITICAL HIT & RUN INCIDENT',
    locationName: 'MI Road near Panch Batti Circle',
    lat: 26.9142,
    lng: 75.8120,
    busId: 'DRS-104',
    routeNumber: 'Route 14',
    timestamp: '14:32:08',
    status: 'ACTIVE_TRACKING',
    ocrPlate: 'RJ14 AB 7281',
    ocrConfidence: 91.8,
    offendingVehicleModel: 'Red Dodge Challenger / Muscle Coupe',
    evidenceImage: carModelImg,
    description: 'Vehicle collided with roadside barrier at high speed and fled northbound along MI Road toward Ajmer Gate.',
    evidenceFramesCount: 3,
    vehicleCrop: carModelImg,
    plateCrop: carModelImg
  },
  {
    id: 'INC-2026-879',
    type: 'RASH_DRIVING',
    severity: 'HIGH',
    title: 'Aggressive Sudden Braking & Unsafe Cut',
    locationName: 'JLN Marg near Commerce College',
    lat: 26.8790,
    lng: 75.8130,
    busId: 'DRS-114',
    routeNumber: 'Route 22',
    timestamp: '14:05:22',
    status: 'DISPATCHED',
    ocrPlate: 'RJ45 CD 1042',
    ocrConfidence: 91.2,
    offendingVehicleModel: 'White SUV',
    evidenceImage: carModelImg,
    description: 'Vehicle dangerously cut across public bus lane forcing sudden braking.'
  }
];

export const INITIAL_ALERTS: SystemAlert[] = [
  {
    id: 'ALT-901',
    title: 'CRITICAL: Hit-and-Run Detected',
    message: 'Bus DRS-104 detected hit-and-run on MI Road. Target plate: RJ14 AB 7281.',
    severity: 'CRITICAL',
    timestamp: '14:32:08',
    acknowledged: false,
    busId: 'DRS-104',
    incidentId: 'INC-2026-0194',
    assignedAuthority: 'Traffic Police Sector 4'
  },
  {
    id: 'ALT-902',
    title: 'HIGH: Multi-Bus Confirmed Pothole',
    message: '5 Buses confirmed critical road hazard on MI Road (Ward 34). Repair flagged.',
    severity: 'HIGH',
    timestamp: '14:28:10',
    acknowledged: true,
    busId: 'DRS-104'
  }
];

export const SYSTEM_HEALTH_MOCK: SystemHealthMetrics = {
  aiEngineStatus: 'ONLINE',
  cameraNetworkPercent: 98.7,
  gpsPercent: 99.2,
  fleetConnectivityPercent: 96.4,
  centralServerStatus: 'ONLINE',
  databaseStatus: 'ONLINE',
  webSocketStatus: 'SIMULATED',
  avgEdgeLatencyMs: 42,
  bandwidthSavedPercent: 82.4
};
