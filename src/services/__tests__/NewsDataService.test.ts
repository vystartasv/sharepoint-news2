jest.mock('@microsoft/sp-http', () => ({
  SPHttpClient: {
    configurations: {
      v1: {}
    }
  }
}));

import { SPHttpClient } from '@microsoft/sp-http';
import { loadNewsArticles } from '../NewsDataService';

function createMockSpHttpClient(
  handler: (url: string) => { ok: boolean; status: number; jsonData?: unknown }
): SPHttpClient {
  return {
    get: async (url: string) => {
      const res = handler(url);
      return {
        ok: res.ok,
        status: res.status,
        json: async () => res.jsonData
      };
    }
  } as unknown as SPHttpClient;
}

describe('NewsDataService', () => {
  it('returns demo dataset in demo mode without network calls', async () => {
    const client = createMockSpHttpClient(() => {
      throw new Error('Should not be called');
    });

    const result = await loadNewsArticles({
      spHttpClient: client,
      currentWebUrl: 'https://contoso.sharepoint.com/sites/news',
      currentWebTitle: 'News Site',
      backendMode: 'demo',
      editorialListTitle: 'PulseNews'
    });

    expect(result.activeSources).toEqual(['demo']);
    expect(result.articles.length).toBeGreaterThanOrEqual(6);
    expect(result.articles[0].source).toBe('demo');
  });

  it('merges Site Pages news and Editorial List items in auto mode and skips expired items', async () => {
    const futureIso: string = new Date(Date.now() + 86400000).toISOString();
    const pastIso: string = new Date(Date.now() - 86400000).toISOString();

    const client = createMockSpHttpClient((url: string) => {
      if (url.indexOf("GetByTitle('Site Pages')") !== -1) {
        return {
          ok: true,
          status: 200,
          jsonData: {
            value: [
              {
                Id: 10,
                Title: 'Native SharePoint News Post',
                Description: 'From Site Pages',
                FileRef: '/sites/news/SitePages/native.aspx',
                PromotedState: 2,
                FirstPublishedDate: '2026-12-01T08:00:00.000Z',
                Author: { Title: 'Alice', EMail: 'alice@contoso.com' }
              }
            ]
          }
        };
      }
      if (url.indexOf("GetByTitle('PulseNews')") !== -1) {
        return {
          ok: true,
          status: 200,
          jsonData: {
            value: [
              {
                Id: 1,
                Title: 'Active Breaking Bulletin',
                PulseCategory: 'Announcements',
                PulsePriority: 'Breaking',
                PulseSummary: 'Urgent update',
                PulsePinned: true,
                PulseExpiresOn: futureIso,
                Created: '2026-12-01T10:00:00.000Z',
                Author: { Title: 'Bob' }
              },
              {
                Id: 2,
                Title: 'Expired Bulletin',
                PulseCategory: 'Announcements',
                PulsePriority: 'Breaking',
                PulseExpiresOn: pastIso,
                Created: '2026-11-01T10:00:00.000Z'
              }
            ]
          }
        };
      }
      return { ok: false, status: 404 };
    });

    const result = await loadNewsArticles({
      spHttpClient: client,
      currentWebUrl: 'https://contoso.sharepoint.com/sites/news',
      currentWebTitle: 'News Site',
      backendMode: 'auto',
      editorialListTitle: 'PulseNews'
    });

    expect(result.editorialListExists).toBe(true);
    expect(result.activeSources).toContain('sitePages');
    expect(result.activeSources).toContain('editorialList');
    expect(result.articles.map((a) => a.title)).toEqual([
      'Native SharePoint News Post',
      'Active Breaking Bulletin'
    ]);
  });

  it('handles missing editorial list gracefully without errors', async () => {
    const client = createMockSpHttpClient(() => ({ ok: false, status: 404 }));

    const result = await loadNewsArticles({
      spHttpClient: client,
      currentWebUrl: 'https://contoso.sharepoint.com/sites/news',
      currentWebTitle: 'News Site',
      backendMode: 'auto',
      editorialListTitle: 'PulseNews',
      includeDemoFallback: true
    });

    expect(result.editorialListExists).toBe(false);
    expect(result.activeSources).toEqual(['demo']);
    expect(result.articles.length).toBeGreaterThan(0);
  });
});
