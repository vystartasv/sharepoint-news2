import productResearchPhoto from '../../pulseNewsHubWebPart/assets/demo/product-research.jpg';
import productSystemsPhoto from '../../pulseNewsHubWebPart/assets/demo/product-systems.jpg';
import cloudEngineeringPhoto from '../../pulseNewsHubWebPart/assets/demo/cloud-engineering.jpg';
import cloudLearningPhoto from '../../pulseNewsHubWebPart/assets/demo/cloud-learning.jpg';
import cloudReliabilityPhoto from '../../pulseNewsHubWebPart/assets/demo/cloud-reliability.jpg';
import peopleCommunityPhoto from '../../pulseNewsHubWebPart/assets/demo/people-community.jpg';
import peopleLearningPhoto from '../../pulseNewsHubWebPart/assets/demo/people-learning.jpg';
import peopleOperationsPhoto from '../../pulseNewsHubWebPart/assets/demo/people-operations.jpg';
import peopleWellbeingPhoto from '../../pulseNewsHubWebPart/assets/demo/people-wellbeing.jpg';

export type EventDepartment = 'product' | 'engineering' | 'people';
export type EventCategory = 'Design' | 'Learning' | 'Community' | 'Wellbeing' | 'Engineering';

export interface IDemoEvent {
  id: string;
  title: string;
  summary: string;
  category: EventCategory;
  start: Date;
  end: Date;
  location: string;
  host: string;
  capacity: number;
  registered: number;
  format: 'In person' | 'Hybrid' | 'Online';
  image: string;
  featured?: boolean;
}

interface IEventSeed extends Omit<IDemoEvent, 'start' | 'end'> {
  day: number;
  hour: number;
  durationHours: number;
}

const PEOPLE_EVENTS: ReadonlyArray<IEventSeed> = [
  { id: 'welcome-coffee', title: 'New starter welcome coffee', summary: 'Meet colleagues who joined this quarter and hear the small things they wish they had known in week one.', category: 'Community', day: 1, hour: 15, durationHours: 1, location: 'Atrium, North building', host: 'People Experience', capacity: 24, registered: 18, format: 'In person', image: peopleOperationsPhoto },
  { id: 'manager-forum', title: 'Manager forum: better weekly check-ins', summary: 'A practical session on one-to-ones, workload signals, and follow-ups that make team check-ins useful.', category: 'Learning', day: 4, hour: 10, durationHours: 1.5, location: 'Teams · People Experience', host: 'Maya Thompson', capacity: 80, registered: 61, format: 'Hybrid', image: peopleLearningPhoto, featured: true },
  { id: 'wellbeing-qa', title: 'Wellbeing resources: live Q&A', summary: 'Ask the benefits and wellbeing partners about support options, local contacts, and how to find confidential help.', category: 'Wellbeing', day: 8, hour: 12, durationHours: 1, location: 'Teams meeting', host: 'Nia Robinson', capacity: 150, registered: 94, format: 'Online', image: peopleWellbeingPhoto },
  { id: 'volunteer-day', title: 'Community day: restore the riverside garden', summary: 'Join the local volunteer group for a half-day planting and path-clearing session. Travel details and access notes are included.', category: 'Community', day: 13, hour: 9, durationHours: 4, location: 'Riverside Community Garden', host: 'Amara Okafor', capacity: 36, registered: 31, format: 'In person', image: peopleCommunityPhoto },
  { id: 'people-planning', title: 'People team planning open house', summary: 'A drop-in to preview next quarter’s learning, listening, and community programs and leave a topic for the team to consider.', category: 'Learning', day: 20, hour: 14, durationHours: 1.5, location: 'Studio 2 + Teams', host: 'People Experience', capacity: 45, registered: 17, format: 'Hybrid', image: peopleOperationsPhoto },
  { id: 'people-listening-lab', title: 'Listening lab: make feedback easier to act on', summary: 'Try a short team retrospective format and help the People Experience team refine its facilitation guide.', category: 'Learning', day: 24, hour: 11, durationHours: 1, location: 'Teams · People Experience', host: 'Maya Thompson', capacity: 30, registered: 30, format: 'Online', image: peopleLearningPhoto }
];

