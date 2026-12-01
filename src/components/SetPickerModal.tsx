import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { GrammarSet } from '../data/grammarSets';

interface SetPickerModalProps {
  isOpen: boolean;
  sets: GrammarSet[];
  currentSetIndex: number;
  answersBySet: Record<number, string[]>;
  checkedBySet: Record<number, boolean>;
  onSelectSet: (idx: number) => void;
  onClose: () => void;
}

export const SetPickerModal: React.FC<SetPickerModalProps> = ({
  isOpen,
  sets,
  currentSetIndex,
  answersBySet,
  checkedBySet,
  onSelectSet,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Select Set (1 to 30)"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              Select Set (1 to {sets.length})
            </h2>
            <p className="text-xs text-slate-500">
              30 Recent SSC Test Exam Sets · 300 Questions
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close set picker"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {sets.map((setItem, idx) => {
            const isCurrent = idx === currentSetIndex;
            const userArr = answersBySet[idx] || [];
            const filledCount = userArr.filter(Boolean).length;
            const isChecked = !!checkedBySet[idx];

            let btnStyle =
              'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100';
            if (isCurrent) {
              btnStyle = 'border-[#1D4ED8] bg-[#1D4ED8] text-white';
            } else if (isChecked) {
              btnStyle = 'border-emerald-300 bg-emerald-50 text-[#14532D]';
            } else if (filledCount > 0) {
              btnStyle = 'border-blue-200 bg-blue-50 text-[#1D4ED8]';
            }

            return (
              <button
                key={setItem.id}
                type="button"
                onClick={() => {
                  onSelectSet(idx);
                  onClose();
                }}
                className={`flex min-h-[44px] items-center justify-center gap-1 rounded-xl border font-mono text-sm font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${btnStyle}`}
              >
                <span>{idx + 1}</span>
                {isChecked && !isCurrent && (
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span className="font-semibold text-[#0F172A]">
            Current (Set {currentSetIndex + 1}):
          </span>{' '}
          {sets[currentSetIndex].source}
        </div>
      </div>
    </div>
  );
};
