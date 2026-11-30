import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, RotateCcw } from 'lucide-react';
import {
  CATEGORY_TABS,
  CategoryKey,
  PAGE_SIZE,
  QUESTIONS,
} from './data/questions';
import { QuestionCard } from './components/QuestionCard';
import { ResultSummary } from './components/ResultSummary';
import { PracticeMode, SidebarDeck } from './components/SidebarDeck';
import { NavSection, TopBar } from './components/TopBar';

const BOOKMARKS_STORAGE_KEY = 'ssc_preposition_bookmarks_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter((n): n is number => typeof n === 'number');
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    return [];
  });

  const [mode, setMode] = useState<PracticeMode>('list');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [onlyMistakes, setOnlyMistakes] = useState<boolean>(false);
  const [onlyBookmarks, setOnlyBookmarks] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<NavSection>('bank');

  const categoriesRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  const categoryQuestions = useMemo(() => {
    if (selectedCategory === 'all') return QUESTIONS;
    return QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  const filteredQuestions = useMemo(() => {
    return categoryQuestions.filter((q) => {
      if (onlyBookmarks && !bookmarks.includes(q.id)) return false;
      if (onlyMistakes) {
        const ans = answers[q.id];
        if (ans === undefined || ans === q.answer) return false;
      }
      return true;
    });
  }, [categoryQuestions, onlyBookmarks, onlyMistakes, bookmarks, answers]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (focusIndex >= filteredQuestions.length && filteredQuestions.length > 0) {
      setFocusIndex(0);
    }
  }, [filteredQuestions.length, focusIndex]);

  const pageQuestions = useMemo(() => {
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(startIdx, startIdx + PAGE_SIZE);
  }, [filteredQuestions, currentPage]);

  const answeredInCategory = categoryQuestions.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const correctInCategory = categoryQuestions.filter(
    (q) => answers[q.id] === q.answer
  ).length;
  const wrongInCategory = answeredInCategory - correctInCategory;

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => {
      if (prev[questionId] !== undefined) return prev;
      return { ...prev, [questionId]: optionIndex };
    });
  };

  const handleToggleBookmark = (questionId: number) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleCategoryChange = (category: CategoryKey) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setFocusIndex(0);
    setShowResult(false);
  };

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setCurrentPage(nextPage);
    if (mode === 'focus') {
      setFocusIndex((nextPage - 1) * PAGE_SIZE);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShowResult = () => {
    setShowResult(true);
    setActiveNav('result');
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleReset = () => {
    setAnswers({});
    setOnlyMistakes(false);
    setShowResult(false);
    setCurrentPage(1);
    setFocusIndex(0);
    setActiveNav('bank');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (globalIndex: number, questionId: number) => {
    const targetPage = Math.floor(globalIndex / PAGE_SIZE) + 1;
    if (targetPage !== currentPage) {
      setCurrentPage(targetPage);
    }
    if (mode === 'focus') {
      setFocusIndex(globalIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        const el = document.getElementById(`question-${questionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 30);
    }
  };

  const handleNavigate = (section: NavSection) => {
    setActiveNav(section);
    if (section === 'bank') {
      setOnlyBookmarks(false);
      setOnlyMistakes(false);
      setCurrentPage(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'categories') {
      setOnlyBookmarks(false);
      categoriesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'bookmarks') {
      setOnlyMistakes(false);
      setOnlyBookmarks(true);
      setCurrentPage(1);
      setFocusIndex(0);
      categoriesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'result') {
      handleShowResult();
    }
  };

  const handleReviewMistakes = () => {
    setOnlyBookmarks(false);
    setOnlyMistakes(true);
    setCurrentPage(1);
    setFocusIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMistakes = () => {
    setOnlyMistakes((prev) => {
      const next = !prev;
      if (next) setOnlyBookmarks(false);
      return next;
    });
    setCurrentPage(1);
    setFocusIndex(0);
  };

  const handleToggleBookmarks = () => {
    setOnlyBookmarks((prev) => {
      const next = !prev;
      if (next) setOnlyMistakes(false);
      return next;
    });
    setCurrentPage(1);
    setFocusIndex(0);
  };

  const activeFocusQuestion = filteredQuestions[focusIndex];

  return (
    <div id="top" className="min-h-screen bg-[#F3F6FB] text-[#0F172A] flex flex-col">
      <TopBar
        activeSection={activeNav}
        bookmarkCount={bookmarks.length}
        onNavigate={handleNavigate}
        onShowResult={handleShowResult}
      />

      {/* Compact Sticky Mobile Stats Bar (< 52px tall to respect <= 15% mobile sticky cap) */}
      <div className="font-bangla sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs lg:hidden">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-2.5 text-xs font-semibold">
          <div className="flex items-center gap-2.5">
            <span className="text-slate-600">
              উত্তর:{' '}
              <span className="font-mono tabular-nums text-[#1D4ED8]">
                {answeredInCategory}/{categoryQuestions.length}
              </span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <span className="text-slate-600">
              সঠিক:{' '}
              <span className="font-mono tabular-nums text-[#15803D]">
                {correctInCategory}
              </span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <span className="text-slate-600">
              ভুল:{' '}
              <span className="font-mono tabular-nums text-[#B91C1C]">
                {wrongInCategory}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'list' ? 'focus' : 'list'))}
              className="whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
            >
              {mode === 'list' ? 'ফোকাস' : '২০টি করে'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="সব রিসেট করুন"
              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1 text-slate-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary Practice Stage */}
          <div className="lg:col-span-8 space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                <span>SSC 2027</span>
                <span aria-hidden="true">·</span>
                <span>English 2nd Paper</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[28px] [text-wrap:balance]">
                200 Prepositions Practice Bank
              </h1>
              <p className="font-bangla mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
                প্রতি পেজে ২০টি করে মোট ২০০টি Preposition প্রশ্ন। অপশনে ক্লিক করলে সঠিক না ভুল তা ব্যাখ্যাসহ সাথে সাথে দেখাবে।
              </p>

              <div
                ref={categoriesRef}
                id="categories-bar"
                className="mt-5 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-4 pb-1"
                role="tablist"
                aria-label="Preposition categories"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = selectedCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(tab.key)}
                      className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:text-sm ${
                        isActive
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-[#0F172A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Active Filter Banner */}
            {(onlyMistakes || onlyBookmarks) && (
              <div className="font-bangla flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#0F172A]">
                  {onlyBookmarks ? (
                    <>
                      <Bookmark className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                      <span>বুকমার্ক করা প্রশ্ন দেখানো হচ্ছে ({filteredQuestions.length}টি)</span>
                    </>
                  ) : (
                    <span>ভুল উত্তর দেওয়া প্রশ্ন দেখানো হচ্ছে ({filteredQuestions.length}টি)</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOnlyMistakes(false);
                    setOnlyBookmarks(false);
                    setCurrentPage(1);
                  }}
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  সব প্রশ্ন দেখুন
                </button>
              </div>
            )}

            {/* Question Stream (20 per page) or Focus View */}
            {filteredQuestions.length === 0 ? (
              <div className="font-bangla rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <h2 className="text-lg font-bold text-[#0F172A]">
                  {onlyBookmarks
                    ? 'কোনো প্রশ্ন বুকমার্ক করা হয়নি'
                    : 'এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি'}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {onlyBookmarks
                    ? 'প্রশ্নের ডানপাশের "সেভ" বাটনে ক্লিক করে পরবর্তীতে রিভিশনের জন্য প্রশ্ন সংরক্ষণ করতে পারবেন।'
                    : 'সব প্রশ্ন পুনরায় দেখতে ফিল্টারটি রিসেট করুন।'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOnlyBookmarks(false);
                    setOnlyMistakes(false);
                    setCurrentPage(1);
                  }}
                  className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  সব প্রশ্ন দেখুন
                </button>
              </div>
            ) : mode === 'list' ? (
              <>
                <div className="space-y-4">
                  {pageQuestions.map((question, idx) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      displayNumber={(currentPage - 1) * PAGE_SIZE + idx + 1}
                      totalCount={filteredQuestions.length}
                      selectedOption={answers[question.id]}
                      isBookmarked={bookmarks.includes(question.id)}
                      onSelectOption={handleSelectOption}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>

                {/* Pagination Bar */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Question pages"
                    className="font-bangla flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3"
                  >
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(currentPage - 1)}
                      className="inline-flex min-h-[42px] min-w-[116px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>আগের পেজ</span>
                    </button>

                    <div className="font-mono text-sm font-bold tabular-nums text-slate-600">
                      Page {currentPage} / {totalPages}
                    </div>

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(currentPage + 1)}
                      className="inline-flex min-h-[42px] min-w-[116px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <span>পরের পেজ</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </nav>
                )}
              </>
            ) : (
              activeFocusQuestion && (
                <div className="space-y-4">
                  <QuestionCard
                    question={activeFocusQuestion}
                    displayNumber={focusIndex + 1}
                    totalCount={filteredQuestions.length}
                    selectedOption={answers[activeFocusQuestion.id]}
                    isBookmarked={bookmarks.includes(activeFocusQuestion.id)}
                    onSelectOption={handleSelectOption}
                    onToggleBookmark={handleToggleBookmark}
                  />

                  <div className="font-bangla flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <button
                      type="button"
                      disabled={focusIndex === 0}
                      onClick={() => {
                        const nextIdx = Math.max(0, focusIndex - 1);
                        setFocusIndex(nextIdx);
                        setCurrentPage(Math.floor(nextIdx / PAGE_SIZE) + 1);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>পূর্ববর্তী</span>
                    </button>

                    <span className="font-mono text-sm font-semibold tabular-nums text-slate-600">
                      {focusIndex + 1} / {filteredQuestions.length}
                    </span>

                    <button
                      type="button"
                      disabled={focusIndex === filteredQuestions.length - 1}
                      onClick={() => {
                        const nextIdx = Math.min(filteredQuestions.length - 1, focusIndex + 1);
                        setFocusIndex(nextIdx);
                        setCurrentPage(Math.floor(nextIdx / PAGE_SIZE) + 1);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <span>পরবর্তী</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )
            )}

            {/* Mobile / Inline Bottom Action Row */}
            <div className="font-bangla flex flex-col gap-3 sm:flex-row lg:hidden">
              <button
                type="button"
                onClick={handleShowResult}
                className="min-h-[46px] flex-1 rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              >
                মোট ফলাফল দেখুন
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>সব রিসেট করুন</span>
              </button>
            </div>

            {/* Result Summary */}
            <div ref={resultRef}>
              {showResult && (
                <ResultSummary
                  questions={categoryQuestions}
                  answers={answers}
                  onReviewMistakes={handleReviewMistakes}
                  onReset={handleReset}
                />
              )}
            </div>
          </div>

          {/* Desktop Right Control & Navigator Deck */}
          <div className="hidden lg:col-span-4 lg:block">
            <SidebarDeck
              allQuestions={filteredQuestions}
              pageQuestions={pageQuestions}
              answers={answers}
              bookmarks={bookmarks}
              mode={mode}
              currentPage={currentPage}
              totalPages={totalPages}
              activeFocusIndex={focusIndex}
              onlyMistakes={onlyMistakes}
              onlyBookmarks={onlyBookmarks}
              onChangeMode={setMode}
              onChangePage={handlePageChange}
              onToggleMistakes={handleToggleMistakes}
              onToggleBookmarks={handleToggleBookmarks}
              onJumpToQuestion={handleJumpToQuestion}
              onShowResult={handleShowResult}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>

      <footer className="font-bangla border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>SSC 2027 · English 2nd Paper — 200 Prepositions Practice Bank</span>
          <span>প্রতি পেজে ২০টি প্রশ্ন · তাৎক্ষণিক উত্তর ও বাংলা ব্যাখ্যা</span>
        </div>
      </footer>
    </div>
  );
}
