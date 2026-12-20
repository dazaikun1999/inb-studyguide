import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { ALL_CHAPTERS, ALL_FLASHCARDS, ALL_QUIZ_QUESTIONS, CHAPTER_MAP } from '../data';
import { ChapterId } from '../types/study';

interface ExamPrepHubProps {
  onQuizComplete?: (score: number, total: number) => void;
}

export const ExamPrepHub: React.FC<ExamPrepHubProps> = ({ onQuizComplete }) => {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const flashcards = useMemo(() => {
    const base =
      chapterFilter === 'all'
        ? [...ALL_FLASHCARDS]
        : ALL_FLASHCARDS.filter((f) => f.chapterId === chapterFilter);
    if (shuffleSeed === 0) return base;
    // deterministic shuffle from seed
    const arr = [...base];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + shuffleSeed * 13) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [chapterFilter, shuffleSeed]);

  const quizQuestions = useMemo(
    () =>
      chapterFilter === 'all'
        ? ALL_QUIZ_QUESTIONS
        : ALL_QUIZ_QUESTIONS.filter((q) => q.chapterId === chapterFilter),
    [chapterFilter]
  );

  const currentCard = flashcards[cardIndex % Math.max(1, flashcards.length)];

  const correctCount = quizQuestions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleFilterChange = (next: ChapterId | 'all') => {
    setChapterFilter(next);
    setCardIndex(0);
    setIsFlipped(false);
    setAnswers({});
    setQuizSubmitted(false);
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    onQuizComplete?.(correctCount, quizQuestions.length);
  };

  const cardSurfaceClass =
    currentCard?.chapterId === 'ch1'
      ? 'bg-[#F7C6C7] dark:bg-[#3A2327]'
      : currentCard?.chapterId === 'ch2'
      ? 'bg-[#F6D7B0] dark:bg-[#382B1E]'
      : currentCard?.chapterId === 'ch3'
      ? 'bg-[#DDD4FC] dark:bg-[#28233D]'
      : 'bg-[#C6F1DA] dark:bg-[#1D352B]';

  return (
    <div className="flex flex-col gap-6 animate-rise-in">
      {/* Top Mode + Chapter Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B]">
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-sm'
                : 'text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
            }`}
          >
            3D Flashcards ({flashcards.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === 'quiz'
                ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-sm'
                : 'text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
            }`}
          >
            Graded MCQ Quiz ({quizQuestions.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#5C5852] dark:text-[#B9B3A9]'
            }`}
          >
            All Chapters
          </button>
          {ALL_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleFilterChange(ch.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                chapterFilter === ch.id
                  ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                  : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#5C5852] dark:text-[#B9B3A9]'
              }`}
            >
              {ch.theme.tabLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Flashcards Mode */}
      {mode === 'flashcards' && currentCard && (
        <div className="flex flex-col items-center gap-5">
          <div className="w-full max-w-2xl flex items-center justify-between text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
            <span className="tabular-nums">
              Card {cardIndex + 1} of {flashcards.length} ·{' '}
              {CHAPTER_MAP[currentCard.chapterId].theme.tabLabel}
            </span>
            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] hover:opacity-85 transition-opacity cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsFlipped((f) => !f)}
            className="w-full max-w-2xl h-[300px] perspective-1200 cursor-pointer focus-visible:outline-none"
            aria-label={isFlipped ? 'Show question side' : 'Flip card to show answer'}
          >
            <div
              className={`relative w-full h-full preserve-3d transition-transform duration-500 ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              {/* Front */}
              <div
                className={`absolute inset-0 backface-hidden rounded-3xl p-8 flex flex-col justify-between text-left shadow-sm ${cardSurfaceClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className="bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-3 py-1 text-xs font-semibold">
                    {currentCard.category}
                  </span>
                  <span className="text-xs font-semibold text-[#141413]/70 dark:text-[#F3EFE9]/75">
                    Question · Click to flip
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9] leading-snug text-balance">
                  {currentCard.front}
                </h3>
                <p className="text-xs text-[#141413]/70 dark:text-[#F3EFE9]/70">
                  {currentCard.hint ?? 'Recall exact figures, examples, and lecture definitions.'}
                </p>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] p-8 flex flex-col justify-between text-left shadow-md">
                <div className="flex items-center justify-between">
                  <span className="bg-white/15 dark:bg-black/10 rounded-full px-3 py-1 text-xs font-semibold">
                    Answer Key
                  </span>
                  <span className="text-xs opacity-70">Click to flip back</span>
                </div>
                <p className="text-base sm:text-lg leading-relaxed whitespace-pre-line font-medium tabular-nums">
                  {currentCard.back}
                </p>
                <p className="text-xs opacity-70">
                  {CHAPTER_MAP[currentCard.chapterId].theme.shortTitle}
                </p>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrevCard}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              className="px-6 py-2.5 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              {isFlipped ? 'Show Question' : 'Reveal Answer'}
            </button>
            <button
              type="button"
              onClick={handleNextCard}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Quiz Mode */}
      {mode === 'quiz' && (
        <div className="flex flex-col gap-5">
          {quizSubmitted && (
            <div className="rounded-3xl bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold opacity-75">Quiz Complete</p>
                <h3 className="font-display text-2xl font-bold tabular-nums">
                  You scored {correctCount} / {quizQuestions.length} (
                  {Math.round((correctCount / Math.max(1, quizQuestions.length)) * 100)}%)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setQuizSubmitted(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Quiz
              </button>
            </div>
          )}

          {quizQuestions.map((q, qIdx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-3xl bg-white dark:bg-[#1C2029] border border-black/[0.06] dark:border-white/[0.08] p-6 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
                      Question {qIdx + 1} · {CHAPTER_MAP[q.chapterId].theme.tabLabel}
                    </span>
                    <h4 className="font-display text-base sm:text-lg font-bold text-[#141413] dark:text-[#F3EFE9] mt-1">
                      {q.question}
                    </h4>
                  </div>
                  {quizSubmitted && (
                    <span
                      className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                        isCorrect
                          ? 'bg-[#E6FAEF] dark:bg-[#1D352B] text-[#1B6B44] dark:text-[#7BD0A2]'
                          : 'bg-[#FDECEC] dark:bg-[#3A2327] text-[#A34248] dark:text-[#E29094]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> Review
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    let optionStyle =
                      'bg-[#FAF8F5] dark:bg-[#242934] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#F2EDE6] dark:hover:bg-[#2D3341]';
                    if (!quizSubmitted && selected) {
                      optionStyle =
                        'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]';
                    } else if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        optionStyle =
                          'bg-[#C6F1DA] dark:bg-[#1D352B] text-[#141413] dark:text-[#E6FAEF] ring-1 ring-[#258758]';
                      } else if (selected && optIdx !== q.correctIndex) {
                        optionStyle =
                          'bg-[#F7C6C7] dark:bg-[#3A2327] text-[#141413] dark:text-[#FDECEC] ring-1 ring-[#C95A60]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${optionStyle}`}
                      >
                        <span className="font-mono text-xs opacity-65 mr-2">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="rounded-2xl bg-[#F2EDE6] dark:bg-[#232833] p-4 text-xs text-[#3A3733] dark:text-[#EAE3D9] leading-relaxed">
                    <span className="font-bold text-[#141413] dark:text-[#F3EFE9] mr-1">
                      Explanation:
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          {!quizSubmitted && (
            <div className="flex items-center justify-between gap-4 pt-2">
              <span className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399] tabular-nums">
                {Object.keys(answers).length} of {quizQuestions.length} answered
              </span>
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="px-6 py-3 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                Grade Quiz
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
