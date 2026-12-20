import React from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Flag,
  GraduationCap,
  Lightbulb,
  MessageSquareText,
  Sparkles,
  Star,
} from 'lucide-react';
import { Callout, StudySection, StudyTable } from '../types/study';
import { CHAPTER_MAP } from '../data';
import { highlightText, StudyTableView } from './StudyTableView';

interface SectionCardProps {
  section: StudySection;
  isExpanded: boolean;
  onToggleExpand: () => void;
  isMastered: boolean;
  onToggleMastered: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  bookmarkedTableIds: Set<string>;
  onToggleTableBookmark: (table: StudyTable) => void;
  searchQuery?: string;
}

const CALLOUT_STYLES: Record<
  Callout['kind'],
  { label: string; bg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  definition: {
    label: 'Definition',
    bg: 'bg-[#F0ECFE] dark:bg-[#28233D] text-[#4E38A1] dark:text-[#C5B8F5]',
    icon: BookOpen,
  },
  example: {
    label: 'Example',
    bg: 'bg-[#FEF2E2] dark:bg-[#382B1E] text-[#8E5718] dark:text-[#E8B87E]',
    icon: Lightbulb,
  },
  bangladesh: {
    label: 'Bangladesh Case',
    bg: 'bg-[#E6FAEF] dark:bg-[#1D352B] text-[#186A43] dark:text-[#7BD0A2]',
    icon: Flag,
  },
  'teachers-note': {
    label: "Teacher's Note",
    bg: 'bg-[#FDECEC] dark:bg-[#3A2327] text-[#9E3D43] dark:text-[#E29094]',
    icon: MessageSquareText,
  },
  'exam-tip': {
    label: 'Exam Takeaway',
    bg: 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]',
    icon: GraduationCap,
  },
  insight: {
    label: 'MBA Insight',
    bg: 'bg-[#F0ECFE] dark:bg-[#28233D] text-[#4E38A1] dark:text-[#C5B8F5]',
    icon: Sparkles,
  },
};

