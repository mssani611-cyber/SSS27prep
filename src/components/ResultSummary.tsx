import React from 'react';
import { Award, RotateCcw } from 'lucide-react';
import { Question } from '../data/questions';

interface ResultSummaryProps {
  questions: Question[];
  answers: Record<number, number>;
  onReviewMistakes: () => void;
  onReset: () => void;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  questions,
  answers,
  onReviewMistakes,
  onReset,
}) => {
  const total = questions.length;
  const answeredList = questions.filter((q) => answers[q.id] !== undefined);
  const correctCount = questions.filter((q) => answers[q.id] === q.answer).length;
  const wrongCount = answeredList.length - correctCount;
  const remainingCount = total - answeredList.length;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  let feedback =
    'ভিত্তি আরও শক্ত করতে Appropriate Preposition ও নিয়মগুলো আরেকবার দেখে আবার চেষ্টা করুন।';
  let performanceTier = 'আরও অনুশীলন প্রয়োজন';
  if (percent >= 80) {
    feedback = 'অসাধারণ প্রস্তুতি! Preposition-এ আপনার দখল বেশ ভালো।';
    performanceTier = 'চমৎকার প্রস্তুতি';
  } else if (percent >= 50) {
    feedback = 'ভালো চেষ্টা! ভুল হওয়া প্রশ্নগুলোর নিয়মগুলো আরেকবার রিভিশন দিন।';
    performanceTier = 'ভালো অবস্থান';
  }

  return (
    <section
      id="result-section"
      aria-labelledby="result-heading"
      className="font-bangla rounded-2xl border border-blue-200 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>{performanceTier}</span>
        </div>

        <h2 id="result-heading" className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          আপনার প্র্যাকটিস ফলাফল
        </h2>

        <div className="my-4 flex items-baseline justify-center gap-3">
          <span className="font-mono text-4xl font-bold tabular-nums text-[#1D4ED8] sm:text-5xl">
            {correctCount} / {total}
          </span>
          <span className="font-mono text-lg font-semibold tabular-nums text-slate-500">
            ({percent}%)
          </span>
        </div>

        <p className="max-w-lg text-[15px] leading-relaxed text-slate-600">{feedback}</p>
      </div>

      <div className="mt-6 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-4 text-center">
        <div>
          <div className="text-xs font-medium text-slate-500">সঠিক উত্তর</div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#15803D]">
            {correctCount}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">ভুল উত্তর</div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#B91C1C]">
            {wrongCount}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">বাকি আছে</div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-700">
            {remainingCount}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {wrongCount > 0 && (
          <button
            type="button"
            onClick={onReviewMistakes}
            className="min-h-[44px] rounded-xl border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-[#B91C1C] transition-colors duration-150 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            ভুল প্রশ্নগুলো রিভিউ করুন ({wrongCount})
          </button>
        )}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>সব রিসেট করুন</span>
        </button>
      </div>
    </section>
  );
};
