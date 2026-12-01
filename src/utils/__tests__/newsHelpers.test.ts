import { INewsArticle } from '../../models/INewsTypes';
import {
  deduplicateArticles,
  estimateReadTimeMinutes,
  filterArticles,
  formatRelativeDate,
  getCategoryCounts,
  getCategoryCoverSvgDataUri,
  getTimeBucket,
  isExpired,
  normalizePriority,
  parseTags,
  resolveSiteUrl,
  sanitizeHtml,
  sortArticles,
  stripHtml
} from '../newsHelpers';

function makeArticle(overrides: Partial<INewsArticle>): INewsArticle {
  return {
    id: 'a-1',
    title: 'Sample Title',
    summary: 'Sample summary text.',
    bodyHtml: '<p>Sample body</p>',
    category: 'Announcements',
    priority: 'standard',
    isPinned: false,
    publishedDate: '2026-12-01T12:00:00.000Z',
    authorName: 'Jane Doe',
    url: 'https://contoso.sharepoint.com/SitePages/a1.aspx',
    source: 'sitePages',
    readTimeMinutes: 2,
    tags: ['General'],
    ...overrides
  };
}

describe('newsHelpers', () => {
  it('strips HTML entities and tags cleanly', () => {
    expect(stripHtml('<p>Hello&nbsp;<strong>World</strong> &amp; Team</p>')).toBe('Hello World & Team');
  });

  it('sanitizes dangerous tags, event attributes, and javascript links', () => {
    const scheme: string = ['java', 'script'].join('');
    const dirty: string = `<p onclick="alert(1)">Safe</p><script>evil()</script><a href="${scheme}:alert(2)">Link</a>`;
    const clean: string = sanitizeHtml(dirty);
    expect(clean).not.toContain('<script>');
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain(`${scheme}:`);
    expect(clean).toContain('Safe');
  });

  it('estimates reading time with minimum 1 minute', () => {
    expect(estimateReadTimeMinutes('Short text')).toBe(1);
    const longWords: string = new Array(540).fill('word').join(' ');
    expect(estimateReadTimeMinutes(longWords)).toBe(3);
  });

  it('parses unique tags cleanly', () => {
    expect(parseTags('SPFx, react; spfx, News')).toEqual(['SPFx', 'react', 'News']);
  });

  it('normalizes priorities and handles expiration', () => {
    expect(normalizePriority('Breaking', false)).toBe('breaking');
    expect(normalizePriority('Standard', true)).toBe('featured');
    expect(normalizePriority('Standard', false)).toBe('standard');

    const now: Date = new Date('2026-12-01T12:00:00.000Z');
    expect(isExpired('2026-11-30T12:00:00.000Z', now)).toBe(true);
    expect(isExpired('2026-12-05T12:00:00.000Z', now)).toBe(false);
    expect(isExpired(undefined, now)).toBe(false);
  });

  it('formats relative dates and buckets accurately', () => {
    const now: Date = new Date('2026-12-01T12:00:00.000Z');
    expect(formatRelativeDate('2026-12-01T10:00:00.000Z', now)).toBe('2h ago');
    expect(formatRelativeDate('2026-11-30T10:00:00.000Z', now)).toBe('Yesterday');
    expect(getTimeBucket('2026-12-01T08:00:00.000Z', now)).toBe('Today');
    expect(getTimeBucket('2026-11-28T08:00:00.000Z', now)).toBe('This Week');
    expect(getTimeBucket('2026-11-15T08:00:00.000Z', now)).toBe('This Month');
    expect(getTimeBucket('2026-09-01T08:00:00.000Z', now)).toBe('Earlier');
  });

  it('sorts articles by smart priority, newest, oldest, and title', () => {
    const items: INewsArticle[] = [
      makeArticle({ id: '1', title: 'Beta', priority: 'standard', publishedDate: '2026-12-01T11:00:00.000Z' }),
      makeArticle({ id: '2', title: 'Alpha', priority: 'breaking', publishedDate: '2026-11-29T10:00:00.000Z' }),
      makeArticle({ id: '3', title: 'Gamma', priority: 'featured', isPinned: true, publishedDate: '2026-11-30T10:00:00.000Z' })
    ];

    expect(sortArticles(items, 'smart').map((i) => i.id)).toEqual(['2', '3', '1']);
    expect(sortArticles(items, 'newest').map((i) => i.id)).toEqual(['1', '3', '2']);
    expect(sortArticles(items, 'oldest').map((i) => i.id)).toEqual(['2', '3', '1']);
    expect(sortArticles(items, 'title').map((i) => i.id)).toEqual(['2', '1', '3']);
  });

  it('filters by search, category, priority, and bookmarks', () => {
    const items: INewsArticle[] = [
      makeArticle({ id: '1', title: 'SPFx Release', category: 'Engineering', priority: 'breaking', tags: ['heft'] }),
      makeArticle({ id: '2', title: 'Town Hall', category: 'Events', priority: 'standard', tags: ['video'] })
    ];

    const bookmarks: Set<string> = new Set<string>(['2']);

    expect(
      filterArticles(items, {
        search: 'heft',
        category: 'all',
        priorityFilter: 'all',
        bookmarkedIds: bookmarks
      }).map((i) => i.id)
    ).toEqual(['1']);

    expect(
      filterArticles(items, {
        search: '',
        category: 'all',
        priorityFilter: 'bookmarked',
        bookmarkedIds: bookmarks
      }).map((i) => i.id)
    ).toEqual(['2']);
  });

  it('computes category counts, deduplicates, resolves site URLs, and creates SVG cover data URIs', () => {
    const items: INewsArticle[] = [
      makeArticle({ id: '1', category: 'Engineering', url: 'https://contoso.sharepoint.com/a' }),
      makeArticle({ id: '2', category: 'Engineering', url: 'https://contoso.sharepoint.com/a' }),
      makeArticle({ id: '3', category: 'Security', url: 'https://contoso.sharepoint.com/b' })
    ];
    const deduped = deduplicateArticles(items);
    expect(deduped.length).toBe(2);
    expect(getCategoryCounts(deduped)).toEqual([
      { name: 'Engineering', count: 1 },
      { name: 'Security', count: 1 }
    ]);

    expect(resolveSiteUrl('/sites/hr', 'https://contoso.sharepoint.com/sites/intranet')).toBe(
      'https://contoso.sharepoint.com/sites/hr'
    );
    expect(getCategoryCoverSvgDataUri('Engineering', 'Hello')).toContain('data:image/svg+xml;utf8,');
  });
});
