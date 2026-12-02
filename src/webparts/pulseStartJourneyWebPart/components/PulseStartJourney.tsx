import * as React from 'react';
import { IPulseStartJourneyProps } from './IPulseStartJourneyProps';
import styles from './PulseStartJourney.module.scss';

type JourneyTask = { id: string; title: string; detail: string; owner: 'You' | 'Manager' | 'Buddy'; dueDay: number; seededDone?: boolean };
type JourneyPhase = { id: string; title: string; range: string; description: string; tasks: JourneyTask[] };

const PHASES: JourneyPhase[] = [
  {
    id: 'first-weeks', title: 'Find your footing', range: 'Days 1–30', description: 'Get oriented, meet the team, and make your first small contribution.',
    tasks: [
      { id: 'profile', title: 'Add a photo and a few details to your profile', detail: 'Help colleagues put a face to your name and learn how you like to work.', owner: 'You', dueDay: 3, seededDone: true },
      { id: 'intro', title: 'Meet your product design partners', detail: 'A short round of introductions with research, content, and engineering.', owner: 'Buddy', dueDay: 7, seededDone: true },
      { id: 'access', title: 'Check your design workspace access', detail: 'Confirm the shared files and prototype tools you need for week two.', owner: 'Manager', dueDay: 10, seededDone: true },
      { id: 'first-one-to-one', title: 'Book your first one-to-one with Devon', detail: 'Agree on priorities, feedback preferences, and a useful check-in rhythm.', owner: 'You', dueDay: 14 }
    ]
  },
  {
    id: 'build', title: 'Build confidence', range: 'Days 31–60', description: 'Own a focused piece of work and learn how decisions move through the team.',
    tasks: [
      { id: 'design-review', title: 'Share a first design in critique', detail: 'Bring an early direction to the weekly craft forum and collect questions.', owner: 'You', dueDay: 36 },
      { id: 'partner-pairing', title: 'Pair with engineering on a small improvement', detail: 'Choose a contained interaction and walk it through handoff together.', owner: 'Buddy', dueDay: 43 },
      { id: 'learning-plan', title: 'Choose one learning goal for this quarter', detail: 'Pick a skill that will support your current work, with time to practice.', owner: 'Manager', dueDay: 52 }
    ]
  },
  {
    id: 'own', title: 'Make it your own', range: 'Days 61–90', description: 'Take the lead on a meaningful slice and shape what comes next.',
    tasks: [
      { id: 'lead-work', title: 'Lead a small design decision from brief to handoff', detail: 'Bring the right partners in early and document the decision for the team.', owner: 'You', dueDay: 68 },
      { id: 'share-learning', title: 'Share one thing you learned with the team', detail: 'A quick show-and-tell, note, or pattern that could help another project.', owner: 'You', dueDay: 78 },
      { id: 'day-90', title: 'Reflect on your first 90 days with Devon', detail: 'Celebrate progress, talk through open questions, and set your next goals.', owner: 'Manager', dueDay: 90 }
    ]
  }
];

const ALL_TASKS: JourneyTask[] = PHASES.reduce((tasks, phase) => tasks.concat(phase.tasks), [] as JourneyTask[]);

function dateForDay(day: number): Date {
  const start = new Date();
  start.setHours(12, 0, 0, 0);
  start.setDate(start.getDate() - 12 + day);
  return start;
}

function dateLabel(day: number): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(dateForDay(day));
}

function loadProgress(key: string): string[] {
  try {
    const value = window.localStorage.getItem(key);
    if (value === null) return ALL_TASKS.filter((task) => task.seededDone).map((task) => task.id);
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    const valid = new Set(ALL_TASKS.map((task) => task.id));
    return parsed.filter((id): id is string => typeof id === 'string' && valid.has(id));
  } catch {
    return ALL_TASKS.filter((task) => task.seededDone).map((task) => task.id);
  }
}

const CheckIcon: React.FC = (): React.ReactElement => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10.3 3.1 3.1L15.5 6" /></svg>
);

const CalendarIcon: React.FC = (): React.ReactElement => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4.5" width="14" height="12" rx="2" /><path d="M6.5 3v3M13.5 3v3M3 8h14" /></svg>
);

