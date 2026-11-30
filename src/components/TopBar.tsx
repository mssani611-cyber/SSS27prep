import React from 'react';

export type NavSection = 'bank' | 'categories' | 'bookmarks' | 'result';

interface TopBarProps {
  activeSection: NavSection;
  bookmarkCount: number;
  onNavigate: (section: NavSection) => void;
  onShowResult: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  bookmarkCount,
  onNavigate,
  onShowResult,
}) => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('bank');
          }}
          className="shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          SSC Prepositions
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          <button
            type="button"
            onClick={() => onNavigate('bank')}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'bank'
                ? 'text-[#1D4ED8] underline decoration-2 underline-offset-8'
                : ''
            }`}
          >
            প্রশ্ন ব্যাংক
          </button>
          <button
            type="button"
            onClick={() => onNavigate('categories')}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'categories'
                ? 'text-[#1D4ED8] underline decoration-2 underline-offset-8'
                : ''
            }`}
          >
            ক্যাটাগরি
          </button>
          <button
            type="button"
            onClick={() => onNavigate('bookmarks')}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'bookmarks'
                ? 'text-[#1D4ED8] underline decoration-2 underline-offset-8'
                : ''
            }`}
          >
            বুকমার্ক (<span className="font-mono tabular-nums">{bookmarkCount}</span>)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('result')}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'result'
                ? 'text-[#1D4ED8] underline decoration-2 underline-offset-8'
                : ''
            }`}
          >
            ফলাফল
          </button>
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onShowResult}
            className="font-bangla shrink-0 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            ফলাফল দেখুন
          </button>
        </div>
      </div>
    </header>
  );
};
