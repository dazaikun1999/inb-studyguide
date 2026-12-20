import { ChapterData, ChapterId, FlashcardItem, QuizQuestion, StudyTable } from '../types/study';
import { chapter1Data } from './chapter1';
import { chapter2Data } from './chapter2';
import { chapter3Data } from './chapter3';
import { chapter4Data } from './chapter4';

export const ALL_CHAPTERS: ChapterData[] = [
  chapter1Data,
  chapter2Data,
  chapter3Data,
  chapter4Data,
];

export const CHAPTER_MAP: Record<ChapterId, ChapterData> = {
  ch1: chapter1Data,
  ch2: chapter2Data,
  ch3: chapter3Data,
  ch4: chapter4Data,
};

export const ALL_TABLES: StudyTable[] = ALL_CHAPTERS.flatMap((ch) =>
  ch.sections.flatMap((sec) => sec.tables ?? [])
);

export const ALL_FLASHCARDS: FlashcardItem[] = ALL_CHAPTERS.flatMap((ch) => ch.flashcards);

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = ALL_CHAPTERS.flatMap((ch) => ch.quiz);

export const TOTAL_CONCEPTS_COUNT = ALL_CHAPTERS.reduce(
  (sum, ch) => sum + ch.sections.length,
  0
);
