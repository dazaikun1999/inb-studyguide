import React from 'react';
import { Bookmark, Star } from 'lucide-react';
import { StudyTable } from '../types/study';
import { CHAPTER_MAP } from '../data';

interface StudyTableViewProps {
  table: StudyTable;
  isBookmarked: boolean;
  onToggleBookmark: (table: StudyTable) => void;
  highlightQuery?: string;
}

export function highlightText(text: string, query?: string): React.ReactNode {
  if (!query || !query.trim()) return text;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark key={idx} className="study-highlight">
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const StudyTableView: React.FC<StudyTableViewProps> = ({
  table,
  isBookmarked,
  onToggleBookmark,
  highlightQuery,
}) => {
  const chapterTheme = CHAPTER_MAP[table.chapterId].theme;

  const headerBgClass =
    table.chapterId === 'ch1'
      ? 'bg-[#F7C6C7]/60 dark:bg-[#3A2327]'
      : table.chapterId === 'ch2'
      ? 'bg-[#F6D7B0]/60 dark:bg-[#382B1E]'
      : table.chapterId === 'ch3'
      ? 'bg-[#DDD4FC]/60 dark:bg-[#28233D]'
      : 'bg-[#C6F1DA]/60 dark:bg-[#1D352B]';

  const isMandatoryGlobalOrgs = table.id === 'ch3-table-mandatory-orgs';

  return (
    <div
      id={table.id}
      className={`print-card w-full min-w-0 rounded-2xl bg-white dark:bg-[#1C2029] overflow-hidden shadow-xs ${
        isMandatoryGlobalOrgs
          ? 'border-2 border-[#C27D2C]/55 dark:border-[#E2B074]/55 shadow-sm'
          : 'border border-black/[0.06] dark:border-white/[0.08]'
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08] ${
          isMandatoryGlobalOrgs ? 'bg-[#FEF2E2]/55 dark:bg-[#382B1E]/55' : ''
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-sm font-bold text-[#141413] dark:text-[#F3EFE9]">
              {highlightText(table.title, highlightQuery)}
            </h4>
            {isMandatoryGlobalOrgs ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C27D2C] dark:bg-[#E2B074] text-white dark:text-[#141413] px-2.5 py-0.5 text-[11px] font-bold shadow-xs">
                🔥 High-Priority Exam Table
              </span>
            ) : (
              table.isMandatoryExam && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2E2] dark:bg-[#382B1E] text-[#8E5718] dark:text-[#E2B074] px-2.5 py-0.5 text-[11px] font-semibold">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  Exam Priority
                </span>
              )
            )}
          </div>
          {table.subtitle && (
            <p className="text-xs text-[#5C5852] dark:text-[#C5BFAF] mt-1 font-medium">
              {table.subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 no-print shrink-0">
          <span className="text-[11px] font-medium text-[#5C5852] dark:text-[#A9A399]">
            {chapterTheme.tabLabel}
          </span>
          <button
            type="button"
            onClick={() => onToggleBookmark(table)}
            aria-label={isBookmarked ? 'Remove table bookmark' : 'Bookmark table'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                : 'bg-[#F2EDE6] dark:bg-[#272C36] text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto custom-scroll">
        <table className="w-full text-left border-collapse text-[13px] tabular-nums">
          <thead>
            <tr className={headerBgClass}>
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-4 py-2.5 font-display font-semibold text-[#141413] dark:text-[#F3EFE9] border-b border-black/[0.06] dark:border-white/[0.08] whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b last:border-b-0 border-black/[0.05] dark:border-white/[0.06] hover:bg-[#FAF8F5] dark:hover:bg-[#232833] transition-colors"
              >
                {row.map((cell, cIdx) => {
                  const colonIdx = isMandatoryGlobalOrgs && cIdx > 0 ? cell.indexOf(':') : -1;
                  return (
                    <td
                      key={cIdx}
                      className={`px-4 py-2.5 align-top leading-relaxed ${
                        cIdx === 0
                          ? 'font-semibold text-[#141413] dark:text-[#F3EFE9] min-w-[140px]'
                          : 'text-[#3A3733] dark:text-[#D5CFC6]'
                      }`}
                    >
                      {colonIdx > 0 ? (
                        <>
                          <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                            {highlightText(cell.slice(0, colonIdx + 1), highlightQuery)}
                          </strong>
                          {highlightText(cell.slice(colonIdx + 1), highlightQuery)}
                        </>
                      ) : (
                        highlightText(cell, highlightQuery)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
