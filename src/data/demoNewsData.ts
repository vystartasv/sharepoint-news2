import { INewsArticle } from '../models/INewsTypes';

interface IDemoStory {
  title: string;
  summary: string;
  category: string;
  priority: 'breaking' | 'featured' | 'standard';
  pinned?: boolean;
  author: string;
  hoursAgo: number;
  tags: string[];
}

const STORIES: Record<'apple' | 'microsoft' | 'google' | 'default', ReadonlyArray<IDemoStory>> = {
  apple: [
    { title: 'Accessibility review added to the next design critique', summary: 'The product design team has added keyboard and VoiceOver checks to the upcoming component review. Share examples before the session.', category: 'Design', priority: 'breaking', pinned: true, author: 'Riley Morgan', hoursAgo: 2, tags: ['Accessibility', 'Review'] },
    { title: 'Updated component library is ready for feedback', summary: 'The refreshed library groups common patterns by task and includes usage notes for product teams preparing their next handoff.', category: 'Product', priority: 'featured', pinned: true, author: 'Casey Rivera', hoursAgo: 7, tags: ['Components', 'Feedback'] },
    { title: 'Design review office hours are open for booking', summary: 'Bring a prototype, an interaction question, or an early draft. The design systems team will host short review sessions this week.', category: 'Design', priority: 'featured', author: 'Jamie Lee', hoursAgo: 20, tags: ['Office hours', 'Design'] },
    { title: 'New guidance for writing clearer interface labels', summary: 'The content design guide now includes examples for settings, confirmation messages, and recovery steps.', category: 'Content Design', priority: 'standard', author: 'Taylor Brooks', hoursAgo: 48, tags: ['Writing', 'Guidelines'] },
    { title: 'Prototype library now includes reduced-motion examples', summary: 'Motion references have been updated with alternatives for people who prefer reduced animation.', category: 'Accessibility', priority: 'standard', author: 'Avery Kim', hoursAgo: 96, tags: ['Motion', 'Inclusive design'] },
    { title: 'Product design roundtable: notes and next steps', summary: 'Read the short recap from the latest cross-team roundtable and add questions for the next discussion.', category: 'Events', priority: 'standard', author: 'Jordan Bell', hoursAgo: 168, tags: ['Roundtable', 'Notes'] }
  ],
  microsoft: [
    { title: 'Cloud maintenance window scheduled for Saturday', summary: 'A planned update may briefly affect access to shared test environments. Save work before the window and check the service page for updates.', category: 'Operations', priority: 'breaking', pinned: true, author: 'Alex Chen', hoursAgo: 2, tags: ['Maintenance', 'Cloud'] },
    { title: 'Developer environment setup guide has been refreshed', summary: 'The onboarding guide now brings together access requests, local tooling, and the steps for validating a change before handoff.', category: 'Engineering', priority: 'featured', pinned: true, author: 'Priya Shah', hoursAgo: 7, tags: ['Onboarding', 'Developer tools'] },
    { title: 'Reliability review: action owners and follow-up', summary: 'The platform group has published the notes and follow-up owners from this week’s service reliability review.', category: 'Reliability', priority: 'featured', author: 'Noah Williams', hoursAgo: 20, tags: ['Reliability', 'Review'] },
    { title: 'Security checklist for shared development environments', summary: 'Review the latest guidance for access, secrets, and cleanup when working in a shared test environment.', category: 'Security', priority: 'standard', author: 'Mina Patel', hoursAgo: 48, tags: ['Security', 'Checklist'] },
    { title: 'API design office hours open on Thursday', summary: 'Bring a draft contract or integration question to the next API design session. Notes from previous sessions are linked on the engineering hub.', category: 'Engineering', priority: 'standard', author: 'Elliot Carter', hoursAgo: 96, tags: ['API', 'Office hours'] },
    { title: 'Platform community call: recording and notes', summary: 'The recording, captions, and written summary from the monthly platform community call are now available.', category: 'Events', priority: 'standard', author: 'Morgan Reed', hoursAgo: 168, tags: ['Community', 'Recording'] }
  ],
  google: [
    { title: 'Manager essentials session: registration is open', summary: 'People managers can reserve a place in the next practical session on team check-ins, feedback, and planning conversations.', category: 'Learning', priority: 'breaking', pinned: true, author: 'Maya Thompson', hoursAgo: 2, tags: ['Managers', 'Learning'] },
    { title: 'New starter guide brings key links together', summary: 'The updated guide collects workspace access, team introductions, and first-week tasks in one place for new colleagues.', category: 'Onboarding', priority: 'featured', pinned: true, author: 'Theo Martin', hoursAgo: 7, tags: ['Onboarding', 'Guides'] },
    { title: 'Wellbeing resources and local contacts updated', summary: 'The people portal now has current support links and local contacts. Check the details for your location.', category: 'Wellbeing', priority: 'featured', author: 'Nia Robinson', hoursAgo: 20, tags: ['Wellbeing', 'Resources'] },
    { title: 'Internal mobility Q&A: answers and recording', summary: 'Read answers to common questions about role conversations, applications, and preparing for an internal move.', category: 'Career Growth', priority: 'standard', author: 'Leo Garcia', hoursAgo: 48, tags: ['Careers', 'Q&A'] },
    { title: 'Community volunteer day: choose a local activity', summary: 'Browse available activities and contact the local coordinator about access needs or travel arrangements.', category: 'Community', priority: 'standard', author: 'Amara Okafor', hoursAgo: 96, tags: ['Volunteering', 'Community'] },
    { title: 'People team open forum: summary and next steps', summary: 'The latest open forum recap includes the topics raised, follow-up owners, and a link to submit questions for next time.', category: 'People', priority: 'standard', author: 'Evan Park', hoursAgo: 168, tags: ['Open forum', 'Notes'] }
  ],
  default: [
    { title: 'Planned service maintenance this Saturday', summary: 'Some shared services may be briefly unavailable during the maintenance window. Save open work before it begins.', category: 'Operations', priority: 'breaking', pinned: true, author: 'Communications Team', hoursAgo: 2, tags: ['Maintenance', 'Technology'] },
    { title: 'A simpler guide to getting started with shared projects', summary: 'The refreshed onboarding guide brings together workspace setup, file sharing, and the people to contact when you need help.', category: 'People & Culture', priority: 'featured', pinned: true, author: 'People Team', hoursAgo: 7, tags: ['Onboarding', 'Guides'] },
    { title: 'Review your account recovery options', summary: 'Check that your recovery email and phone number are current before your next sign-in. The Security team has posted a short checklist.', category: 'Security', priority: 'featured', author: 'Security Team', hoursAgo: 20, tags: ['Account access', 'Security'] },
    { title: 'Search is easier to use across project spaces', summary: 'Updated filters help teams narrow results by document type, workspace, and the date an item was last changed.', category: 'Product', priority: 'standard', author: 'Workplace Tools Team', hoursAgo: 48, tags: ['Search', 'Productivity'] },
    { title: 'Registration is open for the community volunteer day', summary: 'Choose a local activity and reserve a place. The events page has accessibility details, travel notes, and coordinator contacts.', category: 'Community', priority: 'standard', author: 'Community Team', hoursAgo: 96, tags: ['Volunteering', 'Events'] },
    { title: 'Quarterly town hall: agenda and recording', summary: 'The agenda and meeting recording are available for colleagues who could not join. Captions and a written summary are included.', category: 'Events', priority: 'standard', author: 'Events Team', hoursAgo: 168, tags: ['Town hall', 'Recording'] }
  ]
};

export function getDemoNewsArticles(siteUrl: string): INewsArticle[] {
  const site: string = siteUrl.toLowerCase();
  const brand = site.includes('apple') ? 'apple' : site.includes('microsoft') ? 'microsoft' : site.includes('google') ? 'google' : 'default';
  const baseUrl: string = siteUrl || 'https://example.invalid';
  const now: number = Date.now();

  return STORIES[brand].map((story, index) => ({
    id: `demo-${brand}-${index + 1}`,
    title: story.title,
    summary: story.summary,
    bodyHtml: `<p>${story.summary}</p><p>This is fictional sample content for the PulseNews concept demo.</p>`,
    category: story.category,
    priority: story.priority,
    isPinned: Boolean(story.pinned),
    publishedDate: new Date(now - story.hoursAgo * 3600000).toISOString(),
    authorName: story.author,
    authorEmail: `demo-${index + 1}@example.invalid`,
    url: `${baseUrl}/SitePages`,
    source: 'demo',
    siteTitle: brand === 'default' ? 'Sample Newsroom' : `${story.category} Demo`,
    readTimeMinutes: 2,
    tags: story.tags
  }));
}
