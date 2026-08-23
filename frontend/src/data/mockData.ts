import { Bus, Detection, Incident, RoadDefect, TrafficHotspot, PedestrianRiskZone, SystemAlert, SystemHealthMetrics } from '../types';
import { carModelImg, busModelImg } from '../assets/images';

// Jaipur Center: 26.9124, 75.7873
export const MOCK_ROUTES = [
  { id: 'R-14A', number: '14A', name: 'Jaipur Junction ➔ MI Road ➔ Tonk Road ➔ Sanganer' },
  { id: 'R-08B', number: '08B', name: 'Amber Fort ➔ Jal Mahal ➔ Johri Bazaar ➔ Ajmer Gate' },
  { id: 'R-22C', number: '22C', name: 'Malviya Nagar ➔ JLN Marg ➔ SMS Hospital ➔ C-Scheme' },
  { id: 'R-11A', number: '11A', name: 'Mansarovar ➔ Ajmer Road ➔ Railway Station ➔ Bus Stand' },
  { id: 'R-05D', number: '05D', name: 'Vaishali Nagar ➔ Sirsi Road ➔ Sindhi Camp ➔ Central Market' }
];

// Generate 50 realistic Jaipur Buses
export const INITIAL_BUSES: Bus[] = Array.from({ length: 50 }).map((_, i) => {
  const busNum = (i + 1).toString().padStart(3, '0');
  const route = MOCK_ROUTES[i % MOCK_ROUTES.length];
  
  const latOffset = (Math.sin(i * 1.5) * 0.045) + ((i % 5) * 0.008);
  const lngOffset = (Math.cos(i * 1.5) * 0.045) + ((i % 4) * 0.008);

  return {
    id: `BUS-${busNum}`,
    routeNumber: route.number,
    routeName: route.name,
    lat: 26.9124 + latOffset,
    lng: 75.7873 + lngOffset,
    speed: Math.floor(22 + (i % 25)),
    heading: (i * 35) % 360,
    status: i === 41 ? 'ALERT' : (i % 12 === 0 ? 'IDLE' : 'ACTIVE'),
    cameraStatus: i % 18 === 0 ? 'DEGRADED' : 'ONLINE',
    aiStatus: 'ACTIVE',
    networkStatus: i % 15 === 0 ? 'FAIR' : 'GOOD',
    battery: Math.floor(75 + (i * 7) % 25),
    lastSync: 'Just now',
    eventsCount: Math.floor(18 + (i * 3) % 45),
    dataSavedMB: Math.floor(120 + (i * 14) % 380),
    bandwidthSavedPercent: 82.4
  };
});

// Seeded Road Defects around Jaipur
export const INITIAL_ROAD_DEFECTS: RoadDefect[] = [
  {
    id: 'DEF-101',
    type: 'POTHOLE',
    severity: 'CRITICAL',
    roadName: 'MG Road (near Sindhi Camp Metro)',
    wardName: 'Ward 34 - Civil Lines',
    lat: 26.9215,
    lng: 75.7954,
    detectedByBus: 'BUS-042',
    timestamp: '14:28:10',
    status: 'OPEN',
    priorityScore: 92
  },
  {
    id: 'DEF-102',
    type: 'ROAD_DAMAGE',
    severity: 'HIGH',
    roadName: 'Tonk Road (opposite SMS Medical College)',
    wardName: 'Ward 12 - C-Scheme',
    lat: 26.8920,
    lng: 75.8080,
    detectedByBus: 'BUS-014',
    timestamp: '14:15:32',
    status: 'IN_REPAIR',
    priorityScore: 84
  },
  {
    id: 'DEF-103',
    type: 'WATERLOGGING',
    severity: 'HIGH',
    roadName: 'Ajmer Road (Elevated Flyover Ramp)',
    wardName: 'Ward 45 - Sodala',
    lat: 26.9012,
    lng: 75.7689,
    detectedByBus: 'BUS-008',
    timestamp: '13:58:44',
    status: 'OPEN',
    priorityScore: 79
  },
  {
    id: 'DEF-104',
    type: 'MISSING_DIVIDER',
    severity: 'MEDIUM',
    roadName: 'JLN Marg (near University Gate)',
    wardName: 'Ward 22 - Malviya Nagar',
    lat: 26.8654,
    lng: 75.8142,
    detectedByBus: 'BUS-019',
    timestamp: '13:30:12',
    status: 'OPEN',
    priorityScore: 68
  },
  {
    id: 'DEF-105',
    type: 'DAMAGED_SIGN',
    severity: 'LOW',
    roadName: 'Amber Road (near Jal Mahal Promenade)',
    wardName: 'Ward 04 - Amber',
    lat: 26.9540,
    lng: 75.8420,
    detectedByBus: 'BUS-033',
    timestamp: '12:45:00',
    status: 'RESOLVED',
    priorityScore: 45
  }
];

// Seeded Traffic Hotspots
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
  },
  {
    id: 'HOT-04',
    locationName: 'OTS Intersection (JLN Marg)',
    congestionLevel: 'MODERATE',
    densityCount: 64,
    avgSpeed: 24,
    lat: 26.8740,
    lng: 75.8150,
    timestamp: 'Live'
  }
];

// Seeded Pedestrian Risk Zones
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
  },
  {
    id: 'PED-03',
    zoneName: 'Jaipur Junction Railway Station Entrance',
    locationType: 'BUS_STOP',
    riskScore: 72,
    pedestrianCount: 240,
    vehicleDensity: 'HEAVY',
    nearMissesToday: 3,
    lat: 26.9180,
    lng: 75.7890
  }
];

// Seeded Incidents (using imported carModelImg)
export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-881',
    type: 'HIT_AND_RUN',
    severity: 'CRITICAL',
    title: 'Offending Vehicle Hit-and-Run Incident',
    locationName: 'MI Road near Panch Batti Circle',
    lat: 26.9142,
    lng: 75.8120,
    busId: 'BUS-042',
    routeNumber: '14A',
    timestamp: '14:32:17',
    status: 'ACTIVE_TRACKING',
    ocrPlate: 'RJ14 AB 7281',
    ocrConfidence: 94.6,
    offendingVehicleModel: 'Red Dodge Challenger / Muscle Sedan',
    evidenceImage: carModelImg,
    description: 'Vehicle collided with roadside barrier at high speed and fled northbound along MI Road toward Ajmer Gate.'
  },
  {
    id: 'INC-2026-879',
    type: 'RASH_DRIVING',
    severity: 'HIGH',
    title: 'Aggressive Lane Cutting Near Bus Stop',
    locationName: 'JLN Marg near Commerce College',
    lat: 26.8790,
    lng: 75.8130,
    busId: 'BUS-014',
    routeNumber: '22C',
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
    message: 'Bus BUS-042 detected hit-and-run on MI Road. Target plate: RJ14 AB 7281.',
    severity: 'CRITICAL',
    timestamp: '14:32:17',
    acknowledged: false,
    busId: 'BUS-042',
    incidentId: 'INC-2026-881'
  },
  {
    id: 'ALT-902',
    title: 'HIGH: Deep Pothole Reported',
    message: 'Severe road hazard detected on MG Road (Civil Lines Ward). Maintenance flagged.',
    severity: 'HIGH',
    timestamp: '14:28:10',
    acknowledged: true,
    busId: 'BUS-042'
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
