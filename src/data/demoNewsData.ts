import { INewsArticle } from '../models/INewsTypes';

export function getDemoNewsArticles(siteUrl: string): INewsArticle[] {
  const now: number = Date.now();
  const hoursAgo = (h: number): string => new Date(now - h * 3600000).toISOString();
  const daysAgo = (d: number): string => new Date(now - d * 86400000).toISOString();
  const baseUrl: string = siteUrl || 'https://example.sharepoint.com';

  return [
    {
      id: 'demo-1',
      title: 'Q4 Hybrid Workplace Rollout: Smart Spaces & Unified Intranet Hub',
      summary: 'Starting Monday, all regional hubs switch to the new PulseNews editorial workflow with live occupancy badges, instant executive briefings, and unified search across project sites.',
      bodyHtml: '<p>Starting Monday, all regional hubs switch to the new <strong>PulseNews editorial workflow</strong> with instant executive briefings, structured categories, and unified cross-site aggregation.</p><p>Communications teams can now publish urgent updates directly to the site-wide Breaking News Ticker while keeping deeper stories organized in the multi-view hub.</p><ul><li>Six tailored views for front-page storytelling, dense wire digests, and chronological briefings.</li><li>Zero-config support for native SharePoint Site Pages plus optional structured editorial lists.</li><li>Full SharePoint section theme adaptation across light, soft, strong, and dark backgrounds.</li></ul>',
      category: 'Announcements',
      priority: 'breaking',
      isPinned: true,
      publishedDate: hoursAgo(2),
      authorName: 'Elena Vance',
      authorEmail: 'elena.vance@contoso.com',
      url: `${baseUrl}/SitePages`,
      source: 'demo',
      siteTitle: 'Intranet Home',
      readTimeMinutes: 3,
      tags: ['Workplace', 'Rollout', 'Q4']
    },
    {
      id: 'demo-2',
      title: 'Engineering Digest: Zero-Downtime Search Indexing & SPFx 1.24 Migration',
      summary: 'Our platform engineering group completed the migration to Rush Stack Heft and SharePoint Framework 1.24, cutting bundle sizes by 28% and improving cold-start LCP.',
      bodyHtml: '<p>Platform engineering completed the migration to SharePoint Framework 1.24 and the Heft build rig, eliminating legacy Gulp bottlenecks and reducing client bundle footprint by 28%.</p><p>Teams authoring web parts and extensions can now ship multi-component solution packages with unified shared services and strict ESLint guarantees.</p>',
      category: 'Engineering',
      priority: 'featured',
      isPinned: true,
      publishedDate: hoursAgo(7),
      authorName: 'Marcus Chen',
      authorEmail: 'marcus.chen@contoso.com',
      url: `${baseUrl}/SitePages`,
      source: 'demo',
      siteTitle: 'Engineering Hub',
      readTimeMinutes: 4,
      tags: ['SPFx', 'Performance', 'Architecture']
    },
    {
      id: 'demo-3',
      title: 'Global Security Week: Passkey Enforcement & Phishing Resilience Results',
      summary: 'Over 96% of eligible staff have enrolled FIDO2 passkeys ahead of Friday’s deadline. Review the checklist for travel devices and shared kiosks.',
      bodyHtml: '<p>Security operations reports 96.4% passkey enrollment across global teams ahead of Friday’s enforcement milestone.</p><p>If you manage shared conference-room terminals or contractor accounts, review the hardware token exception flow before Friday at 17:00 UTC.</p>',
      category: 'Security',
      priority: 'featured',
      isPinned: false,
      publishedDate: daysAgo(1),
      authorName: 'Priya Nair',
      authorEmail: 'priya.nair@contoso.com',
      url: `${baseUrl}/SitePages`,
      source: 'demo',
      siteTitle: 'Trust Center',
      readTimeMinutes: 3,
      tags: ['Security', 'Identity', 'Passkeys']
    },
    {
      id: 'demo-4',
      title: 'Product Spotlight: Adaptive Editorial Layouts for Communication Sites',
      summary: 'A closer look at how Front Page Hero, Bento Mosaic, and Newsroom Wire help regional comms editors tailor signal density to every audience.',
      bodyHtml: '<p>Different intranet pages serve completely different reading habits. Executive landing pages need a bold Front Page hero, whereas engineering portals thrive on a dense Newsroom Wire.</p><p>PulseNews lets editors lock a default layout or empower readers to toggle views on demand.</p>',
      category: 'Product',
      priority: 'standard',
      isPinned: false,
      publishedDate: daysAgo(3),
      authorName: 'Liam O’Connor',
      authorEmail: 'liam.oconnor@contoso.com',
      url: `${baseUrl}/SitePages`,
      source: 'demo',
      siteTitle: 'Digital Workplace',
      readTimeMinutes: 2,
      tags: ['Design', 'Editorial', 'SharePoint']
    },
    {
      id: 'demo-5',
      title: 'People & Culture: Meet the 2026 Community Hackathon Winners',
      summary: 'Twenty-four cross-functional teams shipped accessibility improvements, multilingual digest bots, and onboarding kits in 48 hours.',
      bodyHtml: '<p>Congratulations to all 24 teams who participated in our annual Community Hackathon. Winning projects focused on screen-reader ergonomics, instant policy translation, and onboarding mentor matching.</p>',
      category: 'People & Culture',
      priority: 'standard',
      isPinned: false,
      publishedDate: daysAgo(6),
      authorName: 'Sofia Alvarez',
      authorEmail: 'sofia.alvarez@contoso.com',
      url: `${baseUrl}/SitePages`,
      source: 'demo',
      siteTitle: 'Life at Contoso',
      readTimeMinutes: 3,
      tags: ['Hackathon', 'Culture', 'Community']
    },
    {
      id: 'demo-6',
      title: 'Town Hall Recording & Q1 Roadmap Briefing Now Available',
      summary: 'Catch up on key milestones from yesterday’s all-hands, including customer adoption benchmarks, open-source initiatives, and upcoming regional summits.',
      bodyHtml: '<p>Missed the live Town Hall? The chapter-indexed replay, slide deck, and live Q&A transcript are now posted with full captions.</p>',
      category: 'Events',
      priority: 'standard',
      isPinned: false,
      publishedDate: daysAgo(12),
      authorName: 'David Kim',
      authorEmail: 'david.kim@contoso.com',
      url: `${baseUrl}/SitePages`,
      source: 'demo',
      siteTitle: 'Executive Comms',
      readTimeMinutes: 2,
      tags: ['Town Hall', 'Roadmap']
    }
  ];
}
