import React, { useState } from 'react';
import { Film, ChevronRight, ChevronLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { FormulaTopic, Language } from '../types/physics';
import { getTranslation } from '../data/translations';

interface RealLifeAnimationProps {
  topic: FormulaTopic;
  currentLang: Language;
}

export const RealLifeAnimation: React.FC<RealLifeAnimationProps> = ({ topic, currentLang }) => {
  const [activeFrame, setActiveFrame] = useState<number>(0);
  const steps = topic.realLifeAnimationSteps || [];

  return (
    <div className="bg-white dark:bg-gradient-to-br dark:from-indigo-950/60 dark:via-slate-900 dark:to-slate-950 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-indigo-800/40 text-slate-900 dark:text-white shadow-lg transition-colors">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-600/30 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-indigo-200">
              {getTranslation('animationSection', currentLang)}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-world visual story & interactive explanation
            </p>
          </div>
        </div>

        {/* Step Indicator Badges */}
        <div className="flex items-center gap-1.5">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFrame(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                activeFrame === idx ? 'bg-indigo-600 dark:bg-indigo-400 scale-125' : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Real life summary banner */}
      <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-xl p-3.5 border border-indigo-200 dark:border-indigo-800/50 mb-5 text-sm text-indigo-950 dark:text-indigo-100 flex items-start gap-3 shadow-xs">
        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {topic.realLifeMeaning[currentLang] || topic.realLifeMeaning.en}
        </p>
      </div>

      {/* Animated Story Frame Container */}
      {steps.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-indigo-900/50 p-4 sm:p-5 relative overflow-hidden shadow-xs">
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              {steps[activeFrame].frameTitle[currentLang] || steps[activeFrame].frameTitle.en}
            </span>
            <span className="text-xs text-slate-500">
              Frame {activeFrame + 1} of {steps.length}
            </span>
          </div>

          {/* Visual Canvas Representation */}
          <div className="w-full h-44 sm:h-52 bg-white dark:bg-slate-900/80 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center p-4 relative mb-4 shadow-xs">
            <div className="text-center space-y-2 max-w-md">
              <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto border border-indigo-200 dark:border-indigo-500/30">
                <CheckCircle2 className="w-6 h-6 animate-bounce" />
              </div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                {steps[activeFrame].frameTitle[currentLang] || steps[activeFrame].frameTitle.en}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {steps[activeFrame].description[currentLang] || steps[activeFrame].description.en}
              </p>
            </div>
          </div>

          {/* Frame Navigation Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveFrame((prev) => Math.max(0, prev - 1))}
              disabled={activeFrame === 0}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all border border-slate-200 dark:border-slate-700"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Interactive Educational Scene
            </p>

            <button
              onClick={() => setActiveFrame((prev) => Math.min(steps.length - 1, prev + 1))}
              disabled={activeFrame === steps.length - 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-white transition-all shadow-sm shadow-indigo-500/20"
            >
              <span>Next Scene</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
