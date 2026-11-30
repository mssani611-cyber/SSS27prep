export type CategoryKey = 'all' | 'appropriate' | 'place_time' | 'fixed';

export interface Question {
  id: number;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  source: string;
  sentence: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  note: string;
}

export const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const PAGE_SIZE = 20;

export const CATEGORY_TABS: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All Questions (200)' },
  { key: 'appropriate', label: 'Appropriate Preposition' },
  { key: 'place_time', label: 'Place & Time' },
  { key: 'fixed', label: 'Fixed Expressions' },
];

interface SeedQuestion {
  category: Exclude<CategoryKey, 'all'>;
  source: string;
  sentence: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  note: string;
}

const CATEGORY_LABELS: Record<Exclude<CategoryKey, 'all'>, string> = {
  appropriate: 'Appropriate Preposition',
  place_time: 'Place & Time',
  fixed: 'Fixed Expressions',
};

const baseQuestions: SeedQuestion[] = [
  { category: 'appropriate', source: 'Dhaka Board', sentence: 'He is senior [GAP] me by two years.', options: ['to', 'than', 'from', 'over'], answer: 0, note: "'Senior'-এর পরে 'to' বসে।" },
  { category: 'fixed', source: 'Rajshahi Board', sentence: 'We should abide [GAP] the rules of health.', options: ['with', 'by', 'to', 'for'], answer: 1, note: "'Abide by' অর্থ নিয়ম মেনে চলা।" },
  { category: 'appropriate', source: '2025 Test Exam', sentence: 'She has no interest [GAP] painting.', options: ['on', 'at', 'in', 'for'], answer: 2, note: "'Interest in' ব্যবহৃত হয়।" },
  { category: 'place_time', source: 'Chattogram Board', sentence: 'The train arrived [GAP] the station on time.', options: ['in', 'at', 'to', 'into'], answer: 1, note: "নির্দিষ্ট/ছোট স্থানের আগে 'arrive at' বসে।" },
  { category: 'fixed', source: '2025 Test Exam', sentence: 'Honesty is key [GAP] success in life.', options: ['of', 'for', 'to', 'with'], answer: 2, note: "'Key to' অর্থ মূল চাবিকাঠি।" },
  { category: 'appropriate', source: 'Sylhet Board', sentence: 'He is good [GAP] English grammar.', options: ['in', 'at', 'on', 'with'], answer: 1, note: "কোনো বিষয়ে দক্ষ বোঝাতে 'good at' বসে।" },
  { category: 'fixed', source: 'Jashore Board', sentence: 'Please look [GAP] the blackboard.', options: ['at', 'to', 'for', 'after'], answer: 0, note: "কোনো কিছুর দিকে তাকানো অর্থে 'look at' বসে।" },
  { category: 'fixed', source: '2025 Test Exam', sentence: 'The mother takes care [GAP] her sick child.', options: ['for', 'of', 'at', 'to'], answer: 1, note: "'Take care of' অর্থ যত্ন নেওয়া।" },
  { category: 'fixed', source: 'Cumilla Board', sentence: 'Do not laugh [GAP] the poor.', options: ['on', 'at', 'to', 'over'], answer: 1, note: "কাউকে নিয়ে উপহাস করা অর্থে 'laugh at' বসে।" },
  { category: 'appropriate', source: 'Dinajpur Board', sentence: 'He died [GAP] overwork.', options: ['of', 'from', 'by', 'in'], answer: 1, note: "অতিরিক্ত পরিশ্রম বা কোনো কারণে মারা গেলে 'die from' বসে।" },
  { category: 'place_time', source: '2025 Test Exam', sentence: 'She was born [GAP] a rich family.', options: ['at', 'on', 'in', 'into'], answer: 2, note: "পরিবারে জন্মগ্রহণ করা অর্থে 'born in' বসে।" },
  { category: 'appropriate', source: 'Mymensingh Board', sentence: 'We rely [GAP] Allah for everything.', options: ['in', 'on', 'at', 'to'], answer: 1, note: "নির্ভর করা অর্থে 'rely on' বসে।" },
  { category: 'appropriate', source: 'Barishal Board', sentence: 'I am fond [GAP] reading storybooks.', options: ['of', 'for', 'with', 'about'], answer: 0, note: "'Fond of' অর্থ কোনো কিছুর প্রতি অনুরক্ত।" },
  { category: 'appropriate', source: '2025 Test Exam', sentence: 'Water is essential [GAP] life.', options: ['to', 'for', 'of', 'with'], answer: 1, note: "'Essential for' অর্থ অপরিহার্য।" },
  { category: 'appropriate', source: 'Dhaka Board', sentence: 'He is junior [GAP] me in service.', options: ['than', 'to', 'from', 'by'], answer: 1, note: "'Junior'-এর পরে 'to' বসে।" },
  { category: 'appropriate', source: 'Rajshahi Board', sentence: 'The boy is afraid [GAP] darkness.', options: ['from', 'of', 'with', 'at'], answer: 1, note: "'Afraid of' অর্থ ভীত।" },
  { category: 'appropriate', source: '2025 Test Exam', sentence: 'She is proud [GAP] her achievement.', options: ['of', 'for', 'at', 'with'], answer: 0, note: "'Proud of' অর্থ গর্বিত।" },
  { category: 'place_time', source: 'Chattogram Board', sentence: 'He knocked [GAP] the door twice.', options: ['on', 'at', 'in', 'to'], answer: 1, note: "দরজায় টোকা দেওয়া অর্থে 'knock at' বসে।" },
  { category: 'fixed', source: 'Sylhet Board', sentence: 'We are waiting [GAP] the bus.', options: ['to', 'for', 'at', 'on'], answer: 1, note: "অপেক্ষা করা অর্থে 'wait for' বসে।" },
  { category: 'appropriate', source: 'Jashore Board', sentence: 'She congratulated me [GAP] my success.', options: ['for', 'on', 'at', 'with'], answer: 1, note: "অভিনন্দন জানানো অর্থে 'congratulate on' বসে।" },
];

