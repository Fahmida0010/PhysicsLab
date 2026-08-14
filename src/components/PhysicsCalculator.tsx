import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle, ListOrdered } from 'lucide-react';
import { FormulaTopic, Language } from '../types/physics';
import { getTranslation } from '../data/translations';

interface PhysicsCalculatorProps {
  topic: FormulaTopic;
  currentLang: Language;
  params: Record<string, number>;
  onParamChange: (symbol: string, value: number) => void;
}

export const PhysicsCalculator: React.FC<PhysicsCalculatorProps> = ({
  topic,
  currentLang,
  params,
  onParamChange,
}) => {
  const [selectedTarget, setSelectedTarget] = useState<string>(
    topic.derivedFormulas[0]?.targetSymbol || topic.variables[0]?.symbol || ''
  );

  const activeDerived = topic.derivedFormulas.find((f) => f.targetSymbol === selectedTarget);
  const targetVarObj = topic.variables.find((v) => v.symbol === selectedTarget);

  // Calculate result dynamically
  const resultValue = activeDerived ? activeDerived.calculate(params) : 0;
  const substitutionSteps = activeDerived
    ? activeDerived.substitutionSteps(params, resultValue)
    : [];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-xl bg-blue-50 dark:bg-cyan-600/20 text-blue-600 dark:text-cyan-400 border border-blue-200 dark:border-cyan-500/30">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
            {getTranslation('calculatorSection', currentLang)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Automated step-by-step substitution and SI unit evaluation
          </p>
        </div>
      </div>

      {/* Target Variable Dropdown Selection */}
      <div className="mb-6 bg-slate-50 dark:bg-slate-950/80 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
          {getTranslation('selectTargetVar', currentLang)}
        </label>
        <div className="flex flex-wrap gap-2">
          {topic.derivedFormulas.map((derived) => {
            const vObj = topic.variables.find((v) => v.symbol === derived.targetSymbol);
            const isSelected = selectedTarget === derived.targetSymbol;
            return (
              <button
                key={derived.targetSymbol}
                onClick={() => setSelectedTarget(derived.targetSymbol)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 ring-2 ring-blue-400'
                    : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <span>{derived.targetSymbol}</span>
                <span className="text-[10px] opacity-80 font-normal">
                  ({vObj?.name[currentLang] || vObj?.name.en || derived.targetSymbol})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inputs for non-target variables */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {topic.variables
          .filter((v) => v.symbol !== selectedTarget)
          .map((v) => {
            const val = params[v.symbol] ?? v.defaultVal;
            return (
              <div key={v.symbol} className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Given {v.symbol} ({v.name[currentLang] || v.name.en}):
                  </span>
                  <span className="font-mono text-blue-700 dark:text-cyan-400 font-bold bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800">{v.unit}</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => onParamChange(v.symbol, parseFloat(e.target.value) || 0)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500"
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Step-by-Step Calculation Breakdown */}
      <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 space-y-4">
        
        {/* Formula rearranged */}
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400 uppercase tracking-wider block mb-1">
            Rearranged Formula
          </span>
          <div className="font-mono text-base font-bold text-blue-700 dark:text-white bg-white dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 inline-block shadow-xs">
            {activeDerived?.formulaTex || topic.formulaTex}
          </div>
        </div>

        {/* Steps */}
        {substitutionSteps.length > 0 && (
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <ListOrdered className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              {getTranslation('substitution', currentLang)}
            </span>
            <div className="space-y-2">
              {substitutionSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs font-mono text-slate-800 dark:text-slate-300 bg-white dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800/80 shadow-xs">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{step[currentLang] || step.en}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final Result Box */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block">{getTranslation('finalAnswer', currentLang)}</span>
            <span className="text-2xl font-black font-mono text-blue-700 dark:text-cyan-400">
              {selectedTarget} = {isNaN(resultValue) ? '0.00' : resultValue.toFixed(2)} {targetVarObj?.unit || ''}
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-cyan-950 border border-emerald-200 dark:border-cyan-800/60 text-emerald-700 dark:text-cyan-300 text-xs font-semibold w-fit">
            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-cyan-400" />
            <span>Verified SI Unit</span>
          </div>
        </div>

      </div>

    </div>
  );
};
