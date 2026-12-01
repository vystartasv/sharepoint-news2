import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import {
  INewsArticle,
  INewsLoadResult,
  NewsBackendMode,
  NewsPriority,
  NewsSourceOrigin
} from '../models/INewsTypes';
import { getDemoNewsArticles } from '../data/demoNewsData';
import {
  deduplicateArticles,
  estimateReadTimeMinutes,
  isExpired,
  normalizePriority,
  parseTags,
  resolveSiteUrl,
  sanitizeHtml,
  stripHtml
} from '../utils/newsHelpers';

export interface ILoadNewsOptions {
  spHttpClient: SPHttpClient;
  currentWebUrl: string;
  currentWebTitle: string;
  backendMode: NewsBackendMode;
  editorialListTitle: string;
  additionalSiteUrls?: string;
  includeRegularPages?: boolean;
  includeDemoFallback?: boolean;
  maxItemsPerSource?: number;
  isLocalWorkbench?: boolean;
}

interface IRawSitePageItem {
  Id: number;
  Title?: string;
  Description?: string;
  FileRef?: string;
  PromotedState?: number;
  BannerImageUrl?: { Url?: string } | string;
  FirstPublishedDate?: string;
  Modified?: string;
  Created?: string;
  CanvasContent1?: string;
  OData__TopicHeader?: string;
  Author?: { Title?: string; EMail?: string };
}

interface IRawEditorialItem {
  Id: number;
  Title?: string;
  PulseCategory?: string;
  PulsePriority?: string;
  PulseSummary?: string;
  PulseBodyHtml?: string;
  PulseCoverUrl?: { Url?: string } | string;
  PulseReadMinutes?: number;
  PulsePinned?: boolean;
  PulseExpiresOn?: string;
  PulseTags?: string;
  PulseCtaLabel?: string;
  PulseCtaUrl?: string;
  Created?: string;
  Modified?: string;
  Author?: { Title?: string; EMail?: string };
}

function extractImageUrl(value?: { Url?: string } | string): string | undefined {
  if (!value) {
    return undefined;
  }
  if (typeof value === 'string') {
    const trimmed: string = value.trim();
    return trimmed || undefined;
  }
  if (value.Url) {
    const trimmed: string = value.Url.trim();
    return trimmed || undefined;
  }
  return undefined;
}

