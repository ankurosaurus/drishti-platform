import { useDrishtiStore } from '../store/useDrishtiStore';

export const JUDGE_DEMO_STEPS = [
  {
    stepIndex: 0,
    title: 'Fleet Activation & GIS Overview',
    description: '50 Buses equipped with onboard AI cameras actively scanning Jaipur urban corridors.',
    pageToNavigate: 'command-center',
    durationSeconds: 5
  },
  {
    stepIndex: 1,
    title: 'Mobile Sensing Telemetry Active',
    description: 'Buses transmit real-time telemetry, location, and speed while saving 82% cloud bandwidth.',
    pageToNavigate: 'command-center',
    durationSeconds: 5
  },
  {
    stepIndex: 2,
    title: 'Edge AI Vision Engine Stream',
    description: 'Onboard Edge AI running localized object classification at 18 FPS.',
    pageToNavigate: 'edge-ai',
    durationSeconds: 6
  },
  {
    stepIndex: 3,
    title: 'Road Hazard Detected',
    description: 'Computer vision identifies severe Pothole on Tonk Road with 94.2% confidence.',
    pageToNavigate: 'edge-ai',
    durationSeconds: 6
  },
  {
    stepIndex: 4,
    title: 'Road Intelligence Triage',
    description: 'Defect automatically logged to Municipal Repair Priority Matrix.',
    pageToNavigate: 'road-intel',
    durationSeconds: 6
  },
  {
    stepIndex: 5,
    title: 'Traffic Density & Congestion Heatmap',
    description: 'Vehicle classification and speed monitoring highlight bottleneck near Sindhi Camp.',
    pageToNavigate: 'traffic-intel',
    durationSeconds: 6
  },
  {
    stepIndex: 6,
    title: 'Pedestrian Safety Monitoring',
    description: 'School zone vulnerable pedestrian proximity alert flagged on Ajmer Road.',
    pageToNavigate: 'pedestrian-safety',
    durationSeconds: 6
  },
  {
    stepIndex: 7,
    title: '🚨 CRITICAL HIT-AND-RUN INCIDENT',
    description: 'Bus BUS-042 captures high-speed collision on MI Road. Emergency trigger activated.',
    pageToNavigate: 'command-center',
    durationSeconds: 8
  },
  {
    stepIndex: 8,
    title: 'Edge License Plate OCR Extraction',
    description: 'High-speed OCR isolates registration: RJ14 AB 7281 @ 94.6% confidence.',
    pageToNavigate: 'edge-ai',
    durationSeconds: 8
  },
  {
    stepIndex: 9,
    title: 'Central Command Pursuit Tracking',
    description: 'Vehicle GPS pursuit vector plotted on GIS Command Center map.',
    pageToNavigate: 'command-center',
    durationSeconds: 8
  },
  {
    stepIndex: 10,
    title: 'Evidence Dossier Verification',
    description: 'Captured visual evidence (Red Muscle Car) locked for law enforcement dispatch.',
    pageToNavigate: 'command-center',
    durationSeconds: 8
  },
  {
    stepIndex: 11,
    title: 'Urban Analytics Telemetry Update',
    description: 'Real-time charts update incident counts, vehicle distributions, and edge savings.',
    pageToNavigate: 'analytics',
    durationSeconds: 7
  },
  {
    stepIndex: 12,
    title: 'Automated Municipal Report Generation',
    description: 'Complete PDF/CSV incident and road status report ready for download.',
    pageToNavigate: 'reports',
    durationSeconds: 7
  }
];

let demoTimer: ReturnType<typeof setTimeout> | null = null;

export const startAutomatedJudgeDemo = () => {
  stopAutomatedJudgeDemo();
  const store = useDrishtiStore.getState();
  store.startJudgeDemo();

  let currentStep = 0;

  const executeStep = () => {
    if (currentStep >= JUDGE_DEMO_STEPS.length) {
      stopAutomatedJudgeDemo();
      return;
    }

    const step = JUDGE_DEMO_STEPS[currentStep];
    const s = useDrishtiStore.getState();
    s.setJudgeDemoStep(step.stepIndex);
    s.setActiveTab(step.pageToNavigate);

    // Special trigger actions during specific steps
    if (step.stepIndex === 7) {
      s.triggerHitAndRunDemo();
    }

    currentStep++;
    demoTimer = setTimeout(executeStep, step.durationSeconds * 1000);
  };

  executeStep();
};

export const stopAutomatedJudgeDemo = () => {
  if (demoTimer) clearTimeout(demoTimer);
  demoTimer = null;
  const store = useDrishtiStore.getState();
  store.stopJudgeDemo();
};
