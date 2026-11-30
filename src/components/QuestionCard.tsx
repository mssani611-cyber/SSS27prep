import React from 'react';
import { Bookmark, CheckCircle2, XCircle } from 'lucide-react';
import { OPTION_LABELS, Question } from '../data/questions';

interface QuestionCardProps {
  question: Question;
  displayNumber: number;
  totalCount: number;
  selectedOption: number | undefined;
  isBookmarked: boolean;
  onSelectOption: (questionId: number, optionIndex: number) => void;
  onToggleBookmark: (questionId: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  displayNumber,
  totalCount,
  selectedOption,
  isBookmarked,
  onSelectOption,
  onToggleBookmark,
}) => {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.answer;
  const correctOptionText = question.options[question.answer];
  const selectedOptionText = isAnswered ? question.options[selectedOption] : '';

  const sentenceParts = question.sentence.split('[GAP]');

  let gapClassName =
    'border-b-2 border-[#1D4ED8] text-[#1D4ED8] bg-transparent px-2';
  let gapDisplayText = '_____';

  if (isAnswered) {
    gapDisplayText = selectedOptionText;
    if (isCorrect) {
      gapClassName =
        'rounded-md border-b-2 border-[#16A34A] bg-[#DCFCE7] px-2.5 py-0.5 text-[#14532D]';
    } else {
      gapClassName =
        'rounded-md border-b-2 border-[#DC2626] bg-[#FEE2E2] px-2.5 py-0.5 text-[#7F1D1D]';
    }
  }

  return (
    <article
      id={`question-${question.id}`}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 transition-colors duration-150"
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono tabular-nums font-semibold text-slate-700">
            Question {displayNumber} of {totalCount}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.source}</span>
          <span aria-hidden="true">·</span>
          <span>{question.categoryLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(question.id)}
          aria-pressed={isBookmarked}
          aria-label={isBookmarked ? 'বুকমার্ক সরান' : 'প্রশ্নটি বুকমার্ক করুন'}
          title={isBookmarked ? 'বুকমার্ক সরান' : 'পরবর্তীতে পড়ার জন্য সেভ করুন'}
          className={`font-bangla inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            isBookmarked
              ? 'border-blue-200 bg-blue-50 text-[#1D4ED8]'
              : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-800'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          <span className="hidden sm:inline whitespace-nowrap">
            {isBookmarked ? 'সেভ করা' : 'সেভ'}
          </span>
        </button>
      </div>

      <h2 className="mb-4 text-[17.5px] font-semibold leading-relaxed text-[#0F172A] sm:text-[18.5px]">
        {sentenceParts[0]}
        <span
          className={`mx-1 inline-block min-w-[78px] text-center font-bold transition-colors duration-150 ${gapClassName}`}
        >
          {gapDisplayText}
        </span>
        {sentenceParts[1] ?? ''}
      </h2>

      <div
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        role="group"
        aria-label={`Question ${displayNumber} preposition options`}
      >
        {question.options.map((optionText, optIndex) => {
          const isThisCorrect = optIndex === question.answer;
          const isThisSelected = optIndex === selectedOption;

          let containerClasses =
            'border-slate-200 bg-slate-50/70 text-[#0F172A] hover:border-[#1D4ED8] hover:bg-blue-50/60';
          let badgeClasses = 'border-slate-300 bg-white text-slate-700';

          if (isAnswered) {
            if (isThisCorrect) {
              containerClasses =
                'border-[#16A34A] bg-[#DCFCE7] text-[#14532D] font-semibold';
              badgeClasses = 'border-[#16A34A] bg-white text-[#14532D]';
            } else if (isThisSelected && !isThisCorrect) {
              containerClasses =
                'border-[#DC2626] bg-[#FEE2E2] text-[#7F1D1D] font-semibold';
              badgeClasses = 'border-[#DC2626] bg-white text-[#7F1D1D]';
            } else {
              containerClasses =
                'border-slate-200 bg-slate-50/40 text-slate-500 opacity-70';
              badgeClasses = 'border-slate-200 bg-white text-slate-400';
            }
          }

          return (
            <button
              key={optIndex}
              type="button"
              disabled={isAnswered}
              onClick={() => onSelectOption(question.id, optIndex)}
              className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[15px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 disabled:cursor-default ${containerClasses}`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold ${badgeClasses}`}
                >
                  {OPTION_LABELS[optIndex]}
                </span>
                <span>{optionText}</span>
              </span>

              {isAnswered && isThisCorrect && (
                <span className="font-bangla inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#14532D]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>সঠিক</span>
                </span>
              )}

              {isAnswered && isThisSelected && !isThisCorrect && (
                <span className="font-bangla inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#7F1D1D]">
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>ভুল</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          aria-live="polite"
          className={`font-bangla mt-4 rounded-xl border p-3.5 text-[14.5px] leading-relaxed ${
            isCorrect
              ? 'border-[#16A34A]/40 bg-[#DCFCE7] text-[#14532D]'
              : 'border-[#DC2626]/40 bg-[#FEE2E2] text-[#7F1D1D]'
          }`}
        >
          <div className="flex items-start gap-2">
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
            )}
            <div>
              {isCorrect ? (
                <>
                  <strong>সঠিক!</strong> উত্তর:{' '}
                  <strong className="font-sans">{correctOptionText}</strong>
                  {question.note ? ` — ${question.note}` : ''}
                </>
              ) : (
                <>
                  <strong>ভুল!</strong> আপনি বেছেছেন{' '}
                  <strong className="font-sans">{selectedOptionText}</strong>, কিন্তু সঠিক উত্তর হবে{' '}
                  <strong className="font-sans">{correctOptionText}</strong>
                  {question.note ? ` — ${question.note}` : ''}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
