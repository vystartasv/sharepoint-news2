# PulseNews

**A SharePoint communications showcase for news, events, and employee onboarding.** PulseNews brings six newsroom layouts, two department-specific concepts, useful reader controls, and an optional structured editorial backend to modern SharePoint pages.

## What’s included

- **Six editorial views:** Front Page, Bento, Cards, Newsroom Wire, Story Carousel, and Chronicle Timeline.
- **Reader tools:** search, category and priority filters, sorting, bookmarks, read tracking, and an in-place article drawer.
- **Two content sources:** native SharePoint `Site Pages` news posts, plus an optional `PulseNews` list using the `PulseNews Article` content type.
- **Breaking News Ticker:** an Application Customizer that places active breaking items in the page header.
- **Editorial commands:** a ListView Command Set for previewing stories and changing their editorial priority.
- **Theme-aware UI:** responsive layouts that follow the current SharePoint theme, with no external runtime fonts or CDN assets.

Each view has a distinct reading job: Front Page leads with the priority story, Bento gives a visual editorial mix, Cards support topic browsing, Wire favors rapid scanning, Deck presents one story at a time, and Timeline groups updates by age. Sample timelines span today through earlier weeks so publication time is visible across the layouts.

The web part works with native news pages by default. The editorial list and content type are optional and can be created from the web part by a site owner.

## Requirements

- SharePoint Online modern pages and a tenant or site App Catalog.
- SPFx 1.24.2, React 18.3.1, and Node.js 22.14+ (22.x), 24.12+ (24.x), or 26 for development. The repository uses the SPFx Heft build toolchain.
- Site owner permissions to provision the optional editorial list and content type.

## Install the app

