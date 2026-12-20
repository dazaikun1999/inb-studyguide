import React from 'react';
import {
  BookOpen,
  Bookmark,
  Compass,
  GraduationCap,
  Home,
  Moon,
  Printer,
  Settings,
  Sun,
  Table2,
} from 'lucide-react';
import { AppView } from '../types/study';

interface SidebarRailProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  bookmarkCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  onPrint: () => void;
  avatarInitials: string;
}

const NAV_ITEMS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'chapters', label: 'Home · All Chapters', icon: Home },
  { id: 'frameworks', label: 'Interactive Visuals', icon: Compass },
  { id: 'tables', label: 'Exam Tables Hub', icon: Table2 },
  { id: 'exam-prep', label: 'Flashcards & Quiz', icon: GraduationCap },
  { id: 'bookmarks', label: 'Saved Bookmarks', icon: Bookmark },
];

const RAIL_TOOLTIP =
  'pointer-events-none absolute left-[60px] whitespace-nowrap rounded-lg bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-medium px-2.5 py-1.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ease-out z-50 shadow-lg';

const RAIL_ELEVATION =
  'transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-95';

export const SidebarRail: React.FC<SidebarRailProps> = ({
  activeView,
  onChangeView,
  bookmarkCount,
  isDark,
  onToggleTheme,
  onOpenSettings,
  onPrint,
  avatarInitials,
}) => {
  const isGuideActive = activeView === 'guide';

  return (
    <aside
      aria-label="Primary sidebar rail"
      className="no-print hidden lg:flex sticky top-0 h-screen z-30 flex-col items-center justify-between w-[88px] shrink-0 py-6 px-3 bg-[#F2EDE6] dark:bg-[#181B22] border-r border-black/[0.04] dark:border-white/[0.06] select-none overflow-y-visible"
    >
      {/* Top Study Reader (Book) + print utility */}
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => onChangeView('guide')}
          title="Study Reader (All Chapters Stream)"
          aria-label="Study Reader"
          aria-current={isGuideActive ? 'page' : undefined}
          className={`group relative w-11 h-11 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${RAIL_ELEVATION} ${
            isGuideActive
              ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-md'
              : 'bg-white/85 dark:bg-[#222630] text-[#5C5852] dark:text-[#B9B3A9] hover:bg-white dark:hover:bg-[#2C313E] hover:text-[#141413] dark:hover:text-[#F3EFE9] shadow-sm'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className={RAIL_TOOLTIP}>Study Reader</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          title="Print / Export Study Sheet"
          aria-label="Print or export study sheet"
          className={`group relative w-11 h-11 rounded-full bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] flex items-center justify-center shadow-sm hover:bg-[#FAF8F5] dark:hover:bg-[#2E3340] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${RAIL_ELEVATION}`}
        >
          <Printer className="w-[18px] h-[18px]" />
          <span className={RAIL_TOOLTIP}>Print / Export Study Sheet</span>
        </button>
      </div>

      {/* Primary vertical view switchers */}
      <nav aria-label="Workspace views" className="flex flex-col items-center gap-3">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeView(id)}
              title={label}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative w-12 h-12 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${RAIL_ELEVATION} ${
                isActive
                  ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-md'
                  : 'bg-white/85 dark:bg-[#222630] text-[#5C5852] dark:text-[#B9B3A9] hover:bg-white dark:hover:bg-[#2C313E] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
              }`}
            >
              <Icon className="w-5 h-5" />
              {id === 'bookmarks' && bookmarkCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C95A60] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                  {bookmarkCount}
                </span>
              )}
              <span className={RAIL_TOOLTIP}>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom theme toggle, settings, and profile avatar */}
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Light Mode' : 'Night Mode'}
          aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Night Mode'}
          className={`group relative w-11 h-11 rounded-full bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F6D7B0] flex items-center justify-center shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${RAIL_ELEVATION}`}
        >
          {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          <span className={RAIL_TOOLTIP}>{isDark ? 'Light Mode' : 'Night Mode'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          title="Profile & Study Settings"
          aria-label="Open profile and study settings"
          className={`group relative w-11 h-11 rounded-full bg-white/85 dark:bg-[#222630] text-[#5C5852] dark:text-[#B9B3A9] hover:bg-white dark:hover:bg-[#2C313E] hover:text-[#141413] dark:hover:text-[#F3EFE9] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${RAIL_ELEVATION}`}
        >
          <Settings className="w-[18px] h-[18px]" />
          <span className={RAIL_TOOLTIP}>Profile &amp; Settings</span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          title="Edit Student Profile"
          aria-label="Edit student profile"
          className={`group relative w-11 h-11 rounded-full bg-gradient-to-br from-[#F7C6C7] via-[#DDD4FC] to-[#C6F1DA] text-[#141413] font-display text-sm font-bold flex items-center justify-center shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] ${RAIL_ELEVATION}`}
        >
          {avatarInitials}
          <span className={RAIL_TOOLTIP}>Edit Profile</span>
        </button>
      </div>
    </aside>
  );
};