function escapeODataString(value: string): string {
  return value.replace(/'/g, "''");
}

function mapSitePageToArticle(
  item: IRawSitePageItem,
  siteUrl: string,
  siteTitle?: string
): INewsArticle {
  const title: string = (item.Title || 'Untitled Page').trim();
  const canvasPlain: string = stripHtml(item.CanvasContent1);
  const rawSummary: string = (item.Description || '').trim() || canvasPlain.slice(0, 240);
  const summary: string = rawSummary.length > 240 ? `${rawSummary.slice(0, 237)}...` : rawSummary;
  const originMatch: RegExpMatchArray | null = siteUrl.match(/^(https?:\/\/[^/]+)/i);
  const origin: string = originMatch ? originMatch[1] : '';
  const fileRef: string = item.FileRef || '';
  const url: string = fileRef
    ? fileRef.indexOf('http') === 0
      ? fileRef
      : `${origin}${fileRef}`
    : `${siteUrl}/SitePages`;
  const publishedDate: string = item.FirstPublishedDate || item.Modified || item.Created || new Date().toISOString();
  const category: string = (item.OData__TopicHeader || '').trim() || (item.PromotedState === 2 ? 'SharePoint News' : 'Site Pages');
  const bodyHtml: string = sanitizeHtml(item.CanvasContent1) || (summary ? `<p>${summary}</p>` : '<p>Open the full SharePoint page to read the complete article.</p>');
  const authorEmail: string | undefined = item.Author?.EMail;
  const authorPhotoUrl: string | undefined = authorEmail
    ? `${siteUrl}/_layouts/15/userphoto.aspx?size=M&accountname=${encodeURIComponent(authorEmail)}`
    : undefined;

  return {
    id: `sp-page-${siteUrl}-${item.Id}`,
    itemId: item.Id,
    title,
    summary: summary || 'Published SharePoint story.',
    bodyHtml,
    category,
    priority: item.PromotedState === 2 ? 'featured' : 'standard',
    isPinned: false,
    publishedDate,
    authorName: item.Author?.Title || 'SharePoint Author',
    authorEmail,
    authorPhotoUrl,
    coverImageUrl: extractImageUrl(item.BannerImageUrl),
    url,
    source: 'sitePages',
    siteTitle: siteTitle || 'Current Site',
    siteUrl,
    readTimeMinutes: estimateReadTimeMinutes(canvasPlain || summary),
    tags: category ? [category] : []
  };
}

function mapEditorialItemToArticle(
  item: IRawEditorialItem,
  siteUrl: string,
  listTitle: string,
  siteTitle?: string
): INewsArticle {
  const title: string = (item.Title || 'Untitled Article').trim();
  const isPinned: boolean = Boolean(item.PulsePinned);
  const priority: NewsPriority = normalizePriority(item.PulsePriority, isPinned);
  const bodyHtml: string = sanitizeHtml(item.PulseBodyHtml) || `<p>${item.PulseSummary || title}</p>`;
  const summary: string = (item.PulseSummary || '').trim() || stripHtml(bodyHtml).slice(0, 240);
  const readTimeMinutes: number =
    typeof item.PulseReadMinutes === 'number' && item.PulseReadMinutes > 0
      ? Math.round(item.PulseReadMinutes)
      : estimateReadTimeMinutes(bodyHtml || summary);
  const authorEmail: string | undefined = item.Author?.EMail;
  const authorPhotoUrl: string | undefined = authorEmail
    ? `${siteUrl}/_layouts/15/userphoto.aspx?size=M&accountname=${encodeURIComponent(authorEmail)}`
    : undefined;
  const listItemUrl: string = `${siteUrl}/Lists/${encodeURIComponent(listTitle)}/DispForm.aspx?ID=${item.Id}`;

  return {
    id: `editorial-${siteUrl}-${item.Id}`,
    itemId: item.Id,
    title,
    summary: summary || 'Editorial announcement.',
    bodyHtml,
    category: (item.PulseCategory || 'Announcements').trim(),
    priority,
    isPinned,
    publishedDate: item.Created || item.Modified || new Date().toISOString(),
    expiresOn: item.PulseExpiresOn || undefined,
    authorName: item.Author?.Title || 'Editorial Desk',
    authorEmail,
    authorPhotoUrl,
    coverImageUrl: extractImageUrl(item.PulseCoverUrl),
    url: item.PulseCtaUrl || listItemUrl,
    source: 'editorialList',
    siteTitle: siteTitle || 'Editorial Desk',
    siteUrl,
    readTimeMinutes,
    tags: parseTags(item.PulseTags),
    ctaLabel: item.PulseCtaLabel || undefined,
    ctaUrl: item.PulseCtaUrl || undefined
  };
}

async function fetchJsonSafely<T>(
  spHttpClient: SPHttpClient,
  url: string
): Promise<{ ok: boolean; status: number; data?: T }> {
  const response: SPHttpClientResponse = await spHttpClient.get(
    url,
    SPHttpClient.configurations.v1
  );
  if (!response.ok) {
    return { ok: false, status: response.status };
  }
  const data: T = (await response.json()) as T;
  return { ok: true, status: response.status, data };
}

async function fetchSitePagesFromSite(
  spHttpClient: SPHttpClient,
  siteUrl: string,
  siteTitle: string,
  includeRegularPages: boolean,
  top: number
): Promise<INewsArticle[]> {
  const filterClause: string = includeRegularPages
    ? 'FSObjType eq 0'
    : 'PromotedState eq 2 and FSObjType eq 0';
  const primarySelect: string =
    'Id,Title,Description,FileRef,PromotedState,BannerImageUrl,FirstPublishedDate,Modified,Created,CanvasContent1,OData__TopicHeader,Author/Title,Author/EMail';
  const fallbackSelect: string =
    'Id,Title,Description,FileRef,PromotedState,BannerImageUrl,FirstPublishedDate,Modified,Created,Author/Title,Author/EMail';

  const buildUrl = (selectFields: string): string =>
    `${siteUrl}/_api/web/lists/GetByTitle('Site Pages')/items?$select=${selectFields}&$expand=Author&$filter=${encodeURIComponent(
      filterClause
    )}&$orderby=FirstPublishedDate desc,Modified desc&$top=${top}`;

  let result = await fetchJsonSafely<{ value?: IRawSitePageItem[] }>(
    spHttpClient,
    buildUrl(primarySelect)
  );

  if (!result.ok && result.status === 400) {
    result = await fetchJsonSafely<{ value?: IRawSitePageItem[] }>(
      spHttpClient,
      buildUrl(fallbackSelect)
    );
  }

  if (!result.ok || !result.data || !Array.isArray(result.data.value)) {
    return [];
  }

  return result.data.value
    .filter((item) => Boolean(item.Title))
    .map((item) => mapSitePageToArticle(item, siteUrl, siteTitle));
}

async function fetchEditorialListFromSite(
  spHttpClient: SPHttpClient,
  siteUrl: string,
  siteTitle: string,
  listTitle: string,
  top: number
): Promise<{ exists: boolean; articles: INewsArticle[] }> {
  const safeListTitle: string = escapeODataString(listTitle || 'PulseNews');
  const selectFields: string =
    'Id,Title,PulseCategory,PulsePriority,PulseSummary,PulseBodyHtml,PulseCoverUrl,PulseReadMinutes,PulsePinned,PulseExpiresOn,PulseTags,PulseCtaLabel,PulseCtaUrl,Created,Modified,Author/Title,Author/EMail';
  const url: string = `${siteUrl}/_api/web/lists/GetByTitle('${safeListTitle}')/items?$select=${selectFields}&$expand=Author&$orderby=Created desc&$top=${top}`;

  const result = await fetchJsonSafely<{ value?: IRawEditorialItem[] }>(spHttpClient, url);
  if (!result.ok) {
    if (result.status === 404) {
      return { exists: false, articles: [] };
    }
    // Fallback minimal query if custom columns differ on a user-picked list
    const minimalUrl: string = `${siteUrl}/_api/web/lists/GetByTitle('${safeListTitle}')/items?$select=Id,Title,Created,Modified,Author/Title,Author/EMail&$expand=Author&$orderby=Created desc&$top=${top}`;
    const minimalResult = await fetchJsonSafely<{ value?: IRawEditorialItem[] }>(
      spHttpClient,
      minimalUrl
    );
    if (!minimalResult.ok || !minimalResult.data || !Array.isArray(minimalResult.data.value)) {
      return { exists: result.status !== 404, articles: [] };
    }
    return {
      exists: true,
      articles: minimalResult.data.value.map((item) =>
        mapEditorialItemToArticle(item, siteUrl, listTitle, siteTitle)
      )
    };
  }

  const rows: IRawEditorialItem[] = result.data?.value || [];
  const articles: INewsArticle[] = rows
    .filter((item) => Boolean(item.Title))
    .map((item) => mapEditorialItemToArticle(item, siteUrl, listTitle, siteTitle))
    .filter((article) => !isExpired(article.expiresOn));

  return { exists: true, articles };
}

export async function checkEditorialListExists(
  spHttpClient: SPHttpClient,
  siteUrl: string,
  listTitle: string
): Promise<boolean> {
  const safeListTitle: string = escapeODataString(listTitle || 'PulseNews');
  const url: string = `${siteUrl.replace(/\/+$/, '')}/_api/web/lists/GetByTitle('${safeListTitle}')?$select=Id,Title`;
  const result = await fetchJsonSafely<{ Id?: string }>(spHttpClient, url);
  return result.ok;
}

export async function loadNewsArticles(options: ILoadNewsOptions): Promise<INewsLoadResult> {
  const currentWebUrl: string = options.currentWebUrl.replace(/\/+$/, '');
  const listTitle: string = (options.editorialListTitle || 'PulseNews').trim();
  const maxPerSource: number = options.maxItemsPerSource || 24;

  if (options.backendMode === 'demo' || options.isLocalWorkbench) {
    return {
      articles: getDemoNewsArticles(currentWebUrl),
      activeSources: ['demo'],
      editorialListExists: false,
      warnings: []
    };
  }

  const rawExtraSites: string[] = (options.additionalSiteUrls || '')
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const siteTargets: Array<{ url: string; title: string }> = [
    { url: currentWebUrl, title: options.currentWebTitle || 'Current Site' }
  ];

  const seenSiteUrls: Set<string> = new Set<string>([currentWebUrl.toLowerCase()]);
  for (const rawSite of rawExtraSites) {
    const resolved: string = resolveSiteUrl(rawSite, currentWebUrl);
    if (!seenSiteUrls.has(resolved.toLowerCase())) {
      seenSiteUrls.add(resolved.toLowerCase());
      const slug: string = resolved.split('/').pop() || 'Hub Site';
      siteTargets.push({ url: resolved, title: slug });
    }
  }

  const wantSitePages: boolean = options.backendMode === 'auto' || options.backendMode === 'sitePages';
  const wantEditorial: boolean = options.backendMode === 'auto' || options.backendMode === 'editorialList';

  const gathered: INewsArticle[] = [];
  const activeSourcesSet: Set<NewsSourceOrigin> = new Set<NewsSourceOrigin>();
  const warnings: string[] = [];
  let editorialListExists: boolean = false;

  const siteTasks: Array<Promise<void>> = siteTargets.map(async (site, index) => {
    const isCurrent: boolean = index === 0;
    const promises: Array<Promise<void>> = [];

    if (wantSitePages) {
      promises.push(
        fetchSitePagesFromSite(
          options.spHttpClient,
          site.url,
          site.title,
          Boolean(options.includeRegularPages),
          maxPerSource
        )
          .then((pages) => {
            if (pages.length > 0) {
              gathered.push(...pages);
              activeSourcesSet.add('sitePages');
            }
          })
          .catch(() => {
            warnings.push(`Could not load Site Pages from ${site.title}.`);
          })
      );
    }

    if (wantEditorial) {
      promises.push(
        fetchEditorialListFromSite(
          options.spHttpClient,
          site.url,
          site.title,
          listTitle,
          maxPerSource
        )
          .then((res) => {
            if (isCurrent && res.exists) {
              editorialListExists = true;
            }
            if (res.articles.length > 0) {
              gathered.push(...res.articles);
              activeSourcesSet.add('editorialList');
            }
          })
          .catch(() => {
            if (isCurrent) {
              warnings.push(`Could not load list "${listTitle}".`);
            }
          })
      );
    }

    await Promise.all(promises);
  });

  await Promise.all(siteTasks);

  let finalArticles: INewsArticle[] = deduplicateArticles(gathered);
  if (finalArticles.length === 0 && options.includeDemoFallback) {
    finalArticles = getDemoNewsArticles(currentWebUrl);
    activeSourcesSet.add('demo');
  }

  return {
    articles: finalArticles,
    activeSources: Array.from(activeSourcesSet),
    editorialListExists,
    warnings
  };
}

export async function updateEditorialPriority(
  spHttpClient: SPHttpClient,
  siteUrl: string,
  listTitle: string,
  itemId: number,
  priority: 'Breaking' | 'Featured' | 'Standard',
  isPinned: boolean
): Promise<boolean> {
  const safeListTitle: string = escapeODataString(listTitle || 'PulseNews');
  const url: string = `${siteUrl.replace(/\/+$/, '')}/_api/web/lists/GetByTitle('${safeListTitle}')/items(${itemId})`;
  const response: SPHttpClientResponse = await spHttpClient.post(
    url,
    SPHttpClient.configurations.v1,
    {
      headers: {
        'IF-MATCH': '*',
        'X-HTTP-Method': 'MERGE',
        'Content-Type': 'application/json;odata=nometadata'
      },
      body: JSON.stringify({
        PulsePriority: priority,
        PulsePinned: isPinned
      })
    }
  );
  return response.ok;
}

export async function promoteSitePageToNews(
  spHttpClient: SPHttpClient,
  siteUrl: string,
  itemId: number
): Promise<boolean> {
  const url: string = `${siteUrl.replace(/\/+$/, '')}/_api/web/lists/GetByTitle('Site Pages')/items(${itemId})`;
  const response: SPHttpClientResponse = await spHttpClient.post(
    url,
    SPHttpClient.configurations.v1,
    {
      headers: {
        'IF-MATCH': '*',
        'X-HTTP-Method': 'MERGE',
        'Content-Type': 'application/json;odata=nometadata'
      },
      body: JSON.stringify({
        PromotedState: 2
      })
    }
  );
  return response.ok;
}
