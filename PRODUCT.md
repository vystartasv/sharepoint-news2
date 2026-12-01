# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

SharePoint Framework (SPFx) 1.24.2 (`@microsoft/spfx-cli` scaffold + Heft toolchain) with React 18.3.1, TypeScript, Fluent UI React v8, and SCSS modules, targeting SharePoint Online modern pages and App Catalog deployment.

## Users

- **Intranet Readers & Employees**: Browse company, department, and project news across SharePoint modern communication and team sites; filter by topic or priority, bookmark stories, and read articles without losing page context.
- **Communications Leads & Site Owners**: Curate breaking announcements, featured stories, and structured editorial metadata (category, priority, expiry, read time, tags), and choose the right news layout per page or section.
- **Open-Source Evaluators & SPFx Developers**: Inspect an end-to-end MIT-licensed SPFx web part + extension pack built with current `@microsoft/spfx-cli` and Heft tooling.

## Product Purpose

PulseNews is an open-source SharePoint News Hub Web Part and Editorial Extension Pack designed to surpass the out-of-the-box SharePoint News web part in layout versatility, scannability, backend flexibility, and visual craft.

## Positioning

Unlike the stock SharePoint News web part—which offers rigid layouts, no in-place reader drawer, no reader-side view switching or bookmarking, and no structured priority/expiry workflow—PulseNews unifies native `Site Pages` news and an optional structured `PulseNews` editorial list + `PulseNews Article` content type inside a single multi-view hub paired with a site-wide breaking-news bar and list command-bar actions.

## Operating Context

- Runs inside SharePoint Online modern page sections (full-width, 1-column, 2-column, 1/3-column, and light/soft/strong/dark section themes) as well as SPFx Workbench for local development.
- Works immediately out of the box against native SharePoint `Site Pages` (`PromotedState = 2` news posts and optional site pages) with zero extra Graph/Azure AD API permissions.
- Supports optional one-click site provisioning (for site owners) of the `PulseNews Article` Content Type and `PulseNews` Editorial List with sample seed articles.
- Includes companion SPFx extensions in the same `.sppkg`:
  - `PulseNewsTickerApplicationCustomizer`: Site-wide collapsible breaking/pinned news banner in the Top placeholder (only shown when active breaking/pinned items exist).
  - `PulseNewsActionsCommandSet`: ListView Command Bar actions to promote items to Featured/Breaking or preview them in a PulseNews card dialog.

## Capabilities and Constraints

- **Architecture**: Six switchable views—Front Page Hero+Rail, Bento Mosaic, Card Grid, Newsroom Wire Compact List, Story Showcase Carousel, and Chronicle Timeline—with live search, category/priority/bookmark filters, read tracking, and an in-place slide-over Reader Drawer.
- **Backend**: Native `Site Pages` REST queries, optional multi-site URL aggregation, optional `PulseNews` editorial list + `PulseNews Article` content type, and a demo fallback in local Workbench or empty sites.
- **Technical Constraints**: React and React DOM 18.3.1 with TypeScript (`~5.8.3`) for SPFx 1.24.2; zero external runtime CDN/font dependencies so everything loads securely within SharePoint CSP.
- **License**: MIT License for open-source distribution.

## Evidence on Hand

- No custom brand palette or pre-existing codebase constraints in the repository; visual identity is derived for an intranet editorial/operate surface that respects SharePoint `IReadonlyTheme` section themes.

## Product Principles

1. **Zero-Config Value, Optional Depth**: Deliver an immediate upgrade over stock News using existing `Site Pages` on day one, while unlocking structured editorial workflows (`PulseNews Article` content type + `PulseNews` list) with one click.
2. **Every View Earns Its Place**: Each of the six layouts serves a distinct editorial density and reading pattern—never a cosmetic reshuffle of identical cards.
3. **Calm Reading, Crisp Controls**: Editorial typography and clear visual hierarchy for stories, paired with fast, keyboard-accessible filtering, view switching, and bookmarking.
4. **Native SharePoint Citizenship**: Respect SharePoint section themes (light, soft, strong, dark), CSP, responsive column widths, and accessibility out of the box.

## Accessibility & Inclusion

- WCAG AA contrast across all SharePoint section theme variants.
- Full keyboard navigation across view switcher tabs, filter chips, carousel controls, and the in-place Reader Drawer (`Escape` to close, focus restoration, `aria-live` status updates).
