import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  X,
} from 'lucide-react';
import { BLANK_TAGS, GrammarSet } from '../data/grammarSets';

interface PassageStageProps {
  grammarSet: GrammarSet;
  setIndex: number;
  totalSets: number;
  userAnswers: string[];
  activeBlank: number;
  isChecked: boolean;
  showAnswerPanel: boolean;
  onBlankTap: (blankIndex: number) => void;
  onCheck: () => void;
  onToggleAnswerPanel: () => void;
  onClear: () => void;
  onPrevSet: () => void;
  onNextSet: () => void;
}

export const PassageStage: React.FC<PassageStageProps> = ({
  grammarSet,
  setIndex,
  totalSets,
  userAnswers,
  activeBlank,
  isChecked,
  showAnswerPanel,
  onBlankTap,
  onCheck,
  onToggleAnswerPanel,
  onClear,
  onPrevSet,
  onNextSet,
}) => {
  const filledCount = userAnswers.filter(Boolean).length;
  const correctCount = grammarSet.answers.reduce((acc, ans, idx) => {
    const val = userAnswers[idx];
    if (val && val.toLowerCase() === ans.toLowerCase()) {
      return acc + 1;
    }
    return acc;
  }, 0);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      {/* Unboxed Metadata Header */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[#1D4ED8] tabular-nums">
            Set {setIndex + 1} / {totalSets}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-slate-700">{grammarSet.source}</span>
        </div>
        <span className="font-mono tabular-nums text-slate-500">
          Filled: {filledCount}/10
        </span>
      </div>

      {/* Question Prompt */}
      <h1 className="mb-5 text-[16px] font-bold leading-snug text-[#0F172A] sm:text-[17.5px] [text-wrap:balance]">
        1. Fill in the blanks with the words from the box. You may need to change the forms of some of the words. You may need to use one word more than once :
      </h1>

      {/* Interactive Passage */}
      <div className="text-[17px] leading-[2.45] text-slate-800 sm:text-[18px] sm:leading-[2.5]">
        {Array.from({ length: 10 }).map((_, i) => {
          const val = userAnswers[i];
          const isActive = i === activeBlank;
          const isCorrect =
            isChecked &&
            Boolean(val) &&
            val.toLowerCase() === grammarSet.answers[i].toLowerCase();
          const isWrong =
            isChecked &&
            Boolean(val) &&
            val.toLowerCase() !== grammarSet.answers[i].toLowerCase();

          let stateClasses =
            'border-[1.5px] border-dashed border-slate-400 bg-slate-100 text-slate-500 hover:border-slate-500';
          if (isCorrect) {
            stateClasses =
              'border-2 border-[#16A34A] bg-[#DCFCE7] text-[#14532D]';
          } else if (isWrong) {
            stateClasses =
              'border-2 border-[#DC2626] bg-[#FEE2E2] text-[#7F1D1D]';
          } else if (isActive) {
            stateClasses =
              'border-2 border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] ring-2 ring-blue-500/25';
          } else if (val) {
            stateClasses =
              'border-[1.5px] border-solid border-slate-500 bg-white text-[#0F172A]';
          }

          return (
            <React.Fragment key={i}>
              <span>{grammarSet.parts[i]} </span>
              <button
                type="button"
                onClick={() => onBlankTap(i)}
                aria-label={`Blank (${BLANK_TAGS[i]})${val ? `, filled with ${val}. Tap to select or clear` : ', empty. Tap to select'}`}
                className={`mx-1 inline-flex min-h-[40px] min-w-[104px] items-center justify-center gap-1 rounded-[10px] px-3 align-middle text-[15.5px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${stateClasses}`}
              >
                {isCorrect && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                {isWrong && <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                <span>{val || (isActive ? '...' : '')}</span>
              </button>{' '}
            </React.Fragment>
          );
        })}
        {grammarSet.parts[10] && <span>{grammarSet.parts[10]}</span>}
      </div>

      {/* Checked Result Banner */}
      {isChecked && (
        <div
          role="status"
          className={`mt-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-bold ${
            correctCount >= 8
              ? 'border-emerald-300 bg-emerald-50 text-[#14532D]'
              : 'border-slate-300 bg-slate-50 text-[#0F172A]'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2
              className={`h-4 w-4 shrink-0 ${
                correctCount >= 8 ? 'text-[#15803D]' : 'text-[#1D4ED8]'
              }`}
              aria-hidden="true"
            />
            <span>
              Set {setIndex + 1} Result:{' '}
              <span className="font-mono tabular-nums">{correctCount} / 10</span>
            </span>
          </div>
          <span className="font-mono tabular-nums text-xs sm:text-sm">
            {(correctCount * 0.5).toFixed(1)} / 5.0 Marks
          </span>
        </div>
      )}

      {/* Primary Action Row */}
      <div className="mt-6 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={onCheck}
          className="inline-flex min-h-[44px] flex-1 min-w-[110px] items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#166534] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Check</span>
        </button>

        <button
          type="button"
          onClick={onToggleAnswerPanel}
          aria-expanded={showAnswerPanel}
          className="inline-flex min-h-[44px] flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-blue-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          {showAnswerPanel ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{showAnswerPanel ? 'Hide Answers' : 'Actual Answers'}</span>
        </button>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-[44px] flex-1 min-w-[100px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-800 transition-colors duration-150 hover:bg-slate-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      {/* Collapsible Actual Answers Panel */}
      {showAnswerPanel && (
        <section
          aria-label="Actual Answers"
          className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <h2 className="mb-3 text-sm font-bold text-[#0F172A]">
            Actual Answers (a – j)
          </h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {grammarSet.answers.map((ans, idx) => {
              const userVal = userAnswers[idx];
              const matched =
                isChecked && userVal && userVal.toLowerCase() === ans.toLowerCase();
              const missed =
                isChecked && (!userVal || userVal.toLowerCase() !== ans.toLowerCase());

              return (
                <div
                  key={idx}
                  className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
                    matched
                      ? 'border-emerald-300 bg-emerald-50 text-[#14532D]'
                      : missed
                      ? 'border-rose-200 bg-white text-[#0F172A]'
                      : 'border-slate-200 bg-white text-[#0F172A]'
                  }`}
                >
                  <span className="font-mono text-xs text-slate-500">
                    ({BLANK_TAGS[idx]}){' '}
                  </span>
                  <span>{ans}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Set Navigation Row */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          disabled={setIndex === 0}
          onClick={onPrevSet}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Prev Set</span>
        </button>

        <button
          type="button"
          disabled={setIndex === totalSets - 1}
          onClick={onNextSet}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span>Next Set</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