const PulseStartJourney: React.FC<IPulseStartJourneyProps> = ({ title, subtitle, siteUrl, isDarkTheme, themeVariant }): React.ReactElement => {
  const instanceId = React.useId().replace(/:/g, '');
  const storageKey = `pulsestart:journey:${siteUrl}`;
  const [completed, setCompleted] = React.useState<string[]>(() => loadProgress(storageKey));
  const [saved, setSaved] = React.useState(true);
  const theme = themeVariant?.semanticColors;
  const accent = themeVariant?.palette?.themePrimary || '#276f9c';
  const themeVars: React.CSSProperties = {
    '--ps-bg': theme?.bodyBackground || (isDarkTheme ? '#1b1d22' : '#fff'),
    '--ps-surface': theme?.cardStandoutBackground || (isDarkTheme ? '#252932' : '#fff'),
    '--ps-surface-alt': isDarkTheme ? '#2c313b' : '#f3f5f6',
    '--ps-ink': theme?.bodyText || (isDarkTheme ? '#f3f4f6' : '#20282c'),
    '--ps-muted': theme?.bodySubtext || (isDarkTheme ? '#b6bdc8' : '#59676d'),
    '--ps-border': theme?.variantBorder || (isDarkTheme ? '#3a414d' : '#dfe5e7'),
    '--ps-accent': accent,
    '--ps-focus': accent
  } as React.CSSProperties;
  const completeCount = completed.length;
  const progress = Math.round((completeCount / ALL_TASKS.length) * 100);
  const nextTask = ALL_TASKS.find((task) => completed.indexOf(task.id) < 0);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(completed));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [completed, storageKey]);

  const toggleTask = (taskId: string): void => {
    setCompleted((current) => current.indexOf(taskId) >= 0 ? current.filter((id) => id !== taskId) : current.concat(taskId));
  };

  const resetProgress = (): void => {
    setCompleted(ALL_TASKS.filter((task) => task.seededDone).map((task) => task.id));
  };

  return (
    <section className={styles.root} style={themeVars} aria-label={title} data-testid="pulsestart-root">
      <header className={styles.header}>
        <div className={styles.headingCopy}>
          <div className={styles.titleRow}>
            <h2>{title}</h2>
            <span className={styles.demoBadge}>Concept demo</span>
          </div>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className={styles.progressSummary} aria-label={`${progress}% of journey actions complete`}>
          <div className={styles.progressLabels}><span>Journey progress</span><strong>{completeCount} of {ALL_TASKS.length} steps</strong></div>
          <div className={styles.progressTrack} role="progressbar" aria-label="Journey progress" aria-valuemin={0} aria-valuemax={ALL_TASKS.length} aria-valuenow={completeCount}>
            <span style={{ '--ps-progress': progress / 100 } as React.CSSProperties} />
          </div>
        </div>
      </header>

      <div className={styles.profileBand}>
        <div className={styles.profileMain}>
          <div className={styles.avatar} aria-hidden="true">JL</div>
          <div><p className={styles.profileName}>Jordan Lee</p><p className={styles.profileRole}>Product Designer <span>·</span> Experience Design</p></div>
        </div>
        <div className={styles.dayMarker}><span>Today</span><strong>Day 12 <span>of 90</span></strong><span className={styles.startDate}>Started {dateLabel(1)}</span></div>
        <div className={styles.peopleLinks}>
          <div className={styles.person}><span className={`${styles.personAvatar} ${styles.managerAvatar}`}>DC</span><span><small>Manager</small><strong>Devon Chen</strong></span></div>
          <div className={styles.person}><span className={`${styles.personAvatar} ${styles.buddyAvatar}`}>AK</span><span><small>Onboarding buddy</small><strong>Avery Kim</strong></span></div>
        </div>
      </div>

      <div className={styles.contentLayout}>
        <main className={styles.journeyMain}>
          <div className={styles.sectionHeading}>
          <div><h3>Your path through the first 90 days</h3><p>A sample plan for the employee and the people helping them settle in.</p></div>
            <span className={styles.phaseCount}>3 milestones</span>
          </div>
          <div className={styles.timeline}>
            {PHASES.map((phase, phaseIndex) => {
              const phaseDone = phase.tasks.filter((task) => completed.indexOf(task.id) >= 0).length;
              const phaseComplete = phaseDone === phase.tasks.length;
              const current = phase.id === 'first-weeks';
              return (
                <section className={`${styles.phase} ${phaseComplete ? styles.phaseComplete : ''}`} key={phase.id} aria-labelledby={`${instanceId}-phase-${phase.id}`}>
                  <div className={styles.phaseRail} aria-hidden="true"><span className={styles.phaseDot}>{phaseComplete ? <CheckIcon /> : phaseIndex + 1}</span>{phaseIndex < PHASES.length - 1 && <span className={styles.phaseLine} />}</div>
                  <div className={styles.phaseContent}>
                    <div className={styles.phaseHeading}>
                      <div><div className={styles.phaseTitleLine}><h4 id={`${instanceId}-phase-${phase.id}`}>{phase.title}</h4>{current && <span className={styles.currentBadge}>You are here</span>}</div><p>{phase.description}</p></div>
                      <div className={styles.phaseMeta}><span>{phase.range}</span><strong>{phaseDone}/{phase.tasks.length}</strong></div>
                    </div>
                    <div className={styles.taskList}>
                      {phase.tasks.map((task) => {
                        const isDone = completed.indexOf(task.id) >= 0;
                        return (
                          <label className={`${styles.task} ${isDone ? styles.taskDone : ''}`} key={task.id}>
                            <input type="checkbox" checked={isDone} onChange={() => toggleTask(task.id)} aria-label={`${isDone ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`} />
                            <span className={styles.taskCheck} aria-hidden="true"><CheckIcon /></span>
                            <span className={styles.taskCopy}><strong>{task.title}</strong><span>{task.detail}</span><span className={styles.taskMeta}><span>{task.owner === 'You' ? 'For Jordan' : `With ${task.owner === 'Manager' ? 'Devon' : 'Avery'}`}</span><span>Due {dateLabel(task.dueDay)}</span></span></span>
                            {isDone && <span className={styles.doneLabel}>Done</span>}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </main>

        <aside className={styles.sidePanel} aria-label="Your next steps and support">
          <section className={styles.nextCard}>
            <div className={styles.asideHeading}><span className={styles.calendarIcon}><CalendarIcon /></span><span>Coming up next</span></div>
            {nextTask ? <><p className={styles.nextTitle}>{nextTask.title}</p><p className={styles.nextDetail}>{nextTask.detail}</p><div className={styles.nextMeta}><span>{nextTask.owner === 'You' ? 'Your next step' : `With ${nextTask.owner === 'Manager' ? 'Devon Chen' : 'Avery Kim'}`}</span><strong>{dateLabel(nextTask.dueDay)}</strong></div></> : <div className={styles.allDone}><span className={styles.allDoneIcon}><CheckIcon /></span><strong>You have completed every step.</strong><p>Use your next check-in to choose what you want to learn next.</p></div>}
          </section>
          <section className={styles.supportCard}>
            <h3>Your people</h3>
            <p>Starting somewhere new is easier when you know who to ask.</p>
            <div className={styles.supportPerson}><span className={`${styles.personAvatar} ${styles.managerAvatar}`}>DC</span><span><strong>Devon Chen</strong><small>Manager · weekly 1:1</small></span></div>
            <div className={styles.supportPerson}><span className={`${styles.personAvatar} ${styles.buddyAvatar}`}>AK</span><span><strong>Avery Kim</strong><small>Buddy · Experience Design</small></span></div>
            <p className={styles.supportNote}>Your manager owns goals and feedback. Your buddy helps with the everyday questions.</p>
          </section>
          <div className={styles.localNote} role="note"><span className={styles.noteMark}>i</span><p>Fictional employee and sample checklist. Progress changes are stored in this browser only{saved ? '.' : ' when browser storage is available.'}</p></div>
          <button className={styles.resetButton} type="button" onClick={resetProgress}>Restore sample progress</button>
        </aside>
      </div>
      <p className={styles.srOnly} aria-live="polite">{completeCount} of {ALL_TASKS.length} onboarding steps complete.</p>
    </section>
  );
};

export default PulseStartJourney;
