import React from 'react';
import {
  ArrowRight,
  Bookmark,
  Compass,
  Globe2,
  Scale,
  Star,
  Target,
} from 'lucide-react';
import { ALL_CHAPTERS, TOTAL_CONCEPTS_COUNT } from '../data';
import { BookmarkItem, ChapterId } from '../types/study';

interface ChaptersMenuViewProps {
  masteredIds: string[];
  bookmarks: BookmarkItem[];
  onSelectChapter: (chapterId: ChapterId) => void;
  onBrowseAllSections: () => void;
}

const CHAPTER_ICONS: Record<ChapterId, React.ComponentType<{ className?: string }>> = {
  ch1: Compass,
  ch2: Scale,
  ch3: Globe2,
  ch4: Target,
};

const CHAPTER_CARD_STYLES: Record<ChapterId, string> = {
  ch1: 'bg-[#F7C6C7] dark:bg-[#3A2327]',
  ch2: 'bg-[#F6D7B0] dark:bg-[#382B1E]',
  ch3: 'bg-[#DDD4FC] dark:bg-[#28233D]',
  ch4: 'bg-[#C6F1DA] dark:bg-[#1D352B]',
};

const CHAPTER_SUMMARIES: Record<ChapterId, string> = {
  ch1: 'Three expansion decisions, five entry modes, licensing vs franchising, Unilever Bangladesh & WOS acquisitions.',
  ch2: 'All nine trade instruments from tariffs and quotas to sanctions, plus Bangladesh cases and MNC responses.',
  ch3: 'WTO, IMF, World Bank, UN, five integration levels, and full breakdowns of USMCA, EU (27), BRICS & RCEP (15).',
  ch4: 'Enterprise valuation drivers, cost vs local pressures, the 2×2 strategy matrix, and EPRG managerial mindsets.',
};

export const ChaptersMenuView: React.FC<ChaptersMenuViewProps> = ({
  masteredIds,
  bookmarks,
  onSelectChapter,
  onBrowseAllSections,
}) => {
  const masteredSet = new Set(masteredIds);
  const totalMastered = masteredIds.length;
  const overallPercent = Math.round(
    (totalMastered / Math.max(1, TOTAL_CONCEPTS_COUNT)) * 100
  );

  return (
    <section
      aria-label="Chapters overview card menu"
      className="flex flex-col gap-6"
    >
      {/* Header with overall course mastery */}
      <div className="rounded-3xl bg-[#F2EDE6] dark:bg-[#181B22] border border-black/[0.04] dark:border-white/[0.06] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-rise-in">
        <div>
          <p className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
            Your Study Modules
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141413] dark:text-[#F3EFE9] mt-0.5">
            Choose a Chapter to Study
          </h2>
        </div>

        <div className="flex flex-col sm:items-end gap-2 min-w-[220px]">
          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-[#141413] dark:text-[#F3EFE9] tabular-nums">
            <span>
              {totalMastered} / {TOTAL_CONCEPTS_COUNT} sections mastered
            </span>
            <span className="rounded-full bg-white dark:bg-[#232730] px-2.5 py-0.5 shadow-xs">
              {overallPercent}%
            </span>
          </div>
          <div className="h-2 w-full sm:w-56 rounded-full bg-black/[0.08] dark:bg-white/[0.1] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#141413] dark:bg-[#F3EFE9] transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2x2 Large Rounded Pastel Chapter Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {ALL_CHAPTERS.map((ch, idx) => {
          const Icon = CHAPTER_ICONS[ch.id];
          const sectionCount = ch.sections.length;
          const tableCount = ch.sections.reduce(
            (acc, s) => acc + (s.tables?.length ?? 0),
            0
          );
          const doneCount = ch.sections.filter((s) => masteredSet.has(s.id)).length;
          const pct = Math.round((doneCount / Math.max(1, sectionCount)) * 100);
          const bookmarkCount = bookmarks.filter((b) => b.chapterId === ch.id).length;

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              style={{
                animationDelay: `${idx * 70}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`group animate-rise-in rounded-3xl p-6 sm:p-7 text-left flex flex-col justify-between min-h-[248px] border border-black/[0.04] dark:border-white/[0.06] shadow-xs hover:-translate-y-1 hover:shadow-lg active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${CHAPTER_CARD_STYLES[ch.id]}`}
            >
              {/* Top Row: Floating White Pill Tags */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full pl-1.5 pr-3.5 py-1 text-xs font-semibold shadow-sm">
                  <span className="w-6 h-6 rounded-full bg-[#F2EDE6] dark:bg-[#232730] flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span>Chapter 0{idx + 1}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{pct > 0 ? `${pct}% Mastered` : `${tableCount} Tables`}</span>
                </span>
              </div>

              {/* Middle: Bold Editorial Title & Summary */}
              <div className="my-6">
                <h3 className="font-display text-xl sm:text-[23px] font-bold tracking-tight text-[#141413] dark:text-[#F3EFE9] leading-[1.2] text-balance">
                  {ch.theme.title}
                </h3>
                <p className="text-sm text-[#141413]/75 dark:text-[#F3EFE9]/80 mt-2.5 leading-relaxed line-clamp-2">
                  {CHAPTER_SUMMARIES[ch.id]}
                </p>
              </div>

              {/* Bottom: Meta Counts, Progress Bar, Open Chapter Indicator */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#141413]/75 dark:text-[#F3EFE9]/80 tabular-nums">
                  <div className="flex items-center gap-3">
                    <span>{sectionCount} sections</span>
                    <span aria-hidden="true">·</span>
                    <span>{tableCount} tables</span>
                    {bookmarkCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Bookmark className="w-3 h-3 fill-current" />
                          {bookmarkCount} saved
                        </span>
                      </>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[#141413] dark:text-[#F3EFE9] group-hover:translate-x-0.5 transition-transform">
                    Open Chapter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-white/65 dark:bg-black/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#141413] dark:bg-[#F3EFE9] transition-all duration-500"
                    style={{ width: `${Math.max(doneCount > 0 ? 6 : 0, pct)}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Secondary Action to jump to full cross-chapter scrollable study stream */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#5C5852] dark:text-[#A9A399]">
          Select any card above to open its complete concepts, tables, examples, and notes.
        </p>
        <button
          type="button"
          onClick={onBrowseAllSections}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold hover:bg-[#E7E0D6] dark:hover:bg-[#272C36] transition-colors cursor-pointer"
        >
          Search &amp; browse all 4 chapters together
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
};