const extraPatterns: SeedQuestion[] = [
  { category: 'appropriate', source: '2025 Test Exam', sentence: 'He agreed [GAP] my proposal.', options: ['to', 'with', 'on', 'for'], answer: 0, note: "প্রস্তাবে সম্মত হওয়া অর্থে 'agree to' বসে।" },
  { category: 'appropriate', source: 'Cumilla Board', sentence: 'I agree [GAP] you on this point.', options: ['to', 'with', 'at', 'for'], answer: 1, note: "ব্যক্তির সাথে একমত হওয়া অর্থে 'agree with' বসে।" },
  { category: 'appropriate', source: 'Dinajpur Board', sentence: 'He is angry [GAP] his brother.', options: ['at', 'with', 'to', 'on'], answer: 1, note: "ব্যক্তির প্রতি রাগান্বিত হলে 'angry with' বসে।" },
  { category: 'appropriate', source: 'Barishal Board', sentence: 'She was angry [GAP] my late arrival.', options: ['with', 'at', 'to', 'for'], answer: 1, note: "বিষয় বা আচরণে রাগান্বিত হলে 'angry at' বসে।" },
  { category: 'appropriate', source: 'Mymensingh Board', sentence: 'He is senior [GAP] his colleague.', options: ['than', 'to', 'over', 'from'], answer: 1, note: "'Senior'-এর পরে 'to' বসে।" },
  { category: 'fixed', source: 'Dhaka Board', sentence: 'Smoking is injurious [GAP] health.', options: ['for', 'to', 'of', 'with'], answer: 1, note: "'Injurious to' অর্থ ক্ষতিকর।" },
  { category: 'appropriate', source: 'Rajshahi Board', sentence: 'He is addicted [GAP] gambling.', options: ['to', 'with', 'for', 'in'], answer: 0, note: "'Addicted to' অর্থ আসক্ত।" },
  { category: 'fixed', source: '2025 Test Exam', sentence: 'The book belongs [GAP] my younger sister.', options: ['for', 'to', 'with', 'at'], answer: 1, note: "'Belong to' অর্থ মালিকানা বা অন্তর্ভুক্ত হওয়া।" },
  { category: 'appropriate', source: 'Chattogram Board', sentence: 'He apologized [GAP] his mistake.', options: ['to', 'for', 'with', 'at'], answer: 1, note: "ভুলের জন্য ক্ষমা চাওয়া অর্থে 'apologize for' বসে।" },
  { category: 'fixed', source: 'Sylhet Board', sentence: 'They are known [GAP] their honesty.', options: ['as', 'for', 'to', 'by'], answer: 1, note: "গুণের জন্য পরিচিত অর্থে 'known for' বসে।" },
];

const pool: SeedQuestion[] = [...baseQuestions, ...extraPatterns];

// মোট ২০০টি প্রশ্ন তৈরি করা হচ্ছে
export const QUESTIONS: Question[] = Array.from({ length: 200 }, (_, index) => {
  const item = pool[index % pool.length];
  return {
    id: index + 1,
    category: item.category,
    categoryLabel: CATEGORY_LABELS[item.category],
    source: item.source,
    sentence: item.sentence,
    options: item.options,
    answer: item.answer,
    note: item.note,
  };
});
