import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Home,
  Info,
  LayoutGrid,
  Moon,
  Scale,
  Search,
  Star,
  Sun,
  Table2,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import { ALL_CHAPTERS, ALL_TABLES, CHAPTER_MAP } from './data';
import {
  AppView,
  BookmarkItem,
  ChapterId,
  StudentProfile,
  StudySection,
  StudyTable,
  TagFilter,
} from './types/study';
import { SidebarRail } from './components/SidebarRail';
import { runWavyThemeTransition } from './components/WavyThemeTransition';
import { SectionCard } from './components/SectionCard';
import { StudyTableView } from './components/StudyTableView';
import { InteractiveFrameworks } from './components/InteractiveFrameworks';
import { ExamPrepHub } from './components/ExamPrepHub';
import { PrintExportModal } from './components/PrintExportModal';
import { ChaptersMenuView } from './components/ChaptersMenuView';
import { ExportScope } from './utils/exportStudySheet';

const STORAGE_KEYS = {
  theme: 'globestudy_theme_v1',
  mastered: 'globestudy_mastered_v1',
  bookmarks: 'globestudy_bookmarks_v1',
  profile: 'globestudy_profile_v1',
};

const DEFAULT_PROFILE: StudentProfile = {
  name: 'MBA Candidate',
  course: 'BUS685 International Business',
  examDate: 'Spring 2026',
  dailyGoalMinutes: 45,
  avatarInitials: 'IB',
};

const TAG_FILTERS: { id: TagFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'definitions', label: 'Definitions' },
  { id: 'tables', label: 'Tables' },
  { id: 'examples', label: 'Examples' },
  { id: 'bangladesh', label: 'Bangladesh' },
  { id: 'teachers-notes', label: "Teacher's Notes" },
];

