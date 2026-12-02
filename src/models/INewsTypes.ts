export type NewsViewMode =
  | 'frontpage'
  | 'bento'
  | 'cards'
  | 'wire'
  | 'carousel'
  | 'chronicle';

export type NewsBackendMode =
  | 'auto'
  | 'sitePages'
  | 'editorialList'
  | 'demo';

export type NewsPriority = 'breaking' | 'featured' | 'standard';

export type NewsSourceOrigin = 'sitePages' | 'editorialList' | 'demo';

export type NewsAccentPreset =
  | 'theme'
  | 'slate'
  | 'ocean'
  | 'forest'
  | 'terracotta'
  | 'microsoft'
  | 'apple'
  | 'google';

export type NewsSortOrder = 'smart' | 'newest' | 'oldest' | 'title';

export type NewsPriorityFilter = 'all' | 'breaking' | 'featured' | 'bookmarked';

export interface INewsArticle {
  id: string;
  itemId?: number;
  title: string;
  summary: string;
  bodyHtml: string;
  category: string;
  priority: NewsPriority;
  isPinned: boolean;
  publishedDate: string;
  expiresOn?: string;
  authorName: string;
  authorEmail?: string;
  authorPhotoUrl?: string;
  coverImageUrl?: string;
  url: string;
  source: NewsSourceOrigin;
  siteTitle?: string;
  siteUrl?: string;
  readTimeMinutes: number;
  tags: string[];
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface INewsLoadResult {
  articles: INewsArticle[];
  activeSources: NewsSourceOrigin[];
  editorialListExists: boolean;
  warnings: string[];
}

export interface IProvisionResult {
  listCreated: boolean;
  contentTypeCreated: boolean;
  seededCount: number;
  listUrl: string;
  message: string;
  warnings: string[];
}

export interface INewsCategoryCount {
  name: string;
  count: number;
}

export interface INewsViewOption {
  id: NewsViewMode;
  label: string;
  shortLabel: string;
  description: string;
}

export const NEWS_VIEW_OPTIONS: ReadonlyArray<INewsViewOption> = [
  {
    id: 'frontpage',
    label: 'Front Page',
    shortLabel: 'Front',
    description: 'Lead with the most important update, then scan the latest headlines.'
  },
  {
    id: 'bento',
    label: 'Bento Mosaic',
    shortLabel: 'Bento',
    description: 'See a visual mix of featured stories and supporting updates.'
  },
  {
    id: 'cards',
    label: 'Editorial Cards',
    shortLabel: 'Cards',
    description: 'Browse the full newsroom by topic, photo, and summary.'
  },
  {
    id: 'wire',
    label: 'Newsroom Wire',
    shortLabel: 'Wire',
    description: 'Scan headlines quickly with priority, author, and publication time.'
  },
  {
    id: 'carousel',
    label: 'Story Showcase',
    shortLabel: 'Deck',
    description: 'Present one complete story at a time for a focused briefing.'
  },
  {
    id: 'chronicle',
    label: 'Chronicle',
    shortLabel: 'Timeline',
    description: 'Follow updates across today, this week, this month, and earlier.'
  }
];
