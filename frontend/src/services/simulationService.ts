import { useDrishtiStore } from '../store/useDrishtiStore';
import { Detection, DetectionType, SeverityLevel } from '../types';
import { busModelImg } from '../assets/images';

let timerId: ReturnType<typeof setInterval> | null = null;
let eventTimerId: ReturnType<typeof setInterval> | null = null;

const DETECTION_SCENARIOS: Array<{
  type: DetectionType;
  label: string;
  severity: SeverityLevel;
  confidence: number;
  location: { name: string; lat: number; lng: number };
}> = [
  {
    type: 'POTHOLE',
    label: 'Deep Asphalt Defect Detected',
    severity: 'HIGH',
    confidence: 93.8,
    location: { name: 'Tonk Road (Civil Lines)', lat: 26.8980, lng: 75.8050 }
  },
  {
    type: 'WATERLOGGING',
    label: 'Substantial Surface Water Accumulation',
    severity: 'MEDIUM',
    confidence: 89.4,
    location: { name: 'Ajmer Road Underpass', lat: 26.9040, lng: 75.7720 }
  },
  {
    type: 'TRAFFIC_JAM',
    label: 'Gridlock & High Density Bottleneck',
    severity: 'HIGH',
    confidence: 97.1,
    location: { name: 'Sindhi Camp Flyover Junction', lat: 26.9230, lng: 75.7960 }
  },
  {
    type: 'SCHOOL_CHILDREN_CROSSING',
    label: 'Unassisted Student Group Crossing Road',
    severity: 'HIGH',
    confidence: 95.2,
    location: { name: 'JLN Marg near Commerce College', lat: 26.8780, lng: 75.8140 }
  },
  {
    type: 'MISSING_DIVIDER',
    label: 'Damaged Concrete Lane Divider',
    severity: 'MEDIUM',
    confidence: 88.6,
    location: { name: 'MI Road opposite Panch Batti', lat: 26.9150, lng: 75.8110 }
  }
];

export const initSimulationEngine = () => {
  if (timerId) clearInterval(timerId);
  if (eventTimerId) clearInterval(eventTimerId);

  // Position ticker: updates bus coordinates every 1200ms
  timerId = setInterval(() => {
    const store = useDrishtiStore.getState();
    if (store.isSimulating) {
      store.updateBusPositions();
    }
  }, 1200);

  // Event generator ticker: emits automated AI detections every 15s
  eventTimerId = setInterval(() => {
    const store = useDrishtiStore.getState();
    if (!store.isSimulating) return;

    const randomScenario = DETECTION_SCENARIOS[Math.floor(Math.random() * DETECTION_SCENARIOS.length)];
    const randomBus = store.buses[Math.floor(Math.random() * store.buses.length)];
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });

    const newDetection: Detection = {
      id: `DET-${Date.now()}`,
      type: randomScenario.type,
      label: `${randomScenario.label} (${randomScenario.location.name})`,
      confidence: randomScenario.confidence,
      timestamp,
      lat: randomScenario.location.lat,
      lng: randomScenario.location.lng,
      busId: randomBus?.id || 'BUS-042',
      routeId: randomBus?.routeNumber || '14A',
      severity: randomScenario.severity,
      evidenceImage: busModelImg
    };

    useDrishtiStore.setState((state) => ({
      detections: [newDetection, ...state.detections.slice(0, 49)],
      totalEventsToday: state.totalEventsToday + 1
    }));
  }, 15000);
};

export const stopSimulationEngine = () => {
  if (timerId) clearInterval(timerId);
  if (eventTimerId) clearInterval(eventTimerId);
};
