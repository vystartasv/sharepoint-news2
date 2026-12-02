import {
  INewsArticle,
  INewsCategoryCount,
  NewsPriority,
  NewsPriorityFilter,
  NewsSortOrder
} from '../models/INewsTypes';

const HTML_TAG_REGEX: RegExp = /<[^>]*>/g;
const WHITESPACE_REGEX: RegExp = /\s+/g;
const SCRIPT_STYLE_REGEX: RegExp = /<(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi;
const SELF_CLOSING_DANGEROUS_REGEX: RegExp = /<(iframe|object|embed|link|meta)\b[^>]*\/?>/gi;
const EVENT_HANDLER_REGEX: RegExp = /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const JS_HREF_REGEX: RegExp = /(href|src)\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi;

export function stripHtml(raw?: string): string {
  if (!raw) {
    return '';
  }
  return raw
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(HTML_TAG_REGEX, ' ')
    .replace(WHITESPACE_REGEX, ' ')
    .trim();
}

export function sanitizeHtml(raw?: string): string {
  if (!raw) {
    return '';
  }
  return raw
    .replace(SCRIPT_STYLE_REGEX, '')
    .replace(SELF_CLOSING_DANGEROUS_REGEX, '')
    .replace(EVENT_HANDLER_REGEX, '')
    .replace(JS_HREF_REGEX, '$1="#"')
    .trim();
}

export function estimateReadTimeMinutes(text: string): number {
  const plain: string = stripHtml(text);
  if (!plain) {
    return 1;
  }
  const words: number = plain.split(' ').filter((w) => w.length > 0).length;
  return Math.max(1, Math.round(words / 180));
}

export function parseTags(raw?: string): string[] {
  if (!raw) {
    return [];
  }
  const seen: Set<string> = new Set<string>();
  const result: string[] = [];
  const parts: string[] = raw.split(/[,;]+/);
  for (const part of parts) {
    const trimmed: string = part.trim();
    if (trimmed && !seen.has(trimmed.toLowerCase())) {
      seen.add(trimmed.toLowerCase());
      result.push(trimmed);
    }
  }
  return result;
}

export function normalizePriority(raw?: string, isPinned?: boolean): NewsPriority {
  const value: string = (raw || '').trim().toLowerCase();
  if (value === 'breaking' || value === 'urgent') {
    return 'breaking';
  }
  if (value === 'featured' || value === 'high' || isPinned) {
    return 'featured';
  }
  return 'standard';
}

export function isExpired(expiresOn?: string, now: Date = new Date()): boolean {
  if (!expiresOn) {
    return false;
  }
  const parsed: number = Date.parse(expiresOn);
  if (Number.isNaN(parsed)) {
    return false;
  }
  return parsed < now.getTime();
}

export function formatRelativeDate(isoDate: string, now: Date = new Date()): string {
  const parsedMs: number = Date.parse(isoDate);
  if (Number.isNaN(parsedMs)) {
    return '';
  }
  const diffMs: number = now.getTime() - parsedMs;
  const diffMins: number = Math.floor(diffMs / 60000);
  if (diffMs >= 0 && diffMins < 1) {
    return 'Just now';
  }
  if (diffMs >= 0 && diffMins < 60) {
    return `${diffMins}m ago`;
  }
  const diffHours: number = Math.floor(diffMins / 60);
  if (diffMs >= 0 && diffHours < 24) {
    return `${diffHours}h ago`;
  }
  const diffDays: number = Math.floor(diffHours / 24);
  if (diffMs >= 0 && diffDays === 1) {
    return 'Yesterday';
  }
  if (diffMs >= 0 && diffDays < 7) {
    return `${diffDays}d ago`;
  }
  if (diffMs >= 0 && diffDays < 31) {
    const weeks: number = Math.floor(diffDays / 7);
    return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  }
  const dateObj: Date = new Date(parsedMs);
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: dateObj.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

export function formatAbsoluteDate(isoDate: string): string {
  const parsedMs: number = Date.parse(isoDate);
  if (Number.isNaN(parsedMs)) {
    return '';
  }
  return new Date(parsedMs).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

export type TimeBucket = 'Today' | 'This Week' | 'This Month' | 'Earlier';

export function getTimeBucket(isoDate: string, now: Date = new Date()): TimeBucket {
  const parsedMs: number = Date.parse(isoDate);
  if (Number.isNaN(parsedMs)) {
    return 'Earlier';
  }
  const articleDate: Date = new Date(parsedMs);
  const startOfToday: Date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays: number = Math.floor((startOfToday.getTime() - new Date(articleDate.getFullYear(), articleDate.getMonth(), articleDate.getDate()).getTime()) / 86400000);
  if (diffDays <= 0) {
    return 'Today';
  }
  if (diffDays < 7) {
    return 'This Week';
  }
  if (diffDays < 31) {
    return 'This Month';
  }
  return 'Earlier';
}

function getPriorityRank(priority: NewsPriority, isPinned: boolean): number {
  if (priority === 'breaking') {
    return 3;
  }
  if (isPinned || priority === 'featured') {
    return 2;
  }
  return 1;
}

export function sortArticles(
  articles: ReadonlyArray<INewsArticle>,
  sortOrder: NewsSortOrder
): INewsArticle[] {
  const copy: INewsArticle[] = [...articles];
  copy.sort((a, b) => {
    if (sortOrder === 'title') {
      return a.title.localeCompare(b.title);
    }
    const timeA: number = Date.parse(a.publishedDate) || 0;
    const timeB: number = Date.parse(b.publishedDate) || 0;
    if (sortOrder === 'oldest') {
      return timeA - timeB;
    }
    if (sortOrder === 'newest') {
      return timeB - timeA;
    }
    // 'smart': breaking/pinned/featured first, then newest
    const rankDiff: number = getPriorityRank(b.priority, b.isPinned) - getPriorityRank(a.priority, a.isPinned);
    if (rankDiff !== 0) {
      return rankDiff;
    }
    return timeB - timeA;
  });
  return copy;
}

export interface IFilterOptions {
  search: string;
  category: string;
  priorityFilter: NewsPriorityFilter;
  bookmarkedIds: ReadonlySet<string>;
}

export function filterArticles(
  articles: ReadonlyArray<INewsArticle>,
  options: IFilterOptions
): INewsArticle[] {
  const query: string = options.search.trim().toLowerCase();
  const category: string = options.category.trim().toLowerCase();

  return articles.filter((item) => {
    if (category && category !== 'all' && item.category.toLowerCase() !== category) {
      return false;
    }
    if (options.priorityFilter === 'breaking' && item.priority !== 'breaking') {
      return false;
    }
    if (options.priorityFilter === 'featured' && item.priority !== 'featured' && !item.isPinned) {
      return false;
    }
    if (options.priorityFilter === 'bookmarked' && !options.bookmarkedIds.has(item.id)) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack: string = [
      item.title,
      item.summary,
      item.category,
      item.authorName,
      item.siteTitle || '',
      item.tags.join(' ')
    ]
      .join(' ')
      .toLowerCase();
    return haystack.indexOf(query) !== -1;
  });
}

export function getCategoryCounts(articles: ReadonlyArray<INewsArticle>): INewsCategoryCount[] {
  const counts: Map<string, number> = new Map<string, number>();
  for (const article of articles) {
    const label: string = article.category || 'General';
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  const result: INewsCategoryCount[] = [];
  counts.forEach((count, name) => {
    result.push({ name, count });
  });
  result.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  return result;
}

export function deduplicateArticles(articles: ReadonlyArray<INewsArticle>): INewsArticle[] {
  const seenKeys: Set<string> = new Set<string>();
  const result: INewsArticle[] = [];
  for (const item of articles) {
    const key: string = (item.url || item.id || item.title).toLowerCase().trim();
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      result.push(item);
    }
  }
  return result;
}

export function resolveSiteUrl(siteUrl: string, currentWebUrl: string): string {
  const trimmed: string = siteUrl.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return currentWebUrl.replace(/\/+$/, '');
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const originMatch: RegExpMatchArray | null = currentWebUrl.match(/^(https?:\/\/[^/]+)/i);
  const origin: string = originMatch ? originMatch[1] : '';
  if (trimmed.charAt(0) === '/') {
    return `${origin}${trimmed}`;
  }
  return `${currentWebUrl.replace(/\/+$/, '')}/${trimmed}`;
}

export function getAuthorInitials(name: string): string {
  const parts: string[] = (name || 'PN').trim().split(/\s+/).filter((p) => p.length > 0);
  if (parts.length === 0) {
    return 'PN';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

const COVER_PALETTES: ReadonlyArray<{ bg: string; mid: string; accent: string; ink: string }> = [
  { bg: '#162336', mid: '#1f3b5c', accent: '#4ea8de', ink: '#e2eef8' },
  { bg: '#1f2922', mid: '#2d4739', accent: '#6ec49c', ink: '#e4f3ec' },
  { bg: '#2e1d26', mid: '#56293d', accent: '#eb6e80', ink: '#fbe8ec' },
  { bg: '#26231e', mid: '#483f32', accent: '#e0a96d', ink: '#f7efe6' },
  { bg: '#1d2238', mid: '#323a66', accent: '#8e9aff', ink: '#eaecff' },
  { bg: '#182b30', mid: '#214d57', accent: '#52c4cc', ink: '#e2f6f8' }
];

const DEPARTMENT_COVER_PALETTES: Record<string, ReadonlyArray<{ bg: string; mid: string; accent: string; ink: string }>> = {
  'product design': [
    { bg: '#202124', mid: '#3a3d40', accent: '#9bc9bd', ink: '#f2f4f3' },
    { bg: '#282a2d', mid: '#45484b', accent: '#a9b9c0', ink: '#f2f4f3' }
  ],
  'cloud engineering': [
    { bg: '#092b45', mid: '#12598b', accent: '#60b8ed', ink: '#edf7fd' },
    { bg: '#122b43', mid: '#224f76', accent: '#8cccf2', ink: '#eff7fc' }
  ],
  'people operations': [
    { bg: '#253b34', mid: '#46604e', accent: '#e3bb68', ink: '#f8f7ef' },
    { bg: '#3b3040', mid: '#65504c', accent: '#e6b190', ink: '#fbf2ed' }
  ]
};

function hashString(input: string): number {
  let hash: number = 0;
  for (let i: number = 0; i < input.length; i += 1) {
    hash = ((hash << 5) - hash + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/**
 * Generates a crisp, deterministic geometric editorial cover artwork as an inline SVG data URI
 * so articles without banner photos always render cleanly with zero external network dependencies.
 */
export function getCategoryCoverSvgDataUri(category: string, seedTitle: string, siteTitle?: string): string {
  const seed: number = hashString(`${category}:${seedTitle}`);
  const department: ReadonlyArray<{ bg: string; mid: string; accent: string; ink: string }> | undefined = siteTitle
    ? DEPARTMENT_COVER_PALETTES[siteTitle.trim().toLowerCase()]
    : undefined;
  const palette = department ? department[seed % department.length] : COVER_PALETTES[seed % COVER_PALETTES.length];
  const circleX: number = 420 + (seed % 180);
  const circleY: number = 70 + (seed % 140);
  const barWidth: number = 140 + (seed % 120);
  const safeCategory: string = (category || 'Editorial')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .toUpperCase();

  const svg: string = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">`,
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">`,
    `<stop offset="0%" stop-color="${palette.bg}"/>`,
    `<stop offset="100%" stop-color="${palette.mid}"/>`,
    `</linearGradient></defs>`,
    `<rect width="800" height="450" fill="url(#g)"/>`,
    `<circle cx="${circleX}" cy="${circleY}" r="220" fill="${palette.accent}" fill-opacity="0.16"/>`,
    `<circle cx="${circleX + 110}" cy="${circleY + 130}" r="140" fill="none" stroke="${palette.accent}" stroke-opacity="0.35" stroke-width="2"/>`,
    `<rect x="48" y="310" width="${barWidth}" height="4" rx="2" fill="${palette.accent}"/>`,
    `<rect x="48" y="328" width="260" height="1" fill="${palette.ink}" fill-opacity="0.25"/>`,
    `<text x="48" y="294" fill="${palette.ink}" fill-opacity="0.88" font-family="Segoe UI, -apple-system, sans-serif" font-size="18" font-weight="600" letter-spacing="3">${safeCategory}</text>`,
    `</svg>`
  ].join('');

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
