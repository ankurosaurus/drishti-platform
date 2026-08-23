import React from 'react';
import { Award, Square } from 'lucide-react';
import { useDrishtiStore } from '../store/useDrishtiStore';
import { JUDGE_DEMO_STEPS, stopAutomatedJudgeDemo } from '../services/judgeDemoRunner';

export const JudgeDemoBar: React.FC = () => {
  const { isJudgeDemoActive, judgeDemoStepIndex, judgeDemoProgressPercent } = useDrishtiStore();

  if (!isJudgeDemoActive) return null;

  const currentStep = JUDGE_DEMO_STEPS[judgeDemoStepIndex] || JUDGE_DEMO_STEPS[0];

  return (
    <div className="w-full bg-[#0F172A] border-b-2 border-amber-500 p-3 z-40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Step Indicator & Info */}
        <div className="flex items-center gap-3">
          <div className="px-2.5 py-1 bg-amber-500 text-slate-950 rounded font-bold text-xs flex items-center gap-1.5 shadow-sm">
            <Award className="w-4 h-4" />
            <span>STEP {judgeDemoStepIndex + 1} / 13</span>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-amber-400 flex items-center gap-2">
              {currentStep.title}
            </h3>
            <p className="text-xs text-slate-300">
              {currentStep.description}
            </p>
          </div>
        </div>

        {/* Timeline Progress Bar & Stop Control */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex-1 md:w-64 space-y-1">
            <div className="flex justify-between text-[10px] font-mono text-amber-400">
              <span>JUDGE DEMO TIMELINE</span>
              <span>{judgeDemoProgressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-amber-500/30">
              <div 
                className="h-full bg-amber-400 transition-all duration-500"
                style={{ width: `${judgeDemoProgressPercent}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={stopAutomatedJudgeDemo}
            className="flex items-center gap-1 bg-red-950 hover:bg-red-900 text-red-200 border border-red-800 px-2.5 py-1 rounded text-xs font-mono transition"
          >
            <Square className="w-3.5 h-3.5" />
            <span>Exit Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
