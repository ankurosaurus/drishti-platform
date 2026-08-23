import { useDrishtiStore } from '../store/useDrishtiStore';

let judgeTimerId: ReturnType<typeof setInterval> | null = null;

export const JUDGE_DEMO_STEPS = [
  {
    stepIndex: 0,
    title: 'SCENE 1: City-Wide Bus Fleet (260 Units)',
    description: 'Operating 260 public transport buses across Jaipur as mobile urban sensing units.',
    pageToNavigate: 'command-center'
  },
  {
    stepIndex: 1,
    title: 'SCENE 2: Live Bus Onboard Edge AI',
    description: 'Inspecting DRS-104 front camera running local YOLOv8 & OCR inference @ 18.4 FPS.',
    pageToNavigate: 'edge-ai'
  },
  {
    stepIndex: 2,
    title: 'SCENE 3: Pothole Defect AI Detection',
    description: 'Bus DRS-104 detects a 14cm deep pothole on MI Road @ 96.4% confidence.',
    pageToNavigate: 'road-intel',
    action: () => useDrishtiStore.getState().triggerPotholeSimulation()
  },
  {
    stepIndex: 3,
    title: 'SCENE 4: Multi-Bus Event Fusion',
    description: '6th Bus (DRS-204) verifies the same GPS location. DRISHTI fuses observations into ONE urban event.',
    pageToNavigate: 'fusion-center',
    action: () => useDrishtiStore.getState().triggerMultiBusConfirmationSimulation()
  },
  {
    stepIndex: 4,
    title: 'SCENE 5: Urban Digital Memory',
    description: 'Historical lifecycle tracking showing defect progression from detection to verification.',
    pageToNavigate: 'fusion-center'
  },
  {
    stepIndex: 5,
    title: 'SCENE 6: Infrastructure Intelligence',
    description: 'Tracking damaged dividers, missing signs, and 5-stage municipal resolution workflow.',
    pageToNavigate: 'infra-intel'
  },
  {
    stepIndex: 6,
    title: 'SCENE 7: Traffic Congestion Bottleneck',
    description: 'Simulating gridlock at Sindhi Camp junction. Heatmap & flow density update.',
    pageToNavigate: 'traffic-intel',
    action: () => useDrishtiStore.getState().triggerCongestionSimulation()
  },
  {
    stepIndex: 7,
    title: 'SCENE 8: Route Intelligence & Delays',
    description: 'Predicting corridor delays (+13 min on Route 14) and recommending dynamic diversion.',
    pageToNavigate: 'route-intel'
  },
  {
    stepIndex: 8,
    title: 'SCENE 9: Vulnerable Pedestrian Safety',
    description: 'School zone student group crossing alert on Ajmer Road near St. Xavier School.',
    pageToNavigate: 'safety-incidents',
    action: () => useDrishtiStore.getState().triggerPedestrianRiskSimulation()
  },
  {
    stepIndex: 9,
    title: 'SCENE 10: Critical Hit-and-Run Incident',
    description: 'Bus DRS-104 witnesses vehicle collision, extracts target plate RJ14 AB 7281 via OCR.',
    pageToNavigate: 'command-center',
    action: () => useDrishtiStore.getState().triggerHitAndRunDemo()
  },
  {
    stepIndex: 10,
    title: 'SCENE 11: SHA-256 Evidentiary Repository',
    description: 'Searching evidence audit trail with high-resolution image crops & GPS integrity.',
    pageToNavigate: 'evidence-center'
  },
  {
    stepIndex: 11,
    title: 'SCENE 12: Unified Command Operations',
    description: 'Every Bus. Every Road. One Intelligent City. (BEL • SIH 2026 PS ID 26124)',
    pageToNavigate: 'command-center'
  }
];

export const initJudgeDemoRunner = () => {
  if (judgeTimerId) clearInterval(judgeTimerId);

  let currentStep = 0;
  const store = useDrishtiStore.getState();
  store.setJudgeDemoStep(0);

  const firstStep = JUDGE_DEMO_STEPS[0];
  store.setActiveTab(firstStep.pageToNavigate);

  judgeTimerId = setInterval(() => {
    currentStep++;
    const state = useDrishtiStore.getState();

    if (!state.isJudgeDemoActive || currentStep >= JUDGE_DEMO_STEPS.length) {
      stopJudgeDemoRunner();
      state.stopJudgeDemo();
      return;
    }

    const step = JUDGE_DEMO_STEPS[currentStep];
    state.setJudgeDemoStep(currentStep);
    state.setActiveTab(step.pageToNavigate);

    if (step.action) {
      step.action();
    }
  }, 6500);
};

export const stopJudgeDemoRunner = () => {
  if (judgeTimerId) {
    clearInterval(judgeTimerId);
    judgeTimerId = null;
  }
};

export const startAutomatedJudgeDemo = () => {
  useDrishtiStore.getState().startJudgeDemo();
};

export const stopAutomatedJudgeDemo = () => {
  useDrishtiStore.getState().stopJudgeDemo();
};
