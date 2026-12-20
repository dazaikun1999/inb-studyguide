export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4';

export type CalloutKind =
  | 'definition'
  | 'example'
  | 'bangladesh'
  | 'teachers-note'
  | 'exam-tip'
  | 'insight';

export type TagFilter =
  | 'all'
  | 'definitions'
  | 'tables'
  | 'examples'
  | 'bangladesh'
  | 'teachers-notes';

export type AppView =
  | 'chapters'
  | 'guide'
  | 'frameworks'
  | 'tables'
  | 'exam-prep'
  | 'bookmarks';

export interface StudyTable {
  id: string;
  chapterId: ChapterId;
  sectionId: string;
  title: string;
  subtitle?: string;
  isMandatoryExam?: boolean;
  headers: string[];
  rows: string[][];
}

export interface Callout {
  id: string;
  kind: CalloutKind;
  title: string;
  content: string;
  highlights?: string[];
  bullets?: string[];
}

export interface BulletGroup {
  label: string;
  tone?: 'neutral' | 'positive' | 'negative' | 'accent';
  items: string[];
}

export interface KeyValueFact {
  label: string;
  value: string;
}

export interface CaseDiscussionItem {
  id: string;
  question: string;
  answer: string;
  example?: string;
  bullets?: string[];
}

export interface StudySection {
  id: string;
  chapterId: ChapterId;
  kicker?: string;
  title: string;
  summary: string;
  examPriority?: boolean;
  isBangladeshRelated?: boolean;
  paragraphs?: string[];
  numberedList?: string[];
  facts?: KeyValueFact[];
  bulletGroups?: BulletGroup[];
  tables?: StudyTable[];
  callouts?: Callout[];
  caseDiscussions?: CaseDiscussionItem[];
  tags: Exclude<TagFilter, 'all'>[];
}

export interface FlashcardItem {
  id: string;
  chapterId: ChapterId;
  category: string;
  front: string;
  back: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterTheme {
  id: ChapterId;
  tabLabel: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  lectureRef: string;
  cardBg: string;
  softBg: string;
  pillBg: string;
  darkBg: string;
  darkAccent: string;
  accentHex: string;
  barHex: string;
  badgeText: string;
}

export interface ChapterData {
  id: ChapterId;
  theme: ChapterTheme;
  sections: StudySection[];
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
}

export interface BookmarkItem {
  id: string; // sectionId or tableId
  type: 'section' | 'table';
  chapterId: ChapterId;
  title: string;
  subtitle: string;
}

export interface StudentProfile {
  name: string;
  course: string;
  examDate: string;
  dailyGoalMinutes: number;
  avatarInitials: string;
}