const PRODUCT_EVENTS: ReadonlyArray<IEventSeed> = [
  { id: 'design-critique', title: 'Product craft forum: make the next critique count', summary: 'Bring one interaction that needs a second look. The group will work through accessibility, content, and edge cases together.', category: 'Design', day: 1, hour: 10, durationHours: 1.5, location: 'Design studio · 4th floor', host: 'Riley Morgan', capacity: 26, registered: 19, format: 'Hybrid', image: productResearchPhoto, featured: true },
  { id: 'systems-office-hours', title: 'Design systems office hours', summary: 'Get help with component choices, migration questions, or a pattern that does not fit the current library.', category: 'Design', day: 3, hour: 14, durationHours: 1, location: 'Teams · Design Systems', host: 'Devon Wright', capacity: 18, registered: 16, format: 'Online', image: productSystemsPhoto },
  { id: 'research-roundtable', title: 'Research roundtable: first-run experiences', summary: 'Compare notes from recent usability sessions and agree where the next round of research can unblock teams.', category: 'Learning', day: 7, hour: 11, durationHours: 1.5, location: 'Research room + Teams', host: 'Samira Patel', capacity: 32, registered: 20, format: 'Hybrid', image: productResearchPhoto },
  { id: 'accessibility-lab', title: 'Inclusive design lab: keyboard and motion', summary: 'Pair with a design partner to test a real prototype with keyboard-only and reduced-motion settings.', category: 'Design', day: 12, hour: 13, durationHours: 2, location: 'Prototype lab', host: 'Avery Kim', capacity: 20, registered: 8, format: 'In person', image: productSystemsPhoto },
  { id: 'product-showcase', title: 'Product showcase and studio tour', summary: 'Teams share work in progress and the decisions behind it. Leave time for questions and cross-team introductions.', category: 'Community', day: 19, hour: 15, durationHours: 2, location: 'Auditorium + Teams', host: 'Jordan Bell', capacity: 110, registered: 63, format: 'Hybrid', image: peopleLearningPhoto },
  { id: 'design-systems-summit', title: 'Design systems roundtable: patterns at scale', summary: 'Compare how three product teams are adapting shared patterns and join the waitlist if a place opens.', category: 'Design', day: 23, hour: 13, durationHours: 1.5, location: 'Design studio + Teams', host: 'Devon Wright', capacity: 24, registered: 24, format: 'Hybrid', image: productSystemsPhoto }
];

const ENGINEERING_EVENTS: ReadonlyArray<IEventSeed> = [
  { id: 'reliability-tabletop', title: 'Reliability tabletop: trace the recovery path', summary: 'Walk through a service interruption scenario and identify the handoffs, dashboards, and recovery notes teams need.', category: 'Engineering', day: 1, hour: 13, durationHours: 1.5, location: 'Platform war room + Teams', host: 'Noah Williams', capacity: 28, registered: 22, format: 'Hybrid', image: cloudReliabilityPhoto, featured: true },
  { id: 'cloud-foundations', title: 'Cloud foundations lab: secure service setup', summary: 'A guided lab for engineers setting up a service identity, deployment pipeline, and first alert.', category: 'Learning', day: 4, hour: 10, durationHours: 2, location: 'Teams workshop', host: 'Imani Brooks', capacity: 40, registered: 26, format: 'Online', image: cloudLearningPhoto },
  { id: 'api-review', title: 'API contract review clinic', summary: 'Bring a draft contract or integration question. Leave with one reviewer and a documented next step.', category: 'Engineering', day: 8, hour: 14, durationHours: 1, location: 'Platform lab', host: 'Elliot Carter', capacity: 16, registered: 14, format: 'In person', image: cloudReliabilityPhoto },
  { id: 'platform-community', title: 'Platform community call: release guardrails', summary: 'The monthly engineering forum covers rollout checks, service ownership, and a short demonstration from the tooling group.', category: 'Community', day: 13, hour: 15, durationHours: 1, location: 'Teams live session', host: 'Morgan Reed', capacity: 200, registered: 102, format: 'Online', image: cloudEngineeringPhoto },
  { id: 'observability-clinic', title: 'Observability clinic: tracing in practice', summary: 'Pair with the observability group to check spans, sampling, and the dashboards used during an on-call handover.', category: 'Engineering', day: 21, hour: 11, durationHours: 1.5, location: 'Cloud lab + Teams', host: 'Mateo Ruiz', capacity: 24, registered: 11, format: 'Hybrid', image: cloudReliabilityPhoto },
  { id: 'incident-review-forum', title: 'Incident review forum: learning without blame', summary: 'A facilitated discussion of practical follow-ups from recent service reviews. Add your name to the waitlist for a seat.', category: 'Engineering', day: 24, hour: 14, durationHours: 1.5, location: 'Platform war room + Teams', host: 'Noah Williams', capacity: 28, registered: 28, format: 'Hybrid', image: cloudEngineeringPhoto }
];

export function getDemoEvents(siteUrl: string): IDemoEvent[] {
  const site = siteUrl.toLowerCase();
  const seeds: ReadonlyArray<IEventSeed> = site.indexOf('microsoft') >= 0
    ? ENGINEERING_EVENTS
    : site.indexOf('apple') >= 0
      ? PRODUCT_EVENTS
      : PEOPLE_EVENTS;
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  return seeds.map((event) => {
    const start = new Date(base);
    start.setDate(start.getDate() + event.day);
    start.setHours(event.hour, 0, 0, 0);
    return {
      ...event,
      start,
      end: new Date(start.getTime() + event.durationHours * 60 * 60 * 1000)
    };
  });
}
