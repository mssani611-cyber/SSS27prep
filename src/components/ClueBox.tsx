import React from 'react';
import { Shuffle } from 'lucide-react';
import { BLANK_TAGS } from '../data/grammarSets';

interface ClueBoxProps {
  shuffledWords: string[];
  userAnswers: string[];
  activeBlank: number;
  onPickWord: (word: string) => void;
  onShuffle: () => void;
}

export const ClueBox: React.FC<ClueBoxProps> = ({
  shuffledWords,
  userAnswers,
  activeBlank,
  onPickWord,
  onShuffle,
}) => {
  const usedCounts: Record<string, number> = {};
  for (const w of userAnswers) {
    if (w) {
      usedCounts[w] = (usedCounts[w] || 0) + 1;
    }
  }

  const seenCounts: Record<string, number> = {};

  return (
    <section
      aria-label="Clue Box"
      className="sticky top-0 z-30 border-b border-slate-200 bg-[#F8FAFC]/95 backdrop-blur-sm px-3 py-2.5 sm:rounded-2xl sm:border sm:bg-[#F8FAFC] sm:px-4 sm:py-3.5 lg:static"
    >
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
        <div className="flex items-center gap-2 truncate">
          <span className="truncate text-[#0F172A]">Clue Box (Randomly Arranged)</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[#1D4ED8]">
            Active: ({BLANK_TAGS[activeBlank]})
          </span>
        </div>
        <button
          type="button"
          onClick={onShuffle}
          aria-label="Shuffle clue words"
          className="inline-flex min-h-[30px] shrink-0 whitespace-nowrap items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-[#0F172A] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Shuffle className="h-3 w-3" aria-hidden="true" />
          <span>Shuffle</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {shuffledWords.map((word, idx) => {
          seenCounts[word] = (seenCounts[word] || 0) + 1;
          const isUsed = (usedCounts[word] || 0) >= seenCounts[word];

          return (
            <button
              key={`${word}-${idx}`}
              type="button"
              onClick={() => onPickWord(word)}
              className={`min-h-[36px] sm:min-h-[40px] rounded-lg border px-3 py-1.5 text-sm font-semibold transition-all duration-150 select-none active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isUsed
                  ? 'border-slate-200 bg-slate-200/70 text-slate-500 line-through opacity-55 hover:opacity-80'
                  : 'border-slate-300 bg-white text-[#0F172A] hover:border-blue-400 hover:bg-blue-50/60'
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>
    </section>
  );
};
