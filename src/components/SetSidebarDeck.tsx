import React from 'react';
import { Check, Eye, RotateCcw } from 'lucide-react';
import { GrammarSet } from '../data/grammarSets';

interface SetSidebarDeckProps {
  sets: GrammarSet[];
  currentSetIndex: number;
  answersBySet: Record<number, string[]>;
  checkedBySet: Record<number, boolean>;
  overallCorrect: number;
  onSelectSet: (idx: number) => void;
  onToggleAnswerPanel: () => void;
  onResetAll: () => void;
}

export const SetSidebarDeck: React.FC<SetSidebarDeckProps> = ({
  sets,
  currentSetIndex,
  answersBySet,
  checkedBySet,
  overallCorrect,
  onSelectSet,
  onToggleAnswerPanel,
  onResetAll,
}) => {
  const checkedSetsCount = Object.values(checkedBySet).filter(Boolean).length;
  const totalBlanks = sets.length * 10;
  const totalMarks = (overallCorrect * 0.5).toFixed(1);

  return (
    <aside className="sticky top-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
      {/* Progress Overview */}
      <div>
        <div className="mb-1 text-xs font-semibold text-slate-500">
          SSC 2027 · Part A Overview
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-2xl font-bold text-[#0F172A] font-mono tabular-nums">
            {overallCorrect} <span className="text-base font-medium text-slate-500">/ {totalBlanks}</span>
          </div>
          <div className="text-xs font-semibold text-[#15803D] font-mono tabular-nums">
            {totalMarks} / {(totalBlanks * 0.5).toFixed(0)} Marks
          </div>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-[#15803D] transition-all duration-200"
            style={{ width: `${(overallCorrect / totalBlanks) * 100}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>Sets Checked</span>
          <span className="font-mono font-semibold tabular-nums text-slate-700">
            {checkedSetsCount} / {sets.length}
          </span>
        </div>
      </div>

      {/* 30-Set Quick Navigator */}
      <div className="border-t border-slate-100 pt-4">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-700">
          <span>Select Set (1–{sets.length})</span>
          <span className="font-mono text-slate-500 tabular-nums">
            #{currentSetIndex + 1}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {sets.map((setItem, idx) => {
            const isCurrent = idx === currentSetIndex;
            const userArr = answersBySet[idx] || [];
            const filledCount = userArr.filter(Boolean).length;
            const isChecked = !!checkedBySet[idx];

            let btnStyle =
              'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100';
            if (isCurrent) {
              btnStyle = 'border-[#1D4ED8] bg-[#1D4ED8] text-white';
            } else if (isChecked) {
              btnStyle =
                'border-emerald-300 bg-emerald-50 text-[#14532D] hover:bg-emerald-100';
            } else if (filledCount > 0) {
              btnStyle =
                'border-blue-200 bg-blue-50/70 text-[#1D4ED8] hover:bg-blue-100/70';
            }

            return (
              <button
                key={setItem.id}
                type="button"
                onClick={() => onSelectSet(idx)}
                title={`Set ${idx + 1}: ${setItem.source}`}
                className={`relative flex min-h-[38px] items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${btnStyle}`}
              >
                <span>{idx + 1}</span>
                {isChecked && !isCurrent && (
                  <Check
                    className="ml-0.5 h-3 w-3 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onToggleAnswerPanel}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Eye className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
          <span>Toggle Actual Answers</span>
        </button>

        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-rose-50 hover:border-rose-200 hover:text-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset All 30 Sets</span>
        </button>
      </div>

      {/* Bengali Instruction Note */}
      <p className="font-bangla border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
        ফাঁকা ঘর ট্যাপ করে সিলেক্ট করো, তারপর ওপরের বক্স থেকে শব্দে ট্যাপ করো। ভরা ঘরে আবার ট্যাপ করলে শব্দ মুছে যাবে।
      </p>
    </aside>
  );
};
