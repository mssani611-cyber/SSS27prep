import { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { ClueBox } from './components/ClueBox';
import { GrammarTopBar } from './components/GrammarTopBar';
import { PassageStage } from './components/PassageStage';
import { SetPickerModal } from './components/SetPickerModal';
import { SetSidebarDeck } from './components/SetSidebarDeck';
import { GRAMMAR_SETS, makeShuffled } from './data/grammarSets';

const ANSWERS_STORAGE_KEY = 'ssc_part_a_grammar_answers_v1';
const CHECKED_STORAGE_KEY = 'ssc_part_a_grammar_checked_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return fallback;
}

export default function App() {
  const [currentSet, setCurrentSet] = useState<number>(0);
  const [activeBlank, setActiveBlank] = useState<number>(0);
  const [answersBySet, setAnswersBySet] = useState<Record<number, string[]>>(() =>
    loadStoredJson<Record<number, string[]>>(ANSWERS_STORAGE_KEY, {})
  );
  const [checkedBySet, setCheckedBySet] = useState<Record<number, boolean>>(() =>
    loadStoredJson<Record<number, boolean>>(CHECKED_STORAGE_KEY, {})
  );
  const [shuffledBySet, setShuffledBySet] = useState<Record<number, string[]>>(() => ({
    0: makeShuffled(GRAMMAR_SETS[0].answers),
  }));
  const [showAnswerPanel, setShowAnswerPanel] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(answersBySet));
    } catch {
      // Ignore storage errors
    }
  }, [answersBySet]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKED_STORAGE_KEY, JSON.stringify(checkedBySet));
    } catch {
      // Ignore storage errors
    }
  }, [checkedBySet]);

  const currentData = GRAMMAR_SETS[currentSet];

  const currentUserAnswers = useMemo(() => {
    return answersBySet[currentSet] || Array(10).fill('');
  }, [answersBySet, currentSet]);

  const currentShuffledWords = useMemo(() => {
    if (shuffledBySet[currentSet]) {
      return shuffledBySet[currentSet];
    }
    return makeShuffled(currentData.answers);
  }, [shuffledBySet, currentSet, currentData.answers]);

  useEffect(() => {
    if (!shuffledBySet[currentSet]) {
      setShuffledBySet((prev) => ({
        ...prev,
        [currentSet]: makeShuffled(GRAMMAR_SETS[currentSet].answers),
      }));
    }
  }, [currentSet, shuffledBySet]);

  const overallCorrect = useMemo(() => {
    let total = 0;
    GRAMMAR_SETS.forEach((setItem, i) => {
      const userArr = answersBySet[i] || [];
      setItem.answers.forEach((ans, k) => {
        if (userArr[k] && userArr[k].toLowerCase() === ans.toLowerCase()) {
          total++;
        }
      });
    });
    return total;
  }, [answersBySet]);

  const handleShuffle = () => {
    setShuffledBySet((prev) => ({
      ...prev,
      [currentSet]: makeShuffled(currentData.answers),
    }));
  };

  const handleBlankTap = (idx: number) => {
    if (activeBlank === idx && currentUserAnswers[idx]) {
      const nextArr = [...currentUserAnswers];
      nextArr[idx] = '';
      setAnswersBySet((prev) => ({ ...prev, [currentSet]: nextArr }));
      setCheckedBySet((prev) => ({ ...prev, [currentSet]: false }));
    } else {
      setActiveBlank(idx);
    }
  };

  const handlePickWord = (word: string) => {
    const nextArr = [...currentUserAnswers];
    nextArr[activeBlank] = word;
    setAnswersBySet((prev) => ({ ...prev, [currentSet]: nextArr }));
    setCheckedBySet((prev) => ({ ...prev, [currentSet]: false }));

    let nextBlank = -1;
    for (let i = activeBlank + 1; i < 10; i++) {
      if (!nextArr[i]) {
        nextBlank = i;
        break;
      }
    }
    if (nextBlank === -1) {
      for (let i = 0; i < 10; i++) {
        if (!nextArr[i]) {
          nextBlank = i;
          break;
        }
      }
    }

    if (nextBlank !== -1) {
      setActiveBlank(nextBlank);
    } else if (activeBlank < 9) {
      setActiveBlank(activeBlank + 1);
    }
  };

  const handleCheckSet = () => {
    setCheckedBySet((prev) => ({ ...prev, [currentSet]: true }));
  };

  const handleClearSet = () => {
    setAnswersBySet((prev) => ({ ...prev, [currentSet]: Array(10).fill('') }));
    setCheckedBySet((prev) => ({ ...prev, [currentSet]: false }));
    setActiveBlank(0);
    setShowAnswerPanel(false);
  };

  const handleSelectSet = (idx: number) => {
    if (idx < 0 || idx >= GRAMMAR_SETS.length) return;
    setCurrentSet(idx);
    setActiveBlank(0);
    setShowAnswerPanel(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    setAnswersBySet({});
    setCheckedBySet({});
    setActiveBlank(0);
    setShowAnswerPanel(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F3F6FB] text-[#0F172A] flex flex-col pb-12 lg:pb-0">
      <GrammarTopBar
        currentSetIndex={currentSet}
        totalSets={GRAMMAR_SETS.length}
        overallCorrect={overallCorrect}
        totalQuestions={GRAMMAR_SETS.length * 10}
        onOpenSetPicker={() => setIsModalOpen(true)}
        onShuffle={handleShuffle}
        onResetAll={handleResetAll}
      />

      <main className="mx-auto w-full max-w-[1160px] flex-1 sm:px-6 sm:py-7">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Primary Practice Stage */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-8">
            <ClueBox
              shuffledWords={currentShuffledWords}
              userAnswers={currentUserAnswers}
              activeBlank={activeBlank}
              onPickWord={handlePickWord}
              onShuffle={handleShuffle}
            />

            <div className="px-3 sm:px-0">
              <PassageStage
                grammarSet={currentData}
                setIndex={currentSet}
                totalSets={GRAMMAR_SETS.length}
                userAnswers={currentUserAnswers}
                activeBlank={activeBlank}
                isChecked={!!checkedBySet[currentSet]}
                showAnswerPanel={showAnswerPanel}
                onBlankTap={handleBlankTap}
                onCheck={handleCheckSet}
                onToggleAnswerPanel={() => setShowAnswerPanel((prev) => !prev)}
                onClear={handleClearSet}
                onPrevSet={() => handleSelectSet(currentSet - 1)}
                onNextSet={() => handleSelectSet(currentSet + 1)}
              />
            </div>
          </div>

          {/* Desktop Right Control & 30-Set Navigator Deck */}
          <div className="hidden lg:col-span-4 lg:block">
            <SetSidebarDeck
              sets={GRAMMAR_SETS}
              currentSetIndex={currentSet}
              answersBySet={answersBySet}
              checkedBySet={checkedBySet}
              overallCorrect={overallCorrect}
              onSelectSet={handleSelectSet}
              onToggleAnswerPanel={() => setShowAnswerPanel((prev) => !prev)}
              onResetAll={handleResetAll}
            />
          </div>
        </div>
      </main>

      {/* Mobile Floating Eye Button */}
      <button
        type="button"
        onClick={() => setShowAnswerPanel((prev) => !prev)}
        aria-label={showAnswerPanel ? 'Hide actual answers' : 'Show actual answers'}
        title="Actual Answers"
        className="fixed right-4 bottom-10 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#15803D] text-white shadow-lg shadow-emerald-900/25 transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 lg:hidden"
      >
        {showAnswerPanel ? (
          <EyeOff className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Eye className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Mobile Bottom Bengali Instruction Bar */}
      <div className="font-bangla fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-xs px-3 py-1.5 text-center text-[12.5px] font-medium text-slate-700 lg:hidden">
        ফাঁকা ঘর ট্যাপ করে সিলেক্ট করো, তারপর ওপরের বক্স থেকে শব্দে ট্যাপ করো
      </div>

      {/* Desktop Footer */}
      <footer className="hidden border-t border-slate-200 bg-white py-5 lg:block">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-6 text-xs text-slate-500">
          <span>SSC 2027 · Part A - Grammar (30 Test Exam Sets · 300 Questions)</span>
          <span className="font-bangla">
            ফাঁকা ঘর ট্যাপ করে সিলেক্ট করো, তারপর ওপরের বক্স থেকে শব্দে ট্যাপ করো
          </span>
        </div>
      </footer>

      <SetPickerModal
        isOpen={isModalOpen}
        sets={GRAMMAR_SETS}
        currentSetIndex={currentSet}
        answersBySet={answersBySet}
        checkedBySet={checkedBySet}
        onSelectSet={handleSelectSet}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
