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
    description: 'Asymmetric lead story paired with a headline wire rail'
  },
  {
    id: 'bento',
    label: 'Bento Mosaic',
    shortLabel: 'Bento',
    description: 'Weighted editorial tiles highlighting featured stories'
  },
  {
    id: 'cards',
    label: 'Editorial Cards',
    shortLabel: 'Cards',
    description: 'Balanced multi-column visual story cards'
  },
  {
    id: 'wire',
    label: 'Newsroom Wire',
    shortLabel: 'Wire',
    description: 'High-density scannable executive headline feed'
  },
  {
    id: 'carousel',
    label: 'Story Showcase',
    shortLabel: 'Deck',
    description: 'Keyboard-accessible horizontal spotlight deck'
  },
  {
    id: 'chronicle',
    label: 'Chronicle',
    shortLabel: 'Timeline',
    description: 'Date-grouped chronological briefing timeline'
  }
];
