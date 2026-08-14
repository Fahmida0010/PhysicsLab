import React, { useState } from 'react';
import { BookCheck, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { FormulaTopic, Language } from '../types/physics';
import { getTranslation } from '../data/translations';

interface WorkedExamplesProps {
  topic: FormulaTopic;
  currentLang: Language;
}

export const WorkedExamples: React.FC<WorkedExamplesProps> = ({ topic, currentLang }) => {
  const [expandedId, setExpandedId] = useState<string | null>(topic.workedExamples[0]?.id || null);

  const examples = topic.workedExamples || [];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30">
          <BookCheck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
            {getTranslation('examplesSection', currentLang)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Step-by-step solutions to typical physics exam problems
          </p>
        </div>
      </div>

      {/* Examples List */}
      <div className="space-y-4">
        {examples.map((example) => {
          const isExpanded = expandedId === example.id;

          return (
            <div
              key={example.id}
              className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : example.id)}
                className="w-full p-4 text-left flex items-center justify-between bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold text-xs flex items-center justify-center border border-amber-200 dark:border-amber-500/30">
                    Ex
                  </span>
                  <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
                    {example.title[currentLang] || example.title.en}
                  </span>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                )}
              </button>

              {isExpanded && (
                <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-4 text-xs">
                  {/* Question Prompt */}
                  <div className="bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 leading-relaxed shadow-xs">
                    <span className="font-bold text-amber-700 dark:text-amber-400 block mb-1">Problem Statement:</span>
                    {example.question[currentLang] || example.question.en}
                  </div>

                  {/* Given parameters */}
                  <div>
                    <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">Given Parameters:</span>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(example.given).map(([k, v]) => (
                        <span key={k} className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-blue-700 dark:text-cyan-400 font-semibold shadow-xs">
                          {k} = {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Solution steps */}
                  <div>
                    <span className="font-semibold text-slate-600 dark:text-slate-400 block mb-1">Solution Breakdown:</span>
                    <div className="space-y-1.5 font-mono">
                      {example.steps.map((step, idx) => (
                        <div key={idx} className="p-2 rounded bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 text-slate-800 dark:text-slate-300 shadow-xs">
                          {step[currentLang] || step.en}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final Answer Banner */}
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-between text-emerald-800 dark:text-emerald-300 font-mono font-bold">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Answer:</span>
                    </div>
                    <span>
                      {example.answer} {example.unit}
                    </span>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
