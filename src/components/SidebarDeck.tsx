import React from 'react';
import { Bookmark, Check, RotateCcw, X } from 'lucide-react';
import { PAGE_SIZE, Question } from '../data/questions';

export type PracticeMode = 'list' | 'focus';

interface SidebarDeckProps {
  allQuestions: Question[];
  pageQuestions: Question[];
  answers: Record<number, number>;
  bookmarks: number[];
  mode: PracticeMode;
  currentPage: number;
  totalPages: number;
  activeFocusIndex: number;
  onlyMistakes: boolean;
  onlyBookmarks: boolean;
  onChangeMode: (mode: PracticeMode) => void;
  onChangePage: (page: number) => void;
  onToggleMistakes: () => void;
  onToggleBookmarks: () => void;
  onJumpToQuestion: (indexOnPageOrList: number, questionId: number) => void;
  onShowResult: () => void;
  onReset: () => void;
}

export const SidebarDeck: React.FC<SidebarDeckProps> = ({
  allQuestions,
  pageQuestions,
  answers,
  bookmarks,
  mode,
  currentPage,
  totalPages,
  activeFocusIndex,
  onlyMistakes,
  onlyBookmarks,
  onChangeMode,
  onChangePage,
  onToggleMistakes,
  onToggleBookmarks,
  onJumpToQuestion,
  onShowResult,
  onReset,
}) => {
  const totalCount = allQuestions.length;
  const answeredCount = allQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = allQuestions.filter((q) => answers[q.id] === q.answer).length;
  const wrongCount = answeredCount - correctCount;
  const progressPercent = totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;

  const navQuestions = mode === 'list' ? pageQuestions : allQuestions.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const pageOffset = (currentPage - 1) * PAGE_SIZE;

  return (
    <aside className="font-bangla space-y-4 lg:sticky lg:top-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">প্রস্তুতির অগ্রগতি</h2>
          <span className="font-mono text-sm font-semibold tabular-nums text-[#1D4ED8]">
            {progressPercent}%
          </span>
        </div>

        <div
          className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="প্রশ্ন সমাধানের অগ্রগতি"
        >
          <div
            className="h-full rounded-full bg-[#1D4ED8] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 pt-4 text-center">
          <div>
            <div className="text-xs text-slate-500">উত্তর</div>
            <div className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[#0F172A]">
              {answeredCount}/{totalCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">সঠিক</div>
            <div className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[#15803D]">
              {correctCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">ভুল</div>
            <div className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[#B91C1C]">
              {wrongCount}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-3 text-sm font-bold text-[#0F172A]">প্র্যাকটিস মোড</div>
        <div
          role="group"
          aria-label="প্র্যাকটিস মোড পরিবর্তন"
          className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            onClick={() => onChangeMode('list')}
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              mode === 'list'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            পেজ অনুযায়ী (২০টি)
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('focus')}
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              mode === 'focus'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            একটি করে (ফোকাস)
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={onToggleMistakes}
            aria-pressed={onlyMistakes}
            className={`flex min-h-[40px] w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              onlyMistakes
                ? 'border-red-200 bg-red-50 text-[#B91C1C]'
                : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="whitespace-nowrap">শুধু ভুল উত্তর দেখুন</span>
            <span className="font-mono tabular-nums">{wrongCount}</span>
          </button>

          <button
            type="button"
            onClick={onToggleBookmarks}
            aria-pressed={onlyBookmarks}
            className={`flex min-h-[40px] w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              onlyBookmarks
                ? 'border-blue-200 bg-blue-50 text-[#1D4ED8]'
                : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>বুকমার্ক করা প্রশ্ন</span>
            </span>
            <span className="font-mono tabular-nums">{bookmarks.length}</span>
          </button>
        </div>
      </div>

      {totalCount > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-[#0F172A]">প্রশ্ন নেভিগেটর</span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              Page {currentPage}/{totalPages}
            </span>
          </div>

          {totalPages > 1 && (
            <div className="mb-3 grid grid-cols-5 gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => onChangePage(pageNum)}
                  className={`h-8 rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    pageNum === currentPage
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  P{pageNum}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-5 gap-2">
            {navQuestions.map((q, idx) => {
              const globalIndex = pageOffset + idx;
              const ans = answers[q.id];
              const isAnswered = ans !== undefined;
              const isCorrect = isAnswered && ans === q.answer;
              const isCurrentFocus = mode === 'focus' && globalIndex === activeFocusIndex;
              const isSaved = bookmarks.includes(q.id);

              let btnStyle =
                'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500 hover:text-blue-700';
              if (isAnswered && isCorrect) {
                btnStyle = 'border-[#16A34A] bg-[#DCFCE7] text-[#14532D]';
              } else if (isAnswered && !isCorrect) {
                btnStyle = 'border-[#DC2626] bg-[#FEE2E2] text-[#7F1D1D]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onJumpToQuestion(globalIndex, q.id)}
                  title={`Question ${globalIndex + 1} (${q.source})`}
                  className={`relative flex h-9 w-full items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${btnStyle} ${
                    isCurrentFocus ? 'ring-2 ring-[#1D4ED8] ring-offset-1' : ''
                  }`}
                >
                  <span>{globalIndex + 1}</span>
                  {isAnswered && (
                    <span className="sr-only">
                      {isCorrect ? 'সঠিক উত্তর' : 'ভুল উত্তর'}
                    </span>
                  )}
                  {isSaved && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#1D4ED8]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Check className="h-3 w-3 text-[#16A34A]" aria-hidden="true" />
              <span>সঠিক</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <X className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
              <span>ভুল</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Bookmark className="h-3 w-3 text-[#1D4ED8]" aria-hidden="true" />
              <span>সেভ করা</span>
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onShowResult}
          className="min-h-[46px] w-full rounded-xl bg-[#1D4ED8] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          মোট ফলাফল দেখুন
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>সব রিসেট করুন</span>
        </button>
      </div>
    </aside>
  );
};