1. Download `pulse-news-spfx.sppkg` from the [latest GitHub release](https://github.com/vystartasv/sharepoint-news2/releases/latest).
2. Upload it to your SharePoint App Catalog and deploy it.
3. Add the app to the target site. This applies the **PulseNews Editorial Pack Feature** and registers the companion extensions there.
4. Add **PulseNews Hub** to a modern page and publish the page.

Tenant-wide availability alone does not activate the site-scoped extension feature on every site.

## Editorial backend

PulseNews can read native news posts from the site’s `Site Pages` library. In the web part properties, choose **Auto** to combine Site Pages with the optional editorial list, **Site Pages** to use native news only, **Editorial List** to use the structured list, or **Demo** to preview the supplied sample stories.

Use **Set up editorial list** in the web part to create the `PulseNews Article` content type, its editorial columns, and the `PulseNews` list with a small set of sample items. This requires site owner permissions. You can change the list title in the web part properties. Bookmarks and read tracking are stored in the current browser’s local storage for that user and site.

## Live concept demos and screenshot gallery

These three independent demos pair a department newsroom with a brand-inspired SharePoint theme. Every person, story, email address, and generated stock-style cover image is fictional. The pages are concept work and are not affiliated with or endorsed by Apple, Microsoft, or Google.

Each newsroom contains ten fictional stories illustrated by four generated, stock-style photos selected to fit their subjects. The gallery links to all six views for each department, with space around the web part so the complete layout is visible.

The [showcase quality bar](docs/showcase-quality.md) documents how the pages and screenshot gallery are reviewed for believable content, clear hierarchy, complete views, and trustworthy framing.

### Two additional department pitches

PulseEvents is an internal communications concept for Cloud Engineering. It pairs event discovery and category filters with a month calendar, a personal schedule, capacity-aware RSVP and waitlist states, event details, and downloadable ICS invites. Registration and attendance are fictional sample data; RSVP changes are saved in this browser for this demo site only.

PulseStart is a People Operations concept that gives a new hire a personal first-90-days path, milestones, a next step, and named manager and buddy contacts. Jordan Lee, Devon Chen, and Avery Kim are fictional. Checklist progress is saved in this browser only and can be restored to the sample state.

Both are concept demos, not connected to an event service or HR system. The images are generated stock-style visuals. The brand-inspired newsroom demos above are independent concept work and are not affiliated with or endorsed by Apple, Microsoft, or Google.

<details open>
<summary><strong>PulseEvents · Cloud Engineering</strong> — discovery, calendar, and personal schedule</summary>

<table>
<tr>
<td><strong>Discover events</strong><br><a href="docs/showcase/pulse-events-cloud-engineering/discover.png"><img src="docs/showcase/pulse-events-cloud-engineering/discover.png" width="480" alt="PulseEvents event discovery for Cloud Engineering"></a></td>
<td><strong>Month calendar</strong><br><a href="docs/showcase/pulse-events-cloud-engineering/calendar.png"><img src="docs/showcase/pulse-events-cloud-engineering/calendar.png" width="480" alt="PulseEvents month calendar with selected event details"></a></td>
</tr>
<tr>
<td><strong>My schedule</strong><br><a href="docs/showcase/pulse-events-cloud-engineering/my-schedule.png"><img src="docs/showcase/pulse-events-cloud-engineering/my-schedule.png" width="480" alt="PulseEvents personal schedule with confirmed and waitlisted sample events"></a></td>
<td><strong>Event details</strong><br><a href="docs/showcase/pulse-events-cloud-engineering/event-details.png"><img src="docs/showcase/pulse-events-cloud-engineering/event-details.png" width="480" alt="PulseEvents event details, sample availability, RSVP, and calendar invite"></a></td>
</tr>
</table>
</details>

<details open>
<summary><strong>PulseStart · People Operations</strong> — a personalized 90-day journey</summary>

<a href="docs/showcase/pulse-start-people-operations/journey.png"><img src="docs/showcase/pulse-start-people-operations/journey.png" width="720" alt="PulseStart personalized 90-day onboarding journey for fictional new hire Jordan Lee"></a>
</details>

<details open>
<summary><strong>Apple-inspired · Product Design</strong> — six web-part views</summary>

<table>
<tr>
<td><strong>Front Page</strong><br><a href="docs/showcase/apple-product-design/front-page.png"><img src="docs/showcase/apple-product-design/front-page.png" width="480" alt="Product Design newsroom, Front Page view"></a></td>
<td><strong>Bento</strong><br><a href="docs/showcase/apple-product-design/bento.png"><img src="docs/showcase/apple-product-design/bento.png" width="480" alt="Product Design newsroom, Bento view"></a></td>
</tr>
<tr>
<td><strong>Cards</strong><br><a href="docs/showcase/apple-product-design/cards.png"><img src="docs/showcase/apple-product-design/cards.png" width="480" alt="Product Design newsroom, Cards view"></a></td>
<td><strong>Wire</strong><br><a href="docs/showcase/apple-product-design/wire.png"><img src="docs/showcase/apple-product-design/wire.png" width="480" alt="Product Design newsroom, Wire view"></a></td>
</tr>
<tr>
<td><strong>Deck</strong><br><a href="docs/showcase/apple-product-design/deck.png"><img src="docs/showcase/apple-product-design/deck.png" width="480" alt="Product Design newsroom, Deck view"></a></td>
<td><strong>Timeline</strong><br><a href="docs/showcase/apple-product-design/timeline.png"><img src="docs/showcase/apple-product-design/timeline.png" width="480" alt="Product Design newsroom, Timeline view"></a></td>
</tr>
</table>
</details>

<details open>
<summary><strong>Microsoft-inspired · Cloud Engineering</strong> — six web-part views</summary>

<table>
<tr>
<td><strong>Front Page</strong><br><a href="docs/showcase/microsoft-cloud-engineering/front-page.png"><img src="docs/showcase/microsoft-cloud-engineering/front-page.png" width="480" alt="Cloud Engineering newsroom, Front Page view"></a></td>
<td><strong>Bento</strong><br><a href="docs/showcase/microsoft-cloud-engineering/bento.png"><img src="docs/showcase/microsoft-cloud-engineering/bento.png" width="480" alt="Cloud Engineering newsroom, Bento view"></a></td>
</tr>
<tr>
<td><strong>Cards</strong><br><a href="docs/showcase/microsoft-cloud-engineering/cards.png"><img src="docs/showcase/microsoft-cloud-engineering/cards.png" width="480" alt="Cloud Engineering newsroom, Cards view"></a></td>
<td><strong>Wire</strong><br><a href="docs/showcase/microsoft-cloud-engineering/wire.png"><img src="docs/showcase/microsoft-cloud-engineering/wire.png" width="480" alt="Cloud Engineering newsroom, Wire view"></a></td>
</tr>
<tr>
<td><strong>Deck</strong><br><a href="docs/showcase/microsoft-cloud-engineering/deck.png"><img src="docs/showcase/microsoft-cloud-engineering/deck.png" width="480" alt="Cloud Engineering newsroom, Deck view"></a></td>
<td><strong>Timeline</strong><br><a href="docs/showcase/microsoft-cloud-engineering/timeline.png"><img src="docs/showcase/microsoft-cloud-engineering/timeline.png" width="480" alt="Cloud Engineering newsroom, Timeline view"></a></td>
</tr>
</table>
</details>

<details open>
<summary><strong>Google-inspired · People Operations</strong> — six web-part views</summary>

<table>
<tr>
<td><strong>Front Page</strong><br><a href="docs/showcase/google-people-operations/front-page.png"><img src="docs/showcase/google-people-operations/front-page.png" width="480" alt="People Operations newsroom, Front Page view"></a></td>
<td><strong>Bento</strong><br><a href="docs/showcase/google-people-operations/bento.png"><img src="docs/showcase/google-people-operations/bento.png" width="480" alt="People Operations newsroom, Bento view"></a></td>
</tr>
<tr>
<td><strong>Cards</strong><br><a href="docs/showcase/google-people-operations/cards.png"><img src="docs/showcase/google-people-operations/cards.png" width="480" alt="People Operations newsroom, Cards view"></a></td>
<td><strong>Wire</strong><br><a href="docs/showcase/google-people-operations/wire.png"><img src="docs/showcase/google-people-operations/wire.png" width="480" alt="People Operations newsroom, Wire view"></a></td>
</tr>
<tr>
<td><strong>Deck</strong><br><a href="docs/showcase/google-people-operations/deck.png"><img src="docs/showcase/google-people-operations/deck.png" width="480" alt="People Operations newsroom, Deck view"></a></td>
<td><strong>Timeline</strong><br><a href="docs/showcase/google-people-operations/timeline.png"><img src="docs/showcase/google-people-operations/timeline.png" width="480" alt="People Operations newsroom, Timeline view"></a></td>
</tr>
</table>
</details>

Download the production `.sppkg` from [GitHub Releases](https://github.com/vystartasv/sharepoint-news2/releases/latest). Releases are created when a `v*` tag is pushed; maintainers can also run the **Release** workflow for an existing tag. To build the release package locally, run `npm ci` followed by `npm run release`.

## Develop

```bash
npm install
npm run build
```

The production build runs the Jest suites and packages the solution at `sharepoint/solution/pulse-news-spfx.sppkg`. Use `npm test` to run the tests separately. For local SharePoint Framework workbench development, run `npm start` and follow the project’s `config/serve.json` settings.

The project was scaffolded with `@microsoft/spfx-cli` and uses SPFx 1.24.2. See [Microsoft’s SPFx 1.24.2 release notes](https://learn.microsoft.com/sharepoint/dev/spfx/release-1.24.2) and [compatibility reference](https://learn.microsoft.com/sharepoint/dev/spfx/compatibility) for supported versions.

PulseNews is also an open-source, real-world project for evaluating model-family capabilities on SharePoint Framework development tasks.

## License

[MIT](LICENSE) © 2026 Vilius Vystartas and contributors.