const CHAPTER_ICONS: Record<ChapterId, React.ComponentType<{ className?: string }>> = {
  ch1: Compass,
  ch2: Scale,
  ch3: Globe2,
  ch4: Target,
};

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'IB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function sectionMatchesQuery(section: StudySection, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (section.title.toLowerCase().includes(q)) return true;
  if (section.summary.toLowerCase().includes(q)) return true;
  if (section.paragraphs?.some((p) => p.toLowerCase().includes(q))) return true;
  if (section.numberedList?.some((n) => n.toLowerCase().includes(q))) return true;
  if (section.facts?.some((f) => f.label.toLowerCase().includes(q) || f.value.toLowerCase().includes(q))) return true;
  if (
    section.bulletGroups?.some(
      (g) => g.label.toLowerCase().includes(q) || g.items.some((i) => i.toLowerCase().includes(q))
    )
  ) {
    return true;
  }
  if (
    section.callouts?.some(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.content.toLowerCase().includes(q) ||
        c.bullets?.some((b) => b.toLowerCase().includes(q))
    )
  ) {
    return true;
  }
  if (
    section.caseDiscussions?.some(
      (cd) =>
        cd.question.toLowerCase().includes(q) ||
        cd.answer.toLowerCase().includes(q) ||
        cd.example?.toLowerCase().includes(q) ||
        cd.bullets?.some((b) => b.toLowerCase().includes(q))
    )
  ) {
    return true;
  }
  if (
    section.tables?.some(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.headers.some((h) => h.toLowerCase().includes(q)) ||
        t.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))
    )
  ) {
    return true;
  }
  return false;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = safeLoad<string>(STORAGE_KEYS.theme, 'light');
    return saved === 'dark';
  });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [activeView, setActiveView] = useState<AppView>('chapters');
  const [activeChapterTab, setActiveChapterTab] = useState<ChapterId | 'all'>('all');
  const [tagFilter, setTagFilter] = useState<TagFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mandatoryOnlyTables, setMandatoryOnlyTables] = useState(false);
  const [tableChapterFilter, setTableChapterFilter] = useState<ChapterId | 'all'>('all');

  const [masteredIds, setMasteredIds] = useState<string[]>(() =>
    safeLoad<string[]>(STORAGE_KEYS.mastered, [])
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    safeLoad<BookmarkItem[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [profile, setProfile] = useState<StudentProfile>(() =>
    safeLoad<StudentProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    // Open the first key section of Chapter 1 and the Mandatory Exam Table in Chapter 3 by default
    return new Set(['ch1-intro', 'ch1-kc2', 'ch3-mandatory-table']);
  });

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draftProfile, setDraftProfile] = useState<StudentProfile>(profile);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [toast, setToast] = useState<{
    id: number;
    message: string;
    tone: 'info' | 'success';
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string, tone: 'info' | 'success' = 'info', duration = 6000) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, duration);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Sync dark class to root HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(isDark ? 'dark' : 'light'));
    } catch {
      // ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(masteredIds));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const triggerWavyThemeToggle = () => {
    if (isTransitioning) return;
    const nextDark = !isDark;
    setIsTransitioning(true);
    runWavyThemeTransition(
      nextDark,
      () => setIsDark(nextDark),
      () => setIsTransitioning(false)
    );
  };

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const bookmarkIdSet = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);
  const bookmarkedTableIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.type === 'table').map((b) => b.id)),
    [bookmarks]
  );

  const toggleMastered = (sectionId: string) => {
    setMasteredIds((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]
    );
  };

  const toggleSectionBookmark = (section: StudySection) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === section.id)) {
        return prev.filter((b) => b.id !== section.id);
      }
      return [
        {
          id: section.id,
          type: 'section',
          chapterId: section.chapterId,
          title: section.title,
          subtitle: section.kicker ?? CHAPTER_MAP[section.chapterId].theme.tabLabel,
        },
        ...prev,
      ];
    });
  };

  const toggleTableBookmark = (table: StudyTable) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === table.id)) {
        return prev.filter((b) => b.id !== table.id);
      }
      return [
        {
          id: table.id,
          type: 'table',
          chapterId: table.chapterId,
          title: table.title,
          subtitle: `${CHAPTER_MAP[table.chapterId].theme.tabLabel} · Table`,
        },
        ...prev,
      ];
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const visibleSections = useMemo(() => {
    const source =
      activeChapterTab === 'all'
        ? ALL_CHAPTERS.flatMap((ch) => ch.sections)
        : CHAPTER_MAP[activeChapterTab].sections;

    return source.filter((sec) => {
      if (tagFilter !== 'all' && !sec.tags.includes(tagFilter)) return false;
      if (!sectionMatchesQuery(sec, searchQuery)) return false;
      return true;
    });
  }, [activeChapterTab, tagFilter, searchQuery]);

  const filteredTables = useMemo(() => {
    const filtered = ALL_TABLES.filter((t) => {
      if (tableChapterFilter !== 'all' && t.chapterId !== tableChapterFilter) return false;
      if (mandatoryOnlyTables && !t.isMandatoryExam) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const inTable =
          t.title.toLowerCase().includes(q) ||
          t.headers.some((h) => h.toLowerCase().includes(q)) ||
          t.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)));
        if (!inTable) return false;
      }
      return true;
    });

    // Pin the MANDATORY EXAM TABLE (Global Organizations 1 Role + 2 Criticisms) prominently to the very top
    return [...filtered].sort((a, b) => {
      if (a.id === 'ch3-table-mandatory-orgs') return -1;
      if (b.id === 'ch3-table-mandatory-orgs') return 1;
      return 0;
    });
  }, [tableChapterFilter, mandatoryOnlyTables, searchQuery]);

  const expandAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      visibleSections.forEach((s) => next.add(s.id));
      return next;
    });
  };

  const collapseAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      visibleSections.forEach((s) => next.delete(s.id));
      return next;
    });
  };

  const handleNavigateView = (view: AppView) => {
    setSettingsOpen(false);
    setPrintModalOpen(false);
    if (view === 'chapters') {
      // Home: cleanly return to 2x2 pastel Chapter Card Menu and clear any stuck filters
      setActiveChapterTab('all');
      setTagFilter('all');
      setSearchQuery('');
      setMandatoryOnlyTables(false);
      setTableChapterFilter('all');
      setActiveView('chapters');
    } else if (view === 'guide') {
      // Book: open Study Reader / All Chapters Study Stream (or currently selected chapter)
      setActiveView('guide');
    } else {
      setActiveView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToChapter = (chapterId: ChapterId) => {
    setActiveView('guide');
    setActiveChapterTab(chapterId);
    setTagFilter('all');
    const firstId = CHAPTER_MAP[chapterId].sections[0]?.id;
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (firstId) next.add(firstId);
      if (chapterId === 'ch3') next.add('ch3-mandatory-table');
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToBookmark = (bm: BookmarkItem) => {
    if (bm.type === 'table') {
      setActiveView('tables');
      setTableChapterFilter(bm.chapterId);
      setMandatoryOnlyTables(false);
    } else {
      setActiveView('guide');
      setActiveChapterTab(bm.chapterId);
      setTagFilter('all');
      setSearchQuery('');
      setExpandedIds((prev) => new Set(prev).add(bm.id));
    }
    window.setTimeout(() => {
      const el = document.getElementById(bm.id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  };

  const handleOpenSettings = () => {
    setDraftProfile(profile);
    setSettingsOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = draftProfile.name.trim() || DEFAULT_PROFILE.name;
    setProfile({
      ...draftProfile,
      name: cleanedName,
      avatarInitials: getInitials(cleanedName),
    });
    setSettingsOpen(false);
  };

  const handleOpenPrintModal = () => {
    setPrintModalOpen(true);
  };

  const handlePrintDirectly = (scope: ExportScope, chapterId: ChapterId) => {
    // Route view & expand all relevant accordions so the printed sheet is complete
    if (scope === 'current') {
      setActiveView('guide');
      setActiveChapterTab(chapterId);
      setTagFilter('all');
      setSearchQuery('');
      setExpandedIds(new Set(CHAPTER_MAP[chapterId].sections.map((s) => s.id)));
    } else if (scope === 'cram') {
      setActiveView('tables');
      setTableChapterFilter('all');
      setMandatoryOnlyTables(false);
      setSearchQuery('');
    } else {
      setActiveView('guide');
      setActiveChapterTab('all');
      setTagFilter('all');
      setSearchQuery('');
      setExpandedIds(new Set(ALL_CHAPTERS.flatMap((c) => c.sections.map((s) => s.id))));
    }

    const wasDark = document.documentElement.classList.contains('dark');
    setPrintModalOpen(false);

    if (wasDark) {
      document.documentElement.classList.remove('dark');
    }

    const restoreTheme = () => {
      if (wasDark) {
        document.documentElement.classList.add('dark');
      }
      window.removeEventListener('afterprint', restoreTheme);
    };

    window.addEventListener('afterprint', restoreTheme);

    // Wait briefly so light mode & expanded sections paint before printing
    window.setTimeout(() => {
      try {
        window.print();
      } catch {
        // sandboxed iframe threw while attempting print
      }
      showToast(
        'If print dialog is blocked in preview, use Download Print-Ready HTML or open the deployed app.',
        'info',
        7500
      );
      window.setTimeout(restoreTheme, 800);
    }, 240);
  };

  const handleResetProgress = () => {
    setMasteredIds([]);
    setBookmarks([]);
    setSettingsOpen(false);
  };

  const headerTitle =
    activeView === 'chapters'
      ? 'Master International Business'
      : activeView === 'guide'
      ? activeChapterTab === 'all'
        ? 'All Chapters Study Stream'
        : CHAPTER_MAP[activeChapterTab].theme.title
      : activeView === 'frameworks'
      ? 'Interactive Frameworks Studio'
      : activeView === 'tables'
      ? 'Exam Tables Hub'
      : activeView === 'exam-prep'
      ? 'Flashcards & Graded Quiz'
      : 'Saved Bookmarks';

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col lg:flex-row bg-[#FAF8F5] dark:bg-[#101216] text-[#141413] dark:text-[#F3EFE9]">
      {/* Left Vertical Navigation Rail (Desktop) */}
      <SidebarRail
        activeView={activeView}
        onChangeView={handleNavigateView}
        bookmarkCount={bookmarks.length}
        isDark={isDark}
        onToggleTheme={triggerWavyThemeToggle}
        onOpenSettings={handleOpenSettings}
        onPrint={handleOpenPrintModal}
        avatarInitials={profile.avatarInitials}
      />

      {/* Main Workspace */}
      <main className="print-full flex-1 min-w-0 w-full px-4 sm:px-6 lg:px-10 py-6 lg:py-8 overflow-x-clip">
        <div className="w-full min-w-0 max-w-6xl mx-auto flex flex-col gap-6 pb-20 lg:pb-8">
          {/* Top Utility Header Row */}
          <header className="no-print w-full min-w-0 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => handleNavigateView('guide')}
                title="Study Reader"
                aria-label="Study Reader"
                className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                  activeView === 'guide'
                    ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                    : 'bg-white/90 dark:bg-[#222630] text-[#5C5852] dark:text-[#B9B3A9] shadow-xs'
                }`}
              >
                <BookOpen className="w-4 h-4" />
              </button>
              <span className="font-display font-bold text-base tracking-tight text-[#141413] dark:text-[#F3EFE9] whitespace-nowrap">
                Study Guide
              </span>
            </div>

            <button
              type="button"
              onClick={triggerWavyThemeToggle}
              title={isDark ? 'Light Mode' : 'Night Mode'}
              aria-label={isDark ? 'Light Mode' : 'Night Mode'}
              className="group relative shrink-0 w-11 h-11 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] flex items-center justify-center shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9]"
            >
              {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
              <span className="pointer-events-none absolute right-[54px] whitespace-nowrap rounded-lg bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-medium px-2.5 py-1.5 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ease-out z-50 shadow-lg">
                {isDark ? 'Light Mode' : 'Night Mode'}
              </span>
            </button>
          </header>

          {/* Editorial Display Headline */}
          <div className="animate-rise-in min-w-0">
            <h1 className="font-display text-[clamp(2rem,3.6vw,2.9rem)] font-bold tracking-[-0.025em] leading-[1.1] text-[#141413] dark:text-[#F3EFE9] text-balance">
              {headerTitle}
            </h1>
            {activeView === 'guide' && activeChapterTab !== 'all' && (
              <p className="text-sm text-[#5C5852] dark:text-[#A9A399] mt-2 max-w-2xl">
                {CHAPTER_MAP[activeChapterTab].theme.subtitle}
              </p>
            )}
          </div>

          {/* Horizontal Chapter Pill Tabs (Chapters Menu & Guide Views) */}
          {(activeView === 'chapters' || activeView === 'guide') && (
            <div className="no-print w-full min-w-0 flex items-center gap-2 overflow-x-auto pb-1 custom-scroll">
              <button
                type="button"
                onClick={() => handleNavigateView('chapters')}
                className={`inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                  activeView === 'chapters' || activeChapterTab === 'all'
                    ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-sm'
                    : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E7E0D6] dark:hover:bg-[#272C36]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activeView === 'chapters' || activeChapterTab === 'all'
                      ? 'bg-white text-[#141413] dark:bg-[#141413] dark:text-[#F3EFE9]'
                      : 'bg-white dark:bg-[#282D38] text-[#141413] dark:text-[#F3EFE9]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </span>
                All
              </button>

              {ALL_CHAPTERS.map((ch) => {
                const Icon = CHAPTER_ICONS[ch.id];
                const isActive = activeView === 'guide' && activeChapterTab === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.id)}
                    className={`inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-sm'
                        : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E7E0D6] dark:hover:bg-[#272C36]'
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#141413]"
                      style={{ backgroundColor: ch.theme.cardBg }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    {ch.theme.tabLabel}
                  </button>
                );
              })}
            </div>
          )}

          {/* Dedicated 4-Chapter Overview / Card Menu View */}
          {activeView === 'chapters' && (
            <ChaptersMenuView
              masteredIds={masteredIds}
              bookmarks={bookmarks}
              onSelectChapter={jumpToChapter}
              onBrowseAllSections={() => {
                setActiveView('guide');
                setActiveChapterTab('all');
                setTagFilter('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Live Search & Content Tag Filter Toolbar (Guide & Tables Views) */}
          {(activeView === 'guide' || activeView === 'tables') && (
            <div className="no-print w-full min-w-0 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2.5 w-full min-w-0">
                <div className="relative flex-1 min-w-[200px] max-w-full">
                  <Search className="w-4 h-4 text-[#5C5852] dark:text-[#A9A399] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      activeView === 'tables'
                        ? 'Search tables, countries, percentages, figures...'
                        : 'Search all 4 chapters (e.g., Unilever, CHIPS Act, RCEP, EPRG)...'
                    }
                    className="w-full rounded-full bg-white dark:bg-[#1C2029] border border-black/[0.06] dark:border-white/[0.08] pl-10 pr-9 py-2.5 text-sm text-[#141413] dark:text-[#F3EFE9] placeholder:text-[#847E75] dark:placeholder:text-[#7E828E] focus:outline-none focus:ring-2 focus:ring-[#141413]/15 dark:focus:ring-[#F3EFE9]/25"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C5852] hover:text-[#141413] dark:hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {activeView === 'guide' && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={expandAllVisible}
                      className="px-3.5 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold hover:opacity-85 cursor-pointer whitespace-nowrap"
                    >
                      Expand all
                    </button>
                    <button
                      type="button"
                      onClick={collapseAllVisible}
                      className="px-3.5 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#5C5852] dark:text-[#B9B3A9] text-xs font-semibold hover:text-[#141413] dark:hover:text-[#F3EFE9] cursor-pointer whitespace-nowrap"
                    >
                      Collapse
                    </button>
                  </div>
                )}
              </div>

              {activeView === 'guide' && (
                <div className="flex flex-wrap items-center gap-2">
                  {TAG_FILTERS.map((tf) => (
                    <button
                      key={tf.id}
                      type="button"
                      onClick={() => setTagFilter(tf.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        tagFilter === tf.id
                          ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                          : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                  <span className="ml-auto text-xs font-medium text-[#5C5852] dark:text-[#A9A399] tabular-nums">
                    {visibleSections.length} {visibleSections.length === 1 ? 'section' : 'sections'}
                  </span>
                </div>
              )}

              {activeView === 'tables' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTableChapterFilter('all')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      tableChapterFilter === 'all'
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
                      onClick={() => setTableChapterFilter(ch.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        tableChapterFilter === ch.id
                          ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                          : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#5C5852] dark:text-[#B9B3A9]'
                      }`}
                    >
                      {ch.theme.tabLabel}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setMandatoryOnlyTables((v) => !v)}
                    className={`ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      mandatoryOnlyTables
                        ? 'bg-[#C27D2C] text-white'
                        : 'bg-[#FEF2E2] dark:bg-[#382B1E] text-[#8E5718] dark:text-[#E2B074]'
                    }`}
                  >
                    <Star className="w-3 h-3 fill-current" />
                    Exam Priority Only
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VIEW 1: STUDY GUIDE SECTIONS */}
          {activeView === 'guide' && (
            <div className="w-full min-w-0 flex flex-col gap-4">
              {visibleSections.length === 0 ? (
                <div className="rounded-3xl bg-white dark:bg-[#1C2029] p-10 text-center border border-black/[0.06] dark:border-white/[0.08]">
                  <p className="font-display text-lg font-bold">No matching study sections</p>
                  <p className="text-sm text-[#5C5852] dark:text-[#A9A399] mt-1">
                    Try clearing your search or switching back to "All".
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setTagFilter('all');
                    }}
                    className="mt-4 px-5 py-2 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                visibleSections.map((sec) => (
                  <SectionCard
                    key={sec.id}
                    section={sec}
                    isExpanded={searchQuery.trim().length > 0 ? true : expandedIds.has(sec.id)}
                    onToggleExpand={() => toggleExpand(sec.id)}
                    isMastered={masteredSet.has(sec.id)}
                    onToggleMastered={() => toggleMastered(sec.id)}
                    isBookmarked={bookmarkIdSet.has(sec.id)}
                    onToggleBookmark={() => toggleSectionBookmark(sec)}
                    bookmarkedTableIds={bookmarkedTableIds}
                    onToggleTableBookmark={toggleTableBookmark}
                    searchQuery={searchQuery}
                  />
                ))
              )}
            </div>
          )}

          {/* VIEW 2: INTERACTIVE FRAMEWORKS STUDIO */}
          {activeView === 'frameworks' && <InteractiveFrameworks />}

          {/* VIEW 3: CONSOLIDATED EXAM TABLES HUB */}
          {activeView === 'tables' && (
            <div className="w-full min-w-0 flex flex-col gap-5 animate-rise-in">
              <p className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399] tabular-nums">
                Showing {filteredTables.length} of {ALL_TABLES.length} tables across all 4 PDFs
              </p>
              {filteredTables.map((table) => (
                <StudyTableView
                  key={table.id}
                  table={table}
                  isBookmarked={bookmarkedTableIds.has(table.id)}
                  onToggleBookmark={toggleTableBookmark}
                  highlightQuery={searchQuery}
                />
              ))}
            </div>
          )}

          {/* VIEW 4: EXAM PREP HUB (3D FLASHCARDS + QUIZ) */}
          {activeView === 'exam-prep' && <ExamPrepHub />}

          {/* VIEW 5: SAVED BOOKMARKS */}
          {activeView === 'bookmarks' && (
            <div className="flex flex-col gap-4 animate-rise-in">
              {bookmarks.length === 0 ? (
                <div className="rounded-3xl bg-white dark:bg-[#1C2029] p-10 text-center border border-black/[0.06] dark:border-white/[0.08]">
                  <Bookmark className="w-8 h-8 mx-auto text-[#5C5852] dark:text-[#A9A399] mb-3" />
                  <h3 className="font-display text-lg font-bold">No saved bookmarks yet</h3>
                  <p className="text-sm text-[#5C5852] dark:text-[#A9A399] mt-1 max-w-md mx-auto">
                    Click the bookmark icon on any Key Concept or Exam Table to pin it here and in your right study panel for rapid revision.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveView('guide')}
                    className="mt-4 px-5 py-2.5 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    Browse Study Guide
                  </button>
                </div>
              ) : (
                bookmarks.map((bm) => {
                  const tone =
                    bm.chapterId === 'ch1'
                      ? 'bg-[#FDECEC] dark:bg-[#2C1C1F]'
                      : bm.chapterId === 'ch2'
                      ? 'bg-[#FEF2E2] dark:bg-[#2B2218]'
                      : bm.chapterId === 'ch3'
                      ? 'bg-[#F0ECFE] dark:bg-[#221E33]'
                      : 'bg-[#E6FAEF] dark:bg-[#182B23]';

                  return (
                    <div
                      key={bm.id}
                      className={`rounded-3xl p-5 flex items-center justify-between gap-4 ${tone}`}
                    >
                      <button
                        type="button"
                        onClick={() => jumpToBookmark(bm)}
                        className="text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                            {bm.type === 'table' ? 'Table' : 'Concept'}
                          </span>
                          <span className="text-xs font-medium text-[#5C5852] dark:text-[#B9B3A9]">
                            {bm.subtitle}
                          </span>
                        </div>
                        <h4 className="font-display text-base font-bold text-[#141413] dark:text-[#F3EFE9] truncate">
                          {bm.title}
                        </h4>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => jumpToBookmark(bm)}
                          className="px-4 py-2 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-semibold cursor-pointer"
                        >
                          Open
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setBookmarks((prev) => prev.filter((item) => item.id !== bm.id))
                          }
                          aria-label="Remove bookmark"
                          className="w-9 h-9 rounded-full bg-white dark:bg-[#141413] text-[#A34248] dark:text-[#E29094] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F2EDE6]/95 dark:bg-[#181B22]/95 backdrop-blur border-t border-black/[0.06] dark:border-white/[0.08] px-3 py-2 flex items-center justify-around"
      >
        {(
          [
            { id: 'chapters', label: 'Home', icon: Home },
            { id: 'frameworks', label: 'Visuals', icon: Compass },
            { id: 'tables', label: 'Tables', icon: Table2 },
            { id: 'exam-prep', label: 'Quiz', icon: GraduationCap },
            { id: 'bookmarks', label: 'Saved', icon: Bookmark },
          ] as { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map(({ id, label, icon: Icon }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavigateView(id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-2xl text-[10px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                  : 'text-[#5C5852] dark:text-[#B9B3A9]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Profile & Study Settings Modal */}
      {settingsOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#FAF8F5] dark:bg-[#181B22] p-6 shadow-xl border border-black/[0.08] dark:border-white/[0.08]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-bold">Student Profile & Settings</h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#F2EDE6] dark:bg-[#232730] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <label className="block">
                <span className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
                  Display Name
                </span>
                <input
                  type="text"
                  value={draftProfile.name}
                  onChange={(e) => setDraftProfile((p) => ({ ...p, name: e.target.value }))}
                  className="mt-1 w-full rounded-2xl bg-white dark:bg-[#232730] border border-black/[0.08] dark:border-white/[0.08] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#141413]/20"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
                  Course Code
                </span>
                <input
                  type="text"
                  value={draftProfile.course}
                  onChange={(e) => setDraftProfile((p) => ({ ...p, course: e.target.value }))}
                  className="mt-1 w-full rounded-2xl bg-white dark:bg-[#232730] border border-black/[0.08] dark:border-white/[0.08] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#141413]/20"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399]">
                  Exam Term / Date
                </span>
                <input
                  type="text"
                  value={draftProfile.examDate}
                  onChange={(e) => setDraftProfile((p) => ({ ...p, examDate: e.target.value }))}
                  className="mt-1 w-full rounded-2xl bg-white dark:bg-[#232730] border border-black/[0.08] dark:border-white/[0.08] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#141413]/20"
                />
              </label>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="text-xs font-semibold text-[#A34248] dark:text-[#E29094] hover:underline cursor-pointer"
                >
                  Reset progress & pins
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    className="px-4 py-2 rounded-full bg-[#F2EDE6] dark:bg-[#232730] text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    Save Profile
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print & Export Study Sheet Modal */}
      <PrintExportModal
        isOpen={printModalOpen}
        onClose={() => setPrintModalOpen(false)}
        activeChapterTab={activeChapterTab}
        onPrintDirectly={handlePrintDirectly}
        onDownloadSuccess={(filename) =>
          showToast(
            `Downloaded ${filename} — open it in Chrome or Edge and click Print / Save as PDF.`,
            'success',
            6000
          )
        }
      />

      {/* Polite Toast Notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[92vw] sm:max-w-lg rounded-2xl bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-xl px-4 py-3 flex items-start gap-3 animate-rise-in border border-white/10 dark:border-black/10"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#6EC496] dark:text-[#258758] shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 text-[#F6D7B0] dark:text-[#8E5718] shrink-0 mt-0.5" />
          )}
          <p className="text-xs sm:text-[13px] font-medium leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-white/70 dark:text-[#141413]/70 hover:text-white dark:hover:text-[#141413] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
