import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  FileText,
  Printer,
  Table2,
  X,
} from 'lucide-react';
import { ALL_CHAPTERS, CHAPTER_MAP } from '../data';
import { ChapterId } from '../types/study';
import {
  buildExportDataset,
  downloadPrintReadyHtml,
  ExportScope,
} from '../utils/exportStudySheet';

interface PrintExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeChapterTab: ChapterId | 'all';
  onPrintDirectly: (scope: ExportScope, chapterId: ChapterId) => void;
  onDownloadSuccess: (filename: string) => void;
}

export const PrintExportModal: React.FC<PrintExportModalProps> = ({
  isOpen,
  onClose,
  activeChapterTab,
  onPrintDirectly,
  onDownloadSuccess,
}) => {
  const defaultChapter: ChapterId =
    activeChapterTab === 'all' ? 'ch1' : activeChapterTab;

  const [scope, setScope] = useState<ExportScope>(
    activeChapterTab === 'all' ? 'all' : 'current'
  );
  const [selectedChapterId, setSelectedChapterId] =
    useState<ChapterId>(defaultChapter);
  const [isDownloading, setIsDownloading] = useState(false);

  // Sync defaults each time modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedChapterId(activeChapterTab === 'all' ? 'ch1' : activeChapterTab);
      setScope(activeChapterTab === 'all' ? 'all' : 'current');
    }
  }, [isOpen, activeChapterTab]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const dataset = useMemo(
    () => buildExportDataset(scope, selectedChapterId),
    [scope, selectedChapterId]
  );

  if (!isOpen) return null;

  const handleDownload = () => {
    setIsDownloading(true);
    try {
      downloadPrintReadyHtml(dataset);
      onDownloadSuccess(dataset.filename);
    } finally {
      window.setTimeout(() => setIsDownloading(false), 350);
    }
  };

  const SCOPE_OPTIONS: {
    id: ExportScope;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'current',
      title: 'Current Chapter Only',
      desc: CHAPTER_MAP[selectedChapterId].theme.shortTitle,
      icon: FileText,
    },
    {
      id: 'all',
      title: 'All 4 Chapters (Complete Guide)',
      desc: 'Every concept, table, case & example',
      icon: BookOpen,
    },
    {
      id: 'cram',
      title: 'Exam Tables & Teacher’s Notes',
      desc: 'High-yield cram sheet for fast revision',
      icon: Table2,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-export-title"
      className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] rounded-3xl bg-[#FAF8F5] dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.1] shadow-2xl flex flex-col overflow-hidden animate-rise-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="print-export-title"
              className="font-display text-lg sm:text-xl font-bold text-[#141413] dark:text-[#F3EFE9]"
            >
              Print &amp; Export Study Sheet
            </h2>
            <p className="text-xs text-[#5C5852] dark:text-[#A9A399] mt-0.5 tabular-nums">
              Live ink-friendly preview · {dataset.totalSections} sections ·{' '}
              {dataset.totalTables} tables · {dataset.totalNotes} exam/teacher notes
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close print and export modal"
            className="w-9 h-9 rounded-full bg-[#F2EDE6] dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope Selector Controls */}
        <div className="px-5 sm:px-7 py-4 bg-[#F2EDE6]/70 dark:bg-[#14171D] border-b border-black/[0.06] dark:border-white/[0.06] shrink-0 flex flex-col gap-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {SCOPE_OPTIONS.map(({ id, title, desc, icon: Icon }) => {
              const active = scope === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScope(id)}
                  className={`rounded-2xl px-4 py-3 text-left flex items-start gap-3 transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] border-[#141413] dark:border-[#F3EFE9] shadow-sm'
                      : 'bg-white dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] border-black/[0.06] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/25'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      active
                        ? 'bg-white/15 dark:bg-black/10'
                        : 'bg-[#F2EDE6] dark:bg-[#282D38]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug">{title}</div>
                    <div
                      className={`text-[11px] mt-0.5 truncate ${
                        active ? 'opacity-80' : 'text-[#5C5852] dark:text-[#A9A399]'
                      }`}
                    >
                      {desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {scope === 'current' && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
                Chapter:
              </span>
              {ALL_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedChapterId(ch.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedChapterId === ch.id
                      ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                      : 'bg-white dark:bg-[#232730] text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
                  }`}
                >
                  {ch.theme.tabLabel}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Ink-Friendly Live Paper Preview */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scroll p-4 sm:p-6 bg-[#EAE5DD] dark:bg-[#101216]">
          <div className="max-w-[780px] mx-auto bg-white text-[#141413] rounded-xl shadow-md border border-black/10 p-6 sm:p-8 space-y-6">
            <div className="border-b-2 border-[#141413] pb-4">
              <p className="text-[11px] font-semibold text-[#5C5852] uppercase tracking-wider">
                Live Print Preview · Ink-Friendly White Layout
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141413] mt-1">
                {dataset.title}
              </h3>
              <p className="text-xs text-[#4F4B46] mt-1">{dataset.subtitle}</p>
            </div>

            {dataset.chapters.map(({ chapter, sections }) => (
              <div key={chapter.id} className="space-y-4">
                <div className="border-b border-[#D4D1CB] pb-2">
                  <p className="text-[10.5px] font-bold uppercase tracking-wide text-[#5C5852]">
                    {chapter.theme.lectureRef}
                  </p>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#141413]">
                    {chapter.theme.title}
                  </h4>
                </div>

                {sections.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-lg border border-[#E2DFD9] p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      {sec.kicker && (
                        <span className="text-[10.5px] font-bold text-[#5C5852]">
                          {sec.kicker}
                        </span>
                      )}
                      {sec.examPriority && (
                        <span className="text-[10px] font-bold border border-[#141413] rounded-full px-2 py-0.5">
                          Exam Priority
                        </span>
                      )}
                      {sec.isBangladeshRelated && (
                        <span className="text-[10px] font-bold border border-[#258758] text-[#165938] rounded-full px-2 py-0.5">
                          Bangladesh Case
                        </span>
                      )}
                    </div>

                    <h5 className="font-display text-sm sm:text-[15px] font-bold text-[#141413]">
                      {sec.title}
                    </h5>
                    <p className="text-xs text-[#4F4B46] leading-relaxed">
                      {sec.summary}
                    </p>

                    {sec.paragraphs && sec.paragraphs.length > 0 && (
                      <div className="space-y-1.5 text-xs text-[#22201E] leading-relaxed">
                        {sec.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    )}

                    {sec.numberedList && sec.numberedList.length > 0 && (
                      <ol className="list-decimal pl-5 space-y-1 text-xs text-[#22201E]">
                        {sec.numberedList.map((n, idx) => (
                          <li key={idx}>{n}</li>
                        ))}
                      </ol>
                    )}

                    {sec.facts && sec.facts.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {sec.facts.map((f, idx) => (
                          <div
                            key={idx}
                            className="border border-[#E2DFD9] rounded-md p-2 bg-[#FAFAFA]"
                          >
                            <div className="text-[10px] font-bold text-[#5C5852]">
                              {f.label}
                            </div>
                            <div className="text-[11px] font-semibold text-[#141413] tabular-nums">
                              {f.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.bulletGroups && sec.bulletGroups.length > 0 && (
                      <div className="space-y-2">
                        {sec.bulletGroups.map((g, idx) => (
                          <div key={idx}>
                            <div className="text-[11px] font-bold text-[#141413] mb-1">
                              {g.label}
                            </div>
                            <ul className="list-disc pl-5 space-y-0.5 text-xs text-[#22201E]">
                              {g.items.map((item, iIdx) => (
                                <li key={iIdx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.tables && sec.tables.length > 0 && (
                      <div className="space-y-3 pt-1">
                        {sec.tables.map((t) => (
                          <div key={t.id} className="overflow-x-auto">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="text-xs font-bold text-[#141413]">
                                {t.title}
                              </span>
                              {t.isMandatoryExam && (
                                <span className="text-[9.5px] font-bold border border-[#141413] rounded-full px-1.5 py-0.5">
                                  Exam Priority
                                </span>
                              )}
                            </div>
                            <table className="w-full border-collapse text-[11px] tabular-nums">
                              <thead>
                                <tr className="bg-[#F2F1EE]">
                                  {t.headers.map((h, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="border border-[#C9C5BE] px-2 py-1.5 text-left font-bold text-[#141413]"
                                    >
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {t.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`border border-[#C9C5BE] px-2 py-1.5 align-top ${
                                          cIdx === 0 ? 'font-bold text-[#141413]' : 'text-[#2B2926]'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.caseDiscussions && sec.caseDiscussions.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {sec.caseDiscussions.map((cd) => (
                          <div
                            key={cd.id}
                            className="border border-[#D6D3CC] bg-[#FAFAFA] rounded-md p-2.5 text-xs space-y-1"
                          >
                            <div className="font-bold text-[#141413]">{cd.question}</div>
                            <p className="text-[#2B2926]">
                              <strong>Answer:</strong> {cd.answer}
                            </p>
                            {cd.bullets && (
                              <ul className="list-disc pl-5 space-y-0.5 text-[#2B2926]">
                                {cd.bullets.map((b, bIdx) => (
                                  <li key={bIdx}>{b}</li>
                                ))}
                              </ul>
                            )}
                            {cd.example && (
                              <p className="text-[11px] text-[#403D38]">
                                <strong>Example:</strong> {cd.example}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.callouts && sec.callouts.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {sec.callouts.map((co) => (
                          <div
                            key={co.id}
                            className={`rounded-md border p-2.5 text-xs ${
                              co.kind === 'exam-tip'
                                ? 'bg-[#F0F0ED] border-[#141413]'
                                : co.kind === 'teachers-note'
                                ? 'bg-[#FBF8F8] border-[#B58D90]'
                                : co.kind === 'bangladesh'
                                ? 'bg-[#F5FBF7] border-[#6EA58A]'
                                : 'bg-[#F9F9F7] border-[#C9C5BE]'
                            }`}
                          >
                            <div className="font-bold text-[#141413] mb-0.5">
                              {co.title}
                            </div>
                            <p className="text-[#2B2926] leading-relaxed">
                              {co.content}
                            </p>
                            {co.bullets && (
                              <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[#2B2926]">
                                {co.bullets.map((b, bIdx) => (
                                  <li key={bIdx}>{b}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-5 sm:px-7 py-4 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#181B22] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-[11px] text-[#5C5852] dark:text-[#A9A399]">
            Sandbox previews may block direct printing. HTML download works 100% reliably in any browser.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onPrintDirectly(scope, selectedChapterId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold hover:bg-[#E7E0D6] dark:hover:bg-[#2D3341] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print Directly
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-semibold shadow-sm hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap disabled:opacity-70"
            >
              <Download className="w-4 h-4" />
              {isDownloading
                ? 'Preparing HTML...'
                : 'Download Print-Ready HTML (Save as PDF)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
