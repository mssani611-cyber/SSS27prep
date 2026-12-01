import React from 'react';
import { Grid3X3, RotateCcw, Shuffle } from 'lucide-react';

interface GrammarTopBarProps {
  currentSetIndex: number;
  totalSets: number;
  overallCorrect: number;
  totalQuestions: number;
  onOpenSetPicker: () => void;
  onShuffle: () => void;
  onResetAll: () => void;
}

export const GrammarTopBar: React.FC<GrammarTopBarProps> = ({
  currentSetIndex,
  totalSets,
  overallCorrect,
  totalQuestions,
  onOpenSetPicker,
  onShuffle,
  onResetAll,
}) => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onOpenSetPicker}
          className="shrink-0 whitespace-nowrap text-left text-base font-bold tracking-tight text-[#0F172A] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded sm:text-lg"
        >
          Part A - Grammar (<span className="font-mono tabular-nums">{currentSetIndex + 1}</span>)
        </button>

        {/* Zone 2: Clean single-line utility links/stats (desktop) */}
        <nav
          aria-label="Workspace controls"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          <span className="whitespace-nowrap shrink-0 text-slate-700">
            Score:{' '}
            <span className="font-mono font-semibold tabular-nums text-[#15803D]">
              {overallCorrect} / {totalQuestions}
            </span>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="whitespace-nowrap shrink-0 text-slate-600">
            Set{' '}
            <span className="font-mono font-semibold tabular-nums text-[#0F172A]">
              {currentSetIndex + 1}
            </span>{' '}
            of {totalSets}
          </span>
          <button
            type="button"
            onClick={onShuffle}
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 py-1 text-slate-600 hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Shuffle</span>
          </button>
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 py-1 text-slate-600 hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset All</span>
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-xs font-semibold tabular-nums text-[#15803D] md:hidden">
            {overallCorrect}/{totalQuestions}
          </span>
          <button
            type="button"
            onClick={onOpenSetPicker}
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sets 1–{totalSets}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
