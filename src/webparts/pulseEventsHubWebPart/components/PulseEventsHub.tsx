import * as React from 'react';
import { IPulseEventsHubProps } from './IPulseEventsHubProps';
import { EventCategory, getDemoEvents, IDemoEvent } from './demoEventData';
import styles from './PulseEventsHub.module.scss';

type EventView = 'discover' | 'calendar' | 'mine';
type EventState = { registered: string[]; waitlist: string[] };
const CATEGORIES: ReadonlyArray<'All' | EventCategory> = ['All', 'Design', 'Engineering', 'Learning', 'Community', 'Wellbeing'];

function localDateKey(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${date.getFullYear()}-${month < 10 ? '0' : ''}${month}-${day < 10 ? '0' : ''}${day}`;
}

function readSavedEvents(key: string, initialIds: string[]): EventState {
  try {
    const saved = window.localStorage.getItem(key);
    if (!saved) return { registered: initialIds, waitlist: [] };
    const parsed = JSON.parse(saved) as Partial<EventState>;
    return {
      registered: Array.isArray(parsed.registered) ? parsed.registered.filter((id): id is string => typeof id === 'string') : initialIds,
      waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist.filter((id): id is string => typeof id === 'string') : []
    };
  } catch {
    return { registered: initialIds, waitlist: [] };
  }
}

function formatDate(date: Date, options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' }): string {
  return new Intl.DateTimeFormat('en-US', options).format(date);
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(date);
}

function distanceLabel(date: Date): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const days = Math.round((target.getTime() - today.getTime()) / 86400000);
  return days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`;
}

function toIcsDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function downloadCalendarInvite(event: IDemoEvent): void {
  const content = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PulseEvents//Event invite//EN', 'BEGIN:VEVENT',
    `UID:${event.id}@pulseevents.local`, `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(event.start)}`, `DTEND:${toIcsDate(event.end)}`,
    `SUMMARY:${event.title.replace(/[,;\\]/g, '\\$&')}`,
    `DESCRIPTION:${event.summary.replace(/[,;\\]/g, '\\$&')}`,
    `LOCATION:${event.location.replace(/[,;\\]/g, '\\$&')}`, 'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${event.id}.ics`;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

interface IEventCardProps {
  event: IDemoEvent;
  registered: boolean;
  waitlisted: boolean;
  seatsLeft: number;
  onOpen: (event: IDemoEvent) => void;
  onRsvp: (event: IDemoEvent) => void;
  compact?: boolean;
}

const EventCard: React.FC<IEventCardProps> = ({ event, registered, waitlisted, seatsLeft, onOpen, onRsvp, compact = false }): React.ReactElement => {
  const full = seatsLeft <= 0;
  return (
    <article className={`${styles.eventCard} ${compact ? styles.eventCardCompact : ''}`}>
      {!compact && (
        <button className={styles.eventImageButton} type="button" onClick={() => onOpen(event)} aria-label={`View ${event.title}`}>
          <img className={styles.eventImage} src={event.image} alt="" />
          <span className={styles.dateTile} aria-label={formatDate(event.start, { month: 'long', day: 'numeric' })}>
            <span>{formatDate(event.start, { month: 'short' }).toUpperCase()}</span>
            <strong>{event.start.getDate()}</strong>
          </span>
        </button>
      )}
      <div className={styles.eventCardBody}>
        <div className={styles.eventCardTop}>
          <span className={styles.category}>{event.category}</span>
          <span className={styles.distance}>{distanceLabel(event.start)}</span>
        </div>
        <button type="button" className={styles.eventTitleButton} onClick={() => onOpen(event)}>
          <h3>{event.title}</h3>
        </button>
        {!compact && <p className={styles.eventSummary}>{event.summary}</p>}
        <div className={styles.eventMeta}>
          <span>{formatDate(event.start, { weekday: 'short', month: 'short', day: 'numeric' })} · {formatTime(event.start)}</span>
          <span className={styles.metaSeparator} aria-hidden="true">·</span>
          <span>{event.format}</span>
        </div>
        <div className={styles.eventCardBottom}>
          <span className={styles.capacity}>{full ? 'Waitlist only' : `${seatsLeft} ${seatsLeft === 1 ? 'seat' : 'seats'} left`}</span>
          <button type="button" className={`${styles.rsvpButton} ${registered || waitlisted ? styles.rsvpButtonActive : ''}`} onClick={() => onRsvp(event)}>
            {registered ? 'Cancel registration' : waitlisted ? 'Leave waitlist' : full ? 'Join waitlist' : 'RSVP'}
          </button>
        </div>
      </div>
    </article>
  );
};

const PulseEventsHub: React.FC<IPulseEventsHubProps> = ({ title, subtitle, siteUrl, isDarkTheme, themeVariant }): React.ReactElement => {
  const instanceId = React.useId().replace(/:/g, '');
  const events = React.useMemo(() => getDemoEvents(siteUrl), [siteUrl]);
  const firstRegistrations = React.useMemo(() => events.slice(0, 2).map((event) => event.id), [events]);
  const storageKey = `pulseevents:registrations:${siteUrl}`;
  const [eventState, setEventState] = React.useState<EventState>(() => readSavedEvents(storageKey, firstRegistrations));
  const [view, setView] = React.useState<EventView>('discover');
  const [category, setCategory] = React.useState<'All' | EventCategory>('All');
  const [selectedEvent, setSelectedEvent] = React.useState<IDemoEvent | undefined>();
  const [calendarMonth, setCalendarMonth] = React.useState<Date>(() => new Date(events[0].start.getFullYear(), events[0].start.getMonth(), 1));
  const [selectedDay, setSelectedDay] = React.useState<string>(() => localDateKey(events[0].start));
  const [notice, setNotice] = React.useState('');
  const dialogRef = React.useRef<HTMLElement>(null);
  const dialogCloseRef = React.useRef<HTMLButtonElement>(null);
  const returnFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!selectedEvent) return undefined;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogCloseRef.current?.focus();
    const trapFocus = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedEvent(undefined);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeIsOutside = !dialogRef.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || activeIsOutside)) {
        event.preventDefault();
        window.requestAnimationFrame(() => last.focus());
      } else if (!event.shiftKey && (document.activeElement === last || activeIsOutside)) {
        event.preventDefault();
        window.requestAnimationFrame(() => first.focus());
      }
    };
    document.addEventListener('keydown', trapFocus, true);
    return () => {
      document.removeEventListener('keydown', trapFocus, true);
      returnFocusRef.current?.focus();
    };
  }, [selectedEvent]);

  React.useEffect(() => {
    try { window.localStorage.setItem(storageKey, JSON.stringify(eventState)); } catch { /* Demo interactions remain available if storage is blocked. */ }
  }, [eventState, storageKey]);

  const semantic = themeVariant?.semanticColors;
  const accent = themeVariant?.palette?.themePrimary || '#3576d3';
  const themeVars: React.CSSProperties = {
    '--pe-bg': semantic?.bodyBackground || (isDarkTheme ? '#1b1d22' : '#ffffff'),
    '--pe-surface': semantic?.cardStandoutBackground || (isDarkTheme ? '#252932' : '#ffffff'),
    '--pe-surface-alt': isDarkTheme ? '#2c313b' : '#f4f6f8',
    '--pe-ink': semantic?.bodyText || (isDarkTheme ? '#f3f4f6' : '#222831'),
    '--pe-muted': semantic?.bodySubtext || (isDarkTheme ? '#b6bdc8' : '#5d6672'),
    '--pe-border': semantic?.variantBorder || (isDarkTheme ? '#3a414d' : '#e2e6eb'),
    '--pe-accent': accent,
    '--pe-focus': accent
  } as React.CSSProperties;

  const filtered = events.filter((event) => category === 'All' || event.category === category);
  const listed = view === 'mine' ? filtered.filter((event) => eventState.registered.indexOf(event.id) >= 0 || eventState.waitlist.indexOf(event.id) >= 0) : filtered;
  const seatsLeftFor = (event: IDemoEvent): number => {
    const seededRegistration = firstRegistrations.indexOf(event.id) >= 0 ? 1 : 0;
    const currentRegistration = eventState.registered.indexOf(event.id) >= 0 ? 1 : 0;
    return Math.max(event.capacity - event.registered - currentRegistration + seededRegistration, 0);
  };

  const rsvp = (event: IDemoEvent): void => {
    const full = seatsLeftFor(event) <= 0;
    if (eventState.registered.indexOf(event.id) >= 0) {
      setEventState((current) => ({ ...current, registered: current.registered.filter((id) => id !== event.id) }));
      setNotice(`Registration cancelled for ${event.title}.`);
    } else if (eventState.waitlist.indexOf(event.id) >= 0) {
      setEventState((current) => ({ ...current, waitlist: current.waitlist.filter((id) => id !== event.id) }));
      setNotice(`You left the waitlist for ${event.title}.`);
    } else if (full) {
      setEventState((current) => ({ ...current, waitlist: current.waitlist.indexOf(event.id) >= 0 ? current.waitlist : current.waitlist.concat(event.id) }));
      setNotice(`You’re on the waitlist for ${event.title}.`);
    } else {
      setEventState((current) => ({ ...current, registered: current.registered.indexOf(event.id) >= 0 ? current.registered : current.registered.concat(event.id), waitlist: current.waitlist.filter((id) => id !== event.id) }));
      setNotice(`You’re registered for ${event.title}.`);
    }
  };

  const moveMonth = (offset: number): void => {
    const target = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + offset, 1);
    const firstEvent = events.find((event) => event.start.getFullYear() === target.getFullYear() && event.start.getMonth() === target.getMonth());
    const selected = firstEvent ? new Date(firstEvent.start) : target;
    setCalendarMonth(target);
    setSelectedDay(localDateKey(selected));
  };

  const monthDays = React.useMemo(() => {
    const first = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const mondayOffset = (first.getDay() + 6) % 7;
    const days = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    const result: Array<number | undefined> = [];
    for (let index = 0; index < mondayOffset; index += 1) result.push(undefined);
    for (let day = 1; day <= days; day += 1) result.push(day);
    return result;
  }, [calendarMonth]);
  const calendarEvents = events.filter((event) => event.start.getMonth() === calendarMonth.getMonth() && event.start.getFullYear() === calendarMonth.getFullYear());
  const selectedDayEvents = events.filter((event) => localDateKey(event.start) === selectedDay);

  return (
    <section className={styles.root} style={themeVars} aria-label={title} data-testid="pulseevents-root">
      <header className={styles.header}>
        <div>
          <div className={styles.titleLine}><h2>{title}</h2><span className={styles.conceptBadge} title="Fictional events; interactive concept demo">Concept demo</span></div>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <div className={styles.headerAside}>
          <span className={styles.headerCount}>{eventState.registered.length} registered</span>
          <span className={styles.headerDivider} aria-hidden="true" />
          <span>{events.length} upcoming</span>
        </div>
      </header>

      <nav className={styles.viewTabs} role="tablist" aria-label="Event views">
        {([
          ['discover', 'Discover'], ['calendar', 'Calendar'], ['mine', 'My schedule']
        ] as const).map(([id, label]) => (
          <button key={id} id={`${instanceId}-tab-${id}`} type="button" role="tab" aria-controls={`${instanceId}-panel-${id}`} aria-selected={view === id} tabIndex={view === id ? 0 : -1} className={view === id ? styles.viewTabActive : ''} onKeyDown={(event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            const views: EventView[] = ['discover', 'calendar', 'mine'];
            const current = views.indexOf(id);
            const next = views[(current + (event.key === 'ArrowRight' ? 1 : views.length - 1)) % views.length];
            setView(next);
            document.getElementById(`${instanceId}-tab-${next}`)?.focus();
          }} onClick={() => setView(id)} data-testid={`pulseevents-view-${id}`}>
            {label}{id === 'mine' && eventState.registered.length > 0 && <span className={styles.tabCount}>{eventState.registered.length}</span>}
          </button>
        ))}
      </nav>
      <p className={styles.viewDescription} aria-live="polite">
        {view === 'discover' ? 'Find a useful session, community moment, or team gathering.' : view === 'calendar' ? 'See the month at a glance and choose a day to explore.' : 'Your registrations and waitlist places, all in one view.'}
      </p>
      <p className={styles.conceptNote}>Fictional events and attendance. RSVP and waitlist changes are saved in this browser for this site only.</p>

      {notice && <div className={styles.notice} role="status"><span>{notice}</span><button type="button" onClick={() => setNotice('')} aria-label="Dismiss confirmation">×</button></div>}

      {view !== 'calendar' && (
        <div className={styles.categoryStrip} role="group" aria-label="Filter events by category">
          {CATEGORIES.map((item) => (
            <button key={item} type="button" className={category === item ? styles.categoryActive : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
          ))}
        </div>
      )}

      {view === 'discover' && (
        <section id={`${instanceId}-panel-discover`} role="tabpanel" aria-labelledby={`${instanceId}-tab-discover`} tabIndex={0} data-testid="pulseevents-panel-discover">
          {listed.length > 0 ? (
            <>
              <div className={styles.discoverLayout}>
                <div className={styles.featuredEvent}>
                  <div className={styles.featuredImageWrap}>
                    <img src={listed[0].image} alt="" />
                    <span className={styles.featuredStamp}>{listed[0].featured ? 'Featured event' : 'Coming up next'}</span>
                  </div>
                  <div className={styles.featuredBody}>
                    <div className={styles.eventCardTop}><span className={styles.category}>{listed[0].category}</span><span className={styles.distance}>{distanceLabel(listed[0].start)}</span></div>
                    <h3>{listed[0].title}</h3>
                    <p>{listed[0].summary}</p>
                    <div className={styles.featuredDetails}>
                      <span><strong>{formatDate(listed[0].start)}</strong>{formatTime(listed[0].start)}–{formatTime(listed[0].end)}</span>
                      <span><strong>{listed[0].format}</strong>{listed[0].location}</span>
                    </div>
                    <div className={styles.featuredActions}>
                      <button type="button" className={styles.primaryButton} onClick={() => rsvp(listed[0])}>{eventState.registered.indexOf(listed[0].id) >= 0 ? 'Cancel registration' : eventState.waitlist.indexOf(listed[0].id) >= 0 ? 'Leave waitlist' : seatsLeftFor(listed[0]) <= 0 ? 'Join waitlist' : 'Reserve a place'}</button>
                      <button type="button" className={styles.textButton} onClick={() => setSelectedEvent(listed[0])}>Event details <span aria-hidden="true">→</span></button>
                    </div>
                  </div>
                </div>
                <aside className={styles.weekPanel} aria-label="Coming up soon">
                  <div className={styles.sectionHeading}><h3>Next up</h3><span>{Math.min(Math.max(listed.length - 1, 0), 3)} events</span></div>
                  {listed.slice(1, 4).length > 0 ? listed.slice(1, 4).map((event) => (
                    <button className={styles.nextEvent} key={event.id} type="button" onClick={() => setSelectedEvent(event)}>
                      <span className={styles.smallDate}><strong>{event.start.getDate()}</strong><span>{formatDate(event.start, { month: 'short' })}</span></span>
                      <span className={styles.nextEventCopy}><strong>{event.title}</strong><span>{formatTime(event.start)} · {event.format}</span></span>
                    </button>
                  )) : <p className={styles.categoryCaughtUp}>You’re caught up on this category.</p>}
                  <div className={styles.capacityNote}><span className={styles.capacityMark} aria-hidden="true" /> Sample attendance · your RSVP updates this browser’s plan</div>
                </aside>
              </div>
              {listed.length > 1 && <div className={styles.sectionHeading}><h3>More events</h3><span>{listed.length - 1} events</span></div>}
              <div className={styles.eventGrid} data-testid="pulseevents-discover-grid">
                {listed.slice(1).map((event) => <EventCard key={event.id} event={event} registered={eventState.registered.indexOf(event.id) >= 0} waitlisted={eventState.waitlist.indexOf(event.id) >= 0} seatsLeft={seatsLeftFor(event)} onOpen={setSelectedEvent} onRsvp={rsvp} />)}
              </div>
            </>
          ) : <div className={styles.emptyState}><h3>No registrations in this category</h3><p>Choose another category or browse all upcoming events.</p><button type="button" className={styles.textButton} onClick={() => { setView('discover'); setCategory('All'); }}>Show all events</button></div>}
        </section>
      )}

      {view === 'calendar' && (
        <section id={`${instanceId}-panel-calendar`} role="tabpanel" aria-labelledby={`${instanceId}-tab-calendar`} tabIndex={0} className={styles.calendarLayout} data-testid="pulseevents-panel-calendar">
          <section className={styles.calendarPanel} aria-label="Event calendar">
            <div className={styles.calendarHeader}>
              <div><h3>{formatDate(calendarMonth, { month: 'long', year: 'numeric' })}</h3><p>{calendarEvents.length} scheduled events</p></div>
              <div className={styles.monthButtons}>
                <button type="button" onClick={() => moveMonth(-1)} aria-label="Previous month">‹</button>
                <button type="button" onClick={() => moveMonth(1)} aria-label="Next month">›</button>
              </div>
            </div>
            <div className={styles.calendarGrid}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span key={day} className={styles.weekday}>{day}</span>)}
              {monthDays.map((day, index) => {
                if (!day) return <span className={styles.calendarBlank} key={`blank-${index}`} />;
                const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
                const key = localDateKey(date);
                const count = calendarEvents.filter((event) => localDateKey(event.start) === key).length;
                return <button type="button" key={key} className={`${styles.calendarDay} ${selectedDay === key ? styles.calendarDayActive : ''} ${count ? styles.calendarDayHasEvent : ''}`} onClick={() => setSelectedDay(key)} aria-label={`${formatDate(date, { weekday: 'long', month: 'long', day: 'numeric' })}${count ? `, ${count} event${count > 1 ? 's' : ''}` : ''}`} aria-pressed={selectedDay === key}><span>{day}</span>{count > 0 && <i aria-hidden="true">{count}</i>}</button>;
              })}
            </div>
            <div className={styles.calendarLegend}><span /><span>Events scheduled</span></div>
          </section>
          <section className={styles.selectedDayPanel} aria-live="polite">
            <div className={styles.sectionHeading}><h3>{formatDate(new Date(`${selectedDay}T12:00:00`), { weekday: 'long', month: 'long', day: 'numeric' })}</h3><span>{selectedDayEvents.length} {selectedDayEvents.length === 1 ? 'event' : 'events'}</span></div>
            {selectedDayEvents.length > 0 ? selectedDayEvents.map((event) => <EventCard key={event.id} event={event} registered={eventState.registered.indexOf(event.id) >= 0} waitlisted={eventState.waitlist.indexOf(event.id) >= 0} seatsLeft={seatsLeftFor(event)} onOpen={setSelectedEvent} onRsvp={rsvp} compact />) : <div className={styles.dayEmpty}><p>No events are scheduled for this day.</p><span>Try a marked date to see the session details.</span></div>}
          </section>
        </section>
      )}

      {view === 'mine' && (
        <section id={`${instanceId}-panel-mine`} role="tabpanel" aria-labelledby={`${instanceId}-tab-mine`} tabIndex={0} className={styles.mySchedule} data-testid="pulseevents-panel-mine">
          <div className={styles.sectionHeading}><h3>Your event plan</h3><span>{eventState.registered.length} confirmed · {eventState.waitlist.length} waitlist</span></div>
            {listed.length > 0 ? <div className={styles.myEventList}>{listed.map((event) => <EventCard key={event.id} event={event} registered={eventState.registered.indexOf(event.id) >= 0} waitlisted={eventState.waitlist.indexOf(event.id) >= 0} seatsLeft={seatsLeftFor(event)} onOpen={setSelectedEvent} onRsvp={rsvp} compact />)}</div> : <div className={styles.emptyState}><h3>Your calendar is open</h3><p>Reserve a place at a session that helps with your work or brings your team together.</p><button type="button" className={styles.primaryButton} onClick={() => setView('discover')}>Explore events</button></div>}
        </section>
      )}

      {selectedEvent && (
        <div className={styles.dialogBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedEvent(undefined); }}>
          <section ref={dialogRef} className={styles.eventDialog} role="dialog" aria-modal="true" aria-labelledby={`${instanceId}-dialog-title`} tabIndex={-1}>
            <button ref={dialogCloseRef} type="button" className={styles.dialogClose} onClick={() => setSelectedEvent(undefined)} aria-label="Close event details">×</button>
            <img className={styles.dialogImage} src={selectedEvent.image} alt="" />
            <div className={styles.dialogBody}>
              <div className={styles.eventCardTop}><span className={styles.category}>{selectedEvent.category}</span><span className={styles.distance}>{distanceLabel(selectedEvent.start)}</span></div>
              <h2 id={`${instanceId}-dialog-title`}>{selectedEvent.title}</h2>
              <p>{selectedEvent.summary}</p>
              <dl className={styles.dialogFacts}><div><dt>When</dt><dd>{formatDate(selectedEvent.start, { weekday: 'long', month: 'long', day: 'numeric' })}<br />{formatTime(selectedEvent.start)}–{formatTime(selectedEvent.end)}</dd></div><div><dt>Where</dt><dd>{selectedEvent.location}<br />{selectedEvent.format}</dd></div><div><dt>Host</dt><dd>{selectedEvent.host}</dd></div><div><dt>Sample availability</dt><dd>{seatsLeftFor(selectedEvent)} of {selectedEvent.capacity} places remaining</dd></div></dl>
              <div className={styles.featuredActions}><button type="button" className={styles.primaryButton} onClick={() => rsvp(selectedEvent)}>{eventState.registered.indexOf(selectedEvent.id) >= 0 ? 'Cancel registration' : eventState.waitlist.indexOf(selectedEvent.id) >= 0 ? 'Leave waitlist' : seatsLeftFor(selectedEvent) <= 0 ? 'Join waitlist' : 'Reserve a place'}</button><button type="button" className={styles.textButton} onClick={() => downloadCalendarInvite(selectedEvent)}>Download calendar invite (.ics)</button></div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
};

export default PulseEventsHub;
