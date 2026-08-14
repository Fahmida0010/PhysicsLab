import React, { useState } from 'react';
import { HelpCircle, Check, X, Lightbulb, RefreshCw } from 'lucide-react';
import { FormulaTopic, Language } from '../types/physics';
import { getTranslation } from '../data/translations';

interface PracticeQuizProps {
  topic: FormulaTopic;
  currentLang: Language;
}

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({ topic, currentLang }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showSolutions, setShowSolutions] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  const questions = topic.practiceQuestions || [];

  const handleSelectOption = (qId: string, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleReset = (qId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setShowSolutions((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
            {getTranslation('practiceSection', currentLang)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Test your understanding with instant feedback and explanations
          </p>
        </div>
      </div>

      {/* Quiz Questions List */}
      <div className="space-y-6">
        {questions.map((q) => {
          const userSel = selectedAnswers[q.id];
          const isAnswered = userSel !== undefined;
          const isCorrect = userSel === q.correctIndex;
          const isHintOpen = showHints[q.id];

          return (
            <div key={q.id} className="bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-xs">
              
              {/* Question text */}
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 border border-emerald-200 dark:border-emerald-500/30 mt-0.5">
                  Q
                </span>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                  {q.question[currentLang] || q.question.en}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((optionObj, idx) => {
                  const optionText = optionObj[currentLang] || optionObj.en;
                  const isThisSelected = userSel === idx;
                  const isThisCorrect = idx === q.correctIndex;

                  let btnStyle = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-300';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      btnStyle = 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200 font-bold';
                    } else if (isThisSelected) {
                      btnStyle = 'bg-rose-50 dark:bg-rose-950 border-rose-500 dark:border-rose-600 text-rose-900 dark:text-rose-200';
                    } else {
                      btnStyle = 'bg-slate-100/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(q.id, idx)}
                      disabled={isAnswered}
                      className={`p-3 rounded-xl border text-xs text-left transition-all flex items-center justify-between shadow-xs ${btnStyle}`}
                    >
                      <span>{optionText}</span>
                      {isAnswered && isThisCorrect && <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                      {isAnswered && isThisSelected && !isThisCorrect && <X className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Banner & Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex items-center gap-2">
                  {q.hint && (
                    <button
                      onClick={() => setShowHints((prev) => ({ ...prev, [q.id]: !isHintOpen }))}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-semibold border border-amber-200 dark:border-amber-500/30 transition-all"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{getTranslation('showHint', currentLang)}</span>
                    </button>
                  )}

                  {isAnswered && (
                    <button
                      onClick={() => handleReset(q.id)}
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs transition-all border border-slate-200 dark:border-slate-700"
                      title="Try Again"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {isAnswered && (
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-50 dark:bg-rose-950 border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect
                      ? getTranslation('correctFeedback', currentLang)
                      : getTranslation('incorrectFeedback', currentLang)}
                  </span>
                )}
              </div>

              {/* Hint Drawer */}
              {isHintOpen && q.hint && (
                <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 p-3 rounded-lg text-xs text-amber-900 dark:text-amber-200 shadow-xs">
                  <span className="font-bold block mb-0.5">Hint:</span>
                  {q.hint[currentLang] || q.hint.en}
                </div>
              )}

              {/* Detailed Solution Explanation */}
              {isAnswered && (
                <div className="bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-300 space-y-1 shadow-xs">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 block">Solution Explanation:</span>
                  <p className="leading-relaxed">{q.solution[currentLang] || q.solution.en}</p>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
