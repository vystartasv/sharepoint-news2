import { INewsArticle } from '../models/INewsTypes';
import cloudLearningCover from '../webparts/pulseNewsHubWebPart/assets/demo/cloud-learning.jpg';
import cloudOperationsCover from '../webparts/pulseNewsHubWebPart/assets/demo/cloud-operations.jpg';
import cloudReliabilityCover from '../webparts/pulseNewsHubWebPart/assets/demo/cloud-reliability.jpg';
import cloudEngineeringCover from '../webparts/pulseNewsHubWebPart/assets/demo/cloud-engineering.jpg';
import peopleCommunityCover from '../webparts/pulseNewsHubWebPart/assets/demo/people-community.jpg';
import peopleLearningCover from '../webparts/pulseNewsHubWebPart/assets/demo/people-learning.jpg';
import peopleOperationsCover from '../webparts/pulseNewsHubWebPart/assets/demo/people-operations.jpg';
import peopleWellbeingCover from '../webparts/pulseNewsHubWebPart/assets/demo/people-wellbeing.jpg';
import productAccessibilityCover from '../webparts/pulseNewsHubWebPart/assets/demo/product-accessibility.jpg';
import productDesignCover from '../webparts/pulseNewsHubWebPart/assets/demo/product-design.jpg';
import productResearchCover from '../webparts/pulseNewsHubWebPart/assets/demo/product-research.jpg';
import productSystemsCover from '../webparts/pulseNewsHubWebPart/assets/demo/product-systems.jpg';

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
    { title: 'Accessibility review added to the next design critique', summary: 'The next component critique now includes keyboard, VoiceOver, and contrast checks. Add a flow to the review board by Wednesday so the team can test it with the current prototype.', category: 'Design', priority: 'featured', pinned: true, author: 'Riley Morgan', hoursAgo: 2, tags: ['Accessibility', 'Review'] },
    { title: 'Updated component library is ready for feedback', summary: 'The refreshed library groups patterns by task and includes usage notes for handoff. Product teams can leave comments on the three updated navigation patterns through Friday.', category: 'Product', priority: 'featured', pinned: true, author: 'Casey Rivera', hoursAgo: 7, tags: ['Components', 'Feedback'] },
    { title: 'Design review office hours are open for booking', summary: 'Bring a prototype, an interaction question, or an early draft. The design systems team has six 20-minute slots available this week; reserve one on the critique calendar.', category: 'Design', priority: 'standard', author: 'Jamie Lee', hoursAgo: 20, tags: ['Office hours', 'Design'] },
    { title: 'New guidance for writing clearer interface labels', summary: 'The content design guide now includes examples for settings, confirmation messages, and recovery steps. Use the checklist before handing copy to engineering.', category: 'Content Design', priority: 'standard', author: 'Taylor Brooks', hoursAgo: 32, tags: ['Writing', 'Guidelines'] },
    { title: 'Prototype library now includes reduced-motion examples', summary: 'Motion references now pair each transition with a reduced-motion alternative. Designers can copy the annotated examples into new prototypes.', category: 'Accessibility', priority: 'standard', author: 'Avery Kim', hoursAgo: 48, tags: ['Motion', 'Inclusive design'] },
    { title: 'Product design roundtable: notes and next steps', summary: 'The latest cross-team roundtable recap captures three decisions, their owners, and open questions for the next session. Add comments to the notes by Thursday.', category: 'Events', priority: 'standard', author: 'Jordan Bell', hoursAgo: 64, tags: ['Roundtable', 'Notes'] },
    { title: 'Field research synthesis: first-run setup', summary: 'Five moderated sessions surfaced two points of hesitation in first-run setup. The synthesis includes anonymized quotes and a prototype link for the next review.', category: 'Research', priority: 'standard', author: 'Samira Patel', hoursAgo: 82, tags: ['Research', 'Onboarding'] },
    { title: 'Design system release 4.2: what changed', summary: 'Release 4.2 adds clearer focus states, refreshed form guidance, and migration notes for the legacy alert component. Check the change log before starting a new build.', category: 'Design Systems', priority: 'standard', author: 'Devon Wright', hoursAgo: 108, tags: ['Release notes', 'Components'] },
    { title: 'New critique format begins next sprint', summary: 'The studio is trialling shorter, question-led critiques next sprint. Read the facilitator guide and add one topic to the shared agenda before Monday.', category: 'Ways of Working', priority: 'standard', author: 'Morgan Ellis', hoursAgo: 136, tags: ['Critique', 'Planning'] },
    { title: 'Meet the prototyping team: Linh Tran', summary: 'Linh joins the design systems group after working on assistive technology research. In a short introduction, she shares how the team can bring accessibility questions into discovery earlier.', category: 'People', priority: 'standard', author: 'Riley Morgan', hoursAgo: 162, tags: ['Team', 'Introduction'] }
  ],
  microsoft: [
    { title: 'Test cluster maintenance begins Thursday at 18:00', summary: 'The staging cluster will be unavailable for up to 30 minutes during a certificate rotation. Save active test runs by 17:45 and follow the service channel for recovery updates.', category: 'Operations', priority: 'breaking', pinned: true, author: 'Alex Chen', hoursAgo: 2, tags: ['Maintenance', 'Cloud'] },
    { title: 'Developer environment setup guide has been refreshed', summary: 'The onboarding guide now covers access requests, local tooling, and the validation steps required before handoff. New starters can follow it from a clean machine in about 25 minutes.', category: 'Engineering', priority: 'featured', pinned: true, author: 'Priya Shah', hoursAgo: 7, tags: ['Onboarding', 'Developer tools'] },
    { title: 'Reliability review: action owners and follow-up', summary: 'The platform group published the service review decisions with an owner and due date for each action. Review the two open items before Friday’s checkpoint.', category: 'Reliability', priority: 'featured', author: 'Noah Williams', hoursAgo: 20, tags: ['Reliability', 'Review'] },
    { title: 'Security checklist for shared development environments', summary: 'The updated checklist clarifies role-based access, secret rotation, and cleanup for shared test environments. Service owners should confirm their access groups this sprint.', category: 'Security', priority: 'standard', author: 'Mina Patel', hoursAgo: 32, tags: ['Security', 'Checklist'] },
    { title: 'API design office hours open on Thursday', summary: 'Bring a draft contract or integration question to the next API design session. There are four review slots, and prior decisions are linked from the engineering hub.', category: 'Engineering', priority: 'standard', author: 'Elliot Carter', hoursAgo: 48, tags: ['API', 'Office hours'] },
    { title: 'Platform community call: recording and notes', summary: 'The monthly call recording includes captions and a written recap. This session covers deployment guardrails and the new service ownership map.', category: 'Events', priority: 'standard', author: 'Morgan Reed', hoursAgo: 64, tags: ['Community', 'Recording'] },
    { title: 'Incident review: cache recovery actions complete', summary: 'The follow-up to last week’s cache recovery exercise is complete. Read the timeline, the two reliability changes, and the remaining monitoring action before the next on-call handover.', category: 'Reliability', priority: 'standard', author: 'Harper Liu', hoursAgo: 82, tags: ['Incident review', 'Actions'] },
    { title: 'Cloud foundations cohort opens for applications', summary: 'The six-week learning cohort pairs engineers with a platform mentor for hands-on infrastructure work. Apply with a short project goal by next Wednesday.', category: 'Learning', priority: 'standard', author: 'Imani Brooks', hoursAgo: 108, tags: ['Learning', 'Cloud'] },
    { title: 'Service ownership map updated for Q3', summary: 'The ownership map now includes escalation contacts and recovery documentation for every tier-one service. Team leads should verify their entries before the quarterly review.', category: 'Operations', priority: 'standard', author: 'Alex Chen', hoursAgo: 136, tags: ['Ownership', 'On-call'] },
    { title: 'Meet the observability group: Mateo Ruiz', summary: 'Mateo joins the platform team to improve tracing standards across services. His first office hours focus on practical instrumentation patterns and dashboard reviews.', category: 'People', priority: 'standard', author: 'Priya Shah', hoursAgo: 162, tags: ['Team', 'Introduction'] }
  ],
  google: [
    { title: 'Manager essentials: registration closes Friday', summary: 'The next practical session covers team check-ins, feedback, and planning conversations. Managers can reserve a place and submit one scenario for the facilitator to work through.', category: 'Learning', priority: 'featured', pinned: true, author: 'Maya Thompson', hoursAgo: 2, tags: ['Managers', 'Learning'] },
    { title: 'New starter guide brings key links together', summary: 'The updated guide collects workspace access, team introductions, and first-week tasks. People partners can use the linked checklist to prepare a new colleague’s first day.', category: 'Onboarding', priority: 'featured', pinned: true, author: 'Theo Martin', hoursAgo: 7, tags: ['Onboarding', 'Guides'] },
    { title: 'Wellbeing resources and local contacts updated', summary: 'The people portal now brings support resources and local contacts together by region. Review the location details and share the page with your team if useful.', category: 'Wellbeing', priority: 'standard', author: 'Nia Robinson', hoursAgo: 20, tags: ['Wellbeing', 'Resources'] },
    { title: 'Internal mobility Q&A: answers and recording', summary: 'The Q&A recap answers common questions about career conversations, applications, and preparing for an internal move. The recording is captioned and the next session date is included.', category: 'Career Growth', priority: 'standard', author: 'Leo Garcia', hoursAgo: 32, tags: ['Careers', 'Q&A'] },
    { title: 'Community volunteer day: choose a local activity', summary: 'Colleagues can choose from three local activities, each with travel and accessibility notes. Confirm your place with the city coordinator by Tuesday.', category: 'Community', priority: 'standard', author: 'Amara Okafor', hoursAgo: 48, tags: ['Volunteering', 'Community'] },
    { title: 'People team open forum: summary and next steps', summary: 'The latest open forum recap lists questions raised, follow-up owners, and target dates. Submit a topic for the next session through the linked form.', category: 'People', priority: 'standard', author: 'Evan Park', hoursAgo: 64, tags: ['Open forum', 'Notes'] },
    { title: 'Benefits Q&A: what changed this quarter', summary: 'The benefits team has published a plain-language summary of this quarter’s plan updates, with a separate section for questions that depend on location.', category: 'Benefits', priority: 'standard', author: 'Sofia Ahmed', hoursAgo: 82, tags: ['Benefits', 'Q&A'] },
    { title: 'New manager circle begins next month', summary: 'A four-session peer group will help first-time managers share practical approaches to team rituals and feedback. Read the time commitment before signing up.', category: 'Learning', priority: 'standard', author: 'Maya Thompson', hoursAgo: 108, tags: ['Managers', 'Peer learning'] },
    { title: 'Listening session themes and commitments', summary: 'The people team has grouped the latest listening-session feedback into three themes and published the actions leaders agreed to track this quarter.', category: 'People', priority: 'standard', author: 'Evan Park', hoursAgo: 136, tags: ['Listening', 'Follow-up'] },
    { title: 'Meet the talent partners: Nia Robinson', summary: 'Nia supports teams across product and operations. Her introduction explains when to involve a talent partner and what information helps make a hiring conversation useful.', category: 'People', priority: 'standard', author: 'Theo Martin', hoursAgo: 162, tags: ['Team', 'Introduction'] }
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

const DEPARTMENT_COVERS: Record<'apple' | 'microsoft' | 'google', Record<string, string>> = {
  apple: {
    Design: productDesignCover,
    Product: productSystemsCover,
    'Content Design': productAccessibilityCover,
    Accessibility: productAccessibilityCover,
    Events: productResearchCover,
    Research: productResearchCover,
    'Design Systems': productSystemsCover,
    'Ways of Working': productDesignCover,
    People: productResearchCover
  },
  microsoft: {
    Operations: cloudOperationsCover,
    Engineering: cloudEngineeringCover,
    Reliability: cloudReliabilityCover,
    Security: cloudReliabilityCover,
    Events: cloudLearningCover,
    Learning: cloudLearningCover,
    People: cloudLearningCover
  },
  google: {
    Learning: peopleLearningCover,
    Onboarding: peopleLearningCover,
    Wellbeing: peopleWellbeingCover,
    'Career Growth': peopleOperationsCover,
    Community: peopleCommunityCover,
    People: peopleOperationsCover,
    Benefits: peopleWellbeingCover
  }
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
    siteTitle: brand === 'apple' ? 'Product Design' : brand === 'microsoft' ? 'Cloud Engineering' : brand === 'google' ? 'People Operations' : 'Sample Newsroom',
    coverImageUrl: brand === 'default' ? undefined : DEPARTMENT_COVERS[brand][story.category],
    readTimeMinutes: 2,
    tags: story.tags
  }));
}