export const SectionCard: React.FC<SectionCardProps> = ({
  section,
  isExpanded,
  onToggleExpand,
  isMastered,
  onToggleMastered,
  isBookmarked,
  onToggleBookmark,
  bookmarkedTableIds,
  onToggleTableBookmark,
  searchQuery,
}) => {
  const chTheme = CHAPTER_MAP[section.chapterId].theme;

  const softCardBg =
    section.chapterId === 'ch1'
      ? 'bg-[#FDECEC] dark:bg-[#2C1C1F]'
      : section.chapterId === 'ch2'
      ? 'bg-[#FEF2E2] dark:bg-[#2B2218]'
      : section.chapterId === 'ch3'
      ? 'bg-[#F0ECFE] dark:bg-[#221E33]'
      : 'bg-[#E6FAEF] dark:bg-[#182B23]';

  return (
    <article
      id={section.id}
      className={`print-card w-full min-w-0 overflow-hidden rounded-3xl transition-all duration-200 border border-black/[0.04] dark:border-white/[0.06] ${
        isExpanded
          ? 'bg-white dark:bg-[#171A22] shadow-sm'
          : `${softCardBg} hover:brightness-[0.985]`
      }`}
    >
      {/* Header Row (Always clickable accordion trigger) */}
      <div className="p-5 sm:p-6 flex flex-col gap-3 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {section.kicker && (
              <span className="text-xs font-semibold text-[#5C5852] dark:text-[#B9B3A9]">
                {section.kicker}
              </span>
            )}
            <span className="text-xs text-[#5C5852]/60 dark:text-[#B9B3A9]/50">·</span>
            <span className="text-xs font-medium text-[#5C5852] dark:text-[#B9B3A9]">
              {chTheme.tabLabel}
            </span>
            {section.examPriority && (
              <span className="inline-flex items-center gap-1 bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                Exam Priority
              </span>
            )}
            {section.isBangladeshRelated && (
              <span className="inline-flex items-center gap-1 bg-white dark:bg-[#141413] text-[#186A43] dark:text-[#7BD0A2] rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm">
                Bangladesh Case
              </span>
            )}
            {section.tables && section.tables.length > 0 && (
              <span className="inline-flex items-center bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm tabular-nums">
                {section.tables.length} {section.tables.length === 1 ? 'Table' : 'Tables'}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
            <button
              type="button"
              onClick={onToggleMastered}
              aria-label={isMastered ? 'Unmark mastered' : 'Mark mastered'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                isMastered
                  ? 'bg-[#258758] text-white'
                  : 'bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] shadow-xs hover:bg-[#141413] hover:text-white dark:hover:bg-[#F3EFE9] dark:hover:text-[#141413]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {isMastered ? 'Mastered' : 'Mark Mastered'}
            </button>

            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark section'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                  : 'bg-white dark:bg-[#232730] text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9] shadow-xs'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? 'Collapse section' : 'Expand section'}
              className="w-8 h-8 rounded-full bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] flex items-center justify-center shadow-xs hover:opacity-85 cursor-pointer"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleExpand}
          className="text-left group cursor-pointer focus-visible:outline-none"
        >
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#141413] dark:text-[#F3EFE9] group-hover:opacity-80 transition-opacity leading-snug">
            {highlightText(section.title, searchQuery)}
          </h3>
          <p className="text-sm text-[#5C5852] dark:text-[#B9B3A9] mt-1 leading-relaxed">
            {highlightText(section.summary, searchQuery)}
          </p>
        </button>
      </div>

      {/* Expanded Body */}
      {isExpanded && (
        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-col gap-5 min-w-0">
          {/* Paragraphs */}
          {section.paragraphs && section.paragraphs.length > 0 && (
            <div className="space-y-3 pt-4 text-[14.5px] leading-[1.7] text-[#2B2926] dark:text-[#E2DDD5] max-w-[78ch]">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{highlightText(p, searchQuery)}</p>
              ))}
            </div>
          )}

          {/* Numbered List */}
          {section.numberedList && section.numberedList.length > 0 && (
            <ol className="space-y-2 rounded-2xl bg-[#FAF8F5] dark:bg-[#20242E] p-4 sm:p-5">
              {section.numberedList.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#141413] dark:text-[#F3EFE9] leading-relaxed"
                >
                  <span className="w-6 h-6 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{highlightText(item, searchQuery)}</span>
                </li>
              ))}
            </ol>
          )}

          {/* Key-Value Facts Grid */}
          {section.facts && section.facts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {section.facts.map((fact, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FAF8F5] dark:bg-[#20242E] p-4"
                >
                  <p className="text-[11px] font-semibold text-[#5C5852] dark:text-[#A9A399] mb-1">
                    {fact.label}
                  </p>
                  <p className="text-[13.5px] font-semibold text-[#141413] dark:text-[#F3EFE9] leading-relaxed tabular-nums">
                    {highlightText(fact.value, searchQuery)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Bullet Groups (Advantages, Disadvantages, Lists, Mechanisms) */}
          {section.bulletGroups && section.bulletGroups.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section.bulletGroups.map((group, idx) => {
                const bg =
                  group.tone === 'positive'
                    ? 'bg-[#E6FAEF] dark:bg-[#1A2E25]'
                    : group.tone === 'negative'
                    ? 'bg-[#FDECEC] dark:bg-[#311F23]'
                    : group.tone === 'accent'
                    ? 'bg-[#F0ECFE] dark:bg-[#242038]'
                    : 'bg-[#FAF8F5] dark:bg-[#20242E]';
                const headingColor =
                  group.tone === 'positive'
                    ? 'text-[#186A43] dark:text-[#7BD0A2]'
                    : group.tone === 'negative'
                    ? 'text-[#9E3D43] dark:text-[#E29094]'
                    : group.tone === 'accent'
                    ? 'text-[#5A42AD] dark:text-[#C5B8F5]'
                    : 'text-[#141413] dark:text-[#F3EFE9]';
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-4 sm:p-5 ${bg} ${
                      section.bulletGroups!.length === 1 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <h4 className={`font-display text-sm font-bold mb-2.5 ${headingColor}`}>
                      {group.label}
                    </h4>
                    <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#2B2926] dark:text-[#E2DDD5]">
                      {group.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                          <span>{highlightText(item, searchQuery)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          {/* Embedded Responsive Tables */}
          {section.tables && section.tables.length > 0 && (
            <div className="flex flex-col gap-4 w-full min-w-0">
              {section.tables.map((tbl) => (
                <StudyTableView
                  key={tbl.id}
                  table={tbl}
                  isBookmarked={bookmarkedTableIds.has(tbl.id)}
                  onToggleBookmark={onToggleTableBookmark}
                  highlightQuery={searchQuery}
                />
              ))}
            </div>
          )}

          {/* Case Discussions (Chapter 2 Q1-Q3) */}
          {section.caseDiscussions && section.caseDiscussions.length > 0 && (
            <div className="flex flex-col gap-4">
              {section.caseDiscussions.map((cd) => (
                <div
                  key={cd.id}
                  className="rounded-2xl bg-[#FAF8F5] dark:bg-[#20242E] p-5 border border-black/[0.05] dark:border-white/[0.07]"
                >
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#141413] dark:text-[#F3EFE9] mb-2">
                    {highlightText(cd.question, searchQuery)}
                  </h4>
                  <p className="text-[13.5px] leading-relaxed text-[#2B2926] dark:text-[#E2DDD5]">
                    <strong className="text-[#141413] dark:text-[#F3EFE9]">Answer: </strong>
                    {highlightText(cd.answer, searchQuery)}
                  </p>
                  {cd.bullets && (
                    <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-[#2B2926] dark:text-[#E2DDD5]">
                      {cd.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C27D2C] dark:bg-[#E2B074] shrink-0" />
                          <span>{highlightText(b, searchQuery)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {cd.example && (
                    <p className="mt-3 text-xs bg-[#FEF2E2] dark:bg-[#382B1E] text-[#7D4B12] dark:text-[#E8B87E] rounded-xl p-3 leading-relaxed">
                      <strong>Example: </strong>
                      {highlightText(cd.example, searchQuery)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Callouts */}
          {section.callouts && section.callouts.length > 0 && (
            <div className="flex flex-col gap-3">
              {section.callouts.map((co) => {
                const style = CALLOUT_STYLES[co.kind];
                const Icon = style.icon;
                return (
                  <div
                    key={co.id}
                    className={`rounded-2xl p-4 sm:p-5 ${style.bg}`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-bold">{co.title}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed opacity-95">
                      {highlightText(co.content, searchQuery)}
                    </p>
                    {co.bullets && co.bullets.length > 0 && (
                      <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed">
                        {co.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current opacity-65 shrink-0" />
                            <span>{highlightText(b, searchQuery)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </article>
  );
};
